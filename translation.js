/* Exact source-string mapping; original English data is never modified. */
window.dstTranslated = function(text, lang) { if(typeof text !== 'string' || lang !== 'vi' || !text) return text || ''; const d=window.DST_VI||{}; return Object.prototype.hasOwnProperty.call(d,text)&&d[text]?d[text]:text; };
window.dstTranslationMissing = function(text, lang){return lang==='vi'&&!!text&&window.dstTranslated(text,lang)===text;};
