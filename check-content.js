// Run "node check-content.js" after editing content.js. It catches lessons the app couldn't show.
const T = require("./content.js"); require("./lectures.js");
const bad = [], ids = new Set();
const kinds = { pick: 1, fill: 1, true: 1, order: 1, match: 1 };
const visuals = { big: v => v.length === 3, flow: v => v[1].length > 1, bars: v => v[1].every(b => b.length === 3 && b[1] >= 0), vs: v => v.length === 3 && v[1].length === 2 && v[2].length === 2 };
for (const t of T) {
  if (!/^[a-z]+$/.test(t.id) || ids.has(t.id)) bad.push(`topic id "${t.id}" must be unique lowercase letters`);
  ids.add(t.id);
  t.lessons.forEach((l, i) => {
    const at = `${t.id} lesson ${i + 1}`;
    if (!l.t || !l.d) bad.push(`${at}: needs a title and description`);
    if (l.for !== l.t) bad.push(`${at}: lectures.js has "${l.for}" where "${l.t}" should be`);
    if (l.more?.length !== 3 || l.story?.length !== 2) bad.push(`${at}: lecture needs 3 paragraphs and a story`);
    if (l.cards.length !== 3) bad.push(`${at}: needs 3 cards`);
    if (l.qs.length !== 5) bad.push(`${at}: needs 5 questions`);
    l.cards.forEach((c, j) => { if (c.length !== 3 || !visuals[c[2][0]]?.(c[2])) bad.push(`${at} card ${j + 1}: bad visual`); });
    l.qs.forEach((q, j) => {
      const [k, text, a, why] = q, w = `${at} question ${j + 1}`;
      if (!kinds[k] || !text) return bad.push(`${w}: unknown kind or no text`);
      if (k === "true" ? typeof a !== "boolean" : !Array.isArray(a) || a.length < 3) bad.push(`${w}: bad answers`);
      else if (k !== "true" && new Set(a.map(x => k === "match" ? x[1] : x)).size !== a.length) bad.push(`${w}: repeated answers`);
      if (k === "fill" && !text.includes("___")) bad.push(`${w}: no blank`);
      if (k !== "match" && !why) bad.push(`${w}: no explanation`);
    });
  });
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`OK: ${T.length} topics, ${T.reduce((n, t) => n + t.lessons.length, 0)} lessons`);
