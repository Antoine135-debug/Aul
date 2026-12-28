{
const $ = s => document.querySelector(s), main = $("main"), KEY = "imprint.v1";
const GAPS = [0, 1, 3, 7, 16, 35, 90];           // days until a question comes back, by strength
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const day = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const GLOBE = { id: "atlas", name: "World atlas", c: "#12406b", on: "#ffffff" };
const topic = id => TOPICS.find(t => t.id === id);
const paint = t => `style="--c:${t.c};--on:${t.on}"`;

/* ---------- saved progress ---------- */
const clean = x => {                              // accept only what the app understands
  const s = { days: {}, done: {}, cards: {}, goal: 40, sound: true, last: "", tip: true };
  if (!x || typeof x !== "object") return s;
  const each = (o, f) => o && typeof o === "object" && Object.entries(o).forEach(f);
  const isDay = d => /^\d{4}-\d\d-\d\d$/.test(d);
  each(x.days, ([k, v]) => { if (isDay(k) && v > 0) s.days[k] = +v; });
  each(x.done, ([k, v]) => { const [t, l] = k.split("-"); if (topic(t)?.lessons[l]) s.done[k] = Math.min(100, Math.max(0, +v || 0)); });
  each(x.cards, ([k, v]) => { const [t, l, q] = k.split("-"); if (topic(t)?.lessons[l]?.qs[q] && v && isDay(v.due)) s.cards[k] = { b: Math.min(GAPS.length - 1, Math.max(0, v.b | 0)), due: v.due }; });
  if ([20, 40, 60].includes(x.goal)) s.goal = x.goal;
  s.sound = x.sound !== false; s.tip = x.tip !== false;
  if (topic(x.last)) s.last = x.last;
  return s;
};
let st = clean(null), saves = true;
try { st = clean(JSON.parse(localStorage.getItem(KEY))); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { saves = false; } };
const xpToday = () => st.days[day()] || 0;
const xpAll = () => Object.values(st.days).reduce((a, b) => a + b, 0);
const streak = () => { let n = 0, i = st.days[day()] ? 0 : -1; while (st.days[day(i)]) { n++; i--; } return n; };
const bestStreak = () => { let best = 0, run = 0, prev = 0; for (const d of Object.keys(st.days).sort()) { const [y, m, dd] = d.split("-"), n = Date.UTC(y, m - 1, dd) / 864e5; run = n === prev + 1 ? run + 1 : 1; prev = n; best = Math.max(best, run); } return best; };
const due = () => Object.keys(st.cards).filter(k => st.cards[k].due <= day()).sort((a, b) => st.cards[a].b - st.cards[b].b);
const doneIn = t => t.lessons.filter((_, i) => `${t.id}-${i}` in st.done).length;
const nextIn = t => t.lessons.findIndex((_, i) => !(`${t.id}-${i}` in st.done));
const upNext = () => {
  const from = Math.max(0, TOPICS.findIndex(t => t.id === st.last));
  for (let i = 0; i < TOPICS.length; i++) { const t = TOPICS[(from + i) % TOPICS.length], l = nextIn(t); if (l >= 0) return [t, l]; }
  return null;
};

/* ---------- sound ---------- */
let ac;
const play = notes => {
  if (!st.sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); });
  } catch {}
};

/* ---------- installing ---------- */
let prompter = null;
const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone, framed = window.top !== window.self;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompter = e; if (!S && !main.querySelector("input:focus")) render(false); });
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
const installHelp = () => prompter ? `<button class="btn" data-do="install">Install Imprint</button>`
  : apple ? `<p>In Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>.</p>`
  : `<p>Open your browser's menu, then choose <b>Install app</b> or <b>Add to Home screen</b>.</p>`;

/* ---------- main screens ---------- */
const meter = (v, label) => `<div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(Math.min(1, v) * 100)}"><i style="width:${Math.min(1, v) * 100}%"></i></div>`;
const tile = t => { const n = doneIn(t), all = t.lessons.length; return `<a class="tile" href="#topic-${t.id}" ${paint(t)}>${art(t.id)}<div><h3>${t.name}</h3><p>${n === all ? "All lessons done" : n ? `${n} of ${all} lessons done` : plural(all, "lesson")}</p></div>${n === all ? `<span class="stamp">${icon("check")}</span>` : ""}</a>`; };
const found = q => {
  q = q.trim().toLowerCase();
  if (!q) return `<div class="tiles">${TOPICS.map(tile).join("")}</div>`;
  const hits = TOPICS.flatMap(t => t.lessons.map((l, i) => [t, l, i])).filter(([t, l]) => `${t.name} ${t.tag} ${l.t} ${l.d} ${l.cards.map(c => c[0] + " " + c[1]).join(" ")} ${l.more?.join(" ")} ${l.story?.join(" ")}`.toLowerCase().includes(q));
  const place = LANDS.some(l => plain(`${l.name} ${l.cap}`).includes(plain(q))) ? `<p class="none"><a href="#atlas">Look for “${esc(q)}” in the world atlas</a></p>` : "";
  return place + (hits.length ? `<ol class="path">${hits.map(([t, l, i]) => row(t, l, i, t.name)).join("")}</ol>` : `<p class="none">No lessons mention “${esc(q)}” yet. Try a broader word, such as energy or memory.</p>`);
};
const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const lands = (q, r) => {
  q = plain(q.trim());
  const hits = LANDS.filter(l => (!r || l.region === r) && plain(`${l.name} ${l.cap} ${l.h} ${warText(l.w1)} ${warText(l.w2)}`).includes(q)).sort((a, b) => plain(b.name).startsWith(q) - plain(a.name).startsWith(q));
  return `<p class="count">${hits.length === 1 ? "1 country" : `${hits.length} countries`}</p>${hits.map(l => `<details class="land"><summary><b>${l.name}</b><span>${l.cap}</span></summary><p>${l.h}</p><dl><div><dt>First World War</dt><dd>${warText(l.w1)}</dd></div><div><dt>Second World War</dt><dd>${warText(l.w2)}</dd></div></dl></details>`).join("")}`;
};
const row = (t, l, i, extra) => { const k = `${t.id}-${i}`, d = k in st.done; return `<li ${paint(t)} class="${d ? "done" : ""}"><a href="#lesson-${k}"><span class="dot">${d ? icon("check") : i + 1}</span><span class="what">${extra ? `<small>${extra}</small>` : ""}<b>${l.t}</b><span>${l.d}</span></span><span class="side">${d ? `Best ${st.done[k]}%` : icon("next")}</span></a></li>`; };

function learn() {
  const up = upNext(), t = up ? up[0] : TOPICS[0], fresh = !Object.keys(st.done).length, x = xpToday(), n = due().length;
  return `<section class="hero" ${paint(t)}><div class="wrap"><div>
    <h1>${up ? up[0].lessons[up[1]].t : "You've finished every lesson"}</h1>
    <p>${up ? `${up[0].lessons[up[1]].d}. ${fresh ? "Your first lesson takes about five minutes." : `Next up in ${t.name}.`}` : "Keep it all fresh with daily reviews, or replay a lesson."}</p>
    <a class="btn on" href="${up ? `#lesson-${t.id}-${up[1]}` : "#review"}">${up ? (fresh ? "Start learning" : "Continue") : "Go to review"}</a></div>${art(t.id)}</div></section>
  <section class="wrap today"><div><h2>${x >= st.goal ? "Daily goal reached" : "Today's goal"}</h2>${meter(x / st.goal, "Daily goal")}<p>${x} of ${st.goal} XP</p></div>
    ${n ? `<a class="btn ghost" href="#practice">Review ${plural(n, "question")}</a>` : ""}</section>
  <section class="wrap"><a class="globe" href="#atlas" ${paint(GLOBE)}><div><h2>World atlas</h2><p>Every country: its capital, its history and its part in both world wars.</p></div>${art("atlas")}</a></section>
  <section class="wrap"><div class="bar"><h2>Pick a topic</h2><input id="find" type="search" placeholder="Search lessons" aria-label="Search lessons"></div><div id="found">${found("")}</div></section>
  ${!installed && !framed && st.tip ? `<section class="wrap"><div class="tip">${inky("happy")}<div><h2>Keep Imprint on your home screen</h2>${installHelp()}</div><button class="x" data-do="tip" aria-label="Dismiss">${icon("close")}</button></div></section>` : ""}`;
}
function atlas() {
  const regions = Object.keys(ATLAS);
  return `<section class="hero" ${paint(GLOBE)}><div class="wrap"><div><a class="up" href="#learn">${icon("back")} All topics</a><h1>World atlas</h1><p>${LANDS.length} countries, with their capitals, their history and where they stood in both world wars.</p><a class="btn on" href="#capitals-world">Quiz me on capitals</a></div>${art("atlas")}</div></section>
  <section class="wrap"><h2>Capitals by region</h2><div class="row quizzes">${regions.map(r => `<a class="btn ghost" href="#capitals-${r.toLowerCase()}">${r}</a>`).join("")}</div></section>
  <section class="wrap"><div class="bar"><h2>Every country</h2><div class="filters"><select id="region" aria-label="Region"><option value="">All regions</option>${regions.map(r => `<option>${r}</option>`).join("")}</select><input id="land" type="search" placeholder="Country, capital or event" aria-label="Search countries"></div></div><div id="lands">${lands("", "")}</div>
  <p class="note">Includes the 193 UN members, observer states Palestine and Vatican City, and Kosovo and Taiwan, whose status is disputed. War entries describe the land of today's country, which often didn't exist yet.</p></section>`;
}
function topicPage(t) {
  const n = nextIn(t), i = Math.max(0, n);
  return `<section class="hero" ${paint(t)}><div class="wrap"><div><a class="up" href="#learn">${icon("back")} All topics</a><h1>${t.name}</h1><p>${t.tag}.</p><a class="btn on" href="#lesson-${t.id}-${i}">${n < 0 ? "Replay from the start" : n ? "Continue" : "Start"}</a></div>${art(t.id)}</div></section>
  <section class="wrap"><h2>${doneIn(t)} of ${t.lessons.length} lessons done</h2><ol class="path">${t.lessons.map((l, j) => row(t, l, j)).join("")}</ol></section>`;
}
function review() {
  const n = due().length, all = Object.keys(st.cards), soon = all.map(k => st.cards[k].due).filter(d => d > day()).sort()[0];
  const lv = [["New or missed", k => k.b < 2], ["Getting there", k => k.b === 2 || k.b === 3], ["Well imprinted", k => k.b > 3]].map(([l, f]) => [l, all.filter(k => f(st.cards[k])).length]);
  const when = soon && (soon === day(1) ? "tomorrow" : "on " + new Date(soon + "T12:00").toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }));
  return `<section class="hero" style="--c:#3348e0;--on:#fff"><div class="wrap"><div><h1>${n ? `${plural(n, "question")} to review` : all.length ? "You're all caught up" : "Nothing to review yet"}</h1>
    <p>${n ? "Recalling something just before you forget it is what makes it last." : all.length ? `Your next review is ${when}.` : "Finish a lesson and its questions will come back here, just when you're about to forget them."}</p>
    <a class="btn on" href="${n ? "#practice" : "#learn"}">${n ? "Start review" : "Find a lesson"}</a></div><div class="art seal">${inky(n ? "wow" : "happy")}</div></div></section>
  ${all.length ? `<section class="wrap"><h2>How well it's sticking</h2><div class="bars">${lv.map(([l, v]) => `<div><span>${l}</span><i style="width:${v / all.length * 100}%"></i><b>${v}</b></div>`).join("")}</div><p>Each right answer in a review moves a question up and brings it back later. A miss brings it back today.</p></section>` : ""}`;
}
function you() {
  const lessons = Object.keys(st.done).length, wk = [...Array(7)].map((_, i) => day(i - 6)), top = Math.max(st.goal, ...wk.map(d => st.days[d] || 0));
  return `<section class="wrap"><h1>Your progress</h1><dl class="stats">
    <div style="--c:#ff7447;--on:#1a1440"><dt>Day streak</dt><dd>${streak()}</dd></div><div style="--c:#ffc933;--on:#1a1440"><dt>Total XP</dt><dd>${xpAll()}</dd></div>
    <div style="--c:#7fd8cf;--on:#1a1440"><dt>Lessons done</dt><dd>${lessons}</dd></div><div style="--c:#ff8fa8;--on:#1a1440"><dt>Best streak</dt><dd>${bestStreak()}</dd></div></dl></section>
  <section class="wrap"><h2>Last seven days</h2><div class="week">${wk.map((d, i) => { const v = st.days[d] || 0; return `<div class="${v >= st.goal ? "hit" : ""}"><b>${v}</b><i style="height:${v / top * 110 + 4}px"></i><span>${i === 6 ? "Today" : new Date(d + "T12:00").toLocaleDateString(undefined, { weekday: "short" })}</span></div>`; }).join("")}</div></section>
  <section class="wrap"><h2>Your prints</h2><p>Finish every lesson in a topic to ink its print.</p><div class="prints">${TOPICS.map(t => { const all = doneIn(t) === t.lessons.length; return `<a href="#topic-${t.id}" class="${all ? "" : "blank"}" ${paint(t)}>${art(t.id)}<span>${t.name}</span><small>${all ? "Printed" : `${doneIn(t)} of ${t.lessons.length}`}</small></a>`; }).join("")}</div></section>
  <section class="wrap set"><h2>Settings</h2>
    <fieldset><legend>Daily goal</legend>${[[20, "Light"], [40, "Steady"], [60, "Keen"]].map(([g, l]) => `<label><input type="radio" name="goal" id="goal-${g}" value="${g}" ${st.goal === g ? "checked" : ""}><span>${l}, ${g} XP</span></label>`).join("")}</fieldset>
    <label class="tog"><input type="checkbox" id="sound" ${st.sound ? "checked" : ""}> Sound effects</label>
    <h3>Backup</h3><p>${saves ? "Your progress is saved only on this device, in this browser." : "This browser is blocking storage, so progress will be lost when you close the page."} To move it to another device or to the home screen app, copy your backup code and paste it there.</p>
    <textarea id="code" rows="3" placeholder="Paste a backup code here to restore it" aria-label="Backup code" spellcheck="false"></textarea>
    <div class="row"><button class="btn ghost" data-do="copy">Copy my code</button><button class="btn ghost" data-do="restore">Restore from code</button><button class="btn ghost" data-do="wipe">Reset progress</button></div><p id="msg" role="status"></p>
    ${installed || framed ? "" : `<h3>Install the app</h3>${installHelp()}`}</section>`;
}

/* ---------- lessons and reviews ---------- */
let S = null;                                     // the lesson in progress
const getQ = k => { const [t, l, q] = k.split("-"); return { k, t: topic(t), g: topic(t).lessons[l].g, q: topic(t).lessons[l].qs[q] }; };
function begin(t, l) {
  const L = t.lessons[l], q = L.qs.map((_, i) => getQ(`${t.id}-${l}-${i}`));
  S = { t, l, steps: [{ lecture: L }, ...q], i: 0, missed: new Set(), total: 5 };
  st.last = t.id; save(); step();
}
function practise() {
  const ks = due().slice(0, 10);
  if (!ks.length) { location.replace("#review"); return; }
  S = { t: null, steps: shuffle(ks).map(getQ), i: 0, missed: new Set(), total: ks.length };
  step();
}
function capitals(r) {
  const pool = LANDS.filter(l => l.quiz && (r === "world" || l.region.toLowerCase() === r));
  const steps = shuffle(pool).slice(0, 10).map((l, i) => {
    const near = shuffle(pool.filter(x => x !== l && x.region === l.region)).slice(0, 3), why = `${l.h}`;
    return { k: l.name, t: GLOBE, q: i % 3 === 2 ? ["pick", `${l.cap} is the capital of which country?`, [l.name, ...near.map(x => x.name)], why] : ["pick", `What is the capital of ${l.name}?`, [l.cap, ...near.map(x => x.cap)], why] };
  });
  S = { t: null, quiz: r, steps, i: 0, missed: new Set(), total: steps.length }; step();
}
const visual = v => {
  const [k, a, b] = v;
  if (k === "big") return `<div class="v big"><b>${a}</b><span>${b}</span></div>`;
  if (k === "flow") return `<ol class="v flow">${a.map(s => `<li>${s}</li>`).join("")}</ol>`;
  if (k === "bars") { const m = Math.max(...a.map(r => r[1])); return `<div class="v bars">${a.map(([l, n, s]) => `<div><span>${l}</span><i style="width:${n / m * 100}%"></i><b>${s}</b></div>`).join("")}</div>`; }
  return `<div class="v vs">${[a, b].map(([h, p]) => `<div><b>${h}</b><span>${p}</span></div>`).join("")}</div>`;
};
const askText = { pick: "", fill: "Fill in the blank", true: "True or false?", order: "Tap them in order", match: "Tap a word, then its partner" };
function step() {
  const s = S.steps[S.i], t = S.t || s.t;
  S.checked = false; S.pick = null; S.wrongPair = false;
  let body, foot = `<button class="btn" id="go" disabled>Check</button>`;
  if (s.lecture) {
    body = `<article class="lecture" ${paint(t)}><h1 tabindex="-1">${s.lecture.t}</h1><p class="sub">${s.lecture.d}</p>${s.lecture.cards.map(([h, p, v], i) => `<section class="card">${visual(v)}<div class="txt"><h2>${h}</h2><p>${p}</p>${s.lecture.more?.[i] ? `<p>${s.lecture.more[i]}</p>` : ""}</div></section>`).join("")}${s.lecture.story ? `<section class="story"><h2>${s.lecture.story[0]}</h2><p>${s.lecture.story[1]}</p></section>` : ""}</article>`;
    foot = `<button class="btn" id="go">Start the quiz</button>`;
  } else {
    const [k, text, a] = s.q; let area;
    if (k === "pick" || k === "fill" || k === "true") {
      S.opts = k === "true" ? ["True", "False"] : shuffle(a); S.right = k === "true" ? (a ? "True" : "False") : a[0];
      area = `<div class="opts" role="group" aria-label="Answers">${S.opts.map((o, i) => `<button class="opt" data-o="${i}" aria-pressed="false"><kbd>${i + 1}</kbd><span>${o}</span></button>`).join("")}</div>`;
    } else if (k === "order") {
      do S.opts = shuffle(a); while (S.opts.every((o, i) => o === a[i]));
      S.pick = [];
      area = `<div class="opts">${S.opts.map((o, i) => `<button class="opt" data-o="${i}" aria-pressed="false"><kbd></kbd><span>${o}</span></button>`).join("")}</div>`;
    } else {
      S.left = shuffle(a.map((_, i) => i)); S.rightCol = shuffle(a.map((_, i) => i)); S.matched = 0; foot = `<button class="btn" id="go" disabled>Continue</button>`;
      area = `<div class="pairs"><div>${S.left.map(i => `<button class="opt" data-l="${i}" aria-pressed="false"><span>${a[i][0]}</span></button>`).join("")}</div><div>${S.rightCol.map(i => `<button class="opt" data-r="${i}" aria-pressed="false"><span>${a[i][1]}</span></button>`).join("")}</div></div>`;
    }
    const hint = s.again ? "Let's try this one again" : askText[k];
    body = `<div class="ask"><p class="hint">${S.t ? "" : `${t.name}${hint ? ": " : ""}`}${hint}</p><h1 tabindex="-1">${text.replace("___", `<span class="gap"><span class="sr">blank</span></span>`)}</h1>${area}</div>`;
  }
  main.innerHTML = `<div class="lesson"><header><button class="x" data-do="quit" aria-label="Leave">${icon("close")}</button>${meter(S.i / S.steps.length, "Lesson progress")}</header><div class="stage">${body}</div><footer><div id="fb" role="status"></div>${foot}</footer></div>`;
  scrollTo(0, 0); main.querySelector("h1").focus({ preventScroll: true });
}
function verdict(ok) {
  const s = S.steps[S.i], [k, , a, why] = s.q; S.checked = true;
  if (!ok) { if (!s.again) S.missed.add(s.k); S.steps.push({ ...s, again: true }); }
  if (!s.g) play(ok ? [523, 784] : [220, 175]);
  const answer = k === "order" ? a.join(", ") : S.right;
  $(".lesson").classList.add(ok ? "ok" : "no");
  $("#fb").innerHTML = `${s.g ? "" : inky(ok ? "wow" : "oops")}<div><b>${ok ? "That's right" : k === "match" ? "All matched, with a slip" : `Answer: ${answer}`}</b><p>${why || (ok ? "Every pair in place." : "You'll see this one again before you finish.")}</p></div>`;
  const go = $("#go"); go.disabled = false; go.textContent = "Continue"; go.focus({ preventScroll: true });
  main.querySelectorAll(".opt").forEach(b => b.disabled = true);
  main.querySelector("[role=progressbar] i").style.width = `${(S.i + 1) / S.steps.length * 100}%`;
}
function check() {
  const [k, , a] = S.steps[S.i].q, btn = main.querySelectorAll(".opt");
  if (k === "order") {
    btn.forEach((b, i) => b.classList.add(a[S.pick.indexOf(i)] === S.opts[i] ? "good" : "bad"));
    return verdict(S.pick.every((o, i) => S.opts[o] === a[i]));
  }
  const ok = S.opts[S.pick] === S.right;
  btn.forEach((b, i) => { if (S.opts[i] === S.right) b.classList.add("good"); else if (i === S.pick) b.classList.add("bad"); });
  verdict(ok);
}
function choose(b) {
  if (S.checked) return;
  const k = S.steps[S.i].q[0], btns = [...main.querySelectorAll(".opt")];
  if (k === "match") {
    const side = "l" in b.dataset ? "l" : "r", cur = S.pick;
    btns.forEach(x => { x.classList.remove("bad"); x.setAttribute("aria-pressed", "false"); });
    if (!cur || cur.side === side) { S.pick = { side, b }; b.setAttribute("aria-pressed", "true"); return; }
    S.pick = null;
    if (cur.b.dataset[cur.side] === b.dataset[side]) {
      [cur.b, b].forEach(x => { x.classList.add("good"); x.disabled = true; }); S.matched++;
      if (S.matched === S.left.length) verdict(!S.wrongPair); else play([523]);
    } else { S.wrongPair = true; [cur.b, b].forEach(x => x.classList.add("bad")); play([220]); }
    return;
  }
  const o = +b.dataset.o;
  if (k === "order") {
    S.pick = S.pick.includes(o) ? S.pick.filter(x => x !== o) : [...S.pick, o];
    btns.forEach((x, i) => { const p = S.pick.indexOf(i); x.setAttribute("aria-pressed", p >= 0); x.querySelector("kbd").textContent = p >= 0 ? p + 1 : ""; });
    $("#go").disabled = S.pick.length < S.opts.length; return;
  }
  S.pick = o; btns.forEach((x, i) => x.setAttribute("aria-pressed", i === o)); $("#go").disabled = false;
}
function advance() {
  const s = S.steps[S.i];
  if (s.q && !S.checked) return check();
  if (++S.i < S.steps.length) step(); else finish();
}
function finish() {
  const right = S.total - S.missed.size, xp = (S.t ? 10 : 5) + right * 2, before = streak(), pct = Math.round(right / S.total * 100), was = xpToday();
  if (!S.quiz) for (const k of new Set(S.steps.filter(s => s.q).map(s => s.k))) {
    const old = st.cards[k], early = old && old.due > day();
    const b = S.missed.has(k) ? 0 : !old ? 1 : early ? old.b : Math.min(GAPS.length - 1, old.b + 1);
    st.cards[k] = { b, due: early && b ? old.due : day(GAPS[b]) };
  }
  st.days[day()] = was + xp;
  let next = "", newPrint = false;
  if (S.t) {
    const k = `${S.t.id}-${S.l}`, had = doneIn(S.t);
    st.done[k] = Math.max(st.done[k] || 0, pct);
    newPrint = had < S.t.lessons.length && doneIn(S.t) === S.t.lessons.length;
    const u = upNext(); if (u) next = `<a class="btn" href="#lesson-${u[0].id}-${u[1]}">Next: ${u[0].lessons[u[1]].t}</a>`;
  } else if (S.quiz) next = `<button class="btn" data-do="again" data-r="${S.quiz}">Another round</button>`;
  else if (due().length) next = `<button class="btn" data-do="more">Keep reviewing</button>`;
  const grave = S.t?.lessons[S.l].g; save(); if (!grave) play([523, 659, 784, 1047]);
  const now = streak(), goal = was < st.goal && was + xp >= st.goal;
  const t = S.t, home = t ? `#topic-${t.id}` : S.quiz ? "#atlas" : "#learn";
  main.innerHTML = `<div class="end" ${t ? paint(t) : `style="--c:#3348e0;--on:#fff"`}><div class="print">${t ? art(t.id) : inky("wow")}</div>
    <h1 tabindex="-1">${newPrint ? `${t.name} is printed` : t ? (grave ? "Lesson finished" : "Lesson imprinted") : S.quiz ? "Quiz done" : "Review done"}</h1>
    <p>${newPrint ? "You've finished every lesson in this topic. The print is yours." : goal ? "That's your daily goal reached." : now > before ? `Your streak is now ${plural(now, "day")}.` : S.quiz ? (S.missed.size ? "The more rounds you play, the more will stick." : "A perfect round.") : S.missed.size ? "The ones you missed are waiting in Review." : "Not a single slip."}</p>
    <dl><div><dt>XP earned</dt><dd>${xp}</dd></div><div><dt>Right first time</dt><dd>${right} of ${S.total}</dd></div><div><dt>Streak</dt><dd>${now}</dd></div></dl>
    <div class="row">${next}<a class="btn ghost" href="${home}">Done</a></div></div>`;
  S = null; scrollTo(0, 0); main.querySelector("h1").focus({ preventScroll: true });
}

/* ---------- routing and events ---------- */
function render(top = true) {
  const h = location.hash.slice(1), [a, b, c] = h.split("-"), t = topic(b);
  S = null; if ($("dialog").open) $("dialog").close();
  const busy = (a === "lesson" && t?.lessons[c]) || a === "practice" || (a === "capitals" && (b === "world" || Object.keys(ATLAS).some(r => r.toLowerCase() === b)));
  document.body.classList.toggle("busy", !!busy);
  const tab = a === "review" || a === "you" ? a : "learn";
  document.querySelectorAll("nav a").forEach(x => x.getAttribute("href") === "#" + tab ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"));
  $("#streak").textContent = streak(); $("#xp").textContent = xpAll(); $("#due").textContent = due().length || "";
  if (busy) return a === "capitals" ? capitals(b) : a === "practice" ? practise() : begin(t, +c);
  main.innerHTML = a === "atlas" ? atlas() : a === "topic" && t ? topicPage(t) : a === "review" ? review() : a === "you" ? you() : learn();
  if (top) scrollTo(0, 0);
}
const ask = (title, text, yes, act) => {
  const d = $("dialog"); d.innerHTML = `<h2>${title}</h2><p>${text}</p><div class="row"><button class="btn" data-no>Cancel</button><button class="btn ghost" data-yes>${yes}</button></div>`;
  d.querySelector("[data-no]").onclick = () => d.close(); d.querySelector("[data-yes]").onclick = () => { d.close(); act(); }; d.showModal();
};
const say = m => { $("#msg").textContent = m; };
const acts = {
  quit: () => { const leave = () => { location.hash = S?.t ? `topic-${S.t.id}` : S?.quiz ? "atlas" : "review"; }; S.i ? ask("Leave now?", "Your progress in this session won't be saved.", "Leave", leave) : leave(); },
  more: () => practise(),
  again: b => capitals(b.dataset.r),
  tip: () => { st.tip = false; save(); render(false); },
  install: async () => { const p = prompter; prompter = null; await p?.prompt(); render(false); },
  copy: async () => { const c = btoa(JSON.stringify(st)); $("#code").value = c; try { await navigator.clipboard.writeText(c); say("Copied. Paste it into Imprint on your other device."); } catch { $("#code").select(); say("Your code is in the box. Copy it from there."); } },
  restore: () => {
    let x; try { x = JSON.parse(atob($("#code").value.trim())); } catch {}
    if (!x || typeof x !== "object" || !x.days) return say("That isn't a complete backup code. Copy it again and paste all of it.");
    ask("Replace your progress?", "The backup will replace everything saved on this device.", "Replace", () => { st = clean(x); save(); render(); });
  },
  wipe: () => ask("Reset all progress?", "This erases your XP, streak, prints and reviews on this device.", "Reset", () => { st = clean(null); save(); render(); })
};
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.do) acts[b.dataset.do](b); else if (S && b.id === "go") advance(); else if (S && b.classList.contains("opt")) choose(b);
});
document.addEventListener("input", e => {
  if (e.target.id === "find") $("#found").innerHTML = found(e.target.value);
  if (e.target.id === "land" || e.target.id === "region") $("#lands").innerHTML = lands($("#land").value, $("#region").value);
  if (e.target.name === "goal") { st.goal = +e.target.value; save(); render(false); $("#goal-" + st.goal).focus({ preventScroll: true }); }
  if (e.target.id === "sound") { st.sound = e.target.checked; save(); play([523, 784]); }
});
document.addEventListener("keydown", e => {
  if (!S || $("dialog").open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-9]$/.test(e.key)) main.querySelectorAll(".opt[data-o]")[e.key - 1]?.click();
  else if (e.key === "Enter" && !e.target.closest("button")) { e.preventDefault(); const g = $("#go"); if (!g.disabled) g.click(); }
});
addEventListener("hashchange", () => render());
let seen = day(); document.addEventListener("visibilitychange", () => { if (!document.hidden && day() !== seen) { seen = day(); if (!S) render(false); } });
render();
if ("serviceWorker" in navigator && !framed && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
}
