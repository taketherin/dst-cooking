// Data and simulation adapted from user-supplied fankimm/dst-craft.
(()=>{const modules={},cache={};function require(id){if(cache[id])return cache[id].exports;const m=cache[id]={exports:{}};modules[id](m,m.exports,require);return m.exports;}const process={env:{NODE_ENV:"production"}};
modules["@/data/recipes"]=(module,exports,require)=>{"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cookingRecipes = void 0;
exports.cookingRecipes = [
    // ============================================================
    // Regular Cookpot Recipes (from preparedfoods.lua)
    // Sorted alphabetically by id
    // ============================================================
    {
        id: "asparagussoup",
        name: "Asparagus Soup",
        requirements: "Asparagus ×1, Veggie > 2, No Meat, No Inedible",
        foodType: "veggie",
        health: 20,
        hunger: 18.75,
        sanity: 5,
        perishDays: 15,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
        cardIngredients: [["asparagus", 2], ["potato", 1], ["onion", 1]],
    },
    {
        id: "baconeggs",
        name: "Bacon and Eggs",
        requirements: "Egg > 1, Meat > 1, No Veggie",
        foodType: "meat",
        health: 20,
        hunger: 75,
        sanity: 5,
        perishDays: 20,
        cookTime: 2,
        priority: 10,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "bananajuice",
        name: "Banana Shake",
        requirements: "Cave Banana ×2, No Meat, No Fish, No Monster",
        foodType: "veggie",
        health: 8,
        hunger: 25,
        sanity: 33,
        perishDays: 15,
        cookTime: 0.5,
        priority: 1,
        station: "cookpot",
    },
    {
        id: "bananapop",
        name: "Banana Pop",
        requirements: "Cave Banana ×1, Frozen ×1, Twigs ×1, No Meat, No Fish",
        foodType: "veggie",
        health: 20,
        hunger: 12.5,
        sanity: 33,
        perishDays: 3,
        cookTime: 0.5,
        priority: 20,
        station: "cookpot",
        potLevel: "low",
        temperature: -40,
        temperatureDuration: 10,
        cardIngredients: [["cave_banana", 1], ["ice", 2], ["twigs", 1]],
    },
    {
        id: "barnaclinguine",
        name: "Barnacle Linguine",
        requirements: "Barnacle ×2, Veggie ≥ 2",
        foodType: "meat",
        health: 30,
        hunger: 75,
        sanity: 20,
        perishDays: 6,
        cookTime: 2,
        priority: 30,
        station: "cookpot",
    },
    {
        id: "barnaclepita",
        name: "Barnacle Pita",
        requirements: "Barnacle ×1, Veggie ≥ 0.5",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 25,
        station: "cookpot",
    },
    {
        id: "barnaclesushi",
        name: "Barnacle Nigiri",
        requirements: "Barnacle ×1, Kelp ×1, Egg ≥ 1",
        foodType: "meat",
        health: 40,
        hunger: 37.5,
        sanity: 15,
        perishDays: 10,
        cookTime: 0.5,
        priority: 30,
        station: "cookpot",
        cardIngredients: [["barnacle", 1], ["kelp", 2], ["bird_egg", 1]],
    },
    {
        id: "barnaclestuffedfishhead",
        name: "Stuffed Fish Heads",
        requirements: "Barnacle ×1, Fish ≥ 1.25",
        foodType: "meat",
        health: 20,
        hunger: 75,
        sanity: 0,
        perishDays: 3,
        cookTime: 2,
        priority: 26,
        station: "cookpot",
        cardIngredients: [["barnacle", 1], ["fishmeat_small", 2], ["potato", 1]],
    },
    {
        id: "beefalofeed",
        name: "Steamed Twigs",
        requirements: "Inedible, No Monster, No Meat, No Fish, No Egg, No Fat, No Dairy, No Magic",
        foodType: "roughage",
        health: 15,
        hunger: 100,
        sanity: 0,
        perishDays: 20,
        cookTime: 0.5,
        priority: -5,
        station: "cookpot",
        specialEffect: "beefalo_food",
        cardIngredients: [["twigs", 3], ["acorn", 1]],
    },
    {
        id: "beefalotreat",
        name: "Beefalo Treats",
        requirements: "Inedible, Seed, Forget-Me-Lots ×1, No Monster, No Meat, No Fish, No Egg, No Fat, No Dairy, No Magic",
        foodType: "roughage",
        health: 75,
        hunger: 25,
        sanity: 0,
        perishDays: 20,
        cookTime: 2,
        priority: -4,
        station: "cookpot",
        potLevel: "high",
        specialEffect: "beefalo_food",
    },
    {
        id: "bonestew",
        name: "Meaty Stew",
        requirements: "Meat ≥ 3, No Inedible",
        foodType: "meat",
        health: 12,
        hunger: 150,
        sanity: 5,
        perishDays: 10,
        cookTime: 0.75,
        priority: 0,
        station: "cookpot",
        potLevel: "low",
    },
    {
        id: "bunnystew",
        name: "Bunny Stew",
        requirements: "Meat < 1, Frozen ≥ 2, No Inedible",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 10,
        cookTime: 0.5,
        priority: 1,
        station: "cookpot",
        temperature: 40,
        temperatureDuration: 5,
        cardIngredients: [["smallmeat", 1], ["ice", 2], ["tomato", 1]],
    },
    {
        id: "butterflymuffin",
        name: "Butter Muffin",
        requirements: "Butterfly Wings ×1, No Meat, Veggie ≥ 0.5",
        foodType: "veggie",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 1,
        station: "cookpot",
        cardIngredients: [["butterflywings", 1], ["carrot", 2], ["berries", 1]],
    },
    {
        id: "californiaroll",
        name: "California Roll",
        requirements: "Kelp ×2, Fish ≥ 1",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 10,
        perishDays: 10,
        cookTime: 0.5,
        priority: 20,
        station: "cookpot",
        potLevel: "high",
        cardIngredients: [["kelp", 2], ["fishmeat_small", 2]],
    },
    {
        id: "ceviche",
        name: "Ceviche",
        requirements: "Fish ≥ 2, Frozen, No Inedible, No Egg",
        foodType: "meat",
        health: 20,
        hunger: 25,
        sanity: 5,
        perishDays: 10,
        cookTime: 0.5,
        priority: 20,
        station: "cookpot",
        temperature: -40,
        temperatureDuration: 10,
    },
    {
        id: "dragonpie",
        name: "Dragonpie",
        requirements: "Dragon Fruit ×1, No Meat",
        foodType: "veggie",
        health: 40,
        hunger: 75,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 1,
        station: "cookpot",
        temperature: 40,
        temperatureDuration: 10,
        cardIngredients: [["dragonfruit", 2], ["potato", 1], ["pepper", 1]],
    },
    {
        id: "figatoni",
        name: "Figatoni",
        requirements: "Fig ×1, Veggie ≥ 2, No Meat",
        foodType: "veggie",
        health: 30,
        hunger: 56.25,
        sanity: 15,
        perishDays: 6,
        cookTime: 2,
        priority: 30,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "figkabab",
        name: "Figkabab",
        requirements: "Fig ×1, Twigs ×1, Meat ≥ 1, Monster ≤ 1",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 10,
        perishDays: 15,
        cookTime: 1,
        priority: 30,
        station: "cookpot",
        potLevel: "high",
        temperature: 40,
        temperatureDuration: 15,
        cardIngredients: [["fig", 1], ["twigs", 1], ["smallmeat", 2]],
    },
    {
        id: "fishsticks",
        name: "Fishsticks",
        requirements: "Fish, Twigs ×1, Inedible ≤ 1",
        foodType: "meat",
        health: 40,
        hunger: 37.5,
        sanity: 5,
        perishDays: 10,
        cookTime: 2,
        priority: 10,
        station: "cookpot",
        potLevel: "high",
        cardIngredients: [["fishmeat_small", 3], ["twigs", 1]],
    },
    {
        id: "fishtacos",
        name: "Fish Tacos",
        requirements: "Fish, Corn ×1",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 6,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "high",
        cardIngredients: [["fishmeat_small", 2], ["corn", 1], ["onion", 1]],
    },
    {
        id: "flowersalad",
        name: "Flower Salad",
        requirements: "Cactus Flower ×1, Veggie ≥ 2, No Meat, No Inedible, No Egg, No Sweetener, No Fruit",
        foodType: "veggie",
        health: 40,
        hunger: 12.5,
        sanity: 5,
        perishDays: 6,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
    },
    {
        id: "frogglebunwich",
        name: "Froggle Bunwich",
        requirements: "Frog Legs ×1, Veggie ≥ 0.5",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 1,
        station: "cookpot",
        potLevel: "high",
        cardIngredients: [["froglegs", 1], ["red_cap", 2], ["carrot", 1]],
    },
    {
        id: "frognewton",
        name: "Figgy Frogwich",
        requirements: "Fig ×1, Frog Legs ×1",
        foodType: "meat",
        health: 20,
        hunger: 25,
        sanity: 5,
        perishDays: 15,
        cookTime: 1,
        priority: 1,
        station: "cookpot",
        potLevel: "high",
        temperature: 40,
        temperatureDuration: 15,
    },
    {
        id: "frozenbananadaiquiri",
        name: "Frozen Banana Daiquiri",
        requirements: "Cave Banana ×1, Frozen ≥ 1, No Meat, No Fish",
        foodType: "goodies",
        health: 30,
        hunger: 18.75,
        sanity: 15,
        perishDays: 15,
        cookTime: 1,
        priority: 2,
        station: "cookpot",
        temperature: -40,
        temperatureDuration: 15,
    },
    {
        id: "fruitmedley",
        name: "Fruit Medley",
        requirements: "Fruit ≥ 3, No Meat, No Veggie",
        foodType: "veggie",
        health: 20,
        hunger: 25,
        sanity: 5,
        perishDays: 6,
        cookTime: 0.5,
        priority: 0,
        station: "cookpot",
        potLevel: "low",
        temperature: -40,
        temperatureDuration: 5,
    },
    {
        id: "guacamole",
        name: "Guacamole",
        requirements: "Moleworm ×1, Ripe Stone Fruit / Cactus Flesh ×1, No Fruit",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 0,
        perishDays: 10,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
        cardIngredients: [["mole", 1], ["rock_avocado_fruit_ripe", 2], ["corn", 1]],
    },
    {
        id: "honeyham",
        name: "Honey Ham",
        requirements: "Honey ×1, Meat > 1.5, No Inedible",
        foodType: "meat",
        health: 30,
        hunger: 75,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 2,
        station: "cookpot",
        temperature: 40,
        temperatureDuration: 10,
    },
    {
        id: "honeynuggets",
        name: "Honey Nuggets",
        requirements: "Honey ×1, Meat ≤ 1.5, No Inedible",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 2,
        station: "cookpot",
        potLevel: "high",
        cardIngredients: [["honey", 2], ["smallmeat", 2]],
    },
    {
        id: "hotchili",
        name: "Spicy Chili",
        requirements: "Meat ≥ 1.5, Veggie ≥ 1.5",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 0,
        perishDays: 10,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
        temperature: 40,
        temperatureDuration: 15,
        cardIngredients: [["meat", 2], ["tomato", 1], ["pepper", 1]],
    },
    {
        id: "icecream",
        name: "Ice Cream",
        requirements: "Frozen, Dairy, Sweetener, No Meat, No Veggie, No Inedible, No Egg",
        foodType: "goodies",
        health: 0,
        hunger: 25,
        sanity: 50,
        perishDays: 3,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
        temperature: -40,
        temperatureDuration: 15,
    },
    {
        id: "jammypreserves",
        name: "Fist Full of Jam",
        requirements: "Fruit, No Meat, No Veggie, No Inedible",
        foodType: "veggie",
        health: 3,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 0.5,
        priority: 0,
        station: "cookpot",
    },
    {
        id: "jellybean",
        name: "Jellybeans",
        requirements: "Royal Jelly ×1, No Inedible, No Monster",
        foodType: "goodies",
        health: 2,
        hunger: 0,
        sanity: 5,
        perishDays: null,
        cookTime: 2.5,
        priority: 12,
        station: "cookpot",
        potLevel: "low",
        specialEffect: "health_regen",
    },
    {
        id: "justeggs",
        name: "Plain Omelette",
        requirements: "Egg ≥ 3",
        foodType: "meat",
        health: 3,
        hunger: 50,
        sanity: 5,
        perishDays: 10,
        cookTime: 0.5,
        priority: 0,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "kabobs",
        name: "Kabobs",
        requirements: "Meat, Twigs ×1, Monster ≤ 1, Inedible ≤ 1",
        foodType: "meat",
        health: 3,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 5,
        station: "cookpot",
        potLevel: "high",
        temperature: 40,
        temperatureDuration: 15,
        cardIngredients: [["meat", 1], ["onion", 1], ["eggplant", 1], ["twigs", 1]],
    },
    {
        id: "koalefig_trunk",
        name: "Fig-Stuffed Trunk",
        requirements: "Koalefant Trunk ×1, Fig ×1",
        foodType: "meat",
        health: 60,
        hunger: 150,
        sanity: 15,
        perishDays: 15,
        cookTime: 2,
        priority: 40,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "leafloaf",
        name: "Leafy Meatloaf",
        requirements: "Leafy Meat ×2",
        foodType: "meat",
        health: 8,
        hunger: 37.5,
        sanity: 5,
        perishDays: 20,
        cookTime: 2,
        priority: 25,
        station: "cookpot",
    },
    {
        id: "leafymeatburger",
        name: "Veggie Burger",
        requirements: "Leafy Meat ×1, Onion ×1, Veggie ≥ 2",
        foodType: "meat",
        health: 30,
        hunger: 37.5,
        sanity: 33,
        perishDays: 6,
        cookTime: 2,
        priority: 26,
        station: "cookpot",
    },
    {
        id: "leafymeatsouffle",
        name: "Jelly Salad",
        requirements: "Leafy Meat ×2, Sweetener ≥ 2",
        foodType: "meat",
        health: 0,
        hunger: 37.5,
        sanity: 50,
        perishDays: 6,
        cookTime: 2,
        priority: 50,
        station: "cookpot",
    },
    {
        id: "lobsterbisque",
        name: "Lobster Bisque",
        requirements: "Wobster ×1, Frozen",
        foodType: "meat",
        health: 60,
        hunger: 25,
        sanity: 10,
        perishDays: 10,
        cookTime: 0.5,
        priority: 30,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "lobsterdinner",
        name: "Lobster Dinner",
        requirements: "Wobster ×1, Butter ×1, Meat ≥ 1, Fish ≥ 1, No Frozen",
        foodType: "meat",
        health: 60,
        hunger: 37.5,
        sanity: 50,
        perishDays: 15,
        cookTime: 1,
        priority: 25,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "mandrakesoup",
        name: "Mandrake Soup",
        requirements: "Mandrake ×1",
        foodType: "veggie",
        health: 100,
        hunger: 150,
        sanity: 5,
        perishDays: 6,
        cookTime: 3,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
    },
    {
        id: "mashedpotatoes",
        name: "Creamy Potato Pur\u00e9e",
        requirements: "Potato ×2, Garlic ×1, No Meat, No Inedible",
        foodType: "veggie",
        health: 20,
        hunger: 37.5,
        sanity: 33,
        perishDays: 15,
        cookTime: 1,
        priority: 20,
        station: "cookpot",
        potLevel: "low",
    },
    {
        id: "meatballs",
        name: "Meatballs",
        requirements: "Meat, No Inedible",
        foodType: "meat",
        health: 3,
        hunger: 62.5,
        sanity: 5,
        perishDays: 10,
        cookTime: 0.75,
        priority: -1,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "meatysalad",
        name: "Beefy Greens",
        requirements: "Leafy Meat ×1, Veggie ≥ 3",
        foodType: "meat",
        health: 40,
        hunger: 75,
        sanity: 5,
        perishDays: 6,
        cookTime: 2,
        priority: 25,
        station: "cookpot",
        cardIngredients: [["plantmeat", 1], ["tomato", 2], ["carrot", 1]],
    },
    {
        id: "monsterlasagna",
        name: "Monster Lasagna",
        requirements: "Monster ≥ 2, No Inedible",
        foodType: "meat",
        health: -20,
        hunger: 37.5,
        sanity: -20,
        perishDays: 6,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
    },
    {
        id: "pepperpopper",
        name: "Stuffed Pepper Poppers",
        requirements: "Pepper ×1, Meat ≤ 1.5, No Inedible",
        foodType: "meat",
        health: 30,
        hunger: 25,
        sanity: -5,
        perishDays: 15,
        cookTime: 2,
        priority: 20,
        station: "cookpot",
        temperature: 40,
        temperatureDuration: 15,
        cardIngredients: [["pepper", 1], ["smallmeat", 2], ["potato", 1]],
    },
    {
        id: "perogies",
        name: "Pierogi",
        requirements: "Egg, Meat, Veggie ≥ 0.5, No Inedible",
        foodType: "meat",
        health: 40,
        hunger: 37.5,
        sanity: 5,
        perishDays: 20,
        cookTime: 1,
        priority: 5,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "potatotornado",
        name: "Fancy Spiralled Tubers",
        requirements: "Potato ×1, Twigs ×1, Monster ≤ 1, No Meat, Inedible ≤ 2",
        foodType: "veggie",
        health: 3,
        hunger: 37.5,
        sanity: 15,
        perishDays: 10,
        cookTime: 0.75,
        priority: 10,
        station: "cookpot",
    },
    {
        id: "powcake",
        name: "Powdercake",
        requirements: "Twigs ×1, Honey ×1, Corn ×1",
        foodType: "veggie",
        health: -3,
        hunger: 0,
        sanity: 0,
        perishDays: null,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
        cardIngredients: [["honey", 1], ["corn", 1], ["twigs", 2]],
    },
    {
        id: "pumpkincookie",
        name: "Pumpkin Cookies",
        requirements: "Pumpkin ×1, Sweetener ≥ 2",
        foodType: "veggie",
        health: 0,
        hunger: 37.5,
        sanity: 15,
        perishDays: 10,
        cookTime: 2,
        priority: 10,
        station: "cookpot",
        cardIngredients: [["pumpkin", 1], ["honey", 2], ["berries", 1]],
    },
    {
        id: "ratatouille",
        name: "Ratatouille",
        requirements: "No Meat, Veggie ≥ 0.5, No Inedible",
        foodType: "veggie",
        health: 3,
        hunger: 25,
        sanity: 5,
        perishDays: 15,
        cookTime: 1,
        priority: 0,
        station: "cookpot",
    },
    {
        id: "salsa",
        name: "Salsa Fresca",
        requirements: "Tomato ×1, Onion ×1, No Meat, No Inedible, No Egg",
        foodType: "veggie",
        health: 3,
        hunger: 25,
        sanity: 33,
        perishDays: 15,
        cookTime: 0.5,
        priority: 20,
        station: "cookpot",
        potLevel: "low",
    },
    {
        id: "seafoodgumbo",
        name: "Seafood Gumbo",
        requirements: "Fish > 2",
        foodType: "meat",
        health: 40,
        hunger: 37.5,
        sanity: 20,
        perishDays: 10,
        cookTime: 1,
        priority: 10,
        station: "cookpot",
    },
    {
        id: "shroomcake",
        name: "Mushy Cake",
        requirements: "Moon Shroom ×1, Red Cap ×1, Blue Cap ×1, Green Cap ×1",
        foodType: "goodies",
        health: 0,
        hunger: 25,
        sanity: 10,
        perishDays: 15,
        cookTime: 1,
        priority: 30,
        station: "cookpot",
        specialEffect: "sleep_resistance",
    },
    {
        id: "shroombait",
        name: "Stuffed Night Cap",
        requirements: "Moon Shroom ×2, Monster Meat ×1",
        foodType: "meat",
        health: -20,
        hunger: 18.75,
        sanity: -15,
        perishDays: 15,
        cookTime: 1,
        priority: 30,
        station: "cookpot",
        specialEffect: "sleep",
    },
    {
        id: "stuffedeggplant",
        name: "Stuffed Eggplant",
        requirements: "Eggplant ×1, Veggie > 1",
        foodType: "veggie",
        health: 3,
        hunger: 37.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 1,
        station: "cookpot",
        temperature: 40,
        temperatureDuration: 5,
        cardIngredients: [["eggplant", 1], ["potato", 1], ["onion", 1], ["garlic", 1]],
    },
    {
        id: "surfnturf",
        name: "Surf 'n' Turf",
        requirements: "Meat ≥ 2.5, Fish ≥ 1.5, No Frozen",
        foodType: "meat",
        health: 60,
        hunger: 37.5,
        sanity: 33,
        perishDays: 10,
        cookTime: 1,
        priority: 30,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "sweettea",
        name: "Soothing Tea",
        requirements: "Forget-Me-Lots ×1, Sweetener, Frozen, No Monster, No Veggie, No Meat, No Fish, No Egg, No Fat, No Dairy, No Inedible",
        foodType: "veggie",
        health: 3,
        hunger: 0,
        sanity: 15,
        perishDays: 3,
        cookTime: 1,
        priority: 1,
        station: "cookpot",
        potLevel: "low",
        temperature: 40,
        temperatureDuration: 5,
        specialEffect: "sanity_regen",
        cardIngredients: [["forgetmelots", 1], ["honey", 1], ["ice", 2]],
    },
    {
        id: "taffy",
        name: "Taffy",
        requirements: "Sweetener ≥ 3, No Meat",
        foodType: "goodies",
        health: -3,
        hunger: 25,
        sanity: 15,
        perishDays: 15,
        cookTime: 2,
        priority: 10,
        station: "cookpot",
        cardIngredients: [["honey", 3], ["berries", 1]],
    },
    {
        id: "talleggs",
        name: "Tall Scotch Eggs",
        requirements: "Tallbird Egg ×1, Veggie ≥ 1",
        foodType: "meat",
        health: 60,
        hunger: 150,
        sanity: 5,
        perishDays: 15,
        cookTime: 2,
        priority: 10,
        station: "cookpot",
    },
    {
        id: "trailmix",
        name: "Trail Mix",
        requirements: "Acorn ×1, Seed ≥ 1, Berries ×1, Fruit ≥ 1, No Meat, No Veggie, No Egg, No Dairy",
        foodType: "veggie",
        health: 30,
        hunger: 12.5,
        sanity: 5,
        perishDays: 15,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        cardIngredients: [["acorn_cooked", 2], ["berries", 2]],
    },
    {
        id: "turkeydinner",
        name: "Turkey Dinner",
        requirements: "Drumstick ×2, Meat > 1, Veggie ≥ 0.5 or Fruit",
        foodType: "meat",
        health: 20,
        hunger: 75,
        sanity: 5,
        perishDays: 6,
        cookTime: 3,
        priority: 10,
        station: "cookpot",
        potLevel: "high",
        temperature: 40,
        temperatureDuration: 10,
        cardIngredients: [["drumstick", 2], ["meat", 1], ["berries", 1]],
    },
    {
        id: "unagi",
        name: "Unagi",
        requirements: "Lichen / Kelp ×1, Eel ×1",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 10,
        cookTime: 0.5,
        priority: 20,
        station: "cookpot",
    },
    {
        id: "veggieomlet",
        name: "Breakfast Skillet",
        requirements: "Egg ≥ 1, Veggie ≥ 1, No Meat, No Dairy",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: 5,
        perishDays: 20,
        cookTime: 1,
        priority: 1,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "vegstinger",
        name: "Vegetable Stinger",
        requirements: "Asparagus / Tomato ×1, Veggie > 2, Frozen, No Meat, No Inedible, No Egg",
        foodType: "veggie",
        health: 3,
        hunger: 25,
        sanity: 33,
        perishDays: 15,
        cookTime: 0.5,
        priority: 15,
        station: "cookpot",
        potLevel: "low",
    },
    {
        id: "waffles",
        name: "Waffles",
        requirements: "Butter ×1, Berries ×1, Egg",
        foodType: "veggie",
        health: 60,
        hunger: 37.5,
        sanity: 5,
        perishDays: 6,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "high",
    },
    {
        id: "watermelonicle",
        name: "Melonsicle",
        requirements: "Watermelon ×1, Frozen, Twigs ×1, No Meat, No Veggie, No Egg",
        foodType: "veggie",
        health: 3,
        hunger: 12.5,
        sanity: 20,
        perishDays: 3,
        cookTime: 0.5,
        priority: 10,
        station: "cookpot",
        potLevel: "low",
        temperature: -40,
        temperatureDuration: 10,
    },
    {
        id: "wetgoop",
        name: "Wet Goop",
        requirements: "Anything (default)",
        foodType: "generic",
        health: 0,
        hunger: 0,
        sanity: 0,
        perishDays: 6,
        cookTime: 0.25,
        priority: -10,
        station: "cookpot",
    },
    // ============================================================
    // Warly-exclusive Portable Cookpot Recipes (from preparedfoods_warly.lua)
    // Sorted alphabetically by id
    // ============================================================
    {
        id: "bonesoup",
        name: "Bone Bouillon",
        requirements: "Bone Shards ×2, Onion ×1, Inedible < 3",
        foodType: "meat",
        health: 32,
        hunger: 150,
        sanity: 5,
        perishDays: 10,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
    },
    {
        id: "dragonchilisalad",
        name: "Hot Dragon Chili Salad",
        requirements: "Dragon Fruit ×1, Pepper ×1, No Meat, No Inedible, No Egg",
        foodType: "veggie",
        health: -3,
        hunger: 25,
        sanity: 10,
        perishDays: 15,
        cookTime: 0.75,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
        temperature: 40,
        temperatureDuration: 480,
        specialEffect: "heat_resistance",
    },
    {
        id: "freshfruitcrepes",
        name: "Fresh Fruit Crepes",
        requirements: "Fruit ≥ 1.5, Butter ×1, Honey ×1",
        foodType: "veggie",
        health: 60,
        hunger: 150,
        sanity: 15,
        perishDays: 10,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        potLevel: "high",
    },
    {
        id: "frogfishbowl",
        name: "Fish Cordon Bleu",
        requirements: "Frog Legs ×2, Fish ≥ 1, No Inedible",
        foodType: "meat",
        health: 20,
        hunger: 37.5,
        sanity: -10,
        perishDays: 8,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
        specialEffect: "moisture_immunity",
    },
    {
        id: "gazpacho",
        name: "Asparagazpacho",
        requirements: "Asparagus ×2, Frozen ≥ 2",
        foodType: "veggie",
        health: 3,
        hunger: 25,
        sanity: 10,
        perishDays: 15,
        cookTime: 0.5,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
        temperature: -40,
        temperatureDuration: 480,
        specialEffect: "cold_resistance",
    },
    {
        id: "glowberrymousse",
        name: "Glow Berry Mousse",
        requirements: "Glow Berry ×1 (or Lesser ×2), Fruit ≥ 2, No Meat, No Inedible",
        foodType: "veggie",
        health: 3,
        hunger: 37.5,
        sanity: 10,
        perishDays: 8,
        cookTime: 1,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
        specialEffect: "glow",
    },
    {
        id: "monstertartare",
        name: "Monster Tartare",
        requirements: "Monster ≥ 2, No Inedible",
        foodType: "meat",
        health: -20,
        hunger: 62.5,
        sanity: -20,
        perishDays: 10,
        cookTime: 0.5,
        priority: 30,
        station: "portablecookpot",
    },
    {
        id: "moqueca",
        name: "Moqueca",
        requirements: "Fish, Onion ×1, Tomato ×1, No Inedible",
        foodType: "meat",
        health: 60,
        hunger: 112.5,
        sanity: 33,
        perishDays: 8,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
    },
    {
        id: "nightmarepie",
        name: "Grim Galette",
        requirements: "Nightmare Fuel ×2, Potato ×1, Onion ×1",
        foodType: "veggie",
        health: 1,
        hunger: 25,
        sanity: 5,
        perishDays: 10,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        specialEffect: "swap_health_sanity",
    },
    {
        id: "potatosouffle",
        name: "Puffed Potato Souffl\u00e9",
        requirements: "Potato ×2, Egg, No Meat, No Inedible",
        foodType: "veggie",
        health: 20,
        hunger: 37.5,
        sanity: 15,
        perishDays: 10,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        potLevel: "low",
    },
    {
        id: "voltgoatjelly",
        name: "Volt Goat Chaud-Froid",
        requirements: "Volt Goat Horn ×1, Sweetener ≥ 2, No Meat",
        foodType: "goodies",
        health: 3,
        hunger: 37.5,
        sanity: 10,
        perishDays: 10,
        cookTime: 2,
        priority: 30,
        station: "portablecookpot",
        potLevel: "high",
        specialEffect: "electric_attack",
    },
    // ============================================================
    // Non-Food Cookpot Recipes (from preparednonfoods.lua)
    // ============================================================
    {
        id: "dustmeringue",
        name: "Amberosia",
        requirements: "Collected Dust ×1",
        foodType: "nonfood",
        health: 0,
        hunger: 12.5,
        sanity: 0,
        perishDays: null,
        cookTime: 2,
        priority: 100,
        station: "cookpot",
        cardIngredients: [["refined_dust", 1], ["twigs", 3]],
    },
    {
        id: "batnosehat",
        name: "Milkmade Hat",
        requirements: "Batnose ×1, Kelp ×1, Dairy ≥ 1",
        foodType: "nonfood",
        health: 0,
        hunger: 0,
        sanity: 0,
        perishDays: 15,
        cookTime: 2,
        priority: 55,
        station: "cookpot",
        specialEffect: "hunger_regen",
        cardIngredients: [["batnose", 1], ["kelp", 1], ["goatmilk", 1], ["milkywhites", 1]],
    },
    // ============================================================
    // Pearl's Tea Shop (펄 할머니의 진주네 찻집)
    // Source: prefabs/hermitcrabtea_defs.lua + prefabs/hermitcrabtea.lua + recipes.lua
    // - Brewed at hermitcrab_teashop. Each bottle has 10 sips (HERMITCRABTEA_USES); stats below are per sip.
    // - Pearl's house decoration score determines recipe level (1: <50, 2: 50-74, 3: ≥75) → fewer dried plants needed.
    //   Common: 8/6/4 dried plants per level. Rare (succulent / firenettles / tillweed / forgetmelots): 6/4/2.
    //   Below 25 deco score the tea shop becomes inaccessible.
    // ============================================================
    {
        id: "hermitcrabtea_petals",
        name: "Petal Tea",
        requirements: "Empty Bottle ×1, Dried Petals ×8",
        foodType: "goodies",
        health: 1,
        hunger: 0,
        sanity: 10,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        specialEffect: "tea_petals_buff",
        teashopLevels: [8, 6, 4],
        cardIngredients: [["messagebottleempty", 1], ["petals_dried", 8]],
    },
    {
        id: "hermitcrabtea_petals_evil",
        name: "Dark Petal Tea",
        requirements: "Empty Bottle ×1, Dried Dark Petals ×8",
        foodType: "goodies",
        health: 1,
        hunger: 0,
        sanity: -15,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        specialEffect: "tea_petals_evil_buff",
        teashopLevels: [8, 6, 4],
        cardIngredients: [["messagebottleempty", 1], ["petals_evil_dried", 8]],
    },
    {
        id: "hermitcrabtea_foliage",
        name: "Foliage Tea",
        requirements: "Empty Bottle ×1, Dried Foliage ×8",
        foodType: "goodies",
        health: 1,
        hunger: 0,
        sanity: 5,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        specialEffect: "tea_foliage_buff",
        teashopLevels: [8, 6, 4],
        cardIngredients: [["messagebottleempty", 1], ["foliage_dried", 8]],
    },
    {
        id: "hermitcrabtea_succulent_picked",
        name: "Succulent Tea",
        requirements: "Empty Bottle ×1, Dried Succulent ×6",
        foodType: "goodies",
        health: 8,
        hunger: 0,
        sanity: 5,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        temperature: -40,
        temperatureDuration: 120,
        teashopLevels: [6, 4, 2],
        cardIngredients: [["messagebottleempty", 1], ["succulent_picked_dried", 6]],
    },
    {
        id: "hermitcrabtea_firenettles",
        name: "Fire Nettle Tea",
        requirements: "Empty Bottle ×1, Dried Fire Nettles ×6",
        foodType: "goodies",
        health: 1,
        hunger: 0,
        sanity: 5,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        temperature: 40,
        temperatureDuration: 120,
        teashopLevels: [6, 4, 2],
        cardIngredients: [["messagebottleempty", 1], ["firenettles_dried", 6]],
    },
    {
        id: "hermitcrabtea_tillweed",
        name: "Tillweed Tea",
        requirements: "Empty Bottle ×1, Dried Tillweed ×6",
        foodType: "goodies",
        health: 20,
        hunger: 0,
        sanity: 5,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        specialEffect: "tea_tillweed_buff",
        teashopLevels: [6, 4, 2],
        cardIngredients: [["messagebottleempty", 1], ["tillweed_dried", 6]],
    },
    {
        id: "hermitcrabtea_moon_tree_blossom",
        name: "Lune Tree Blossom Tea",
        requirements: "Empty Bottle ×1, Dried Moon Tree Blossom ×8",
        foodType: "goodies",
        health: 1,
        hunger: 0,
        sanity: 10,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        specialEffect: "tea_moon_tree_blossom_buff",
        teashopLevels: [8, 6, 4],
        cardIngredients: [["messagebottleempty", 1], ["moon_tree_blossom_dried", 8]],
    },
    {
        id: "hermitcrabtea_forgetmelots",
        name: "Forget-Me-Lots Tea",
        requirements: "Empty Bottle ×1, Dried Forget-Me-Lots ×6",
        foodType: "goodies",
        health: 1,
        hunger: 0,
        sanity: 20,
        perishDays: null,
        cookTime: 0,
        priority: 0,
        station: "teashop",
        specialEffect: "tea_forgetmelots_buff",
        teashopLevels: [6, 4, 2],
        cardIngredients: [["messagebottleempty", 1], ["forgetmelots_dried", 6]],
    },
    // ============================================================
    // Campfire / Roasted (구이·조리)
    // Source: meats.lua, veggies.lua, mushrooms.lua, etc.
    // ============================================================
    { id: "cookedmeat", name: "Cooked Meat", requirements: "Meat ×1", foodType: "meat", health: 3, hunger: 25, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "cookedsmallmeat", name: "Cooked Small Meat", requirements: "Small Meat ×1", foodType: "meat", health: 1, hunger: 12.5, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "cookedmonstermeat", name: "Cooked Monster Meat", requirements: "Monster Meat ×1", foodType: "meat", health: -3, hunger: 18.75, sanity: -10, perishDays: 15, cookTime: 1, priority: 0, station: "campfire" },
    { id: "drumstick_cooked", name: "Fried Drumstick", requirements: "Drumstick ×1", foodType: "meat", health: 1, hunger: 12.5, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "batwing_cooked", name: "Cooked Batilisk Wing", requirements: "Batilisk Wing ×1", foodType: "meat", health: 8, hunger: 18.75, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "fishmeat_cooked", name: "Cooked Fish", requirements: "Fish ×1", foodType: "meat", health: 8, hunger: 25, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "fishmeat_small_cooked", name: "Cooked Small Fish", requirements: "Small Fish ×1", foodType: "meat", health: 1, hunger: 12.5, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "froglegs_cooked", name: "Cooked Frog Legs", requirements: "Frog Legs ×1", foodType: "meat", health: 1, hunger: 12.5, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "eel_cooked", name: "Cooked Eel", requirements: "Eel ×1", foodType: "meat", health: 8, hunger: 12.5, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "barnacle_cooked", name: "Cooked Barnacle", requirements: "Barnacle ×1", foodType: "meat", health: 1, hunger: 12.5, sanity: 0, perishDays: 15, cookTime: 1, priority: 0, station: "campfire" },
    { id: "plantmeat_cooked", name: "Cooked Leafy Meat", requirements: "Leafy Meat ×1", foodType: "meat", health: 1, hunger: 18.75, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "bird_egg_cooked", name: "Cooked Egg", requirements: "Egg ×1", foodType: "meat", health: 0, hunger: 12.5, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "carrot_cooked", name: "Roasted Carrot", requirements: "Carrot ×1", foodType: "veggie", health: 3, hunger: 12.5, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "corn_cooked", name: "Popcorn", requirements: "Corn ×1", foodType: "veggie", health: 3, hunger: 12.5, sanity: 0, perishDays: 15, cookTime: 1, priority: 0, station: "campfire" },
    { id: "pumpkin_cooked", name: "Hot Pumpkin", requirements: "Pumpkin ×1", foodType: "veggie", health: 8, hunger: 37.5, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "eggplant_cooked", name: "Braised Eggplant", requirements: "Eggplant ×1", foodType: "veggie", health: 20, hunger: 25, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "pomegranate_cooked", name: "Sliced Pomegranate", requirements: "Pomegranate ×1", foodType: "veggie", health: 20, hunger: 12.5, sanity: 0, perishDays: 3, cookTime: 1, priority: 0, station: "campfire" },
    { id: "dragonfruit_cooked", name: "Prepared Dragon Fruit", requirements: "Dragon Fruit ×1", foodType: "veggie", health: 20, hunger: 12.5, sanity: 0, perishDays: 3, cookTime: 1, priority: 0, station: "campfire" },
    { id: "cactus_meat_cooked", name: "Cooked Cactus Flesh", requirements: "Cactus Flesh ×1", foodType: "veggie", health: 1, hunger: 12.5, sanity: 15, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "potato_cooked", name: "Roasted Potato", requirements: "Potato ×1", foodType: "veggie", health: 20, hunger: 25, sanity: 0, perishDays: 6, cookTime: 1, priority: 0, station: "campfire" },
    { id: "asparagus_cooked", name: "Cooked Asparagus", requirements: "Asparagus ×1", foodType: "veggie", health: 3, hunger: 25, sanity: 0, perishDays: 3, cookTime: 1, priority: 0, station: "campfire" },
    { id: "tomato_cooked", name: "Roasted Tomato", requirements: "Tomato ×1", foodType: "veggie", health: 20, hunger: 12.5, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "onion_cooked", name: "Roasted Onion", requirements: "Onion ×1", foodType: "veggie", health: 1, hunger: 9.375, sanity: -5, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "garlic_cooked", name: "Roasted Garlic", requirements: "Garlic ×1", foodType: "veggie", health: 1, hunger: 9.375, sanity: -5, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "pepper_cooked", name: "Roasted Pepper", requirements: "Pepper ×1", foodType: "veggie", health: -3, hunger: 9.375, sanity: -10, perishDays: 15, cookTime: 1, priority: 0, station: "campfire" },
    { id: "red_cap_cooked", name: "Cooked Red Cap", requirements: "Red Cap ×1", foodType: "veggie", health: 1, hunger: 0, sanity: -10, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "green_cap_cooked", name: "Cooked Green Cap", requirements: "Green Cap ×1", foodType: "veggie", health: -1, hunger: 0, sanity: 15, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "blue_cap_cooked", name: "Cooked Blue Cap", requirements: "Blue Cap ×1", foodType: "veggie", health: -3, hunger: 0, sanity: 10, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "moon_cap_cooked", name: "Cooked Moon Shroom", requirements: "Moon Shroom ×1", foodType: "veggie", health: 0, hunger: -12.5, sanity: -10, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "berries_cooked", name: "Roasted Berries", requirements: "Berries ×1", foodType: "veggie", health: 1, hunger: 12.5, sanity: 0, perishDays: 3, cookTime: 1, priority: 0, station: "campfire" },
    { id: "seeds_cooked", name: "Toasted Seeds", requirements: "Seeds ×1", foodType: "seeds", health: 1, hunger: 4.6875, sanity: 0, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    { id: "kelp_cooked", name: "Dried Kelp Fronds", requirements: "Kelp Fronds ×1", foodType: "veggie", health: 0, hunger: 9.375, sanity: -5, perishDays: 10, cookTime: 1, priority: 0, station: "campfire" },
    // ============================================================
    // Drying Rack (건조대)
    // Source: meats.lua, dryable component
    // ============================================================
    { id: "meat_dried", name: "Jerky", requirements: "Meat ×1", foodType: "meat", health: 20, hunger: 25, sanity: 15, perishDays: 20, cookTime: 2, priority: 0, station: "dryingrack" },
    { id: "smallmeat_dried", name: "Small Jerky", requirements: "Small Meat / Drumstick / Batilisk Wing / Frog Legs ×1", foodType: "meat", health: 8, hunger: 12.5, sanity: 10, perishDays: 20, cookTime: 1, priority: 0, station: "dryingrack" },
    { id: "monstermeat_dried", name: "Monster Jerky", requirements: "Monster Meat ×1", foodType: "meat", health: -3, hunger: 18.75, sanity: -5, perishDays: 20, cookTime: 1, priority: 0, station: "dryingrack" },
    { id: "fishmeat_dried", name: "Fish Morsel", requirements: "Fish ×1", foodType: "meat", health: 30, hunger: 25, sanity: 15, perishDays: 15, cookTime: 1, priority: 0, station: "dryingrack" },
    { id: "fishmeat_small_dried", name: "Small Fish Morsel", requirements: "Small Fish / Eel ×1", foodType: "meat", health: 15, hunger: 12.5, sanity: 20, perishDays: 15, cookTime: 0.5, priority: 0, station: "dryingrack" },
    { id: "kelp_dried", name: "Dried Kelp Fronds", requirements: "Kelp Fronds ×1", foodType: "veggie", health: 1, hunger: 9.375, sanity: 10, perishDays: 20, cookTime: 0.25, priority: 0, station: "dryingrack" },
];
};
modules["@/data/cookpot-ingredients"]=(module,exports,require)=>{"use strict";
// ---------------------------------------------------------------------------
// Crock Pot Simulator — Ingredient Data
// Extracted from DST cooking.lua
// ---------------------------------------------------------------------------
Object.defineProperty(exports, "__esModule", { value: true });
exports.cookpotIngredients = void 0;
exports.getIngredientById = getIngredientById;
exports.ingredientImage = ingredientImage;
// ---------------------------------------------------------------------------
// Base ingredients (~70)
// ---------------------------------------------------------------------------
const baseIngredients = [
    // === Fruits ===
    { id: "pomegranate", name: "Pomegranate", nameKo: "석류", tags: { fruit: 1 }, category: "fruits", cookable: true },
    { id: "dragonfruit", name: "Dragon Fruit", nameKo: "용과", tags: { fruit: 1 }, category: "fruits", cookable: true },
    { id: "cave_banana", name: "Cave Banana", nameKo: "바나나", tags: { fruit: 1 }, category: "fruits", cookable: true },
    { id: "wormlight", name: "Glow Berry", nameKo: "발광 베리", tags: { fruit: 1 }, category: "fruits" },
    { id: "wormlight_lesser", name: "Lesser Glow Berry", nameKo: "작은 발광 베리", tags: { fruit: 0.5 }, category: "fruits" },
    { id: "berries", name: "Berries", nameKo: "베리", tags: { fruit: 0.5 }, category: "fruits", cookable: true },
    { id: "berries_juicy", name: "Juicy Berries", nameKo: "즙 많은 베리", tags: { fruit: 0.5 }, category: "fruits", cookable: true },
    { id: "fig", name: "Fig", nameKo: "무화과", tags: { fruit: 0.5 }, category: "fruits", cookable: true },
    { id: "durian", name: "Durian", nameKo: "두리안", tags: { fruit: 1, monster: 1 }, category: "fruits", cookable: true },
    { id: "watermelon", name: "Watermelon", nameKo: "수박", tags: { fruit: 1 }, category: "fruits", cookable: true },
    { id: "ancientfruit_nightvision", name: "Nightberry", nameKo: "밤베리", tags: { fruit: 1 }, category: "fruits", cookable: true },
    // === Veggies ===
    { id: "carrot", name: "Carrot", nameKo: "당근", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "corn", name: "Corn", nameKo: "옥수수", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "pumpkin", name: "Pumpkin", nameKo: "호박", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "eggplant", name: "Eggplant", nameKo: "가지", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "cutlichen", name: "Cut Lichen", nameKo: "이끼", tags: { veggie: 1 }, category: "veggies" },
    { id: "asparagus", name: "Asparagus", nameKo: "아스파라거스", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "onion", name: "Onion", nameKo: "양파", tags: { veggie: 1 }, category: "veggies", image: "quagmire_onion.png", cookable: true, cookedImage: "quagmire_onion_cooked.png" },
    { id: "garlic", name: "Garlic", nameKo: "마늘", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "tomato", name: "Tomato", nameKo: "토마토란", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "potato", name: "Potato", nameKo: "감자", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "pepper", name: "Pepper", nameKo: "고추", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "red_cap", name: "Red Cap", nameKo: "빨간 버섯", tags: { veggie: 0.5 }, category: "veggies", cookable: true },
    { id: "green_cap", name: "Green Cap", nameKo: "녹색 버섯", tags: { veggie: 0.5 }, category: "veggies", cookable: true },
    { id: "blue_cap", name: "Blue Cap", nameKo: "파란 버섯", tags: { veggie: 0.5 }, category: "veggies", cookable: true },
    { id: "moon_cap", name: "Moon Shroom", nameKo: "달버섯", tags: { veggie: 0.5 }, category: "veggies", cookable: true },
    { id: "kelp", name: "Kelp Fronds", nameKo: "다시마 잎", tags: { veggie: 0.5 }, category: "veggies", cookable: true, dryable: true },
    { id: "mandrake", name: "Mandrake", nameKo: "맨드레이크", tags: { veggie: 1, magic: 1 }, category: "veggies", cookable: true, cookedImage: "cookedmandrake.png" },
    { id: "cactus_meat", name: "Cactus Flesh", nameKo: "선인장 과육", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "rock_avocado_fruit_ripe", name: "Ripe Stone Fruit", nameKo: "익은 아보카돌", tags: { veggie: 1 }, category: "veggies", cookable: true },
    { id: "cactus_flower", name: "Cactus Flower", nameKo: "선인장 꽃", tags: { veggie: 0.5 }, category: "veggies" },
    // === Meats ===
    { id: "meat", name: "Meat", nameKo: "고기", tags: { meat: 1 }, category: "meats", dryable: true, cookable: true, cookedImage: "cookedmeat.png" },
    { id: "monstermeat", name: "Monster Meat", nameKo: "괴물고기", tags: { meat: 1, monster: 1 }, category: "meats", dryable: true, cookable: true, cookedImage: "cookedmonstermeat.png" },
    { id: "froglegs", name: "Frog Legs", nameKo: "개구리 다리", tags: { meat: 0.5 }, category: "meats", cookable: true },
    { id: "drumstick", name: "Drumstick", nameKo: "닭다리", tags: { meat: 0.5 }, category: "meats", cookable: true },
    { id: "batwing", name: "Batilisk Wing", nameKo: "바틸리스크 날개", tags: { meat: 0.5 }, category: "meats", cookable: true },
    { id: "smallmeat", name: "Morsel", nameKo: "고깃조각", tags: { meat: 0.5 }, category: "meats", dryable: true, cookable: true, cookedImage: "cookedsmallmeat.png" },
    { id: "batnose", name: "Batnose", nameKo: "벌거숭이 콧구멍", tags: { meat: 0.5 }, category: "meats", cookable: true },
    { id: "mole", name: "Naked Mole Bat", nameKo: "두더지렁이", tags: { meat: 0.5 }, category: "meats" },
    { id: "trunk_summer", name: "Koalefant Trunk", nameKo: "코알라판트 코", tags: { meat: 1 }, category: "meats" },
    { id: "trunk_winter", name: "Winter Koalefant Trunk", nameKo: "겨울 코알라판트 코", tags: { meat: 1 }, category: "meats" },
    { id: "trunk_cooked", name: "Cooked Koalefant Trunk", nameKo: "코알라판트 코 스테이크", tags: { meat: 1 }, category: "meats" },
    { id: "plantmeat", name: "Leafy Meat", nameKo: "풀고기", tags: { meat: 1 }, category: "meats" },
    { id: "plantmeat_cooked", name: "Cooked Leafy Meat", nameKo: "구운 풀고기", tags: { meat: 1 }, category: "meats" },
    // === Fish ===
    { id: "eel", name: "Eel", nameKo: "장어", tags: { fish: 1, meat: 0.5 }, category: "fish", cookable: true },
    { id: "fish", name: "Fish", nameKo: "생선", tags: { fish: 1, meat: 1 }, category: "fish", cookable: true },
    { id: "pondeel", name: "Pond Eel", nameKo: "산장어", tags: { fish: 1, meat: 0.5 }, category: "fish", cookable: true },
    { id: "pondfish", name: "Pond Fish", nameKo: "민물고기", tags: { fish: 0.5, meat: 0.5 }, category: "fish" },
    { id: "fishmeat_small", name: "Small Fish Morsel", nameKo: "생선 조각", tags: { fish: 0.5, meat: 0.5 }, category: "fish", cookable: true, dryable: true },
    { id: "fishmeat", name: "Fish Morsel", nameKo: "날생선", tags: { fish: 1, meat: 1 }, category: "fish", cookable: true, dryable: true },
    { id: "wobster_sheller_land", name: "Wobster", nameKo: "왑스터", tags: { fish: 1, meat: 1 }, category: "fish" },
    { id: "barnacle", name: "Barnacle", nameKo: "거북순", tags: { fish: 0.25, meat: 0.25 }, category: "fish" },
    { id: "barnacle_cooked", name: "Cooked Barnacle", nameKo: "거북순 구이", tags: { fish: 0.25, meat: 0.25 }, category: "fish" },
    { id: "oceanfish_small_5_inv", name: "Corn Cod", nameKo: "강냉이복어", tags: { fish: 0.5, meat: 0.5 }, category: "fish" },
    { id: "oceanfish_medium_5_inv", name: "Corn Cod", nameKo: "옥수수대구", tags: { fish: 1, meat: 1 }, category: "fish" },
    // === Eggs ===
    { id: "bird_egg", name: "Egg", nameKo: "알", tags: { egg: 1 }, category: "eggs", cookable: true },
    { id: "tallbirdegg", name: "Tallbird Egg", nameKo: "키다리새 알", tags: { egg: 4 }, category: "eggs", cookable: true },
    // === Sweeteners ===
    { id: "honey", name: "Honey", nameKo: "꿀", tags: { sweetener: 1 }, category: "sweeteners" },
    { id: "honeycomb", name: "Honeycomb", nameKo: "벌집", tags: { sweetener: 1 }, category: "sweeteners" },
    { id: "royal_jelly", name: "Royal Jelly", nameKo: "로열 젤리", tags: { sweetener: 3 }, category: "sweeteners" },
    // === Misc ===
    { id: "butterflywings", name: "Butterfly Wings", nameKo: "나비 날개", tags: { decoration: 2 }, category: "misc" },
    { id: "moonbutterflywings", name: "Moon Moth Wings", nameKo: "달 나방 날개", tags: { decoration: 2 }, category: "misc" },
    { id: "butter", name: "Butter", nameKo: "버터", tags: { fat: 1, dairy: 1 }, category: "misc" },
    { id: "twigs", name: "Twigs", nameKo: "잔가지", tags: { inedible: 1 }, category: "misc" },
    { id: "lightninggoathorn", name: "Volt Goat Horn", nameKo: "번개 염소의 뿔", tags: { inedible: 1 }, category: "misc" },
    { id: "ice", name: "Ice", nameKo: "얼음", tags: { frozen: 1 }, category: "misc" },
    { id: "acorn", name: "Birchnut", nameKo: "버치넛", tags: { seed: 1 }, category: "misc" },
    { id: "acorn_cooked", name: "Roasted Birchnut", nameKo: "구운 버치넛", tags: { seed: 1 }, category: "misc" },
    { id: "goatmilk", name: "Electric Milk", nameKo: "전기 우유", tags: { dairy: 1 }, category: "misc" },
    { id: "milkywhites", name: "Milky Whites", nameKo: "우유빛 흰자위", tags: { dairy: 1 }, category: "misc" },
    { id: "nightmarefuel", name: "Nightmare Fuel", nameKo: "악몽 연료", tags: { inedible: 1, magic: 1 }, category: "misc" },
    { id: "boneshard", name: "Bone Shards", nameKo: "뼛조각", tags: { inedible: 1 }, category: "misc" },
    { id: "refined_dust", name: "Collected Dust", nameKo: "먼지 덩어리", tags: { decoration: 2 }, category: "misc" },
    // dryable 플래그를 켜지 말 것 — 말린 형태는 아래 "Dried-only ingredients"에 명시 등록됨 (중복 방지, #69)
    { id: "forgetmelots", name: "Forget-Me-Lots", nameKo: "건망초", tags: { decoration: 1 }, category: "misc" },
    // Dried-only ingredients (raw forms are NOT cooking ingredients in the game)
    { id: "petals_dried", name: "Dried Petals", nameKo: "말린 꽃잎", tags: { decoration: 1, dried: 1 }, category: "misc" },
    { id: "petals_evil_dried", name: "Dried Dark Petals", nameKo: "말린 어둠의 꽃잎", tags: { decoration: 1, magic: 0.5, dried: 1 }, category: "misc" },
    { id: "foliage_dried", name: "Dried Foliage", nameKo: "말린 고사리잎", tags: { decoration: 1, dried: 1 }, category: "misc" },
    { id: "succulent_picked_dried", name: "Dried Succulent", nameKo: "말린 다육식물", tags: { decoration: 1, dried: 1 }, category: "misc" },
    { id: "firenettles_dried", name: "Dried Fire Nettles", nameKo: "말린 불쐐기 잎", tags: { decoration: 1, dried: 1 }, category: "misc" },
    { id: "tillweed_dried", name: "Dried Tillweed", nameKo: "말린 뒤엎시라", tags: { decoration: 1, dried: 1 }, category: "misc" },
    { id: "moon_tree_blossom_dried", name: "Dried Moon Tree Blossom", nameKo: "말린 달빛나무 꽃", tags: { decoration: 1, dried: 1 }, category: "misc" },
    { id: "forgetmelots_dried", name: "Dried Forget-Me-Lots", nameKo: "말린 건망초", tags: { decoration: 1, dried: 1 }, category: "misc" },
    // Pearl's Tea Shop bottle — not a cookpot ingredient, but listed so requirements icons resolve.
    { id: "messagebottleempty", name: "Empty Bottle", nameKo: "빈 병", tags: {}, category: "misc" },
];
// ---------------------------------------------------------------------------
// Auto-generate cooked / dried variants
// ---------------------------------------------------------------------------
// Korean name overrides for auto-generated cooked/dried variants (from ko.po)
const cookedNameKoMap = {
    pomegranate_cooked: "가른 석류",
    dragonfruit_cooked: "손질한 용과",
    fig_cooked: "익힌 무화과",
    durian_cooked: "냄새 독한 두리안",
    ancientfruit_nightvision_cooked: "요리된 밤베리",
    corn_cooked: "팝콘",
    pumpkin_cooked: "익힌 호박",
    eggplant_cooked: "튀겨 조린 가지",
    rock_avocado_fruit_ripe_cooked: "구운 아보카돌",
    froglegs_cooked: "개구리 뒷다리 구이",
    drumstick_cooked: "닭다리 구이",
    batwing_cooked: "바틸리스크 날개 구이",
    batnose_cooked: "바싹 구운 콧구멍",
    bird_egg_cooked: "알 부침",
    tallbirdegg_cooked: "키다리새 알 부침",
    fish_cooked: "생선 구이",
    fishmeat_cooked: "생선 스테이크",
    fishmeat_small_cooked: "구운 생선 조각",
    kelp_cooked: "익힌 다시마 잎",
    mandrake_cooked: "맨드레이크 구이",
};
const driedNameKoMap = {
    meat_dried: "육포",
    monstermeat_dried: "괴물 육포",
    smallmeat_dried: "작은 육포",
    fishmeat_dried: "어포",
    fishmeat_small_dried: "작은 어포",
};
// Images that do NOT exist for cooked variants — use base image
const missingCookedImages = new Set([
    "pondeel_cooked",
]);
function generateVariants(bases) {
    const variants = [];
    for (const base of bases) {
        if (base.cookable) {
            const cookedId = `${base.id}_cooked`;
            let cookedImg;
            if (base.cookedImage) {
                cookedImg = base.cookedImage;
            }
            else if (missingCookedImages.has(cookedId)) {
                cookedImg = base.image ?? `${base.id}.png`;
            }
            variants.push({
                id: cookedId,
                name: `Cooked ${base.name}`,
                nameKo: cookedNameKoMap[cookedId] ?? (base.nameKo ? `구운 ${base.nameKo}` : undefined),
                tags: { ...base.tags, precook: 1 },
                category: base.category,
                image: cookedImg,
            });
        }
        if (base.dryable) {
            const driedId = `${base.id}_dried`;
            variants.push({
                id: driedId,
                name: `Dried ${base.name}`,
                nameKo: driedNameKoMap[driedId] ?? (base.nameKo ? `말린 ${base.nameKo}` : undefined),
                tags: { ...base.tags, dried: 1 },
                category: base.category,
            });
        }
    }
    return variants;
}
const variants = generateVariants(baseIngredients);
// ---------------------------------------------------------------------------
// Export: all ingredients (base + variants)
// ---------------------------------------------------------------------------
// 같은 id가 base와 자동 생성 variant 양쪽에 들어가면 재료 목록·즐겨찾기에 중복 표시된다 (#69).
// 첫 등장만 남기고, 개발 중에는 어느 id가 겹쳤는지 경고로 알린다.
function dedupeById(list) {
    const seen = new Set();
    const dupes = [];
    const unique = list.filter((ing) => {
        if (seen.has(ing.id)) {
            dupes.push(ing.id);
            return false;
        }
        seen.add(ing.id);
        return true;
    });
    if (dupes.length > 0 && process.env.NODE_ENV !== "production") {
        console.warn(`[cookpot-ingredients] duplicate ingredient id(s) dropped: ${dupes.join(", ")}`);
    }
    return unique;
}
exports.cookpotIngredients = dedupeById([
    ...baseIngredients,
    ...variants,
]);
/** Lookup by id */
const ingredientMap = new Map(exports.cookpotIngredients.map((i) => [i.id, i]));
function getIngredientById(id) {
    return ingredientMap.get(id);
}
/** Get image filename for an ingredient */
function ingredientImage(ing) {
    return ing.image ?? `${ing.id}.png`;
}
};
modules["@/data/cookpot-reachable"]=(module,exports,require)=>{"use strict";
// ---------------------------------------------------------------------------
// AUTO-GENERATED by scripts/generate-cookpot-reachable.mts — DO NOT EDIT.
// 재료 1개만 넣었을 때 "아직 될 수 있는 요리"(#137) — 화면 순서대로 recipeIds 인덱스(base36 두 글자씩).
// Re-run: node --import ./scripts/ts-import-hooks.mjs ./scripts/generate-cookpot-reachable.mts
// recipeTests·recipes.ts·cookpot-ingredients.ts 변경 시 재생성. --check 로 대조.
// ---------------------------------------------------------------------------
Object.defineProperty(exports, "__esModule", { value: true });
exports.cookpotReachableSingle = void 0;
exports.cookpotReachableSingle = {
    /** 생성 시점의 cookingRecipes id 순서 — 런타임 목록과 다르면 엔진이 이 표를 무시한다 */
    recipeIds: ["asparagussoup", "baconeggs", "bananajuice", "bananapop", "barnaclinguine", "barnaclepita", "barnaclesushi", "barnaclestuffedfishhead", "beefalofeed", "beefalotreat", "bonestew", "bunnystew", "butterflymuffin", "californiaroll", "ceviche", "dragonpie", "figatoni", "figkabab", "fishsticks", "fishtacos", "flowersalad", "frogglebunwich", "frognewton", "frozenbananadaiquiri", "fruitmedley", "guacamole", "honeyham", "honeynuggets", "hotchili", "icecream", "jammypreserves", "jellybean", "justeggs", "kabobs", "koalefig_trunk", "leafloaf", "leafymeatburger", "leafymeatsouffle", "lobsterbisque", "lobsterdinner", "mandrakesoup", "mashedpotatoes", "meatballs", "meatysalad", "monsterlasagna", "pepperpopper", "perogies", "potatotornado", "powcake", "pumpkincookie", "ratatouille", "salsa", "seafoodgumbo", "shroomcake", "shroombait", "stuffedeggplant", "surfnturf", "sweettea", "taffy", "talleggs", "trailmix", "turkeydinner", "unagi", "veggieomlet", "vegstinger", "waffles", "watermelonicle", "wetgoop", "bonesoup", "dragonchilisalad", "freshfruitcrepes", "frogfishbowl", "gazpacho", "glowberrymousse", "monstertartare", "moqueca", "nightmarepie", "potatosouffle", "voltgoatjelly", "dustmeringue", "batnosehat", "hermitcrabtea_petals", "hermitcrabtea_petals_evil", "hermitcrabtea_foliage", "hermitcrabtea_succulent_picked", "hermitcrabtea_firenettles", "hermitcrabtea_tillweed", "hermitcrabtea_moon_tree_blossom", "hermitcrabtea_forgetmelots", "cookedmeat", "cookedsmallmeat", "cookedmonstermeat", "drumstick_cooked", "batwing_cooked", "fishmeat_cooked", "fishmeat_small_cooked", "froglegs_cooked", "eel_cooked", "barnacle_cooked", "plantmeat_cooked", "bird_egg_cooked", "carrot_cooked", "corn_cooked", "pumpkin_cooked", "eggplant_cooked", "pomegranate_cooked", "dragonfruit_cooked", "cactus_meat_cooked", "potato_cooked", "asparagus_cooked", "tomato_cooked", "onion_cooked", "garlic_cooked", "pepper_cooked", "red_cap_cooked", "green_cap_cooked", "blue_cap_cooked", "moon_cap_cooked", "berries_cooked", "seeds_cooked", "kelp_cooked", "meat_dried", "smallmeat_dried", "monstermeat_dried", "fishmeat_dried", "fishmeat_small_dried", "kelp_dried"],
    cookpot: {
        "pomegranate": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "dragonfruit": "160f0j270514191j0l0v1r0c1a0w0r1n07180x0i1q001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t150t1c1l1128031i1u",
        "cave_banana": "161e0j270514191j0f0l0u0v020w1r080c1a0n0r1n07180x0i1q001k0o010g0y1m0a0m0z1f1o1g1b0q121310030d0e1p0h1d0b061t09150t1c11281i",
        "wormlight": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "wormlight_lesser": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y1m0a0m0z0o1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "berries": "161e0j270u0514191j0f0l0v080w1r0c1a0r1n07180x0i1q001k1o010g0y1m0a1t0m0z0o1f021g1b0n0q1213100d0e1p0h1d0b0609150t1c1l1128031i1u",
        "berries_juicy": "161e0j270u0514191j0f0l0v080w1r0c1a0r1n07180x0i1q001k1o010g0y1m0a1t0m0z0o1f021g1b0n0q1213100d0e1p0h1d0b0609150t1c1l1128031i1u",
        "fig": "161e0g0y0j0m0u2705190l0f0w0v08141r0c1a1j0r1n07180h1q1k0i010x1m0z0o1o021g0a0n1213101b0q0d0e1p1d0b061t090t1l111c28031i1u",
        "durian": "161e180j270514190u0f1j0l0w1r0c1m1a1n0r070i1q0x000o1k010g0y0m0z1o1f0a1d1g1b0n1213100q0d0e1p0h0b061t150t1c1128031i1u",
        "watermelon": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1u1p0h1d0b061t09150t1c1l1128031i",
        "ancientfruit_nightvision": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "carrot": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "corn": "0j161e0s051j1r0l271n14190f0c0v1a08000g07180x0r1q0i0k1k0y171m100m0z1f020a1g0w0p1b0n1s121c13040q0d0e1p0h1d061t090b151128031i",
        "pumpkin": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q1d0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h061t0b09151c1128031i",
        "eggplant": "1j160s0j050l1a1r271n14190f0c0v1e000g0r07180x1q0i0k1k080y171m100a0m0z1f021g0p0w1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "cutlichen": "161e1q0j0s051j0l1r1a271n19140f0c0v08000g0r070x180k0i1k0y171m100a0m0z1f020w0p1b0n1s0q1213040d0e1g1p0h1d061t0b09151c1128031i",
        "asparagus": "16001e0s0j050l1a271j1n1r14190v080f0c0g0r07180x1q0i0k1k0y171s1m100a0m0z1f0w021g0p1b0n0q1213040d0e1p0h1d061t0b09151c1128031i",
        "onion": "161e0j0s051j0l1a1r271n1419100f0c0v081f0g000r07180x1q0i0k1k0y1m0a0m0z0w021g0p1b0n0q1213041s0d0e1p0h1d061t0b09151c1128031i",
        "garlic": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q0i0k1k0y171m100a0m0z1f0w15021g0p1b0n1s0q1213040d0e1p0h1d061t0b091c1128031i",
        "tomato": "161e0s0j051j0l1a1r271n14190f0c0v081f0g000r07180x1q0i0k1k0y171s1m100a0m0z0w021g0p1b0n0q1213040d0e1p0h1d061t0b09151c1128031i",
        "potato": "161e0s0j051j0l1a1r271n14190f0v0c000g081b0r07180x1q0i0k1k0y171m100a0m0z151f0w021g0p0n1s0q1213040d0e1p0h1d061t0b091c1128031i",
        "pepper": "191e051r27160f0c1j0s08000g1n140j0v070x1q0l0i0k181k0y171m100a1a0z1f0w021b0n1g1s0q1213040d0e0h1d061p1t0m090p151c1128031i",
        "red_cap": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031h1i",
        "green_cap": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031h1i",
        "blue_cap": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031h1i",
        "moon_cap": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q121i131s0d0e1p0h1d061t0b09151c1128031h",
        "kelp": "161e1q0j050s1j0l1a2719140f1r0c0v081n000d0r070x180w0g0i0k1k060y1m0a0m0z1f28020p1b0n100q12131s0e1g1p0h1d1t0b09151c11031i",
        "mandrake": "140s0j05271n190v000g07181q0i0k1k0y171m100z1f1g0p1b1s1213040d0e1p0h1d061t151c1128031i",
        "cactus_meat": "161e0s0j051j0l1a1r271n14190f0c0v080p000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "rock_avocado_fruit_ripe": "161e0s0j051j0l1a1r271n14190f0c0v080p000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "cactus_flower": "161e0k0j050s1a0l1j2714190f1r0v080c1n000r07180x0w1q0i0g1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031i",
        "meat": "160s0j0a1a191k2705140v0l010x0r1j1n07180w0q0i1q0y0m0z0h0p1210130d1p0e1d061t1c11281i",
        "monstermeat": "16180s0j1a191k270a0514010l0x0r1j1n070w0i1q0q0y0m0z1d0h0p121i10130d1p0e061t1c1128",
        "froglegs": "0l160j190m1a0s2705140v0r1j0x1k0w011n070a180i1q0y0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "drumstick": "160j191a0s2705140l0v0r1j0x1k0w011n070a1p180i1q0y0m0q0z0p1213100b1g0h0d0e1d061t1c11281i",
        "batwing": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "smallmeat": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "batnose": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z280p1213100b1g0h0d1p0e1d061t1c111i",
        "mole": "160j190s1a0p2705140v0l0r0x1j1k0w011n070a180i1q0y0m0q0z1213100b1g0h0d1p0e1d061t1c11281i",
        "trunk_summer": "160s0y0j0a1a191k2705140v0l0x010r1j1n07180q0w0i1q0z0p1210130d1p0e1d061t1c11281i",
        "trunk_winter": "160s0y0j0a1a191k2705140v0l0x010r1j1n07180q0w0i1q0z0p1210130d1p0e1d061t1c11281i",
        "trunk_cooked": "160s0y0j0a1a191k2705140v0l0x010r1j1n07180q0w0i1q0z0p1210130d1p0e1d061t1c11281i",
        "plantmeat": "160s0z0j1a0a191k270510140v0l010x0r1j171n070w180q0i1q0y0m110h0p12130d1p0e1d061t1c281i",
        "plantmeat_cooked": "160s0z0j1a0a191k270510140v0l010x0r1j171n070w180q0i1q0y0m110h0p12130d1p0e1d061t1c281i",
        "eel": "161q0j07191k1a0s27141g0i0v0l0r1j0w011n180e0a0y0d0m0z0q0p1210130b0h1p1d061t1c11281i",
        "fish": "161k0j0s071a1927140i0a0v0l010r1j1n1g0w180q1q0e0y0d0m0z0h0p1210131p1d061t1c11281i",
        "pondeel": "161q0j07191k1a0s27141g0i0v0l0r1j0w011n180e0a0y0d0m0z0q0p1210130b0h1p1d061t1c11281i",
        "pondfish": "160j191k0s1a2705140i0v0l0r1j0w07011g1n181q0a0y0m0z0q0p1210130d0e0b0h1p1d061t1c11281i",
        "fishmeat_small": "160j191k0s1a2705140i0v0l0r1j0w07011g1n181q0a0y0m0z0q0p1210130d0e0b0h1p1d061t1c11281i",
        "fishmeat": "161k0j0s071a1927140i0a0v0l010r1j1n1g0w180q1q0e0y0d0m0z0h0p1210131p1d061t1c11281i",
        "wobster_sheller_land": "161k0s0j071a19271213140i0a0v0l010r1j1n1g0w180q1q0y0d0m0z0h0p101p1d061c11281i",
        "barnacle": "050716270w0i0j0v0r011k1806040y0z0m0a0q12100b0h1p1t11281i1c",
        "barnacle_cooked": "050716270w0i0j0v0r011k1806040y0z0m0a0q12100b0h1p1t11281i1c",
        "oceanfish_small_5_inv": "0j191k0s2705140i0v07011g1n181q0y0z0p121c10130d0e0h1p1d061t11281i",
        "oceanfish_medium_5_inv": "0j1k0s071927140i0v011n1g181q0e0y0d0z0h0p121c10131p1d061t11281i",
        "bird_egg": "1a1r160j1e271419050f0u0w0v0c1j1n0701180r0x0i1q001k0g0y1m060a1t0z0m020l1g0p1b0n0q1213100o0d0h1d0b151c1128031i",
        "tallbirdegg": "1n0w011a0j271419050u0v1e0f07180i0r1q001k0x0c0g0y1m061t0z0m1g0p1b021213100n0o0d0l0h1d0b151c1128031i",
        "honey": "0r1e0j0q270514190f0u0v081r0c1j1a1n0w07180x0i1q001k010g1m0y1d1c0z1f020l1g0p1b0n1o1213100o0t0d1l0e0h061t0m09111528031i1u",
        "honeycomb": "161e0j270514190f1j0u0l0v0w081r0c1a0r1n07180x0i1q001k010g1m0y1d0a0m0z1f021g0p1b0n1o0q1213100o0t0d1l0e0h0b061t0911151c28031i1u",
        "royal_jelly": "0v1m162705190j071d180x0i1q141k0g0y0w0l110r1a1f1n010a1j1b1213100d0e0q0m0h061o0p150t1c28031i1u",
        "butterflywings": "160c0j270514190f0u1j0l0v1r0w1a0r1n07180x0i1q00081k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "moonbutterflywings": "160c0j270514190f0u1j0l0v1r0w1a0r1n07180x0i1q00081k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "butter": "161e0j270514130w0f191j0l0v0u0c1a0r1n071t180x0i1q001k010g0y0k1m0m0a0z1f020p1g1b0n2812100q0o0t0d0e0h1d0b06151c11031i1u",
        "twigs": "0i0x080j2714051b0f1r0c1j0h1m1n0w071q1k010g0y1c0z0l091d021g0p031o120o13100d1u061t0m11281i",
        "lightninggoathorn": "080j270w140l051j0f1r0c1m1n071q1k010g0y0m0z091d021g0p0n1b1o12130o100d0h061t1c1128031i1u",
        "ice": "161e0j27120514190n0f0l1j0v0w081r0u0c0e1a0r1n1s07180x0i1q0b010g0y0k1m0m0a0z1f0p031b0t1o101l0q0d0o1u0h1d061t09151c11281i",
        "acorn": "161e0j270514191j0f0l0v0w1r080u0c1a0r1n071o180x0i1q001k010g0y0k1m0a0m090z1f021g0p1b0n0q1213100o0d0e0h1d0b061t150t1c1l1128031i1u",
        "acorn_cooked": "161e0j270514191j0f0l0v0w1r080u0c1a0r1n071o180x0i1q001k010g0y0k1m0a0m090z1f021g0p1b0n0q1213100o0d0e0h1d0b061t150t1c1l1128031i1u",
        "goatmilk": "161e0j270w0514190u0f1j0l0v0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n0q281213100o0t0d0e0h1d0b061t151c11031i1u",
        "milkywhites": "161e0j270w0514190u0f1j0l0v0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n0q281213100o0t0d0e0h1d0b061t151c11031i1u",
        "nightmarefuel": "0j270w140l051j0f1r0c1m1n071q1k010g0y0m0z1d021g0p0n1b1o12130o100d0h061t1c1128031i1u",
        "boneshard": "080j270w140l051j0f1r0c1m1n071q1k010g0y0m0z091d021g0p0n1b1o12130o100d0h061t1c1128031i1u",
        "refined_dust": "27",
        "forgetmelots": "161e0j270514190f1j0u0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m090z1f021g0p1b0n1o0q1213100o0d1l0e0h1d0b061t150t1c1128031i1u",
        "petals_dried": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "petals_evil_dried": "161e0j270514190f0u1j0l0v0w1r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t150t1c1l1128031i1u",
        "foliage_dried": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "succulent_picked_dried": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "firenettles_dried": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "tillweed_dried": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "moon_tree_blossom_dried": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "forgetmelots_dried": "161e0j270514190f1j0u0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m090z1f021g0p1b0n1o0q1213100o0d1l0e0h1d0b061t150t1c1128031i1u",
        "messagebottleempty": "161e0j270514190f0u1j0l0v0w081r0c1a0r1n07180x0i1q001k010g0y0k1m0a0m0z1f021g0p1b0n1o0q1213100o0d0e0h1d0b061t09150t1c1l1128031i1u",
        "pomegranate_cooked": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "dragonfruit_cooked": "160f0j270514191j0l0v1r0c1a0w0r1n07180x0i1q001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t150t1c1l1128031i1u",
        "cave_banana_cooked": "161e0j270514191j0f0l0u0v020w1r080c1a0n0r1n07180x0i1q001k0o010g0y1m0a0m0z1f1o1g1b0q121310030d0e1p0h1d0b061t09150t1c11281i",
        "berries_cooked": "161e0j270u0514191j0f0l0v080w1r0c1a0r1n07180x0i1q001k1o010g0y1m0a1t0m0z0o1f021g1b0n0q1213100d0e1p0h1d0b0609150t1c1l1128031i1u",
        "berries_juicy_cooked": "161e0j270u0514191j0f0l0v080w1r0c1a0r1n07180x0i1q001k1o010g0y1m0a1t0m0z0o1f021g1b0n0q1213100d0e1p0h1d0b0609150t1c1l1128031i1u",
        "fig_cooked": "161e0g0y0j0m0u2705190l0f0w0v08141r0c1a1j0r1n07180h1q1k0i010x1m0z0o1o021g0a0n1213101b0q0d0e1p1d0b061t090t1l111c28031i1u",
        "durian_cooked": "161e180j270514190u0f1j0l0w1r0c1m1a1n0r070i1q0x000o1k010g0y0m0z1o1f0a1d1g1b0n1213100q0d0e1p0h0b061t150t1c1128031i1u",
        "watermelon_cooked": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "ancientfruit_nightvision_cooked": "161e0j0u270514190f1j0l0v0w081r0c1a0r1n07180x0i1q0o001k010g0y1m0a0m0z1f1o021g1b0n0q1213100d0e1p0h1d0b061t09150t1c1l1128031i1u",
        "carrot_cooked": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "corn_cooked": "0j161e0s051j1r0l271n14190f0c0v1a08000g07180x0r1q0i0k1k0y171m100m0z1f020a1g0w0p1b0n1s121c13040q0d0e1p0h1d061t090b151128031i",
        "pumpkin_cooked": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q1d0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h061t0b09151c1128031i",
        "eggplant_cooked": "1j160s0j050l1a1r271n14190f0c0v1e000g0r07180x1q0i0k1k080y171m100a0m0z1f021g0p0w1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "asparagus_cooked": "16001e0s0j050l1a271j1n1r14190v080f0c0g0r07180x1q0i0k1k0y171s1m100a0m0z1f0w021g0p1b0n0q1213040d0e1p0h1d061t0b09151c1128031i",
        "onion_cooked": "161e0j0s051j0l1a1r271n1419100f0c0v081f0g000r07180x1q0i0k1k0y1m0a0m0z0w021g0p1b0n0q1213041s0d0e1p0h1d061t0b09151c1128031i",
        "garlic_cooked": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q0i0k1k0y171m100a0m0z1f0w15021g0p1b0n1s0q1213040d0e1p0h1d061t0b091c1128031i",
        "tomato_cooked": "161e0s0j051j0l1a1r271n14190f0c0v081f0g000r07180x1q0i0k1k0y171s1m100a0m0z0w021g0p1b0n0q1213040d0e1p0h1d061t0b09151c1128031i",
        "potato_cooked": "161e0s0j051j0l1a1r271n14190f0v0c000g081b0r07180x1q0i0k1k0y171m100a0m0z151f0w021g0p0n1s0q1213040d0e1p0h1d061t0b091c1128031i",
        "pepper_cooked": "191e051r27160f0c1j0s08000g1n140j0v070x1q0l0i0k181k0y171m100a1a0z1f0w021b0n1g1s0q1213040d0e0h1d061p1t0m090p151c1128031i",
        "red_cap_cooked": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031i",
        "green_cap_cooked": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031i",
        "blue_cap_cooked": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031i",
        "moon_cap_cooked": "161e0j050s1j1a0l2714190f1r0c0v081n000r07180x0w1q0i0g0k1k0y1m0a0m0z1f021g0p1b0n100q12131s0d0e1p0h1d061t0b09151c1128031i",
        "kelp_cooked": "161e1q0j050s1j0l1a2719140f1r0c0v081n000d0r070x180w0g0i0k1k060y1m0a0m0z1f020p1b0n100q12131s0e1g1p0h1d1t0b09151c1128031i",
        "kelp_dried": "161e1q0j050s1j0l1a2719140f1r0c0v081n000d0r070x180w0g0i0k1k0y1m0a0m0z1f020p1b0n100q12131s0e1g1p0h1d061t0b09151c1128031i",
        "mandrake_cooked": "161e0s0j051j0l1a1r271n14190f0c0v000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h1d061t0b151c1128031i",
        "cactus_meat_cooked": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "rock_avocado_fruit_ripe_cooked": "161e0s0j051j0l1a1r271n14190f0c0v08000g0r07180x1q0i0k1k0y171m100a0m0z1f0w021g0p1b0n1s0q1213040d0e1p0h1d061t0b09151c1128031i",
        "meat_cooked": "160s0j0a1a191k2705140v0l010x0r1j1n07180w0q0i1q0y0m0z0h0p1210130d1p0e1d061t1c11281i",
        "meat_dried": "160s0j0a1a191k2705140v0l010x0r1j1n07180w0q0i1q0y0m0z0h0p1210130d1p0e1d061t1c11281i",
        "monstermeat_cooked": "16180s0j1a191k270a0514010l0x0r1j1n070w0i1q0q0y0m0z1d0h0p1210130d1p0e061t1c11281i",
        "monstermeat_dried": "16180s0j1a191k270a0514010l0x0r1j1n070w0i1q0q0y0m0z1d0h0p1210130d1p0e061t1c11281i",
        "froglegs_cooked": "0l160j190m1a0s2705140v0r1j0x1k0w011n070a180i1q0y0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "drumstick_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "batwing_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "smallmeat_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "smallmeat_dried": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "batnose_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a180i1q0y0m0q0z0p1213100b1g0h0d1p0e1d061t1c11281i",
        "eel_cooked": "161q0j07191k1a0s27141g0i0v0l0r1j0w011n180e0a0y0d0m0z0q0p1210130b0h1p1d061t1c11281i",
        "fish_cooked": "161k0j0s071a1927140i0a0v0l010r1j1n1g0w180q1q0e0y0d0m0z0h0p1210131p1d061t1c11281i",
        "pondeel_cooked": "160j07191k0s1a27140i1g0l0v0r1j0w011n181q0e0a0y0d0m0z0q0p1210130b0h1p1d061t1c11281i",
        "fishmeat_small_cooked": "160j191k0s1a2705140i0v0l0r1j0w07011g1n181q0a0y0m0z0q0p1210130d0e0b0h1p1d061t1c11281i",
        "fishmeat_small_dried": "160j191k0s1a2705140i0v0l0r1j0w07011g1n181q0a0y0m0z0q0p1210130d0e0b0h1p1d061t1c11281i",
        "fishmeat_cooked": "161k0j0s071a1927140i0a0v0l010r1j1n1g0w180q1q0e0y0d0m0z0h0p1210131p1d061t1c11281i",
        "fishmeat_dried": "161k0j0s071a1927140i0a0v0l010r1j1n1g0w180q1q0e0y0d0m0z0h0p1210131p1d061t1c11281i",
        "bird_egg_cooked": "1a1r160j1e271419050f0u0w0v0c1j1n0701180r0x0i1q001k0g0y1m060a1t0z0m020l1g0p1b0n0q1213100o0d0h1d0b151c1128031i",
        "tallbirdegg_cooked": "1a0w1r010j1e271419050f0u0v0c1j1n07180i0x0r1q001k0g0y1m061t0z0m020l1g0p1b0n1213100o0d0h1d0b151c1128031i"
    },
    portablecookpot: {
        "pomegranate": "161e0j27050u14191j0l0f0v080w1r0c1a210r1n07220x0i1q000o1k010g0y0a0m1m0z1x1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t2509150t1c1l11281w031i1u",
        "dragonfruit": "160f0j270514190l1j0v1x1r0c1a0w210r1n07220x0i1q001k010g0y0a0m1m0z1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t25150t1c1l11281w031i1u",
        "cave_banana": "161e0j270514191j0l0v0f020u0w081r0c1a210n0r1n07220x0i1q001k010o0g0y0a0m1m0z1x1f1o1g1b0q1213102603230d0e1p1z0h1d1y0b061t2509150t1c11281w1i",
        "wormlight": "16211e0j2705190l14081j0v0w1r1a0c0r0u1n07220x0i1q001k010g0y0f0a0m0z1x1m1f1g1b0o1o0q12131026230d0e1p1z0h1d1y0b061t250209150n0t1c1l11281w031i1u",
        "wormlight_lesser": "161e0j27050u14191j0l0v080f0w1r0c1a0r1n0721220x0i1q001k010g0y0a0m1m0z1x1f1o021g0o1b0n0q12131026230d0e1p1z0h1d0b061t25091y150t1c1l11281w031i1u",
        "berries": "161e0j2705140u191j0l0v0f080w1r0c1a0r1n07220x0i1q21001k011o0g0y0a1t0m1m0z1x1f0o021g1b0n0q12131026230d0e1p1z0h1d0b0625091y150t1c1l11281w031i1u",
        "berries_juicy": "161e0j2705140u191j0l0v0f080w1r0c1a0r1n07220x0i1q21001k011o0g0y0a1t0m1m0z1x1f0o021g1b0n0q12131026230d0e1p1z0h1d0b0625091y150t1c1l11281w031i1u",
        "fig": "160g1e0y0j0m270u05190l0f0w0v08141r0c1a1j0r1n07220h1q211k0i010x1m0z1x1o0o021g0a0n1213101b260q230d0e1p1z1d0b061t25091y0t1l111c281w031i1u",
        "durian": "161e220j2705141j0u190l0f0w1r0c1a211m1n0r070i0x1q001k0o0g0y010m0z1x1f1o0a1d1g1b0n121310260q230d0e1p1z0h1y0b061t25150t1c11281w031i1u",
        "watermelon": "161e0j27050u14191j0l0f0v0w081r0c1a210r1n07220x0i1q000o1k010g0y0a0m1m0z1x1f1o021g1b0n0q12131026230d0e1u1p1z0h1d1y0b061t2509150t1c1l11281w031i",
        "ancientfruit_nightvision": "161e0j27050u14191j0l0f0v080w1r0c1a210r1n07220x0i1q000o1k010g0y0a0m1m0z1x1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t2509150t1c1l11281w031i1u",
        "carrot": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "corn": "0j161e0s051j1r0l271n14190c0v0f1a08000g07220x0r1q0i0k1k210y17101m0m0z1x1f020a1g0w0p1b0n1s121c132604230q0d0e1p1z0h1d061t25090b1511281w031i",
        "pumpkin": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i1d0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h061t0b2509151c11281w031i",
        "eggplant": "1j160j0s050l1a1r271n14190c0v0f1e000g0r07220x1q0i0k1k08210y17100a0m1m0z1x1f021g0p0w1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "cutlichen": "161e1q0j0s051j0l1r1a271n19140c0f0v08000g0r07220x0k0i1k210y17100a1m0m0z1x1f0w020p1b0n1s0q12132604230d0e1g1p1z0h1d061t250b09151c11281w031i",
        "asparagus": "16001e0j0s050l1a271j1n1r14190v080c0f0g0r07220x1q0i0k1k210y171s100a0m1m0z1x1f0w021g0p1b0n0q12132604230d0e1p1z0h1d061t0b2509151c1128201w031i",
        "onion": "161e0j0s051j0l1a1r271n1419100c0v0f081f0g00230r07220x0i1q0k1k210y0a0m1m1x0z0w021g0p1b0n0q121w1326041s0d0e1p1z0h1d061t0b2509151c112824031i",
        "garlic": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w02151g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b25091c11281w031i",
        "tomato": "161e0j0s051j0l1a1r271n14190c0v0f081f0g00230r07220x0i1q0k1k210y171s0a100m1m0z1x0w021g0p1b0n0q121326040d0e1p1z0h1d061t0b2509151c11281w031i",
        "potato": "161e0j0s051j0l1a1r271n14190v0c0f000g081b0r07220x1q0i0k1k210y1725100a0m1m0z1x151f0w021g0p0n1s0q12132604230d0e1p1z0h1d061t0b091c11281w24031i",
        "pepper": "191e051r27160c1x1j0s080g001n0j140v07220x1q0l0i0k0f1k210y17100a1m1a0z1f0w021b0n1g1s0q12132604230d0e1z0h061d1p1t250m090p151c11281w031i",
        "red_cap": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031h1i",
        "green_cap": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031h1i",
        "blue_cap": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031h1i",
        "moon_cap": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q121i131s26230d0e1p1z0h1d061t0b2509151c11281w031h",
        "kelp": "161e1q0j051j0s0l1a2719141r0c0f0v081n000d0r07220x0w0g0i0k1k06210y0a1m0m0z1x1f28020p1b0n100q12131s26230e1g1p1z0h1d1t250b09151c111w031i",
        "mandrake": "140j0s05271n190v000g07221q0i0k1k210y17101m0z1x1f1g0p1b1s12132604230d0e1p1z0h1d061t25151c11281w031i",
        "cactus_meat": "161e0j0s051j0l1a1r271n14190c0v0f080p000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "rock_avocado_fruit_ripe": "161e0j0s051j0l1a1r271n14190c0v0f080p000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "cactus_flower": "161e0k0j050s1a0l1j2714191r0v0f080c1n000r07220x0w1q0i0g1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031i",
        "meat": "160s0j0a1a191k2705140v0l010x0r1j1n07220w0q0i1q0y0m0z0h0p121013230d1p0e1z1d061t1c11281w1i",
        "monstermeat": "16220s0j1a191k270a05140l010x0r1j1n070w0i0q1q0y0m0z1d0h0p121i1013230d1p0e1z061t1c11281w",
        "froglegs": "0l160j190m1a0s2705140v0r1j0x1k0w011n071z0a220i1q0y0q0z0p1210130b231g0h0d1p0e1d061t1c11281w1i",
        "drumstick": "160j191a0s2705140l0v0r1j0x1k0w011n070a1p220i1q0y0m0q0z0p1213100b231g0h0d0e1z1d061t1c11281w1i",
        "batwing": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "smallmeat": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "batnose": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z280p1213100b231g0h0d1p0e1z1d061t1c111w1i",
        "mole": "160j190s1a0p2705140v0l0r0x1j1k0w011n070a220i1q0y0m0q0z1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "trunk_summer": "160s0y0j0a1a191k2705140v0l0x010r1j1n07220q0w0i1q0z0p121013230d1p0e1z1d061t1c11281w1i",
        "trunk_winter": "160s0y0j0a1a191k2705140v0l0x010r1j1n07220q0w0i1q0z0p121013230d1p0e1z1d061t1c11281w1i",
        "trunk_cooked": "160s0y0j0a1a191k2705140v0l0x010r1j1n07220q0w0i1q0z0p121013230d1p0e1z1d061t1c11281w1i",
        "plantmeat": "160s0z0j1a0a191k270510140v0l0x010r1j171n07220w0q0i1q0y0m110h0p1213230d1p0e1z1d061t1c281w1i",
        "plantmeat_cooked": "160s0z0j1a0a191k270510140v0l0x010r1j171n07220w0q0i1q0y0m110h0p1213230d1p0e1z1d061t1c281w1i",
        "eel": "161q0j07191k1a0s27141g0i0v0l0r1j0w011n220e0a0y0d230m1z0z0q0p1210130b0h1p1d061t1c11281w1i",
        "fish": "161k0j0s071a1927140i0a0v0l010r1j1n1g220w0q1q0e0y0d230m1z0z0h0p1210131p1d061t1c11281w1i",
        "pondeel": "161q0j07191k1a0s27141g0i0v0l0r1j0w011n220e0a0y0d230m1z0z0q0p1210130b0h1p1d061t1c11281w1i",
        "pondfish": "160j191k0s1a2705140i0v0l0r1j0w07011g1n221q0a0y230m0z0q0p1210130d0e0b0h1p1z1d061t1c11281w1i",
        "fishmeat_small": "160j191k0s1a2705140i0v0l0r1j0w07011g1n221q0a0y230m0z0q0p1210130d0e0b0h1p1z1d061t1c11281w1i",
        "fishmeat": "161k0j0s071a1927140i0a0v0l010r1j1n1g220w0q1q0e0y0d230m1z0z0h0p1210131p1d061t1c11281w1i",
        "wobster_sheller_land": "161k0s0j071a19271213140i0a0v0l010r1j1n1g220w0q1q0y0d230m1z0z0h0p101p1d061c11281w1i",
        "barnacle": "050716270w0i0j0v0r22011k06040y230z0m0a0q12100b1z0h1p1t11281w1i1c",
        "barnacle_cooked": "050716270w0i0j0v0r22011k06040y230z0m0a0q12100b1z0h1p1t11281w1i1c",
        "oceanfish_small_5_inv": "0j191k0s2705140i0v07011g1n221q0y230z0p121c10130d0e0h1p1z1d061t11281w1i",
        "oceanfish_medium_5_inv": "0j1k0s071927140i0v011n1g221q0e0y0d231z0z0h0p121c10131p1d061t11281w1i",
        "bird_egg": "1a1r160j1e271419050f0w0v0u0c1j1n0701220r0x0i1q001k210g0y060a1t1m0z0m25020l1g0p1b0n0q12131026230d0o1z0h1d0b1c11281w031i",
        "tallbirdegg": "1n0w011a0j271419050v0u1e0f07220i0r1q001k0x0c210g0y061t1m0z0m251g0p1b021213100n26230d0l0o1z0h1d0b1c11281w031i",
        "honey": "0r1e0j0q270514190v0f0u081r0c1j1a1n0w07220x0i1q001k01210g0y1m1d1c0z1x1f26020l1g0p1b0n1y1o1213100t230d0o1l0e1z0h061t250m091115281w031i1u",
        "honeycomb": "161e0j270514191j0l0v0f0u0w081r0c1a0r1n07220x0i1q001k01210g0y1m1d0a0m0z1x1f26021g0p1b0n1o0q1213100t230d0o1l0e1z0h0b061t250911151c281w031i1u",
        "royal_jelly": "0v161m270519260j071d220x0i1q1k14210g0y0w0l110r1a1x1f0a1n011j1b121310230d0e0q0m1z0h061o0p25150t1c281w031i1u",
        "butterflywings": "160c0j270514191j0l0u0v0f1r0w1a0r1n07220x0i1q00081k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "moonbutterflywings": "160c0j270514191j0l0u0v0f1r0w1a0r1n07220x0i1q00081k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "butter": "161e0j270514130w191j0l0v0f0u0c1a0r1n071t220x0i1q001k01210g0y0k0m0a1m0z1x1f020p1g1b0n1y2812100q260t230o0d0e1z0h1d0b0625151c111w031i1u",
        "twigs": "0i0x080j2714051b0f1r0c1j0h1m1n0w071q1k010g0y1c0z0l091d021g0p031o120o1310260d1u061t0m11281i",
        "lightninggoathorn": "080j270w0l05141j0f1r0c261n071q1k010g0y0m0z09021g0p0n1b1o12130o101d0d0h061t1c1128031i1u",
        "ice": "161e0j27120514190n0l1j0v0f0w081r0u0c0e1a0r1n1s07220x0i1q0b01210g0y0k0m0a1m0z1x1f0p031b0t1o101l0q26230d1u1z0h1d0o061t2509151c1120281w1i",
        "acorn": "161e0j270514191j0l0v0w0f1r080u0c1a0r1n07220x1o0i1q001k01210g0y0k0a0m1m090z1x1f1g020p1b0n0q12131026230d0o0e1z0h1d0b061t25150t1c1l11281w031i1u",
        "acorn_cooked": "161e0j270514191j0l0v0w0f1r080u0c1a0r1n07220x1o0i1q001k01210g0y0k0a0m1m090z1x1f1g020p1b0n0q12131026230d0o0e1z0h1d0b061t25150t1c1l11281w031i1u",
        "goatmilk": "161e0j270w0514191j0u0l0v0f0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n0q28121310260t230d0o0e1z0h1d0b061t25151c111w031i1u",
        "milkywhites": "161e0j270w0514191j0u0l0v0f0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n0q28121310260t230d0o0e1z0h1d0b061t25151c111w031i1u",
        "nightmarefuel": "0j270w140l051j0f1r0c1m1n071q1k010g0y0m0z1d021g0p0n1b1o12130o10260d0h061t241c1128031i1u",
        "boneshard": "080j270w140l051j0f1r0c1m1n071q1k010g0y0m0z091d1w021g0p0n1b1o12130o10260d0h061t1c1128031i1u",
        "refined_dust": "27",
        "forgetmelots": "161e0j270514191j0l0v0u0f0w081r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m090z1x1f021g0p1b0n1o0q12131026230d0o1l0e1z0h1d0b061t25150t1c11281w031i1u",
        "petals_dried": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "petals_evil_dried": "161e0j270514191j0l0u0v0f0w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t25150t1c1l11281w031i1u",
        "foliage_dried": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "succulent_picked_dried": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "firenettles_dried": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "tillweed_dried": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "moon_tree_blossom_dried": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "forgetmelots_dried": "161e0j270514191j0l0v0u0f0w081r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m090z1x1f021g0p1b0n1o0q12131026230d0o1l0e1z0h1d0b061t25150t1c11281w031i1u",
        "messagebottleempty": "161e0j270514191j0l0u0v0f080w1r0c1a0r1n07220x0i1q001k01210g0y0k0a0m1m0z1x1f021g0p1b0n1o0q12131026230d0o0e1z0h1d0b061t2509150t1c1l11281w031i1u",
        "pomegranate_cooked": "161e0j27050u14191j0l0f0v080w1r0c1a210r1n07220x0i1q000o1k010g0y0a0m1m0z1x1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t2509150t1c1l11281w031i1u",
        "dragonfruit_cooked": "160f0j270514190l1j0v1x1r0c1a0w210r1n07220x0i1q001k010g0y0a0m1m0z1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t25150t1c1l11281w031i1u",
        "cave_banana_cooked": "161e0j270514191j0l0v0f020u0w081r0c1a210n0r1n07220x0i1q001k010o0g0y0a0m1m0z1x1f1o1g1b0q1213102603230d0e1p1z0h1d1y0b061t2509150t1c11281w1i",
        "berries_cooked": "161e0j2705140u191j0l0v0f080w1r0c1a0r1n07220x0i1q21001k011o0g0y0a1t0m1m0z1x1f0o021g1b0n0q12131026230d0e1p1z0h1d0b0625091y150t1c1l11281w031i1u",
        "berries_juicy_cooked": "161e0j2705140u191j0l0v0f080w1r0c1a0r1n07220x0i1q21001k011o0g0y0a1t0m1m0z1x1f0o021g1b0n0q12131026230d0e1p1z0h1d0b0625091y150t1c1l11281w031i1u",
        "fig_cooked": "160g1e0y0j0m270u05190l0f0w0v08141r0c1a1j0r1n07220h1q211k0i010x1m0z1x1o0o021g0a0n1213101b260q230d0e1p1z1d0b061t25091y0t1l111c281w031i1u",
        "durian_cooked": "161e220j2705141j0u190l0f0w1r0c1a211m1n0r070i0x1q001k0o0g0y010m0z1x1f1o0a1d1g1b0n121310260q230d0e1p1z0h1y0b061t25150t1c11281w031i1u",
        "watermelon_cooked": "161e0j27050u14191j0l0f0v080w1r0c1a210r1n07220x0i1q000o1k010g0y0a0m1m0z1x1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t2509150t1c1l11281w031i1u",
        "ancientfruit_nightvision_cooked": "161e0j27050u14191j0l0f0v080w1r0c1a210r1n07220x0i1q000o1k010g0y0a0m1m0z1x1f1o021g1b0n0q12131026230d0e1p1z0h1d1y0b061t2509150t1c1l11281w031i1u",
        "carrot_cooked": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "corn_cooked": "0j161e0s051j1r0l271n14190c0v0f1a08000g07220x0r1q0i0k1k210y17101m0m0z1x1f020a1g0w0p1b0n1s121c132604230q0d0e1p1z0h1d061t25090b1511281w031i",
        "pumpkin_cooked": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i1d0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h061t0b2509151c11281w031i",
        "eggplant_cooked": "1j160j0s050l1a1r271n14190c0v0f1e000g0r07220x1q0i0k1k08210y17100a0m1m0z1x1f021g0p0w1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "asparagus_cooked": "16001e0j0s050l1a271j1n1r14190v080c0f0g0r07220x1q0i0k1k210y171s100a0m1m0z1x1f0w021g0p1b0n0q12132604230d0e1p1z0h1d061t0b2509151c1128201w031i",
        "onion_cooked": "161e0j0s051j0l1a1r271n1419100c0v0f081f0g00230r07220x0i1q0k1k210y0a0m1m1x0z0w021g0p1b0n0q121w1326041s0d0e1p1z0h1d061t0b2509151c112824031i",
        "garlic_cooked": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w02151g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b25091c11281w031i",
        "tomato_cooked": "161e0j0s051j0l1a1r271n14190c0v0f081f0g00230r07220x0i1q0k1k210y171s0a100m1m0z1x0w021g0p1b0n0q121326040d0e1p1z0h1d061t0b2509151c11281w031i",
        "potato_cooked": "161e0j0s051j0l1a1r271n14190v0c0f000g081b0r07220x1q0i0k1k210y1725100a0m1m0z1x151f0w021g0p0n1s0q12132604230d0e1p1z0h1d061t0b091c11281w24031i",
        "pepper_cooked": "191e051r27160c1x1j0s080g001n0j140v07220x1q0l0i0k0f1k210y17100a1m1a0z1f0w021b0n1g1s0q12132604230d0e1z0h061d1p1t250m090p151c11281w031i",
        "red_cap_cooked": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031i",
        "green_cap_cooked": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031i",
        "blue_cap_cooked": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031i",
        "moon_cap_cooked": "161e0j050s1a1j0l2714191r0c0v0f081n000r07220x0w1q0i0g0k1k210y0a0m1m0z1x1f021g0p1b0n100q12131s26230d0e1p1z0h1d061t0b2509151c11281w031i",
        "kelp_cooked": "161e1q0j051j0s0l1a2719141r0c0f0v081n000d0r07220x0w0g0i0k1k06210y0a1m0m0z1x1f020p1b0n100q12131s26230e1g1p1z0h1d1t250b09151c11281w031i",
        "kelp_dried": "161e1q0j051j0s0l1a2719141r0c0f0v081n000d0r07220x0w0g0i0k1k210y0a1m0m0z1x1f020p1b0n100q12131s26230e1g1p1z0h1d061t250b09151c11281w031i",
        "mandrake_cooked": "161e0j0s051j0l1a1r271n14190c0v0f000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b25151c11281w031i",
        "cactus_meat_cooked": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "rock_avocado_fruit_ripe_cooked": "161e0j0s051j0l1a1r271n14190c0v0f08000g0r07220x1q0i0k1k210y17100a0m1m0z1x1f0w021g0p1b0n1s0q12132604230d0e1p1z0h1d061t0b2509151c11281w031i",
        "meat_cooked": "160s0j0a1a191k2705140v0l010x0r1j1n07220w0q0i1q0y0m0z0h0p121013230d1p0e1z1d061t1c11281w1i",
        "meat_dried": "160s0j0a1a191k2705140v0l010x0r1j1n07220w0q0i1q0y0m0z0h0p121013230d1p0e1z1d061t1c11281w1i",
        "monstermeat_cooked": "16220s0j1a191k270a05140l010x0r1j1n070w0i0q1q0y0m0z1d0h0p121013230d1p0e1z061t1c11281w1i",
        "monstermeat_dried": "16220s0j1a191k270a05140l010x0r1j1n070w0i0q1q0y0m0z1d0h0p121013230d1p0e1z061t1c11281w1i",
        "froglegs_cooked": "0l160j190m1a0s2705140v0r1j0x1k0w011n071z0a220i1q0y0q0z0p1210130b231g0h0d1p0e1d061t1c11281w1i",
        "drumstick_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "batwing_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "smallmeat_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "smallmeat_dried": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "batnose_cooked": "160j191a0s2705140l0v0r1j0x1k0w011n070a220i1q0y0m0q0z0p1213100b231g0h0d1p0e1z1d061t1c11281w1i",
        "eel_cooked": "161q0j07191k1a0s27141g0i0v0l0r1j0w011n220e0a0y0d230m1z0z0q0p1210130b0h1p1d061t1c11281w1i",
        "fish_cooked": "161k0j0s071a1927140i0a0v0l010r1j1n1g220w0q1q0e0y0d230m1z0z0h0p1210131p1d061t1c11281w1i",
        "pondeel_cooked": "160j07191k0s1a27140i1g0v0l0r1j0w1n01221q0e0a0y0d230m1z0z0q0p1210130b0h1p1d061t1c11281w1i",
        "fishmeat_small_cooked": "160j191k0s1a2705140i0v0l0r1j0w07011g1n221q0a0y230m0z0q0p1210130d0e0b0h1p1z1d061t1c11281w1i",
        "fishmeat_small_dried": "160j191k0s1a2705140i0v0l0r1j0w07011g1n221q0a0y230m0z0q0p1210130d0e0b0h1p1z1d061t1c11281w1i",
        "fishmeat_cooked": "161k0j0s071a1927140i0a0v0l010r1j1n1g220w0q1q0e0y0d230m1z0z0h0p1210131p1d061t1c11281w1i",
        "fishmeat_dried": "161k0j0s071a1927140i0a0v0l010r1j1n1g220w0q1q0e0y0d230m1z0z0h0p1210131p1d061t1c11281w1i",
        "bird_egg_cooked": "1a1r160j1e271419050f0w0v0u0c1j1n0701220r0x0i1q001k210g0y060a1t1m0z0m25020l1g0p1b0n0q12131026230d0o1z0h1d0b1c11281w031i",
        "tallbirdegg_cooked": "1a0w1r010j1e271419050f0v0u0c1j1n07220i0x0r1q001k210g0y061t1m0z0m25020l1g0p1b0n12131026230d0o1z0h1d0b1c11281w031i"
    },
};
};
modules["@/lib/cookpot-engine"]=(module,exports,require)=>{"use strict";
// ---------------------------------------------------------------------------
// Crock Pot Simulator — Simulation Engine
// Ported from DST preparedfoods.lua / preparedfoods_warly.lua
// ---------------------------------------------------------------------------
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulate = simulate;
exports._computeReachableRecipes = _computeReachableRecipes;
exports.encodeRecipeOrder = encodeRecipeOrder;
exports.reachableRecipes = reachableRecipes;
exports.witness = witness;
const recipes_1 = require("@/data/recipes");
const cookpot_ingredients_1 = require("@/data/cookpot-ingredients");
const cookpot_reachable_1 = require("@/data/cookpot-reachable");
// ---------------------------------------------------------------------------
// Recipe test functions (Lua → TypeScript)
// Each returns true if the 4 ingredients satisfy the recipe.
// n = ingredient name counts, t = summed tag values
// ---------------------------------------------------------------------------
const recipeTests = {
    // ======================== Cookpot recipes ========================
    asparagussoup: (n, t) => n.asparagus + n.asparagus_cooked >= 1 && t.veggie > 2 && !t.meat && !t.inedible,
    baconeggs: (_, t) => t.egg > 1 && t.meat > 1 && !t.veggie,
    bananajuice: (n, t) => n.cave_banana + n.cave_banana_cooked >= 2 && !t.meat && !t.fish && !t.monster,
    bananapop: (n, t) => n.cave_banana + n.cave_banana_cooked >= 1 && t.frozen >= 1 && n.twigs >= 1 && !t.meat && !t.fish,
    barnaclinguine: (n, t) => n.barnacle + n.barnacle_cooked >= 2 && t.veggie >= 2,
    barnaclepita: (n, t) => n.barnacle + n.barnacle_cooked >= 1 && t.veggie >= 0.5,
    barnaclesushi: (n, t) => n.barnacle + n.barnacle_cooked >= 1 &&
        (!!n.kelp || !!n.kelp_cooked) &&
        t.egg >= 1,
    barnaclestuffedfishhead: (n, t) => n.barnacle + n.barnacle_cooked >= 1 && t.fish >= 1.25,
    beefalofeed: (_, t) => t.inedible > 0 && !t.monster && !t.meat && !t.fish && !t.egg && !t.fat && !t.dairy && !t.magic,
    beefalotreat: (n, t) => t.inedible > 0 && t.seed > 0 &&
        n.forgetmelots + n.forgetmelots_dried >= 1 &&
        !t.monster && !t.meat && !t.fish && !t.egg && !t.fat && !t.dairy && !t.magic,
    bonestew: (_, t) => t.meat >= 3 && !t.inedible,
    bunnystew: (_, t) => t.frozen >= 2 && t.meat > 0 && t.meat < 1 && !t.inedible,
    butterflymuffin: (n, t) => (!!n.butterflywings || !!n.moonbutterflywings) && !t.meat && t.veggie >= 0.5,
    californiaroll: (n, t) => n.kelp + n.kelp_cooked + n.kelp_dried === 2 && t.fish >= 1,
    ceviche: (_, t) => t.fish >= 2 && t.frozen > 0 && !t.inedible && !t.egg,
    dragonpie: (n, t) => n.dragonfruit + n.dragonfruit_cooked >= 1 && !t.meat,
    figatoni: (n, t) => n.fig + n.fig_cooked >= 1 && t.veggie >= 2 && !t.meat,
    figkabab: (n, t) => n.fig + n.fig_cooked >= 1 && n.twigs >= 1 && t.meat >= 1 && t.monster <= 1,
    fishsticks: (n, t) => t.fish > 0 && n.twigs >= 1 && t.inedible <= 1,
    fishtacos: (n, t) => t.fish > 0 && (!!n.corn || !!n.corn_cooked || !!n.oceanfish_small_5_inv || !!n.oceanfish_medium_5_inv),
    flowersalad: (n, t) => n.cactus_flower >= 1 && t.veggie >= 2 && !t.meat && !t.inedible && !t.egg && !t.sweetener && !t.fruit,
    frogglebunwich: (n, t) => n.froglegs + n.froglegs_cooked >= 1 && t.veggie >= 0.5,
    frognewton: (n) => n.fig + n.fig_cooked >= 1 && n.froglegs + n.froglegs_cooked >= 1,
    frozenbananadaiquiri: (n, t) => n.cave_banana + n.cave_banana_cooked >= 1 && t.frozen >= 1 && !t.meat && !t.fish,
    fruitmedley: (_, t) => t.fruit >= 3 && !t.meat && !t.veggie,
    guacamole: (n, t) => !!n.mole && (!!n.rock_avocado_fruit_ripe || !!n.cactus_meat) && !t.fruit,
    honeyham: (n, t) => n.honey >= 1 && t.meat > 1.5 && !t.inedible,
    honeynuggets: (n, t) => n.honey >= 1 && t.meat > 0 && t.meat <= 1.5 && !t.inedible,
    hotchili: (_, t) => t.meat >= 1.5 && t.veggie >= 1.5,
    icecream: (_, t) => t.frozen > 0 && t.dairy > 0 && t.sweetener > 0 && !t.meat && !t.veggie && !t.inedible && !t.egg,
    jammypreserves: (_, t) => t.fruit > 0 && !t.meat && !t.veggie && !t.inedible,
    jellybean: (n, t) => n.royal_jelly >= 1 && !t.inedible && !t.monster,
    justeggs: (_, t) => t.egg >= 3,
    kabobs: (n, t) => t.meat > 0 && n.twigs >= 1 && t.monster <= 1 && t.inedible <= 1,
    koalefig_trunk: (n) => n.trunk_summer + n.trunk_winter + n.trunk_cooked >= 1 &&
        n.fig + n.fig_cooked >= 1,
    leafloaf: (n) => n.plantmeat + n.plantmeat_cooked >= 2,
    leafymeatburger: (n, t) => n.plantmeat + n.plantmeat_cooked >= 1 &&
        n.onion + n.onion_cooked >= 1 &&
        t.veggie >= 2,
    leafymeatsouffle: (n, t) => n.plantmeat + n.plantmeat_cooked >= 2 && t.sweetener >= 2,
    lobsterbisque: (n, t) => !!n.wobster_sheller_land && t.frozen > 0,
    lobsterdinner: (n, t) => !!n.wobster_sheller_land && n.butter >= 1 && t.meat >= 1 && t.fish >= 1 && !t.frozen,
    mandrakesoup: (n) => !!n.mandrake,
    mashedpotatoes: (n, t) => n.potato + n.potato_cooked >= 2 &&
        n.garlic + n.garlic_cooked >= 1 &&
        !t.meat && !t.inedible,
    meatballs: (_, t) => t.meat > 0 && !t.inedible,
    meatysalad: (n, t) => n.plantmeat + n.plantmeat_cooked >= 1 && t.veggie >= 3,
    monsterlasagna: (_, t) => t.monster >= 2 && !t.inedible,
    pepperpopper: (n, t) => n.pepper + n.pepper_cooked >= 1 && t.meat > 0 && t.meat <= 1.5 && !t.inedible,
    perogies: (_, t) => t.egg > 0 && t.meat > 0 && t.veggie >= 0.5 && !t.inedible,
    potatotornado: (n, t) => n.potato + n.potato_cooked >= 1 && n.twigs >= 1 &&
        t.monster <= 1 && !t.meat && t.inedible <= 2,
    powcake: (n) => !!n.twigs && !!n.honey && (!!n.corn || !!n.corn_cooked || !!n.oceanfish_small_5_inv || !!n.oceanfish_medium_5_inv),
    pumpkincookie: (n, t) => n.pumpkin + n.pumpkin_cooked >= 1 && t.sweetener >= 2,
    ratatouille: (_, t) => !t.meat && t.veggie >= 0.5 && !t.inedible,
    salsa: (n, t) => n.tomato + n.tomato_cooked >= 1 &&
        n.onion + n.onion_cooked >= 1 &&
        !t.meat && !t.inedible && !t.egg,
    seafoodgumbo: (_, t) => t.fish > 2,
    shroomcake: (n) => !!n.moon_cap && !!n.red_cap && !!n.blue_cap && !!n.green_cap,
    shroombait: (n) => n.moon_cap >= 2 && !!n.monstermeat,
    stuffedeggplant: (n, t) => n.eggplant + n.eggplant_cooked >= 1 && t.veggie > 1,
    surfnturf: (_, t) => t.meat >= 2.5 && t.fish >= 1.5 && !t.frozen,
    sweettea: (n, t) => n.forgetmelots + n.forgetmelots_dried >= 1 &&
        t.sweetener > 0 && t.frozen > 0 &&
        !t.monster && !t.veggie && !t.meat && !t.fish &&
        !t.egg && !t.fat && !t.dairy && !t.inedible,
    taffy: (_, t) => t.sweetener >= 3 && !t.meat,
    talleggs: (n, t) => !!n.tallbirdegg && t.veggie >= 1,
    trailmix: (n, t) => n.acorn + n.acorn_cooked >= 1 && t.seed >= 1 &&
        (!!n.berries || !!n.berries_cooked || !!n.berries_juicy || !!n.berries_juicy_cooked) && t.fruit >= 1 &&
        !t.meat && !t.veggie && !t.egg && !t.dairy,
    turkeydinner: (n, t) => n.drumstick >= 2 &&
        t.meat > 1 &&
        (t.veggie >= 0.5 || t.fruit > 0),
    unagi: (n) => (!!n.cutlichen || !!n.kelp || !!n.kelp_cooked || !!n.kelp_dried) &&
        (!!n.eel || !!n.eel_cooked || !!n.pondeel),
    veggieomlet: (_, t) => t.egg >= 1 && t.veggie >= 1 && !t.meat && !t.dairy,
    vegstinger: (n, t) => n.asparagus + n.asparagus_cooked + n.tomato + n.tomato_cooked >= 1 &&
        t.veggie > 2 && t.frozen > 0 && !t.meat && !t.inedible && !t.egg,
    waffles: (n, t) => n.butter >= 1 &&
        (!!n.berries || !!n.berries_cooked || !!n.berries_juicy || !!n.berries_juicy_cooked) &&
        t.egg > 0,
    watermelonicle: (n, t) => !!n.watermelon && t.frozen > 0 && n.twigs >= 1 &&
        !t.meat && !t.veggie && !t.egg,
    wetgoop: () => true, // priority -10 fallback
    // ==================== Non-Food Cookpot Recipes ====================
    dustmeringue: (n) => !!n.refined_dust,
    batnosehat: (n, t) => !!n.batnose && !!n.kelp && t.dairy >= 1,
    // ==================== Portable Cookpot (Warly) ====================
    bonesoup: (n, t) => n.boneshard === 2 &&
        n.onion + n.onion_cooked >= 1 &&
        t.inedible < 3,
    dragonchilisalad: (n, t) => n.dragonfruit + n.dragonfruit_cooked >= 1 &&
        n.pepper + n.pepper_cooked >= 1 &&
        !t.meat && !t.inedible && !t.egg,
    freshfruitcrepes: (n, t) => t.fruit >= 1.5 && n.butter >= 1 && n.honey >= 1,
    frogfishbowl: (n, t) => n.froglegs + n.froglegs_cooked >= 2 && t.fish >= 1 && !t.inedible,
    gazpacho: (n, t) => n.asparagus + n.asparagus_cooked >= 2 && t.frozen >= 2,
    glowberrymousse: (n, t) => (!!n.wormlight || n.wormlight_lesser >= 2) &&
        t.fruit >= 2 && !t.meat && !t.inedible,
    monstertartare: (_, t) => t.monster >= 2 && !t.inedible,
    moqueca: (n, t) => t.fish > 0 &&
        n.onion + n.onion_cooked >= 1 &&
        n.tomato + n.tomato_cooked >= 1 &&
        !t.inedible,
    nightmarepie: (n) => n.nightmarefuel === 2 &&
        n.potato + n.potato_cooked >= 1 &&
        n.onion + n.onion_cooked >= 1,
    potatosouffle: (n, t) => n.potato + n.potato_cooked >= 2 && t.egg > 0 && !t.meat && !t.inedible,
    voltgoatjelly: (n, t) => n.lightninggoathorn >= 1 && t.sweetener >= 2 && !t.meat,
};
// ---------------------------------------------------------------------------
// Bags
// ---------------------------------------------------------------------------
// 테스트 함수는 `n.x + n.y >= 1` 같은 합을 쓰므로 키가 없으면 NaN → 항상 false가 된다.
// 그래서 bag은 Proxy가 아니라 **알려진 키를 전부 0으로 깐 평범한 객체**다 — 열거(reachableRecipes)가
// 수백만 번 읽어서 Proxy trap 비용을 감당할 수 없다. recipeTests가 이름으로 참조하는 id는
// 모두 `cookpotIngredients`에 있어야 한다 (없으면 그 레시피는 조용히 안 나온다).
const TAG_KEYS = [
    "fruit", "monster", "sweetener", "veggie", "meat", "fish", "egg", "decoration",
    "fat", "dairy", "inedible", "seed", "magic", "frozen", "precook", "dried",
];
const NAME_KEYS = cookpot_ingredients_1.cookpotIngredients.map((i) => i.id);
const NAME_KEY_SET = new Set(NAME_KEYS);
function zeroBag(keys) {
    const bag = {};
    for (const k of keys)
        bag[k] = 0;
    return bag;
}
const tagEntriesCache = new WeakMap();
function tagEntries(ing) {
    let e = tagEntriesCache.get(ing);
    if (!e) {
        e = Object.entries(ing.tags).filter((kv) => !!kv[1]);
        tagEntriesCache.set(ing, e);
    }
    return e;
}
/** 재료 하나를 bag에 더하거나(+1) 뺀다(-1). */
function addToBags(names, tags, ing, sign) {
    names[ing.id] += sign;
    for (const [tag, value] of tagEntries(ing))
        tags[tag] += sign * value;
}
const byPriorityDesc = (a, b) => b.priority - a.priority;
/** 스테이션별 테스트 대상 — 우선순위 내림차순 정렬 (topMatches가 첫 매치 뒤 낮은 우선순위를 통째로 건너뛴다) */
const STATION_RECIPES = {
    // portable crock pot tests ALL recipes (game behavior)
    portablecookpot: [...recipes_1.cookingRecipes].sort(byPriorityDesc),
    cookpot: recipes_1.cookingRecipes.filter((r) => r.station === "cookpot").sort(byPriorityDesc),
};
function recipesForStation(station) {
    return STATION_RECIPES[station];
}
/**
 * 매치된 레시피 중 우선순위 최상위만 — 게임이 이 중에서 무작위로 하나를 고른다.
 * `recipes`는 우선순위 내림차순이어야 한다: 첫 매치 이후 더 낮은 우선순위는 테스트 없이 끝낸다.
 */
function topMatches(names, tags, recipes) {
    const top = [];
    for (const recipe of recipes) {
        if (top.length && recipe.priority < top[0].priority)
            break;
        const testFn = recipeTests[recipe.id];
        if (testFn && testFn(names, tags))
            top.push(recipe);
    }
    return top;
}
/**
 * Simulate crock pot cooking with 4 ingredients.
 *
 * @param ingredients — exactly 4 ingredients
 * @param station — "cookpot" or "portablecookpot"
 *   cookpot: only cookpot recipes
 *   portablecookpot: cookpot + portablecookpot recipes (game behavior)
 */
function simulate(ingredients, station) {
    if (ingredients.length !== 4) {
        return { recipes: [], isRandom: false };
    }
    const names = zeroBag(NAME_KEYS);
    const tags = zeroBag(TAG_KEYS);
    for (const ing of ingredients)
        addToBags(names, tags, ing, 1);
    const topRecipes = topMatches(names, tags, recipesForStation(station));
    return {
        recipes: topRecipes,
        isRandom: topRecipes.length > 1,
    };
}
// ---------------------------------------------------------------------------
// Partial pot — which dishes can this still become? (#137)
// ---------------------------------------------------------------------------
/**
 * 테스트 함수가 `n.<id>`로 직접 보는 재료 id. 여기 없는 재료는 태그로만 구분되므로
 * 태그가 같은 것끼리 한 묶음으로 열거해도 결과가 같다 (열거 수를 수십 배 줄인다).
 *
 * 레시피 테스트에 새 `n.<id>`를 쓰면 **여기에도 추가**해야 한다 — 빠지면 그 재료가 같은 태그의
 * 다른 재료와 합쳐져 후보에서 빠질 수 있다. 개발 모드에선 아래 self-check가 소스를 읽어 누락을 throw한다.
 */
const NAME_REFERENCED_IDS = new Set([
    "asparagus", "asparagus_cooked", "cave_banana", "cave_banana_cooked", "twigs",
    "barnacle", "barnacle_cooked", "kelp", "kelp_cooked", "kelp_dried",
    "forgetmelots", "forgetmelots_dried", "butterflywings", "moonbutterflywings",
    "dragonfruit", "dragonfruit_cooked", "fig", "fig_cooked",
    "corn", "corn_cooked", "oceanfish_small_5_inv", "oceanfish_medium_5_inv",
    "cactus_flower", "froglegs", "froglegs_cooked", "mole", "rock_avocado_fruit_ripe", "cactus_meat",
    "honey", "royal_jelly", "trunk_summer", "trunk_winter", "trunk_cooked",
    "plantmeat", "plantmeat_cooked", "onion", "onion_cooked", "wobster_sheller_land", "butter",
    "mandrake", "potato", "potato_cooked", "garlic", "garlic_cooked", "pepper", "pepper_cooked",
    "pumpkin", "pumpkin_cooked", "tomato", "tomato_cooked",
    "moon_cap", "red_cap", "blue_cap", "green_cap", "monstermeat",
    "eggplant", "eggplant_cooked", "tallbirdegg", "acorn", "acorn_cooked",
    "berries", "berries_cooked", "berries_juicy", "berries_juicy_cooked", "drumstick",
    "cutlichen", "eel", "eel_cooked", "pondeel", "watermelon",
    "refined_dust", "batnose", "boneshard", "wormlight", "wormlight_lesser",
    "nightmarefuel", "lightninggoathorn",
]);
if (process.env.NODE_ENV !== "production") {
    // 소스에서 `<첫 인자>.<id>`를 긁어 위 목록과 대조. 미니파이 전 소스에서만 믿을 수 있어 개발 모드 한정
    const missing = new Set();
    for (const fn of Object.values(recipeTests)) {
        const src = fn.toString();
        const param = /^\(?\s*([A-Za-z_$][\w$]*)/.exec(src)?.[1];
        if (!param || param === "_")
            continue;
        for (const m of src.matchAll(new RegExp(`\\b${param}\\.([a-z0-9_]+)`, "g"))) {
            if (!NAME_REFERENCED_IDS.has(m[1]))
                missing.add(m[1]);
            if (!NAME_KEY_SET.has(m[1]))
                missing.add(`${m[1]} (not an ingredient)`);
        }
    }
    if (missing.size) {
        throw new Error(`cookpot-engine: NAME_REFERENCED_IDS에 없는 재료 참조: ${[...missing].join(", ")}`);
    }
}
/** 테스트 결과가 같은 재료를 하나로 묶은 대표 목록 (이름 참조 재료는 각자, 나머지는 태그 조합별 1개). */
let ingredientClassesCache = null;
function ingredientClasses() {
    if (ingredientClassesCache)
        return ingredientClassesCache;
    const seen = new Set();
    const reps = [];
    for (const ing of cookpot_ingredients_1.cookpotIngredients) {
        const key = NAME_REFERENCED_IDS.has(ing.id)
            ? `id:${ing.id}`
            : `tags:${Object.entries(ing.tags).filter(([, v]) => v).sort().map(([k, v]) => `${k}=${v}`).join(",")}`;
        if (seen.has(key))
            continue;
        seen.add(key);
        reps.push(ing);
    }
    ingredientClassesCache = reps;
    return reps;
}
/**
 * 후보를 화면 순서로 정리 — 그 요리로 끝나는 조합 수(hits)가 많은 것부터. "지금 재료로 가장 흔하게
 * 나오는 요리"가 위에 오고 재료 하나가 더 필요한 특수 요리(앰브로시아·밀크메이드 모자 등)는 뒤로 간다.
 * hits는 대표 재료 조합 기준이라 정확한 경우의 수는 아니고 순서용 근사치다. 곤죽은 뺀다.
 */
function finalizeReachable(hits, recipes) {
    return recipes
        .filter((r) => r.id !== "wetgoop" && hits.has(r.id))
        .sort((a, b) => hits.get(b.id) - hits.get(a.id) || b.priority - a.priority || a.name.localeCompare(b.name));
}
/**
 * 남은 칸의 모든 재료 조합(중복 허용, 순서 무관)을 전부 열거해 `topMatches`에 든 레시피를 모은다 —
 * 우선순위에 밀려 절대 나올 수 없는 요리는 조건을 만족하더라도 제외된다는 뜻.
 *
 * 비용(데스크톱 Node): 빈 칸 3개 C(91,3)≈12만 조합 → 0.25~0.4초, 빈 칸 2개 ≈10ms, 1개 <1ms.
 * 그래서 빈 칸 3개(재료 1개)는 `scripts/generate-cookpot-reachable.mts`가 미리 계산한 표를 쓰고
 * 이 함수는 그 생성기와 2~3개 경우만 직접 부른다.
 */
function _computeReachableRecipes(filled, station) {
    const open = 4 - filled.length;
    if (filled.length === 0 || open <= 0)
        return [];
    const recipes = recipesForStation(station);
    const names = zeroBag(NAME_KEYS);
    const tags = zeroBag(TAG_KEYS);
    for (const ing of filled)
        addToBags(names, tags, ing, 1);
    const classes = ingredientClasses();
    const hits = new Map();
    const walk = (start, left) => {
        if (left === 0) {
            for (const r of topMatches(names, tags, recipes))
                hits.set(r.id, (hits.get(r.id) ?? 0) + 1);
            return;
        }
        for (let i = start; i < classes.length; i++) {
            addToBags(names, tags, classes[i], 1);
            walk(i, left - 1);
            addToBags(names, tags, classes[i], -1);
        }
    };
    walk(0, open);
    return finalizeReachable(hits, recipes);
}
// --- 미리 계산한 표 (재료 1개) -------------------------------------------------
/** 정렬된 레시피 목록 → cookingRecipes 인덱스를 base36 두 글자씩 이어 붙인 문자열. 생성 스크립트가 쓴다 */
function encodeRecipeOrder(recipes) {
    const index = new Map(recipes_1.cookingRecipes.map((r, i) => [r.id, i]));
    return recipes.map((r) => index.get(r.id).toString(36).padStart(2, "0")).join("");
}
function decodeRecipeOrder(encoded) {
    const out = [];
    for (let i = 0; i + 2 <= encoded.length; i += 2)
        out.push(recipes_1.cookingRecipes[parseInt(encoded.slice(i, i + 2), 36)]);
    return out;
}
/** 표가 지금 레시피 목록과 같은 순서로 만들어졌는지 — 다르면 표를 통째로 버린다 */
const TABLE_VALID = cookpot_reachable_1.cookpotReachableSingle.recipeIds.length === recipes_1.cookingRecipes.length &&
    cookpot_reachable_1.cookpotReachableSingle.recipeIds.every((id, i) => id === recipes_1.cookingRecipes[i].id);
const REGEN_HINT = "node --import ./scripts/ts-import-hooks.mjs ./scripts/generate-cookpot-reachable.mts";
if (process.env.NODE_ENV !== "production") {
    if (!TABLE_VALID)
        throw new Error(`cookpot-reachable.ts가 레시피 목록과 어긋남 — 재생성: ${REGEN_HINT}`);
    for (const station of ["cookpot", "portablecookpot"]) {
        for (const ing of cookpot_ingredients_1.cookpotIngredients) {
            if (!(ing.id in cookpot_reachable_1.cookpotReachableSingle[station])) {
                throw new Error(`cookpot-reachable.ts에 ${ing.id}(${station}) 없음 — 재생성: ${REGEN_HINT}`);
            }
        }
        // 테스트 로직만 바뀐 건 id로 못 잡는다 — 잔가지 한 건을 실제로 계산해 표와 대조 (개발 모드, ~0.3초)
        const twigs = cookpot_ingredients_1.cookpotIngredients.find((i) => i.id === "twigs");
        const expected = encodeRecipeOrder(_computeReachableRecipes([twigs], station));
        if (expected !== cookpot_reachable_1.cookpotReachableSingle[station].twigs) {
            throw new Error(`cookpot-reachable.ts가 엔진과 어긋남(twigs/${station}) — 재생성: ${REGEN_HINT}`);
        }
    }
}
/**
 * 재료를 1~3개만 넣은 상태에서, 남은 칸을 어떤 재료로 채워도 **최종 결과가 될 수 있는** 요리 목록 (#137).
 * 0개나 4개일 땐 빈 배열 (각각 자리 표시자 / `simulate` 몫). 재료 1개는 미리 계산한 표에서 읽고,
 * 표를 못 쓰면(어긋남) 직접 계산한다.
 */
function reachableRecipes(filled, station) {
    if (filled.length === 1 && TABLE_VALID) {
        const encoded = cookpot_reachable_1.cookpotReachableSingle[station][filled[0].id];
        if (encoded)
            return decodeRecipeOrder(encoded);
    }
    return _computeReachableRecipes(filled, station);
}
function witnessesFor(filled, station, targets) {
 const out = {}, wanted = new Set(targets), names=zeroBag(NAME_KEYS), tags=zeroBag(TAG_KEYS), classes=ingredientClasses(), recipes=recipesForStation(station), extra=[];
 for(const i of filled) addToBags(names,tags,i,1);
 function walk(start,left){if(!wanted.size)return;if(!left){for(const r of topMatches(names,tags,recipes))if(wanted.delete(r.id))out[r.id]=[...filled,...extra];return;}for(let j=start;j<classes.length&&wanted.size;j++){const i=classes[j];extra.push(i);addToBags(names,tags,i,1);walk(j,left-1);addToBags(names,tags,i,-1);extra.pop();}}
 walk(0,4-filled.length);return out;
}
exports.witnessesFor=witnessesFor;
exports.classKey=ing=>NAME_REFERENCED_IDS.has(ing.id)?`id:${ing.id}`:`tags:${Object.entries(ing.tags).filter(([,v])=>v).sort().map(([k,v])=>`${k}=${v}`).join(",")}`;

function witness(filled, station, id) { const recipe = recipes_1.cookingRecipes.find(r => r.id === id); if (!recipe)
    return null; const card = recipe.cardIngredients?.flatMap(([k, n]) => Array(n).fill(getById(k))); function getById(k) { return cookpot_ingredients_1.cookpotIngredients.find(i => i.id === k); } ; if (card?.length === 4 && card.every(Boolean)) {
    const rest = card.slice();
    let ok = true;
    for (const i of filled) {
        const p = rest.findIndex(x => x.id === i.id);
        if (p < 0) {
            ok = false;
            break;
        }
        rest.splice(p, 1);
    }
    if (ok && simulate(card, station).recipes.some(r => r.id === id))
        return [...filled, ...rest];
} const names = zeroBag(NAME_KEYS), tags = zeroBag(TAG_KEYS); for (const i of filled)
    addToBags(names, tags, i, 1); const classes = ingredientClasses(), recipes = recipesForStation(station), extra = []; function walk(start, left) { if (!left)
    return topMatches(names, tags, recipes).some(r => r.id === id); for (let j = start; j < classes.length; j++) {
    const i = classes[j];
    extra.push(i);
    addToBags(names, tags, i, 1);
    if (walk(j, left - 1))
        return true;
    addToBags(names, tags, i, -1);
    extra.pop();
} return false; } if (!filled.length) {
    for (const i of classes) {
        if (!reachableRecipes([i], station).some(r => r.id === id))
            continue;
        return witness([i], station, id);
    }
    return null;
} return walk(0, 4 - filled.length) ? [...filled, ...extra] : null; }
};
globalThis.DST={...require("@/data/recipes"),...require("@/data/cookpot-ingredients"),...require("@/lib/cookpot-engine")};})();