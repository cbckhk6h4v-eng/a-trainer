// Uses the built app in a real browser and checks that its main jobs still work.
//   node .github/tests/app.test.js [folder that holds index.html]
// Needs playwright-core. Set CHROME to a browser's path if Playwright has none of its own.
const { chromium } = require("playwright-core"), http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, "../..")), ONLY = process.argv[3];
const TYPES = { html: "text/html", js: "text/javascript", css: "text/css", webp: "image/webp", png: "image/png", pdf: "application/pdf", webmanifest: "application/manifest+json", woff2: "font/woff2", ics: "text/calendar" };
const KEY = "analyst-trainer-1", tests = [];
const test = (name, run, options = {}) => tests.push({ name, run, options });
const same = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };
const ok = (v, what) => { if (!v) throw new Error(what); };
const date = o => { const d = new Date(); d.setDate(d.getDate() + o); return d.toLocaleDateString("sv"); };

// What a page needs: open the app with some saved progress, tap by action, and read what was saved.
function hand(page, url) {
  const h = {
    page, url,
    async open(saved = {}, hash = "") {
      await page.goto(url + "manifest.webmanifest");
      const t = Date.now() - 36e5, all = { set: { tour: { v: 1, t }, start: { v: 1, t }, place: { v: "", t }, ...saved.set }, ...saved };
      all.set = { tour: { v: 1, t }, start: { v: 1, t }, place: { v: "", t }, ...saved.set };
      for (const g of Object.values(all)) for (const e of Object.values(g)) e.t ||= t;
      await page.evaluate(([k, s]) => { localStorage.clear(); localStorage.setItem(k, s); }, [KEY, JSON.stringify(all)]);
      await page.goto(url + hash); await page.waitForSelector("#main h1");
    },
    async tap(a, v) { const s = `[data-a="${a}"]${v == null ? "" : `[data-v="${v}"]`}`; await page.evaluate(s => { const b = document.querySelector(s); if (!b) throw new Error("No button " + s); b.click(); }, s); await page.waitForTimeout(60); },
    text: () => page.evaluate(() => document.getElementById("main").textContent),
    saved: () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY),
    has: s => page.evaluate(s => !!document.querySelector(s), s),
    // Answers quiz questions by finding each one in the question list. Generated questions get "not sure".
    async answer(n) { for (let i = 0; i < n; i++) { await page.evaluate(() => { const l = [...document.querySelectorAll("[data-a=pick]")]; l[0].click(); }); await page.waitForTimeout(40); await h.tap("next"); } },
    copied: () => page.evaluate(() => window.CLIP),
  };
  return h;
}

test("every main screen opens", async h => {
  await h.open();
  for (const t of ["programme", "explore", "today"]) { await h.page.goto(`${h.url}#${t === "programme" ? "program" : t}`); await h.page.waitForTimeout(80); ok((await h.text()).length > 100, t + " is empty"); }
});
test("the next task is on the first screen", async h => {
  await h.open(); const y = await h.page.evaluate(() => document.querySelector(".big1").getBoundingClientRect().bottom); ok(y < 500, "the start button is at " + y);
});
test("the police guide opens as a document, also without a connection", async h => {
  await h.open(); await h.page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 });
  const get = () => h.page.evaluate(async () => { const r = await fetch("Intelligence-management-app-professional-guidance-2025.pdf"); const b = new Uint8Array(await r.arrayBuffer()); return [r.headers.get("content-type"), String.fromCharCode(...b.slice(0, 4))]; });
  same(await get(), ["application/pdf", "%PDF"], "the guide");
  await h.page.context().setOffline(true); same(await get(), ["application/pdf", "%PDF"], "the guide offline");
  await h.page.reload(); await h.page.waitForSelector("#main h1"); ok(await h.has(".big1"), "the app did not open offline"); await h.page.context().setOffline(false);
}, { worker: true });
test("the week moves on after enough practice, with some days unfinished", async h => {
  const days = {}; for (let i = 1; i < 8; i++) days[date(-i)] = { quiz: 6, words: 1, game: i % 2, write: 0, wk: 1 };
  await h.open({ days }); ok(await h.has("#move"), "no offer to move on"); await h.tap("setweek", 2); same((await h.saved()).set.week.v, 2, "the week");
});
test("moving past an unsigned gate asks first", async h => {
  const days = {}; for (let i = 1; i < 8; i++) days[date(-i)] = { quiz: 6, words: 1, game: 1, write: 1, wk: 3 };
  await h.open({ set: { week: { v: 3 } }, days }); await h.tap("setweek", 4); same((await h.saved()).set.week.v, 3, "the week before a choice"); ok(/not signed off/.test(await h.text()), "no warning");
  await h.tap("setweek", 4); same((await h.saved()).set.week.v, 4, "the week after choosing to go on");
});
test("an unfinished quiz survives a reload, Back and Leave", async h => {
  await h.open(); await h.tap("quiz"); await h.answer(3);
  await h.page.reload(); await h.page.waitForTimeout(200); if (await h.has("#held")) await h.tap("resume"); same(await h.page.evaluate(() => document.querySelector(".top").textContent.includes("4")), true, "question 4 after a reload");
  await h.page.goBack(); await h.page.waitForTimeout(150); ok(await h.has("#held"), "Back lost the quiz"); await h.tap("resume");
  await h.tap("quit"); ok(await h.has("#held"), "Leave lost the quiz"); await h.tap("resume"); await h.answer(5); ok((await h.saved()).days[date(0)].quiz, "the quiz was not recorded");
});
test("two open tabs keep each other's work", async h => {
  await h.open(); const other = hand(await h.page.context().newPage(), h.url); await other.page.goto(h.url); await other.page.waitForSelector("#main h1");
  await h.tap("quiz"); await h.answer(8); await other.page.evaluate(() => { location.hash = "program"; }); await other.page.waitForTimeout(80); await other.tap("week", "1");
  await other.page.evaluate(() => document.querySelector("main input[type=checkbox]").click()); await other.page.waitForTimeout(100);
  const s = await other.saved(); ok(s.days[date(0)]?.quiz, "the first tab's quiz was lost"); ok(Object.keys(s.done).length, "the second tab's work was lost");
});
test("the app says so when the device will not save", async h => {
  await h.open(); await h.page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error("full"); }; }); await h.tap("quiz"); await h.answer(1);
  ok(await h.page.evaluate(() => { const w = document.getElementById("warn"); return !w.hidden && /not being saved/.test(w.textContent); }), "no warning");
});
test("the quiz does not repeat right answers the next day", async h => {
  await h.open(); await h.tap("quiz"); const seen = await h.page.evaluate(() => { const o = []; for (let i = 0; i < 8; i++) { const t = document.querySelector(".q").textContent, q = QUIZ.find(x => x[0] === t); o.push(t); const l = [...document.querySelectorAll("[data-a=pick]")]; (q ? l.find(b => b.textContent.trim() === q[1][q[2]]) || l[0] : l[0]).click(); document.querySelector("[data-a=next]").click(); } return o; });
  same(new Set(seen).size, 8, "different questions"); const s = await h.saved(), right = Object.keys(s.q).filter(i => s.q[i].ok); for (const g of Object.values(s)) for (const e of Object.values(g)) e.t -= 864e5; s.days = { [date(-1)]: s.days[date(0)] };
  await h.open(s); await h.tap("quiz"); const again = await h.page.evaluate(() => { const o = []; for (let i = 0; i < 8; i++) { o.push(document.querySelector(".q").textContent); document.querySelector("[data-a=pick]").click(); document.querySelector("[data-a=next]").click(); } return o; });
  const old = await h.page.evaluate(r => r.map(i => QUIZ[i][0]), right); same(again.filter(q => old.includes(q)), [], "repeated questions");
});
const draft = async (h, id, text) => { await h.page.goto(h.url + "#today"); await h.page.goto(h.url + "#write"); await h.page.waitForTimeout(80); await h.tap("drill", id); await h.page.fill("#draft", text); await h.tap("check", id); return h.page.textContent("#result"); };
test("the writing checker refuses nonsense and accepts its own model answers", async h => {
  await h.open({}, "#write"); const d = await h.page.evaluate(() => { const b = [...document.querySelectorAll('[data-a="drill"]')].map(x => x.dataset.v); return DRILLS.filter(d => b.includes(d.id)).map(d => [d.id, d.m]); });
  ok(d.length, "no drills listed"); const bad = await draft(h, d[0][0], "It is likely that banana banana banana purple seven sideways likely table within weeks."); ok(!/Noticed/.test(bad) || /Look again/.test(bad), "nonsense was praised: " + bad.slice(0, 200));
  for (const [id, model] of d.slice(0, 5)) { await draft(h, id, model); same(await h.page.evaluate(() => [...document.querySelectorAll("#result mark:not(.good)")].map(m => m.textContent)), [], `flags on the model answer for ${id}`); }
});
test("a forecast can be scored and the score taken back", async h => {
  await h.open({ fc: { fa: { q: "Will it rain?", p: 70, c: date(-1) } } }, "#program"); await h.tap("forecasts"); await h.page.evaluate(() => document.querySelector('[data-a="res"]').click()); ok(typeof (await h.saved()).fc.fa.r === "number", "not scored"); await h.tap("unres", "fa"); same((await h.saved()).fc.fa.r, null, "the score");
});
test("only a mentor's marks pass a gate", async h => {
  await h.open({ set: { week: { v: 3 } } }, "#program"); await h.tap("week", 3);
  for (let i = 0; i < 3; i++) await h.page.evaluate(i => document.querySelector(`[data-a="mark"][data-v="g3-${i}"][data-m="3"]`)?.click(), i);
  ok(!/Passed/.test(await h.page.textContent("#gate")), "self-marks passed the gate"); await h.tap("gask", 3); await h.page.waitForTimeout(100); const ask = await h.copied(); ok(ask.includes("#gate="), "no link to a gate");
  const m = hand(await h.page.context().newPage(), h.url); await m.page.goto(h.url + "#" + ask.split("#")[1]); await m.page.waitForSelector("#srows");
  const rows = await m.page.evaluate(() => document.querySelectorAll("#srows .grade").length); for (let i = 0; i < rows; i++) await m.page.evaluate(i => document.querySelector(`[data-a="sset"][data-v="${i}"][data-m="2"]`).click(), i);
  await m.page.fill("#sb", "Test mentor"); await m.tap("ssend"); await m.page.waitForTimeout(100); const back = await m.copied(); ok(back?.includes("#signed="), "no marks to send back");
  await h.page.fill("#gin", back); await h.tap("gadd"); await h.page.waitForTimeout(150); ok(/Passed/.test(await h.page.textContent("#gate")), "the mentor's marks did not pass the gate");
});
test("the course ends with results and a lighter week", async h => {
  const days = {}; for (let i = 1; i < 9; i++) days[date(-i)] = { quiz: 6, words: 1, game: 1, write: 1, wk: 12 };
  await h.open({ set: { week: { v: 12 } }, days }); await h.tap("after"); ok(/The 12 weeks are done/.test(await h.text()), "no results"); await h.tap("rescopy"); await h.page.waitForTimeout(60); ok(/RESULTS/.test(await h.copied()), "results were not copied");
  await h.tap("tab", "today"); ok(/Forecasts scored/.test(await h.text()), "no light week");
});
test("clearing progress clears all of it, and can keep settings", async h => {
  await h.open({ set: { week: { v: 4 }, track: { v: "police" }, reviewer: { v: "me" }, text: { v: "l" }, "tf-use": { v: "x" } }, q: { 0: { ok: 1, n: 1 } } }, "#program"); await h.tap("reset"); await h.page.evaluate(() => document.querySelector('[data-a="resetYes"]:not([data-v="all"])').click()); await h.page.waitForTimeout(80);
  const s = await h.saved(); same([s.set.week.v, s.set.track.v, s.set.reviewer.v, Object.keys(s.q).length], [1, "police", "", 0], "after clearing");
});
test("a saved copy brings progress to another device", async h => {
  await h.open({ q: { 0: { ok: 1, n: 1 } } }, "#program"); await h.tap("phone"); await h.tap("bcopy"); await h.page.waitForTimeout(150); const code = await h.copied(); ok(code, "nothing was copied");
  await h.open({}, "#program"); await h.tap("code"); await h.page.fill("#cin", code); await h.tap("copen"); await h.page.waitForTimeout(200); ok((await h.saved()).q[0], "the copy was not added");
});
test("a mentor can open the marking page from Programme", async h => {
  await h.open({}, "#program"); await h.tap("marking"); ok(/Mark a trainee/.test(await h.page.textContent("#main h1")), "the marking page did not open");
});
test("no action is defined twice", async h => {
  const s = fs.readFileSync(path.join(ROOT, "app.js"), "utf8"), i = s.indexOf("const DO = {"), names = [...s.slice(i, s.indexOf("\n};", i)).matchAll(/(?:^  |, |\}, )(?:async )?([a-zA-Z0-9]+)(?:\([a-z_, ]*\) \{|: (?:\([a-z_, ]*\)|[a-z]) =>)/gm)].map(m => m[1]);
  ok(names.length > 80, "the actions were not found"); same(names.filter((n, i) => names.indexOf(n) !== i), [], "actions defined twice");
});
test("Back and the page title stay in reach on a long page", async h => {
  await h.open({}, "#program"); await h.tap("week", 3); await h.page.evaluate(() => scrollTo(0, 1200)); await h.page.waitForTimeout(150);
  ok(await h.page.evaluate(() => { const r = document.querySelector("#back button").getBoundingClientRect(); return r.top >= 0 && r.bottom < 80 && getComputedStyle(document.getElementById("bartitle")).opacity === "1"; }), "the bar scrolled away");
  await h.page.click("#back button"); ok(/12.week programme/.test(await h.page.textContent("#main h1")), "Back did not go back");
});
test("each section of the menu keeps its place", async h => {
  await h.open({}, "#program"); await h.tap("week", 3); await h.page.evaluate(() => scrollTo(0, 600)); await h.tap("nav", "today"); await h.tap("nav", "program");
  same(await h.page.evaluate(() => [document.querySelector("#back button") !== null, Math.round(scrollY)]), [true, 600], "the place in Programme"); await h.tap("nav", "program"); ok(!await h.has("#back button"), "a second tap did not go to the first page");
});
test("a step that cannot be undone asks first, and Cancel and Back both stop it", async h => {
  const fc = { fa: { q: "Will it rain?", p: 70, c: date(3) } }; await h.open({ fc }, "#program"); await h.tap("forecasts"); await h.tap("fdel", "fa"); ok(await h.has("#dlg[open]"), "no question"); await h.tap("dlgno"); ok(!await h.has("#dlg[open]") && !(await h.saved()).fc.fa.del, "Cancel deleted it");
  await h.tap("fdel", "fa"); await h.page.goBack(); await h.page.waitForTimeout(100); ok(!await h.has("#dlg[open]"), "Back left the question open"); await h.tap("forecasts"); await h.tap("fdel", "fa"); await h.tap("fdelyes", "fa"); ok((await h.saved()).fc.fa.del, "not deleted");
});
test("a tap on the map opens the nearest week", async h => {
  await h.open(); for (const n of [1, 5, 11]) { const c = await h.page.evaluate(n => { const r = document.querySelector(`.map [data-v="${n}"] .s`).getBoundingClientRect(); return [r.x + r.width / 2 + 12, r.y + r.height / 2 + 6]; }, n); await h.page.touchscreen.tap(...c); await h.page.waitForTimeout(80); ok((await h.text()).includes("Week " + n + ","), "week " + n + " did not open"); await h.tap("tab", "today").catch(() => h.tap("nav", "today")); }
});
for (const [os, ua, size] of [["iPhone", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1", 44], ["Android", "Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36", 48]])
  test(`buttons are big enough to tap on ${os}`, async h => {
    await h.open({ set: { week: { v: 3 }, track: { v: "police" } } }); const small = () => h.page.evaluate(n => [...document.querySelectorAll("button,select,summary,input:not([type=checkbox]),li>a:only-child")].filter(e => e.checkVisibility() && !e.closest("svg")).map(e => [e.textContent.trim().slice(0, 20) || e.id, Math.round(e.getBoundingClientRect().height), Math.round(e.getBoundingClientRect().width)]).filter(x => x[1] < n || x[2] < n), size);
    for (const [a, v] of [["program"], ["week", "3"], ["sector", ""], ["words"], ["games"], ["labs"], ["forecasts"], ["plan12"], ["quiz"]]) { if (a === "program") await h.page.goto(h.url + "#program"); else await h.page.evaluate(([a, v]) => { const b = document.createElement("button"); b.dataset.a = a; if (v != null) b.dataset.v = v; document.body.append(b); b.click(); b.remove(); }, [a, v]); await h.page.waitForTimeout(60); same(await small(), [], `too small on ${a}`); }
  }, { ua });
test("nothing runs off the side of a small phone, upright or on its side", async h => {
  await h.open(); for (const size of [[320, 640], [740, 340]]) { await h.page.setViewportSize({ width: size[0], height: size[1] }); for (const t of ["today", "program", "explore"]) { await h.page.goto(h.url + "#" + t); await h.page.waitForTimeout(80); const w = await h.page.evaluate(() => document.documentElement.scrollWidth); ok(w <= size[0] + 1, `${t} is ${w} wide on a screen of ${size[0]}`); } }
});

(async () => {
  const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TYPES[path.extname(f).slice(1)] || "text/plain" }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => server.listen(0, r)); const url = `http://localhost:${server.address().port}/`, browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  let failed = 0; const list = tests.filter(t => !ONLY || t.name.includes(ONLY));
  const one = async ({ name, run, options }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, serviceWorkers: options.worker ? "allow" : "block", ...(options.ua ? { userAgent: options.ua } : {}) }), page = await context.newPage(), faults = [];
    await context.addInitScript(() => { Object.defineProperty(navigator, "clipboard", { value: { writeText: async t => { window.CLIP = t; } } }); });
    page.on("pageerror", e => faults.push(e.message));
    try { await run(hand(page, url)); if (faults.length) throw new Error("script fault: " + faults[0]); console.log("ok    " + name); } catch (e) { failed++; console.log(`FAIL  ${name}\n      ${e.message.split("\n").slice(0, 3).join(" ")}`); }
    await context.close();
  };
  while (list.length) await Promise.all(list.splice(0, 4).map(one));
  await browser.close(); server.close(); console.log(failed ? `${failed} failed` : "All passed"); process.exit(failed ? 1 : 0);
})();
