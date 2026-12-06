const fs = require("fs");
const path = require("path");
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/quotes.json"), "utf8"));
const quotes = data.quotes;
const themes = new Set(["courage", "friendship", "family", "dreams", "funny"]);
let failed = 0;
function ok(cond, msg) { if (!cond) { console.error("FAIL", msg); failed++; } else { console.log("ok", msg); } }

ok(quotes.length >= 60 && quotes.length <= 100, "quote count " + quotes.length);
ok(new Set(quotes.map((q) => q.id)).size === quotes.length, "unique ids");
ok(new Set(quotes.map((q) => q.text)).size === quotes.length, "unique texts");
quotes.forEach((q) => {
  ok(q.text && q.character && q.movie && q.year && q.theme && q.source, "fields " + q.id);
  ok(themes.has(q.theme), "theme " + q.id + " " + q.theme);
  ok(data.sources[q.source], "source exists " + q.id);
  ok(!/\n/.test(q.text), "single line " + q.id);
});
const scary = /die|kill|blood|impale|butt|skull/i;
const reviewedMild = new Set(["ar-fights"]); // hand-checked: playful line from The Aristocats
quotes.forEach((q) => ok(reviewedMild.has(q.id) || !scary.test(q.text), "kid-safe " + q.id));
if (failed) { process.exit(1); }
console.log("All data checks passed:", quotes.length, "quotes");
