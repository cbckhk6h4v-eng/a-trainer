// Discipline labs. One fictional case runs through all of them. All data is invented and drawn by this file.
// Step kinds: choice {q,o:[right,...],e}, multi {q,items,right:[index],e}, order {q,items in the right order,e},
// spot {q,scene,hits,decoys,e}, place {q,e}, slide {q,min,max,target,tol,e}, ask {q,budget,items}.
// "tool" names a drawing in TOOLS, shown above the question.
const CASE = { q: "What is the Kestrel group doing at Carrow airfield?", h: ["Assembling drones", "Smuggling goods by light aircraft", "Running a relief camp"] };
const LABS = [
{ id: "osint", ab: "OSINT", n: "Open source", core: 1, b: "Trace a viral claim back to its first post.",
  is: "Information anyone can lawfully obtain: posts, news, registers, maps, broadcasts.", good: "Fast, cheap and easy to share.", weak: "Copies look like corroboration, and anyone can post anything.",
  real: [["Bellingcat’s toolkit", "https://bellingcat.gitbook.io/toolkit"], ["Berkeley Protocol on online investigations", "https://humanrights.berkeley.edu/programs/investigations/berkeley-protocol"]],
  steps: [
   { k: "order", q: "Four posts mention night flights at Carrow. Tap them in the order they were posted, earliest first. Watch the time zones.", items: ["Farmer’s own photo: “Third plane tonight.” 3 May, 23:40 (UTC+1)", "@tarnwatch, same photo: “Look at this!” 4 May, 01:05 (UTC+2)", "Overseas forum, same photo. 3 May, 19:20 (UTC-4)", "Harlow News article using the photo. 4 May, 09:15 (UTC+1)"], e: "In UTC they were posted at 22:40, 23:05, 23:20 and 08:15 the next day. The farmer’s post is the original. The rest are copies, so this is one source." },
   { k: "choice", q: "Which search is most likely to find posts made before the farmer’s?", o: ["“Carrow” (plane OR flight) before:2026-05-04", "“Carrow” (plane OR flight) after:2026-05-04", "plane flight night airfield", "“Look at this!” Carrow"], e: "It names the place, allows either word and leaves out anything posted after 3 May. The others return later copies or unrelated results." }],
  f: "A farmer posted a photo of a “third plane tonight” at 2240 UTC on 3 May. Later posts copy it." },
{ id: "imint", ab: "IMINT", n: "Imagery", core: 1, b: "Compare two overhead images and find what changed.",
  is: "Information from images: satellite, aerial, handheld, radar.", good: "Shows what was there, where and when.", weak: "Cloud, resolution and timing limit it, and it rarely shows intent.",
  real: [["ESA’s guide to the Copernicus Browser", "https://www.esa.int/Education/Copernicus_Browser_guide"], ["NASA remote sensing course", "https://earthdata.nasa.gov/learn/trainings/fundamentals-remote-sensing"]],
  steps: [
   { k: "spot", tool: "imagery", q: "Drag the slider to compare 1 May with 8 May. Tap the four changes that matter.", n: 4, hits: [["New shed", 205, 38, 46, 30], ["Row of six containers", 262, 88, 74, 18], ["New track to the road", 222, 70, 14, 62], ["Light aircraft on the apron", 122, 92, 26, 26]], decoys: [["The crop has changed colour. That is seasonal, not activity.", 14, 150, 100, 78]], e: "New shed, containers, track and aircraft. The field changed colour too, but crops do that every spring." },
   { k: "choice", tool: "imagery", q: "Switch the resolution to 10 m. Which claim can that image still support?", o: ["A large new building has appeared", "The aircraft has one engine", "The containers are padlocked", "Two people are standing by the shed"], e: "At 10 m the 46 m shed still covers several pixels. The other details are smaller than one pixel." },
   { k: "choice", q: "Which sentence reports only what the images show?", o: ["“A shed of about 46 by 30 m was built between 1 and 8 May.”", "“The group has built a drone factory at the airfield.”", "“The site is clearly being prepared for an operation.”", "“The containers were delivered by a foreign supplier.”"], e: "It reports what is visible, with size and dates. The others claim purpose or origin, which the image cannot show." }],
  f: "Between 1 and 8 May a 46 by 30 m shed, a track and six containers appeared at the airfield." },
{ id: "geoint", ab: "GEOINT", n: "Geospatial", core: 1, b: "Find where a photo was taken, using bearings and shadow.",
  is: "Combining imagery, maps and location data to explain activity on the ground.", good: "Ties separate reports to one place and time.", weak: "A precise position can hide a wrong assumption.",
  real: [["Bellingcat’s note on SunCalc, for shadows", "https://bellingcat.gitbook.io/toolkit/more/all-tools/suncalc"], ["Bellingcat’s geolocation guides", "https://bellingcat.gitbook.io/toolkit/resources/guides-and-handbooks"]],
  steps: [
   { k: "place", tool: "bearings", q: "A photo of crates shows the church on a bearing of 060° and the water tower on 330°. Tap the map to move the camera until both bearings match.", e: "Two bearings cross at one point, about 400 m south-west of the runway. A third landmark would confirm it." },
   { k: "slide", tool: "shadow", q: "In the photo, a 3 m post casts a 5.2 m shadow. Move the sun until the shadow matches.", min: 10, max: 80, start: 60, target: 30, tol: 2, unit: "° sun height", e: "The sun was about 30° above the horizon. With the place and date, that narrows the photo to one time in the morning and one in the afternoon." }],
  f: "A photo of long crates was taken about 400 m south-west of the runway." },
{ id: "sigint", ab: "SIGINT", n: "Signals", core: 1, b: "Read a waterfall display and map a radio network.",
  is: "Information from signals: communications, radar and other emissions.", good: "Can show activity, timing and links between stations.", weak: "Encryption, silence and deception. A signal is not a person.",
  real: [["Signal Identification Guide, a library of recorded examples", "https://www.sigidwiki.com/"], ["UK law on listening to radio, Wireless Telegraphy Act section 48", "https://www.legislation.gov.uk/ukpga/2006/36/section/48"]],
  steps: [
   { k: "choice", tool: "waterfall", q: "Time runs down the display and frequency runs across. Which signal is a beacon that sends short bursts at a fixed interval?", o: ["B", "A", "C", "D"], keep: 1, e: "A is a constant carrier, C hops between frequencies and D is irregular, like speech. Only B repeats evenly." },
   { k: "slide", tool: "waterfall", q: "The display covers 60 seconds. How often does B send?", min: 2, max: 30, start: 20, target: 10, tol: 0, unit: " seconds apart", e: "B sends six bursts in 60 seconds, or one every 10. A regular interval suggests an automatic device." },
   { k: "choice", tool: "network", q: "These are call counts between six stations. No content is available. What can you say?", o: ["R2 links the others and may be a control station", "R2 is the group’s commander", "R5 and R6 are planning something", "R2 is based at the airfield"], e: "The pattern shows a hub. It does not give identity, content or place." }],
  f: "An automatic beacon sends every 10 seconds near the airfield. One station, R2, links the other five." },
{ id: "humint", ab: "HUMINT", n: "Human", core: 1, b: "Debrief a willing witness with only four questions.",
  is: "Information from people, most of it given openly in interviews and debriefs.", good: "Can reach plans, reasons and atmosphere.", weak: "Memory, motive and hearsay. Your questions can shape the answer.",
  real: [["ODNI on the six disciplines", "https://archive.dni.gov/index.php/what-we-do/what-is-intelligence"], ["College of Policing 3x5x2 grading", "https://www.college.police.uk/app/intelligence-management/completing-intelligence-report"]],
  steps: [
   { k: "ask", q: "A delivery driver has offered to talk. He has already told you that he unloaded crates, that a guard spoke to him and that planes come at night. He is not a suspect and can stop at any time. Choose four questions.", budget: 4, items: [
     ["Tell me everything you saw at the airfield.", "“I unloaded nine wooden crates, long ones, about two metres. The shed smelled of fuel.”", 1, "Open. It lets him lead and gives the most."],
     ["You saw drones, didn’t you?", "“Er, I suppose they could have been, yes.”", 0, "Leading. You put the idea in his head."],
     ["How do you know the planes come at night?", "“My cousin told me. I’ve never seen one.”", 1, "It finds out how he knows. This is hearsay."],
     ["Who was there, what did they say and when did they leave?", "“Um, a guard. They left later.”", 0, "Three questions in one. He answers part of each."],
     ["What did the guard say about the crates?", "“He said they were for relief. He didn’t look at me.”", 1, "Specific and neutral. It separates what he heard from what he saw."],
     ["Why didn’t you report this sooner?", "“Look, I don’t want any trouble.”", 0, "It sounds like blame, and he starts to close up."],
     ["Is there anything I haven’t asked about?", "“There was a stack of small engines by the door. Forty, maybe.”", 1, "Often the best question of all."],
     ["Were the crates bad news?", "“I don’t know what you mean.”", 0, "Vague, and it asks for an opinion."]], e: "" },
   { k: "multi", q: "Which of these did he know directly? Choose all that apply.", items: ["The crates were about two metres long", "The crates were for relief", "Planes come at night", "The shed smelled of fuel"], right: [0, 3], e: "He saw and smelled those himself. The relief claim is the guard’s, and the planes are his cousin’s." },
   { k: "choice", q: "He has never reported before. How do you grade what he says about the crates?", o: ["2A: untested source, known directly", "1A: reliable source, known directly", "2C: untested source, known indirectly", "3E: not reliable, suspected false"], e: "There is no track record, so 2. He handled the crates himself, so A." }],
  f: "An untested driver unloaded two-metre crates and smelled fuel (2A). The claim that they were “for relief” is second-hand." },
{ id: "masint", ab: "MASINT", n: "Measurement and signature", core: 1, b: "Match an unknown sound to a library of signatures.",
  is: "Measuring physical traces such as sound, vibration, heat or radiation, then matching them to known signatures.", good: "Hard to hide, and works when nothing is said or seen.", weak: "Needs good reference data and specialist analysis.",
  real: [["USGS illustrated guide to reading a seismogram", "https://www.usgs.gov/media/videos/illustrated-guide-reading-seismogram"], ["EarthScope seismogram exercise, hosted by Carleton College", "https://serc.carleton.edu/ANGLE/educational_materials/activities/245164.html"]],
  steps: [
   { k: "choice", tool: "spectrum", q: "A microphone near the shed recorded this. Average more samples to cut the noise, then overlay the library. Which signature matches?", o: ["Small two-stroke engine", "Turboprop aircraft", "Diesel lorry at idle", "Mains generator"], e: "The peaks at 115, 230 and 345 Hz line up with the two-stroke signature. Averaging lowers random noise but leaves steady tones." },
   { k: "slide", q: "A single-cylinder two-stroke fires once per turn. At 115 firings a second, how fast is it turning?", min: 1000, max: 12000, step: 100, start: 3000, target: 6900, tol: 100, unit: " rpm", e: "115 turns a second times 60 is 6,900 rpm, a normal speed for a small engine." }],
  f: "Sound from the shed matches a small two-stroke engine running at about 6,900 rpm." },
{ id: "finint", ab: "FININT", n: "Financial", core: 0, b: "Follow payments through a company ledger.",
  is: "Using payments, accounts and company records to show links and activity.", good: "Records are precise, dated and hard to explain away.", weak: "Access needs legal authority, and an odd payment may be innocent.",
  real: [["Search the Companies House register", "https://www.gov.uk/guidance/search-the-companies-house-register"], ["GIJN on researching companies and owners", "https://gijn.org/resource/researching-corporations-and-their-owners/"]],
  steps: [
   { k: "multi", tool: "ledger", q: "In this scenario, banks must report single payments of 10,000 or more. Filter the ledger, then choose the payments that look split to stay under the limit.", items: ["2 April, Lenn Engines, 9,800", "2 April, Fuel depot, 11,200", "3 April, Lenn Engines, 9,700", "3 April, Shed rental, 2,400", "4 April, Lenn Engines, 9,900", "6 April, Phone bill, 180"], right: [0, 2, 4], e: "Three payments to one supplier on three days, each just under the limit. The larger fuel payment was made openly." },
   { k: "slide", q: "The three payments total 29,400. Lenn Engines charges 735 for a small two-stroke engine. How many could that buy?", min: 10, max: 80, start: 20, target: 40, tol: 0, unit: " engines", e: "29,400 divided by 735 is exactly 40. A clean division supports the idea, but does not prove what was bought." },
   { k: "choice", q: "What does the ledger show by itself?", o: ["Payments in a pattern consistent with splitting", "That Varo Trading broke the law", "That the engines are for drones", "That Lenn Engines knew the purpose"], e: "The record shows amounts, dates and parties. Motive and use need other sources." }],
  f: "Varo Trading, which rents the shed, paid Lenn Engines 29,400 in three payments, enough for 40 small engines." },
{ id: "cyber", ab: "CTI", n: "Cyber threat", core: 0, b: "Triage a login record and spot the intrusion.",
  is: "Studying activity on computer networks to understand threats and defend against them.", good: "Logs are detailed and exactly timed.", weak: "Attackers borrow accounts and addresses, so naming them is hard.",
  real: [["MITRE ATT&CK, a public library of attacker behaviour", "https://attack.mitre.org/resources/"]],
  steps: [
   { k: "multi", q: "A freight firm shares its account log for 5 May. Choose the entries that suggest an intrusion.", items: ["08:58 clerk1 signs in from the office", "09:40 clerk1 opens the rota", "17:31 clerk1 signs out", "02:04 fourteen failed sign-ins for clerk1", "02:13 clerk1 signs in from a new address", "02:16 clerk1 downloads “Carrow manifests”", "02:19 clerk1 sets mail to forward outside the firm"], right: [3, 4, 5, 6], e: "Failed attempts, a success from a new address, a download and a hidden forwarding rule. Each could be innocent alone. Together they tell a story." },
   { k: "choice", q: "What can the log tell you about who did it?", o: ["The account was misused; the person is unknown", "Clerk1 stole the files", "The Kestrel group did it", "A foreign state did it"], e: "The log records an account, not a person. Attribution needs far more than this." },
   { k: "choice", q: "What should the firm do first?", o: ["Lock the account and preserve the logs", "Delete the account and its mail", "Break into the new address", "Wait to see what happens next"], e: "Stop the harm and keep the evidence. Breaking into another system is illegal, and deleting destroys the trail." }],
  f: "On 5 May someone misused a freight clerk’s account and copied the Carrow manifests. Who did it is unknown." },
{ id: "techint", ab: "TECHINT", n: "Technical", core: 0, b: "Read the markings on parts from a crashed aircraft.",
  is: "Examining equipment to learn what it does, how it was made and where it came from.", good: "Physical evidence that can be checked again.", weak: "Parts are traded widely, so origin does not show who used them.",
  real: [["Conflict Armament Research, which traces recovered equipment", "https://www.conflictarm.com/"]],
  steps: [
   { k: "choice", tool: "parts", q: "A small unmanned aircraft crashed 3 km from Carrow. Date codes give the year, then the week. When is the earliest it could have been assembled?", o: ["Mid-March 2026", "Late November 2025", "Late January 2026", "Early May 2026"], e: "The newest part sets the limit. Code 2611 means week 11 of 2026, which began on 9 March." },
   { k: "multi", q: "Which conclusions do the parts support? Choose all that apply.", items: ["It was built from parts sold commercially", "It was built after the newest part was made", "The part makers supplied the Kestrel group", "It was launched from Carrow airfield"], right: [0, 1], e: "Parts pass through many hands, and a crash site near the airfield does not prove a launch site." }],
  f: "A small unmanned aircraft with a two-stroke engine crashed 3 km from Carrow. It was assembled in mid-March 2026 or later." },
{ id: "fusion", ab: "All source", n: "Fusion", core: 0, b: "Bring nine findings together and reach a judgement.",
  is: "Weighing every discipline together so that each covers another’s weakness.", good: "Agreement between independent sources is strong evidence.", weak: "Shared origins and early theories can fool you.", real: [],
  steps: [
   { k: "choice", tool: "findings", q: "The three explanations are a drone workshop, smuggling by light aircraft and a relief camp. Which finding does least to separate them?", o: ["IMINT: a new shed, track and containers", "MASINT: a small two-stroke engine running", "FININT: money for 40 small engines", "TECHINT: a crashed unmanned aircraft"], e: "Drone builders, smugglers and a relief camp could all want a shed, a track and containers. It is not diagnostic." },
   { k: "choice", tool: "findings", q: "Which pair is the strongest independent support for drone assembly?", o: ["Payments for engines, and engine sound at the shed", "The farmer’s photo, and the news article using it", "The driver’s cousin, and the guard", "The new shed, and the new track"], e: "A ledger and a microphone know things in different ways, and both point to small engines." },
   { k: "choice", tool: "findings", q: "Which explanation has the least evidence against it?", o: ["Assembling drones", "Smuggling goods by light aircraft", "Running a relief camp"], e: "Smuggling does not need 40 small engines. A relief camp does not need split payments. Both could still be partly true." },
   { k: "choice", tool: "findings", q: "What is the most important gap?", o: ["What the drones would be used for", "Whether crops near the airfield have changed", "When the farmer first noticed the planes", "How many people shared the farmer’s photo"], e: "Nothing here shows intent or a target. Say so plainly in your judgement." }],
  f: "" }
];

DRILLS.push({ id: "casefile", w: 6, t: "The Carrow judgement", min: 20, max: 150, b: "Using the lab findings, answer: what is the Kestrel group doing at Carrow airfield? Lead with a yardstick judgement and a date. Then give your best evidence, your confidence and the main gap.",
  f: ["As of 10 May 2026: a new shed, track and six containers (imagery).", "Sound from the shed matches a small two-stroke engine.", "The firm renting the shed paid for what could be 40 such engines, in three split payments.", "An untested driver unloaded two-metre crates. A guard told him they were “for relief”.", "An unmanned aircraft with a two-stroke engine crashed 3 km away.", "No source reports a purpose or target."],
  needs: ["prob", "conf", "time", "source"], m: "As of 10 May, the Kestrel group is highly likely to be assembling drones at Carrow airfield. Three independent sources point to small engines: payment records, engine sound from the shed and a drone that crashed 3 km away. An untested driver also unloaded two-metre crates. A guard told him that they were for relief, but no other source supports this.\nOur confidence is moderate. The sources know in different ways, but nobody has seen a drone being built.\nWe do not know what the drones are for. Reporting on launch equipment, fuel or a target would change this assessment." });
TRY.casefile = ["assess", "corroborate", "circumstantial"];

/* ---------- drawings. Each gets the canvas and the step's saved settings (z) ---------- */
const TOOLS = (() => {
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n);
  const col = n => { const d = document.createElement("i"); d.style.color = `var(${n})`; document.body.append(d); const c = getComputedStyle(d).color; d.remove(); return c; };
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const fit = (cv, w, h) => { const r = Math.min(2, devicePixelRatio || 1) * cv.clientWidth / w || 1; cv.width = Math.round(w * r); cv.height = Math.round(h * r); const g = cv.getContext("2d"); g.scale(r, r); return g; };
  const LM = { church: [280, 95], tower: [85, 57] };
  const bearing = (a, b) => (Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI + 360) % 360;
  function scene(g, after) {
    const R = rnd(77), box = (x, y, w, h, c, s = 5) => { g.fillStyle = "rgba(20,25,20,.45)"; g.fillRect(x + s, y + s, w, h); g.fillStyle = c; g.fillRect(x, y, w, h); };
    g.fillStyle = "#7d8c5c"; g.fillRect(0, 0, 360, 240);
    for (let i = 0; i < 900; i++) { g.fillStyle = R() > .5 ? "rgba(255,255,230,.07)" : "rgba(20,40,10,.09)"; g.fillRect(R() * 360, R() * 240, 5, 4); }
    g.fillStyle = after ? "#b9b25a" : "#7a5f43"; g.fillRect(14, 150, 100, 78); g.strokeStyle = "rgba(0,0,0,.13)"; for (let x = 18; x < 114; x += 6) { g.beginPath(); g.moveTo(x, 150); g.lineTo(x, 228); g.stroke(); }
    g.strokeStyle = "#a9a294"; g.lineWidth = 9; g.beginPath(); g.moveTo(120, 240); g.quadraticCurveTo(170, 130, 360, 136); g.stroke();
    g.save(); g.translate(20, 118); g.rotate(-.32); g.fillStyle = "#6f7070"; g.fillRect(0, -12, 215, 22); g.fillStyle = "#e9e9e2"; for (let x = 14; x < 205; x += 22) g.fillRect(x, -2, 11, 2); g.restore();
    g.fillStyle = "#8b8b86"; g.fillRect(112, 84, 52, 42); box(170, 88, 30, 24, "#9aa3a8"); box(290, 170, 24, 18, "#a65a45"); box(322, 182, 14, 12, "#c9b99a");
    for (const [x, y] of [[250, 200], [262, 210], [240, 214], [300, 40], [316, 30], [330, 52], [20, 30], [36, 22], [50, 40], [150, 215]]) { g.fillStyle = "rgba(15,25,12,.5)"; g.beginPath(); g.arc(x + 5, y + 5, 8, 0, 7); g.fill(); g.fillStyle = "#43612f"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }
    if (!after) return;
    g.strokeStyle = "#c2b28e"; g.lineWidth = 7; g.beginPath(); g.moveTo(229, 66); g.lineTo(230, 140); g.stroke();
    box(205, 38, 46, 30, "#d9dee0", 7); g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(205, 53, 46, 15);
    ["#b4532f", "#2f6f8f", "#b4532f", "#c98f2f", "#2f6f8f", "#8a8a8a"].forEach((c, i) => box(263 + i * 12, 90, 7, 13, c, 3));
    g.save(); g.translate(135, 105); g.rotate(.5); g.fillStyle = "rgba(20,25,20,.4)"; g.fillRect(-9, 0, 24, 4); g.fillStyle = "#f4f4f0"; g.fillRect(-12, -4, 24, 5); g.fillRect(-2.5, -9, 5, 21); g.fillRect(-6, 9, 12, 3); g.restore();
  }
  return {
    imagery: { w: 360, h: 240, label: "Two overhead images of Carrow airfield, 1 May and 8 May, split by the slider",
      controls: (z, S) => `<label for="zw">Slide from 1 May to 8 May</label><input type="range" id="zw" data-z="wipe" min="0" max="100" value="${z.wipe ?? 50}"><div class="chips">${[1, 3, 10].map(r => `<button data-a="z" data-v="res" data-m="${r}" aria-pressed="${(z.res || 1) == r}" class="${(z.res || 1) == r ? "sel" : ""}">${r} m pixels</button>`).join("")}</div>`,
      draw(cv, z, a, s) {
        const g = fit(cv, 360, 240), res = +(z.res || 1), cut = 360 * (1 - (z.wipe ?? 50) / 100);
        [0, 1].forEach(k => { const o = document.createElement("canvas"), f = res === 1 ? 2 : 1 / res; o.width = Math.round(360 * f); o.height = Math.round(240 * f); const og = o.getContext("2d"); if (res === 1) { og.scale(2, 2); scene(og, k); } else { const big = document.createElement("canvas"); big.width = 360; big.height = 240; scene(big.getContext("2d"), k); og.imageSmoothingQuality = "high"; let src = big; for (let w = 360; w / 2 > o.width; w /= 2) { const m = document.createElement("canvas"); m.width = Math.ceil(src.width / 2); m.height = Math.ceil(src.height / 2); m.getContext("2d").drawImage(src, 0, 0, m.width, m.height); src = m; } og.drawImage(src, 0, 0, o.width, o.height); }
          g.save(); g.beginPath(); k ? g.rect(cut, 0, 360, 240) : g.rect(0, 0, cut, 240); g.clip(); g.imageSmoothingEnabled = res === 1; g.drawImage(o, 0, 0, 360, 240); g.restore(); });
        g.fillStyle = "#fff"; g.fillRect(cut - 1, 0, 2, 240);
        g.font = "600 13px Cabin,sans-serif"; const tag = (t, x) => { const w = g.measureText(t).width + 12; g.fillStyle = "rgba(20,10,20,.78)"; g.fillRect(x, 6, w, 21); g.fillStyle = "#fff"; g.fillText(t, x + 6, 21); };
        if (cut > 70) tag("1 May", 6); if (cut < 290) tag("8 May", 360 - 6 - g.measureText("8 May").width - 12);
        if (s.hits) s.hits.forEach((h, i) => { if (a.found.includes(i) || a.a != null) { g.strokeStyle = a.found.includes(i) ? "#fff" : "#ff9d6e"; g.lineWidth = 2.5; g.strokeRect(h[1] - 3, h[2] - 3, h[3] + 6, h[4] + 6); } });
      } },
    bearings: { w: 360, h: 240, label: "Map with a church, a water tower and a runway. Bearings are measured from your marker",
      controls: () => `<p id="brg" class="q" style="margin:10px 0"></p>`,
      draw(cv, z, a) {
        const g = fit(cv, 360, 240), ink = col("--ink"), mag = col("--link"), p = a.p2 || [230, 200];
        g.fillStyle = col("--map"); g.fillRect(0, 0, 360, 240); g.strokeStyle = col("--line"); g.lineWidth = 1; for (let i = 0; i <= 360; i += 40) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 240); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(360, i); g.stroke(); }
        g.strokeStyle = col("--cont"); for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(330, 210, i * 24, i * 17, -.4, 0, 7); g.stroke(); }
        g.save(); g.translate(178, 142); g.rotate(-.5); g.fillStyle = col("--soft"); g.fillRect(-34, -4, 68, 8); g.restore();
        g.font = "600 13px Cabin,sans-serif"; g.textAlign = "center"; const text = (t, x, y) => { g.lineWidth = 4; g.strokeStyle = col("--map"); g.strokeText(t, x, y); g.fillStyle = ink; g.fillText(t, x, y); };
        g.strokeStyle = mag; g.lineWidth = 2; g.setLineDash([6, 5]); Object.values(LM).forEach(l => { g.beginPath(); g.moveTo(...p); g.lineTo(...l); g.stroke(); }); g.setLineDash([]);
        g.fillStyle = ink; g.fillRect(274, 90, 12, 11); g.fillRect(278.5, 78, 3, 12); g.fillRect(275.5, 81, 9, 3); g.beginPath(); g.arc(85, 57, 7, 0, 7); g.fill();
        text("Church", 280, 116); text("Water tower", 85, 45); text("Runway", 222, 158); text("N", 345, 18); g.beginPath(); g.moveTo(345, 21); g.lineTo(341, 31); g.lineTo(349, 31); g.fill(); text("400 m", 40, 226); g.fillStyle = ink; g.fillRect(20, 230, 40, 2);
        g.fillStyle = mag; g.beginPath(); g.arc(...p, 8, 0, 7); g.fill(); g.strokeStyle = col("--map"); g.lineWidth = 2; g.stroke();
        if (a.a != null) { g.strokeStyle = col("--ok"); g.lineWidth = 3; g.beginPath(); g.arc(150, 170, 14, 0, 7); g.stroke(); }
        const b = Object.values(LM).map(l => String(Math.round(bearing(p, l)) % 360).padStart(3, "0")), el = document.getElementById("brg"); if (el) el.textContent = `Church ${b[0]}°, water tower ${b[1]}°`;
      }, ok: p => { const d = (x, y) => Math.abs((x - y + 540) % 360 - 180); return d(bearing(p, LM.church), 60) <= 4 && d(bearing(p, LM.tower), 330) <= 4; } },
    shadow: { w: 360, h: 170, label: "A post and its shadow, which changes with the height of the sun",
      draw(cv, z, a) {
        const g = fit(cv, 360, 170), e = a.v * Math.PI / 180, L = 3 / Math.tan(e), u = 18, x = 280, y = 140; g.fillStyle = col("--water"); g.fillRect(0, 0, 360, y); g.fillStyle = col("--pan"); g.fillRect(0, y, 360, 30);
        g.fillStyle = col("--ink"); g.fillRect(x - Math.min(L * u, 340), y, Math.min(L * u, 340), 6); g.fillRect(x - 2, y - 3 * u, 4, 3 * u); const sx = Math.min(350, x + 200 * Math.cos(e)), sy = y - 3 * u - Math.tan(e) * (sx - x);
        g.strokeStyle = col("--cont"); g.setLineDash([5, 5]); g.beginPath(); g.moveTo(x - Math.min(L * u, 340), y); g.lineTo(sx, sy); g.stroke(); g.setLineDash([]); g.font = "600 14px Cabin,sans-serif"; g.fillStyle = col("--ink"); g.fillText(`Shadow ${L.toFixed(1)} m`, 12, 22); g.fillText("3 m", x + 7, y - 20);
      } },
    waterfall: { w: 360, h: 230, label: "Waterfall display with four signals. A is a constant line, B is evenly spaced short bursts, C jumps between frequencies, D is irregular and wide",
      draw(cv) {
        const g = fit(cv, 360, 230), R = rnd(5); g.fillStyle = "#1a0f2a"; g.fillRect(0, 0, 360, 230);
        for (let y = 0; y < 200; y += 2) for (let x = 0; x < 360; x += 3) { g.fillStyle = `rgba(150,110,220,${R() * .28})`; g.fillRect(x, y, 3, 2); }
        const s = (x, y, w, h, o = 1) => { g.fillStyle = `rgba(255,214,120,${o})`; g.fillRect(x, y, w, h); };
        for (let y = 0; y < 200; y += 2) s(44, y, 4, 2, .7 + R() * .3); for (let t = 0; t < 6; t++) s(126, 10 + t * 200 / 6, 9, 5);
        for (let t = 0; t < 25; t++) s(186 + Math.floor(R() * 9) * 8, t * 8, 6, 7, .9); for (let y = 0; y < 200; y += 2) if (Math.sin(y / 11) + Math.sin(y / 5.3) * .8 > -.1) for (let x = 0; x < 34; x += 3) s(298 + x, y, 3, 2, R() * .95);
        g.fillStyle = "#fff"; g.font = "700 15px Cabin,sans-serif"; g.textAlign = "center"; [["A", 46], ["B", 130], ["C", 221], ["D", 315]].forEach(([t, x]) => g.fillText(t, x, 220)); g.font = "13px Cabin,sans-serif"; g.textAlign = "left"; g.fillText("0 s", 4, 13); g.fillText("60 s", 4, 197);
      } },
    network: { w: 360, h: 230, label: "Call counts: R2 with R1 14, R2 with R3 11, R2 with R4 9, R2 with R5 12, R2 with R6 8, R5 with R6 2",
      draw(cv) {
        const g = fit(cv, 360, 230), P = { R1: [60, 40], R2: [180, 115], R3: [300, 40], R4: [320, 170], R5: [170, 205], R6: [46, 170] }; g.fillStyle = col("--pan"); g.fillRect(0, 0, 360, 230); g.font = "700 14px Cabin,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        for (const [a, b, n] of [["R2", "R1", 14], ["R2", "R3", 11], ["R2", "R4", 9], ["R2", "R5", 12], ["R2", "R6", 8], ["R5", "R6", 2]]) { const m = [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]; g.strokeStyle = col("--link"); g.lineWidth = n / 2.4; g.beginPath(); g.moveTo(...P[a]); g.lineTo(...P[b]); g.stroke(); g.fillStyle = col("--pan"); g.beginPath(); g.arc(...m, 11, 0, 7); g.fill(); g.fillStyle = col("--ink"); g.fillText(n, ...m); }
        for (const k in P) { g.fillStyle = col("--ink"); g.beginPath(); g.arc(...P[k], 19, 0, 7); g.fill(); g.fillStyle = col("--bg"); g.fillText(k, ...P[k]); }
      } },
    spectrum: { w: 360, h: 210, label: "Sound spectrum with peaks at 115, 230 and 345 hertz", LIB: [["Two-stroke engine", [115, 230, 345]], ["Turboprop", [68, 136, 204]], ["Diesel lorry", [40, 80, 120]], ["Mains generator", [50, 100, 150]]],
      controls(z) { const n = [1, 4, 16, 64][z.avg || 0]; return `<label for="za">Samples averaged: <span id="zan">${n}</span></label><input type="range" id="za" data-z="avg" min="0" max="3" value="${z.avg || 0}"><div class="chips">${this.LIB.map((l, i) => `<button data-a="z" data-v="lib" data-m="${i}" aria-pressed="${z.lib == i}" class="${z.lib == i ? "sel" : ""}">${l[0]}</button>`).join("")}</div>`; },
      draw(cv, z) {
        const g = fit(cv, 360, 210), n = [1, 4, 16, 64][z.avg || 0], X = f => 14 + f / 400 * 332, el = document.getElementById("zan"); if (el) el.textContent = n; g.fillStyle = col("--pan"); g.fillRect(0, 0, 360, 210); g.font = "13px Cabin,sans-serif"; g.fillStyle = col("--soft"); g.textAlign = "center"; [100, 200, 300, 400].forEach(f => g.fillText(f + (f === 400 ? " Hz" : ""), X(f) - (f === 400 ? 14 : 0), 202));
        if (z.lib != null) { g.strokeStyle = col("--ok"); g.lineWidth = 6; g.globalAlpha = .35; this.LIB[z.lib][1].forEach(f => { g.beginPath(); g.moveTo(X(f), 10); g.lineTo(X(f), 184); g.stroke(); }); g.globalAlpha = 1; }
        const R = rnd(31); g.strokeStyle = col("--link"); g.lineWidth = 2; g.beginPath(); for (let f = 0; f <= 400; f += 2) { let v = 0; for (let i = 0; i < n; i++) v += -Math.log(1 - R() * .985) * 26; v = v / n; [[115, 66], [230, 44], [345, 30]].forEach(([c, h]) => v += h * Math.exp(-((f - c) ** 2) / 18)); g.lineTo(X(f), Math.max(8, 184 - v)); } g.stroke();
      } },
    ledger: { html(z) { const rows = [["2 April", "Lenn Engines", 9800], ["2 April", "Fuel depot", 11200], ["3 April", "Lenn Engines", 9700], ["3 April", "Shed rental", 2400], ["4 April", "Lenn Engines", 9900], ["6 April", "Phone bill", 180]], who = ["Lenn Engines", "Fuel depot", "Shed rental", "Phone bill"], l = rows.filter(r => z.who == null || r[1] === who[z.who]); return `<h2 class="h3">Varo Trading, payments out</h2><div class="chips"><button data-a="z" data-v="who" data-m="" class="${z.who == null ? "sel" : ""}">All</button>${who.map((w, i) => `<button data-a="z" data-v="who" data-m="${i}" class="${z.who == i ? "sel" : ""}" aria-pressed="${z.who == i}">${w}</button>`).join("")}</div><table class="mx"><thead><tr><th>Date</th><th>Paid to</th><th>Amount</th></tr></thead><tbody>${l.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2].toLocaleString("en-GB")}</td></tr>`).join("")}<tr><td colspan="2"><b>Total shown</b></td><td><b>${l.reduce((s, r) => s + r[2], 0).toLocaleString("en-GB")}</b></td></tr></tbody></table>`; } },
    parts: { html: () => `<table class="mx"><thead><tr><th>Part</th><th>Marking</th><th>Date code</th></tr></thead><tbody>${[["Battery pack", "Sold online", "2604"], ["Motor controller", "Hobby brand", "2548"], ["Satellite receiver", "Common module", "2611"], ["Engine", "Two-stroke, 1 cylinder", "None"]].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>` },
    findings: { html: (z, s, lab) => `<details open><summary>The findings</summary><ul>${LABS.filter(l => l.f && l.case === lab.case).map(l => `<li><b>${l.ab}:</b> ${l.f}</li>`).join("")}</ul></details>` }
  };
})();
