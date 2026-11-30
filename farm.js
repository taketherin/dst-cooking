'use strict';

const F = window.FARM;
const C = F.FARM_CROPS;
const $ = (id) => document.getElementById(id);

const names = {
  carrot:'Cà rốt', corn:'Ngô', potato:'Khoai tây', tomato:'Cà chua', asparagus:'Măng tây', eggplant:'Cà tím',
  pumpkin:'Bí ngô', watermelon:'Dưa hấu', dragonfruit:'Thanh long', durian:'Sầu riêng', garlic:'Tỏi',
  onion:'Hành tây', pepper:'Ớt', pomegranate:'Lựu'
};
const fn = {
  spoiled_fish_small:'Cá nhỏ thối', spoiled_fish:'Cá thối', soil_amender_low:'Dung dịch kích thích mới',
  soil_amender_med:'Dung dịch đang lên men', soil_amender_high:'Dung dịch đã lên men',
  soil_amender_fermented:'Dung dịch siêu tăng trưởng', spoiled_food:'Đồ thối', rottenegg:'Trứng thối',
  compost:'Phân ủ', compostwrap:'Gói phân ủ', poop:'Phân chuồng', guano:'Phân dơi', fertilizer:'Xô phân',
  glommerfuel:'Chất nhầy Glommer', treegrowthsolution:'Mứt cây', mosquitofertilizer:'Phân muỗi',
  wx78_foodbrick:'Khối dinh dưỡng', wateringcan:'Bình tưới', premiumwateringcan:'Bình tưới cao cấp',
  waterballoon:'Bóng nước', ice:'Đá', horn:'Sừng Beefalo', gnarwail_horn:'Sừng Gnarwail', trident:'Đinh ba',
  panflute:'Sáo Pan', onemanband:'Nhạc cụ một người', phonograph:'Máy hát', wormwood:'Wormwood',
  singingshell_octave3:'Chuông vỏ sò trầm', fruitflyfruit:'Ruồi trái cây thân thiện'
};

let lang = 'en';
let season = 'spring';
let tab = new URLSearchParams(location.search).get('tab') === 'tutorial' ? 'tutorial' : 'combos';
let filter = '';
let sort = 'recommended';
let query = '';
let chosen = 'carrot';
let giantCropId = 'potato';
let initial = [20, 20, 20];
let water = false, tended = false, clean = false, specific = true;
let boards = [Array(10).fill(''), Array(10).fill('')];
let saved = [];

try {
  lang = localStorage.getItem('dst-language') || 'en';
  if (localStorage.getItem('dst-theme') === 'light') document.body.classList.add('light');
  saved = JSON.parse(localStorage.getItem('dst-farm-saved') || '[]');
} catch {}

const t = (en, vi) => lang === 'vi' ? vi : en;
const sn = s => ({spring:t('Spring','Xuân'), summer:t('Summer','Hè'), autumn:t('Autumn','Thu'), winter:t('Winter','Đông')})[s];
const name = c => lang === 'vi' ? (names[c.id] || fn[c.id] || c.name.en) : c.name.en;
const crop = id => C.find(c => c.id === id);
const nutrient = () => [t('Growth Formula','Kích thích'), t('Compost','Phân ủ'), t('Manure','Phân chuồng')];
const icon = (id, cls='ficon') => id === 'wormwood' || id === 'weed_ivy' ? '' : `<img class="${cls}" src="assets/${id === 'onion' ? 'onion_oversized' : id}.png" alt="" loading="lazy">`;
const opts = (arr, v) => arr.map(([id, label]) => `<option value="${id}" ${id === v ? 'selected' : ''}>${label}</option>`).join('');
const vector = (a, sign=false) => a.map((n, i) => `<span class="fchip">${nutrient()[i]}: <b>${sign && n > 0 ? '+' : ''}${n}</b></span>`).join('');
const drink = c => ({low:t('Low','Thấp'), med:t('Medium','Vừa'), high:t('High','Cao')})[c.drinkLevel];
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const sum = arr => arr.reduce((a, b) => a + b, 0);

function table(rows, heads) {
  return `<div class="ftablewrap"><table class="farmtable"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function controls() {
  $('controls').innerHTML = `
    <div class="frow">
      ${[
        ['combos', t('Combos', 'Trồng kết hợp')],
        ['crops', t('Crops', 'Cây trồng')],
        ['giant', t('Giant crops', 'Cây khổng lồ')],
        ['planner', t('Farm planner', 'Bố trí farm')],
        ['guide', t('Reference', 'Tra cứu')],
        ['tutorial', t('Farming guide', 'Hướng dẫn trồng trọt')]
      ].map(([id, n]) => `<button data-tab="${id}" class="${tab === id ? 'active' : ''}">${n}</button>`).join('')}
    </div>
    <select id="season">${opts(F.FARM_SEASONS.map(s => [s, sn(s)]), season)}</select>
    ${tab === 'combos' ? `
      <select id="filter">${opts([['', t('All crops','Tất cả cây')], ...C.map(c => [c.id, name(c)])], filter)}</select>
      <select id="fsort">${opts([
        ['recommended', t('Recommended','Gợi ý tốt nhất')],
        ['plants', t('Most plants','Nhiều cây nhất')],
        ['water', t('Lowest water use','Ít nước nhất')]
      ], sort)}</select>` : ''}`;
}

function actual(combo) {
  return combo.slots.map(s => ({ c: s.crops.find(c => c.id === filter) || s.crops[0], n: s.perTile, alternatives: s.crops }));
}

function comboWaterUse(combo) {
  return actual(combo).reduce((n, s) => n + s.c.drinkRate * s.n, 0);
}

function combos() {
  let list = F.combos[season].filter(x => !filter || x.slots.some(s => s.crops.some(c => c.id === filter)));
  if (sort === 'plants') list.sort((a, b) => b.plantsPerTile - a.plantsPerTile);
  if (sort === 'water') list.sort((a, b) => comboWaterUse(a) - comboWaterUse(b));
  return `<h2>${sn(season)} · ${list.length} ${t('balanced groups','nhóm cân bằng')}</h2>
    <p class="muted">${t('Net nutrients balance per soil tile. Family groups may require adjacent tiles; water and tending are still necessary.','Dinh dưỡng cân bằng trên từng ô đất. Có thể cần ô đất liền kề để đủ nhóm cây cùng loại; vẫn cần tưới nước và chăm sóc.')}</p>
    <div class="farmgrid">${list.map(x => `
      <article class="farmcard">
        <h3>${actual(x).map(s => `${s.n} × ${name(s.c)}`).join(' + ')}</h3>
        <div class="good">✓ ${t('Balanced nutrients','Cân bằng dinh dưỡng')}${farmHelp('balance')}</div>
        <p>${actual(x).map(s => `${icon(s.c.id)} × ${s.n}`).join(' ')}</p>
        <p>${actual(x).map(s => `${name(s.c)}: ${s.alternatives.map(name).join(' / ')}`).join('<br>')}</p>
        <p>${x.plantsPerTile} / 10 ${t('plants per tile','cây mỗi ô')} · ${x.familyInOneTile ? t('Family fits one tile','Đủ nhóm trên một ô') : t('Repeat adjacent tiles; verify family distance','Lặp trên ô liền kề; kiểm tra khoảng cách nhóm')}${farmHelp('family')}</p>
        <div>${t('Initial nutrient demand per stage (conservative)','Nhu cầu dinh dưỡng đầu mỗi giai đoạn (ước tính an toàn)')}${farmHelp('demand')}: ${vector(x.demand)}</div>
        <p class="${x.safeOnFreshSoil ? 'good' : 'bad'}">${x.safeOnFreshSoil ? t('Safe at minimum fresh soil nutrients','Đủ với đất mới ở mức tối thiểu') : t('May need initial fertilizer','Có thể cần bón phân ban đầu')}${farmHelp('demand')}</p>
        <button data-load="${x.id}">${t('Open in planner','Mở sơ đồ farm')}</button>
      </article>`).join('') || t('No balanced group this season.','Không có nhóm cân bằng trong mùa này.')}</div>`;
}

function crops() {
  return `<input id="cropquery" value="${query.replace(/["<>]/g, '')}" placeholder="${t('Search crops','Tìm cây trồng')}">
    <div class="farmgrid fsection">${C.filter(c => norm(name(c) + ' ' + c.name.en + ' ' + names[c.id]).includes(norm(query))).map(c => `
      <article class="farmcard">
        <h3>${icon(c.id)} ${name(c)} <small>${lang === 'vi' ? c.name.en : ''}</small></h3>
        <div>${c.seasons.map(s => `<span class="fchip ${s === season ? 'good' : ''}">${sn(s)}</span>`).join('')}</div>
        <p>${t('Water demand','Nhu cầu nước')}${farmHelp('water')}: ${drink(c)} (${c.drinkRate}/s)</p>
        <div>${t('Consumes / stage','Tiêu thụ / giai đoạn')}${farmHelp('nutrients')}: ${vector(c.consume)}</div>
        <div>${t('Restores / stage','Hoàn trả / giai đoạn')}${farmHelp('nutrients')}: ${vector(c.restore)}</div>
        <p>${icon(c.seedId)} ${t('Seed','Hạt giống')} · ${icon(c.oversizedId)} ${t('Giant crop','Cây khổng lồ')}</p>
        <p>${t('Random seed chance','Tỷ lệ từ hạt thường')}${farmHelp('seeds')}: ${(F.chances[season][c.id] * 100).toFixed(2)}%<br>
           ${t('Base growth range after germination','Khoảng thời gian phát triển cơ sở sau nảy mầm')}${farmHelp('growth')}: ${c.growTime.full.join('–')} s</p>
        <div class="frow">
          <button data-cropcombo="${c.id}">${t('Find planting combos','Tìm cách trồng kết hợp')}</button>
          <button data-giantcrop="${c.id}">${t('Open giant crop guide','Mở hướng dẫn cây khổng lồ')}</button>
        </div>
        ${c.id === 'dragonfruit' ? `<p><a href="index.html">${t('Cooking: Dragonpie','Nấu ăn: bánh thanh long')}</a></p>` : ''}
      </article>`).join('')}</div>`;
}

function assess(board, other) {
  let count = board.filter(Boolean).length;
  let net = [0,0,0], demand = [0,0,0], issues = [], freq = {};
  for (const id of [...board, ...other]) if (id) freq[id] = (freq[id] || 0) + 1;
  for (const id of board.filter(Boolean)) {
    let c = crop(id);
    for (let i = 0; i < 3; i++) {
      net[i] += c.restore[i] - c.consume[i];
      demand[i] += c.consume[i];
    }
    if (!c.seasons.includes(season)) issues.push(name(c) + ': ' + t('out of season','trái mùa'));
    if (freq[id] < 4) issues.push(name(c) + ': ' + t('fewer than 4 nearby plants','chưa đủ 4 cây cùng loại'));
  }
  let need = demand.map((n, i) => Math.max(0, n - initial[i]));
  if (need.some(n => n > 0)) issues.push(t('Initial nutrient shortage possible','Có thể thiếu dinh dưỡng ban đầu'));
  if (net.some(n => n < 0)) issues.push(t('Net nutrient loss; replenish between stages','Hao hụt dinh dưỡng; cần bù giữa các giai đoạn'));
  if (count > 10) issues.push(t('Overcrowded tile','Ô đất quá đông'));
  return {count, net, demand, need, issues:[...new Set(issues)]};
}

function planner() {
  return `<div class="farmcard">
      <h3>${t('Planting layout','Sơ đồ trồng cây')}</h3>
      <p class="muted">${t('Two adjacent tiles with up to 10 plants each. Family count is approximate across adjacent tiles.','Hai ô đất liền nhau, tối đa 10 cây mỗi ô. Số cây cùng loại giữa hai ô chỉ là ước tính.')}</p>
      <div class="fpalette">${C.map(c => `<button data-pick="${c.id}" class="${chosen === c.id ? 'active' : ''}">${icon(c.id,'fmini')} ${name(c)}</button>`).join('')}<button data-pick="" class="${chosen === '' ? 'active' : ''}">✕ ${t('Erase','Xóa')}</button></div>
      <div class="frow">${nutrient().map((n, i) => `<label>${n} <input class="fnum" type="number" min="0" max="100" data-nutrient="${i}" value="${initial[i]}"></label>`).join('')}</div>
      <p>${[
        ['water', water, t('Watered each stage','Tưới đủ từng giai đoạn')],
        ['tended', tended, t('Tended each stage','Chăm sóc từng giai đoạn')],
        ['clean', clean, t('No weeds / debris / killjoys','Không cỏ dại / rác / tác nhân stress')],
        ['specific', specific, t('Specific crop seeds','Dùng hạt giống đúng loại')]
      ].map(([id, v, n]) => `<label class="fchip"><input style="width:auto" type="checkbox" data-check="${id}" ${v ? 'checked' : ''}> ${n}${farmHelp(({water:'water', tended:'tending', clean:'family', specific:'seeds'})[id])}</label>`).join('')}</p>
      <div class="fplots">${boards.map((b, j) => {
        let a = assess(b, boards[1-j]);
        return `<div><h3>${t('Tile','Ô đất')} ${j+1} · ${a.count}/10</h3>
          <div class="fboard">${b.map((id, i) => `<button class="fcell" data-cell="${j},${i}">${id ? icon(id) + name(crop(id)) : '＋'}</button>`).join('')}</div>
          <p>${t('Net nutrients / stage','Dinh dưỡng ròng / giai đoạn')}${farmHelp('balance')}: ${vector(a.net, true)}</p>
          <p>${t('Conservative initial top-up','Bù phân ban đầu (ước tính an toàn)')}${farmHelp('demand')}: ${vector(a.need)}</p>
          ${a.issues.map(i => `<div class="bad">⚠ ${i}</div>`).join('')}
          <p class="${a.count && !a.issues.length && water && tended && clean && specific ? 'good' : 'bad'}">${a.count && !a.issues.length && water && tended && clean && specific ? t('Promising giant crop layout — verify conditions in game','Sơ đồ có triển vọng cây khổng lồ — kiểm tra trong game') : t('Giant crop conditions not confirmed','Chưa xác nhận đủ điều kiện cây khổng lồ')}</p>
        </div>`;
      }).join('')}</div>
      <div class="frow">
        <button id="resetfarm">${t('Clear layout','Xóa sơ đồ')}</button>
        <button id="savefarm">${t('Save layout','Lưu sơ đồ')}</button>
        <select id="loadsaved">${opts([['',t('Saved layouts','Sơ đồ đã lưu')], ...saved.map((s,i) => [String(i), `${sn(s.season)} #${i+1}`])], '')}</select>
        <button id="deletesaved">${t('Delete saved layout','Xóa sơ đồ đã lưu')}</button>
      </div>
      <p>${t('Seeds needed','Hạt cần chuẩn bị')}: ${C.map(c => [c, boards.flat().filter(id => id === c.id).length]).filter(x => x[1]).map(([c, n]) => `${icon(c.seedId,'fmini')} ${name(c)} × ${n}`).join(' · ') || '—'}</p>
    </div>`;
}

function giantCombosForCrop(id) {
  return F.combos[season]
    .filter(x => x.slots.some(s => s.crops.some(c => c.id === id)))
    .sort((a, b) => {
      let pa = (a.safeOnFreshSoil ? 4 : 0) + (a.familyInOneTile ? 2 : 0) + (10 - a.plantsPerTile) * 0.1 - sum(a.demand) * 0.01;
      let pb = (b.safeOnFreshSoil ? 4 : 0) + (b.familyInOneTile ? 2 : 0) + (10 - b.plantsPerTile) * 0.1 - sum(b.demand) * 0.01;
      return pb - pa;
    });
}

function giantGuide() {
  const c = crop(giantCropId) || C[0];
  const combosForCrop = giantCombosForCrop(c.id).slice(0, 6);
  const inSeason = c.seasons.includes(season);
  const stressRows = [
    ['0–1', t('Eligible for a giant crop. Breaking it with a hammer usually gives 2 crops + 2 seeds, plus one extra crop or seed.','Đủ điều kiện cây khổng lồ. Đập bằng búa thường cho 2 nông sản + 2 hạt, cộng thêm 1 nông sản hoặc 1 hạt.')],
    ['2–6', t('1 crop + 2 seeds','1 nông sản + 2 hạt')],
    ['7–11', t('1 crop + 1 seed','1 nông sản + 1 hạt')],
    ['12+', t('1 crop only','Chỉ 1 nông sản')]
  ];
  const toolCards = [
    ['plantregistryhat', t('Gardeneer Hat','Mũ làm vườn'), t('Shows plant mood and missing care.','Xem tâm trạng cây và điều còn thiếu.')],
    ['nutrientsgoggleshat', t('Premier Gardeneer Hat','Mũ kiểm tra dinh dưỡng cao cấp'), t('Also shows soil nutrients.','Hiển thị thêm dinh dưỡng đất.')],
    ['premiumwateringcan', t('Waterfowl Can','Bình tưới cao cấp'), t('Large water capacity for big farms.','Sức chứa nước lớn cho farm to.')],
    ['fruitflyfruit', t('Friendly Fruit Fly','Ruồi trái cây thân thiện'), t('Automatically tends nearby plants.','Tự chăm sóc cây ở gần.')],
    ['onemanband', t('One-man Band','Nhạc cụ một người'), t('Tends plants in an area.','Chăm sóc cây theo vùng.')],
    ['horn', t('Beefalo Horn','Sừng Beefalo'), t('Fast area tending.','Chăm sóc vùng nhanh.')]
  ];
  const stepCards = [
    ['🌱', t('1. Prepare a plot','1. Chuẩn bị ô đất'), t('Use Garden Digamajig and Garden Hoe, then make sure the tile starts with enough nutrients.','Dùng Garden Digamajig và Garden Hoe, sau đó đảm bảo ô đất có đủ dinh dưỡng ban đầu.')],
    [icon(c.seedId,'lesson-icon'), t('2. Plant specific seeds','2. Gieo hạt đúng loại'), t('Specific seeds are required for giant crops. Random seeds do not qualify.','Muốn cây khổng lồ phải dùng hạt giống đúng loại. Hạt thường không tính.')],
    [icon(c.id,'lesson-icon'), t('3. Keep families together','3. Giữ cây cùng họ gần nhau'), t('Each plant needs at least 4 of the same crop within one tile radius, including itself.','Mỗi cây cần ít nhất 4 cây cùng loại trong bán kính một ô, tính cả chính nó.')],
    [icon('premiumwateringcan','lesson-icon'), t('4. Water each stage','4. Tưới từng giai đoạn'), t('Keep the soil wet for each stage. Hot weather and thirsty crops may need extra watering.','Giữ đất ẩm ở từng giai đoạn. Thời tiết nóng hoặc cây uống nhiều có thể cần tưới thêm.')],
    [icon('onemanband','lesson-icon'), t('5. Tend every stage','5. Chăm sóc ở mỗi giai đoạn'), t('Talk to the plants or use tools such as Friendly Fruit Fly, One-man Band or Beefalo Horn.','Nói chuyện với cây hoặc dùng Ruồi thân thiện, Nhạc cụ một người hay Sừng Beefalo.')],
    [icon('tillweed','lesson-icon'), t('6. Remove stress sources','6. Dọn nguồn stress'), t('Remove weeds, rotten crops and debris nearby, and avoid more than 10 plants/weeds per tile.','Dọn cỏ dại, cây thối, rác ở gần, và không để quá 10 cây/cỏ trên mỗi ô.')],
    [icon(c.oversizedId,'lesson-icon'), t('7. Harvest correctly','7. Thu hoạch đúng cách'), t('Leave the family intact until mature. Use a Hammer on the giant crop, or Wax Paper if you want to preserve it as a decoration.','Giữ nguyên nhóm cây cho tới khi trưởng thành. Dùng Hammer đập cây khổng lồ, hoặc Wax Paper nếu muốn giữ làm vật trang trí.')]
  ];
  const familyTarget = combosForCrop[0]?.plantsPerTile || 8;
  const quickFacts = [
    [t('Season status','Mùa vụ'), inSeason ? `<span class="good">${t('Good season','Đúng mùa')}</span>` : `<span class="bad">${t('Out of season','Trái mùa')}</span>`],
    [t('Seed required','Hạt cần dùng'), `${icon(c.seedId,'fmini')} ${t('Specific crop seed','Hạt giống đúng loại')}${farmHelp('seeds')}`],
    [t('Family target','Số cây cùng loại'), `4+ ${t('same crop nearby','cây cùng loại ở gần')}${farmHelp('family')}`],
    [t('Suggested density','Mật độ gợi ý'), `${familyTarget} / 10 ${t('plants per tile','cây mỗi ô')}`],
    [t('Water demand','Nhu cầu nước'), `${drink(c)} (${c.drinkRate}/s)${farmHelp('water')}`],
    [t('Base growth time','Thời gian phát triển cơ sở'), `${c.growTime.full.join('–')} s${farmHelp('growth')}`]
  ];

  return `
    <div class="farmcard giant-hero">
      <div>
        <h2>${t('Giant crops guide','Hướng dẫn cây khổng lồ')}</h2>
        <p class="muted">${t('Pick a crop to see the best season, seed, giant image, checklist and suggested layouts.','Chọn một loại cây để xem mùa phù hợp, hạt giống, hình cây khổng lồ, checklist và bố trí gợi ý.')}</p>
        <div class="frow">
          <label>${t('Crop','Cây')} <select id="giantcrop">${opts(C.map(c => [c.id, name(c)]), c.id)}</select></label>
        </div>
      </div>
      <div class="giant-preview">
        <div class="giant-mainimg">${icon(c.oversizedId,'giant-img')}</div>
        <div class="giant-minirow">${icon(c.id,'fmini')} ${icon(c.seedId,'fmini')} ${icon(c.oversizedId,'fmini')}</div>
        <h3>${name(c)} <small>${lang === 'vi' ? c.name.en : ''}</small></h3>
        <p>${c.seasons.map(s => `<span class="fchip ${s === season ? 'good' : ''}">${sn(s)}</span>`).join(' ')}</p>
      </div>
    </div>

    <div class="farmgrid fsection">
      <article class="farmcard">
        <h3>${t('Quick facts','Thông tin nhanh')}</h3>
        ${table(quickFacts, [t('Item','Mục'), t('Value','Giá trị')])}
      </article>
      <article class="farmcard">
        <h3>${t('Stress outcome table','Bảng kết quả stress')}${farmHelp('stress')}</h3>
        ${table(stressRows, [t('Total stress','Tổng stress'), t('Result','Kết quả')])}
        <p class="muted">${t('Seven conditions are checked four times during growth. Aim for 0–1 total stress.','7 điều kiện được kiểm tra 4 lần trong quá trình lớn lên. Hãy cố giữ tổng stress ở mức 0–1.')}</p>
      </article>
    </div>

    <div class="farmcard fsection">
      <h3>${t('7-step giant crop checklist','Checklist 7 bước trồng cây khổng lồ')}</h3>
      <div class="giant-steps">${stepCards.map(([img, title, body], idx) => `
        <article class="giant-step">
          <div class="giant-stepnum">${idx + 1}</div>
          <div class="giant-stepimg">${img}</div>
          <h4>${title}</h4>
          <p>${body}</p>
        </article>`).join('')}</div>
    </div>

    <div class="farmcard fsection">
      <h3>${t('Condition details','Chi tiết các điều kiện')}</h3>
      ${table([
        [t('Nutrients','Dinh dưỡng') + farmHelp('nutrients'), t('The plant must be able to consume the nutrients it needs at each check.','Cây phải hút được chất dinh dưỡng cần thiết ở mỗi lần kiểm tra.')],
        [t('Moisture','Độ ẩm') + farmHelp('water'), t('Keep soil moist for at least part of every stage.','Giữ đất ẩm trong mỗi giai đoạn.')],
        [t('Season','Mùa vụ') + farmHelp('growth'), t('Plant in one of the crop’s preferred seasons.','Trồng vào một trong các mùa phù hợp với loại cây đó.')],
        [t('Family','Nhóm cây') + farmHelp('family'), t('At least 4 of the same crop nearby, including itself.','Ít nhất 4 cây cùng loại ở gần, tính cả chính nó.')],
        [t('Overcrowding','Mật độ') + farmHelp('family'), t('Do not exceed 10 plants or weeds on a tile.','Không vượt quá 10 cây hoặc cỏ dại trên một ô.')],
        [t('Tending','Chăm sóc') + farmHelp('tending'), t('Tend at least once per stage.','Chăm sóc ít nhất một lần mỗi giai đoạn.')],
        [t('Killjoys','Nguồn stress') + farmHelp('family'), t('Remove weeds, rotten crops and debris near the plant.','Dọn cỏ dại, cây thối và rác ở gần cây.')]
      ], [t('Condition','Điều kiện'), t('What to do','Cần làm gì')])}
    </div>

    <div class="farmgrid fsection">
      <article class="farmcard">
        <h3>${t('Suggested balanced layouts this season','Bố trí cân bằng gợi ý trong mùa này')}</h3>
        ${combosForCrop.length ? combosForCrop.map(x => `
          <div class="giant-combo">
            <strong>${actual(x).map(s => `${s.n} × ${name(s.c)}`).join(' + ')}</strong>
            <div>${actual(x).map(s => `${icon(s.c.id,'fmini')} × ${s.n}`).join(' ')}</div>
            <div>${x.safeOnFreshSoil ? `<span class="good">✓ ${t('Safe on fresh soil','Ổn với đất mới')}</span>` : `<span class="bad">⚠ ${t('May need fertilizer','Có thể cần bón phân')}</span>`}</div>
            <div>${t('Plants per tile','Cây mỗi ô')}: ${x.plantsPerTile}/10 · ${x.familyInOneTile ? t('Family fits on one tile','Đủ nhóm trên một ô') : t('Repeat on adjacent tile','Nên lặp ở ô liền kề')}</div>
            <div>${t('Initial demand','Nhu cầu ban đầu')}${farmHelp('demand')}: ${vector(x.demand)}</div>
            <div class="frow"><button data-load="${x.id}">${t('Open in planner','Mở trong planner')}</button><button data-cropcombo="${c.id}">${t('See more combos','Xem thêm tổ hợp')}</button></div>
          </div>`).join('') : `<p class="muted">${t('No balanced combo was found for this crop in the current season. You can still grow it, but you may need manual fertilizing and more attention.','Không có tổ hợp cân bằng cho cây này trong mùa hiện tại. Bạn vẫn có thể trồng, nhưng có thể cần bón phân thủ công và chú ý hơn.')}</p>`}
      </article>
      <article class="farmcard">
        <h3>${t('Helpful tools','Dụng cụ hữu ích')}</h3>
        <div class="toolgrid">${toolCards.map(([id, ttl, body]) => `
          <div class="toolcard">${icon(id,'lesson-icon')}<strong>${ttl}</strong><p>${body}</p></div>`).join('')}</div>
      </article>
    </div>

    <div class="farmcard fsection">
      <h3>${t('Simple beginner example','Ví dụ dễ cho người mới')}</h3>
      <p>${t('A classic beginner setup is 4 Potatoes + 4 Tomatoes in Spring or Autumn. Their net nutrient change is 0/0/0, they fit comfortably within 10 plants per tile, and they are easy to maintain.','Một bố trí kinh điển cho người mới là 4 Khoai tây + 4 Cà chua vào Xuân hoặc Thu. Tổng dinh dưỡng ròng là 0/0/0, số cây không vượt mức 10 mỗi ô, và rất dễ chăm sóc.')}</p>
      <div class="lesson-plot">${['potato','tomato','potato','tomato','','tomato','potato','tomato','potato'].map(id => `<div>${id ? icon(id,'lesson-icon') : '·'}</div>`).join('')}</div>
      <div class="frow" style="margin-top:12px"><button data-giantcrop="potato">${t('Open Potato guide','Mở hướng dẫn Khoai tây')}</button><button data-cropcombo="potato">${t('Find Potato combos','Tìm tổ hợp Khoai tây')}</button></div>
    </div>`;
}

function guide() {
  return `<div class="farmcard"><h3>${t('Fertilizers','Phân bón')}${farmHelp('fertilizer')}</h3>${table(F.FARM_FERTILIZERS.map(f => [icon(f.image,'fmini') + name(f), ...f.nutrients, f.uses]), [t('Item','Vật phẩm'), ...nutrient(), t('Uses','Lượt')])}</div>
    <div class="farmgrid fsection">
      <div class="farmcard"><h3>${t('Water sources','Nguồn nước')}${farmHelp('water')}</h3>${table(F.FARM_WATER_SOURCES.map(f => [icon(f.id,'fmini') + name(f), f.amount, f.uses]), [t('Item','Vật phẩm'), t('Water','Nước'), t('Uses','Lượt')])}</div>
      <div class="farmcard"><h3>${t('Tending tools','Dụng cụ chăm sóc')}${farmHelp('tending')}</h3>${table(F.FARM_TEND_TOOLS.map(f => [icon(f.id,'fmini') + name(f), f.tiles]), [t('Item','Vật phẩm'), t('Radius (tiles)','Bán kính (ô)')])}</div>
    </div>
    <div class="farmcard"><h3>${t('Giant crop checklist','Điều kiện cây khổng lồ')}${farmHelp('stress')}</h3>
      <p>${t('Use specific seeds, plant in season, maintain nutrients and moisture, remove weeds and debris, keep at least 4 same-type plants within range, avoid more than 10 plants per tile, and tend at every stage.','Dùng hạt giống đúng loại, trồng đúng mùa, đảm bảo dinh dưỡng và độ ẩm, dọn cỏ dại và rác, có ít nhất 4 cây cùng loại trong phạm vi, không quá 10 cây mỗi ô, chăm sóc mỗi giai đoạn.')}</p>
      ${table([['0–1', t('Giant crop (if eligible)','Cây khổng lồ (nếu đủ điều kiện)')], ['2–6', t('1 crop + 2 seeds','1 quả + 2 hạt')], ['7–11', t('1 crop + 1 seed','1 quả + 1 hạt')], ['12+', t('1 crop','1 quả')]], [t('Total stress','Tổng stress'), t('Harvest','Thu hoạch')])}
      <p class="muted">${t('Stress is checked four times. Random seeds, regrowth after rot and magical growth cannot yield giant crops according to the supplied research.','Stress được kiểm tra 4 lần. Theo tài liệu nguồn, hạt thường, cây mọc lại sau thối và tăng trưởng bằng phép không tạo cây khổng lồ.')}</p>
    </div>`;
}

function render() {
  controls();
  $('farmcontent').innerHTML = ({combos, crops, giant: giantGuide, planner, guide, tutorial})[tab]();
  document.documentElement.lang = lang;
}

$('flang').value = lang;
$('flang').onchange = e => { lang = e.target.value; try { localStorage.setItem('dst-language', lang); } catch {} render(); };
$('ftheme').onclick = () => { document.body.classList.toggle('light'); try { localStorage.setItem('dst-theme', document.body.classList.contains('light') ? 'light' : 'dark'); } catch {} };

document.addEventListener('click', e => {
  let b = e.target.closest('button');
  if (!b) return;
  let d = b.dataset;
  if (d.tab) { tab = d.tab; render(); }
  else if (d.cropcombo) { filter = d.cropcombo; tab = 'combos'; render(); }
  else if (d.giantcrop) { giantCropId = d.giantcrop; tab = 'giant'; render(); }
  else if (d.load) {
    let x = F.combos[season].find(x => x.id === d.load);
    let arr = actual(x).flatMap(s => Array(s.n).fill(s.c.id));
    boards = [arr.slice(0, 10), arr.slice(0, 10)];
    boards.forEach(a => { while (a.length < 10) a.push(''); });
    tab = 'planner'; render();
  }
  else if ('pick' in d) { chosen = d.pick; render(); }
  else if (d.cell) { let [j, i] = d.cell.split(',').map(Number); boards[j][i] = chosen; render(); }
  else if (b.id === 'resetfarm') { boards = [Array(10).fill(''), Array(10).fill('')]; render(); }
  else if (b.id === 'savefarm') {
    saved.push({ season, boards: boards.map(a => [...a]), initial: [...initial] });
    try { localStorage.setItem('dst-farm-saved', JSON.stringify(saved)); } catch {}
    render();
  }
  else if (b.id === 'deletesaved') {
    let i = $('loadsaved')?.value;
    if (i !== '') {
      saved.splice(+i, 1);
      try { localStorage.setItem('dst-farm-saved', JSON.stringify(saved)); } catch {}
      render();
    }
  }
});

document.addEventListener('change', e => {
  let a = e.target, d = a.dataset;
  if (a.id === 'season') { season = a.value; render(); }
  else if (a.id === 'filter') { filter = a.value; render(); }
  else if (a.id === 'fsort') { sort = a.value; render(); }
  else if (a.id === 'giantcrop') { giantCropId = a.value; render(); }
  else if ('nutrient' in d) { initial[+d.nutrient] = Math.max(0, Math.min(100, +a.value || 0)); render(); }
  else if (d.check) {
    if (d.check === 'water') water = a.checked;
    if (d.check === 'tended') tended = a.checked;
    if (d.check === 'clean') clean = a.checked;
    if (d.check === 'specific') specific = a.checked;
    render();
  }
  else if (a.id === 'loadsaved' && a.value !== '') {
    let idx = a.value, s = saved[+idx];
    boards = s.boards.map(b => [...b]);
    season = s.season;
    initial = [...s.initial];
    render();
    $('loadsaved').value = idx;
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'cropquery') {
    query = e.target.value;
    let pos = e.target.selectionStart;
    render();
    $('cropquery').focus();
    $('cropquery').setSelectionRange(pos, pos);
  }
});

render();
