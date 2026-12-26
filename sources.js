// Where the content comes from. The expert review page shows this beside every item.
// "src" = the main point was checked against a published source; "made" = it follows from the invented facts or a sum;
// "own" = Claude's judgement, including the program's own rules. A new item counts as "own" until it is listed here.
Object.assign(SRC, {
  phia: L.phia, std: L.std, i203: L.i203, primer: L.primer, heuer: L.heuer, mh17: L.mh17, berk: L.berk,
  icoPublic: ["ICO on personal data from public sources", "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-for-the-use-of-personal-data-in-political-campaigning-1/collecting-personal-data/"],
  distress: ["First Draft on limiting the impact of graphic images", "https://firstdraftnews.org/latest/10-ways-journalists-and-newsrooms-can-limit-the-impact-of-graphic-images/"],
  bcat: ["Bellingcat’s beginner’s guide to verification", "https://www.bellingcat.com/resources/how-tos/2021/11/01/a-beginners-guide-to-social-media-verification/"],
  essex: ["University of Essex guide to open sources and verification", "https://www1.essex.ac.uk/hrc/documents/Introductory_Guide_to_Open_Source_Inteligence_and_Digitial%20Verification.pdf"],
  circ: ["Wikipedia on circular reporting", "https://en.wikipedia.org/wiki/Circular_reporting"],
  nasaRs: ["NASA on remote sensing", "https://earthdata.nasa.gov/learn/earth-observation-data-basics/remote-sensing"],
  sun: ["Bellingcat’s note on SunCalc", "https://bellingcat.gitbook.io/toolkit/more/all-tools/suncalc"],
  hind: ["Why Bad Things Happen to Good Analysts, CIA", "https://www.cia.gov/resources/csi/static/Why-Bad-Things-Happen.pdf"],
  brier: ["University of Virginia on Brier scores", "https://library.virginia.edu/data/articles/a-brief-on-brier-scores"],
  stats: ["Government Analysis Function on writing about statistics", "https://analysisfunction.civilservice.gov.uk/policy-store/writing-about-statistics/"],
  titles: ["ONS on chart titles", "https://digitalblog.ons.gov.uk/2019/01/28/say-what-you-see-the-way-we-write-chart-titles-is-changing"],
  ncsc: ["National Cyber Security Centre on large language models", "https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk"],
  onsCrime: ["ONS on how crime trends are measured", "https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/crimetrendsinenglandandwalesandhowwemeasurethem/2024-03-06"],
  anpr: ["National number plate recognition standards", "https://www.gov.uk/government/publications/national-anpr-standards/national-anpr-standards-for-policing-and-law-enforcement-accessible-version"],
  scip: ["Aqute, quoting the competitive intelligence code of ethics", "https://www.aqute.com/blog/is-it-impossible-to-stick-to-scips-code-of-ethics"],
  match: ["Law Society on possible sanctions matches", "https://www.lawsociety.org.uk/support-services/help-for-solicitors/practice-advice-service/q-and-as/conveyancing-client-possible-sanctions-match"],
  pscFull: ["Companies House: full guidance on significant control (November 2025)", "https://assets.publishing.service.gov.uk/media/691c9c97e39a085bda43ef2b/register-of-people-with-significant-control-guidance-for-registered-unregistered-companies.pdf"],
  aoristic: ["Jerry Ratcliffe on aoristic analysis", "https://www.jerryratcliffe.net/aoristic-analysis"],
  dict: ["WordNet dictionary", "https://wordnet.princeton.edu/"],
  isr: ["JDN 1/23, UK note on surveillance and reconnaissance", "https://assets.publishing.service.gov.uk/media/641c27e15155a200136ad4df/JDN_1_23_ISR_web.pdf"],
  ajp5: ["AJP-5, planning of operations, with UK elements (2026)", "https://assets.publishing.service.gov.uk/media/6ae9d7b9c4e9914878121f16/AJP_5_EdB_UKNE_WEB_updated.pdf"],
  ajp101: ["AJP-10.1, information operations, with UK elements (paragraph 3.11)", "https://assets.publishing.service.gov.uk/media/650c03bf52e73c000d9425bb/AJP_10_1_Info_Ops_UK_web.pdf"],
  hmicSW: ["Police inspectorate report on serious and organised crime, south-west", "https://hmicfrs.justiceinspectorates.gov.uk/k/publications/inspection-of-the-south-west-regional-response-to-serious-and-organised-crime"]
});

// Questions added from UK sources. Keep them after every other question.
[
[3, "Officers ask at every house on a street and nobody saw anything. What should happen to that result?", ["Record it, because it may be relevant", "Leave it out, as it adds nothing to the case", "Record it only if a suspect is later charged", "Mention it to the team, but do not write it down"], "The investigation code says that negative information can be relevant. If it may be, it must be recorded.", "police", "cpia"],
[6, "Your problem profile uses only police data. What is the main weakness?", ["It may miss harm that partners can see", "It will be too short for senior officers", "It cannot include a map of the area", "It must be graded as unreliable"], "Inspectors in south-west England found profiles that lacked data from partners such as health and education.", "police", "hmicSW"],
[10, "You finish a problem profile on county lines, in which city gangs sell drugs in smaller towns. What makes it useful to neighbourhood officers?", ["They know it exists and what it asks of them", "It is kept where only analysts can open it", "It covers every type of crime in the force area", "It is updated once every five years"], "A profile changes nothing if the people who could act on it have not seen it. Inspectors found forces where local officers did not know that one existed.", "police", "hmicSW"],
[8, "One report rules out a hypothesis by itself. What do you check before you drop the hypothesis?", ["Whether the report could be wrong or planted", "Whether the report is longer than the others", "Whether your commander agrees with the report", "Whether the hypothesis was the first on your list"], "When everything rests on one item, an error or a deception could remove the right answer. Check how that source knows.", "military", "quick"],
[9, "Compare “Is the enemy preparing to attack now?” with “Will the enemy attack in May?” How do they differ?", ["One is about the present, the other the future", "One can be answered yes or no, the other cannot", "One needs evidence, the other needs only opinion", "One is for the commander, the other for analysts"], "Both can be answered yes or no. For the first, test explanations of what you see now. For the second, ask what would have to happen first.", "military", "quick"],
[11, "In a planning war game, who usually plays the enemy?", ["A red cell run by intelligence staff", "The commander of the whole operation", "The newest member of the planning team", "Nobody, as the enemy’s moves are fixed"], "The UK text in AJP-5 says that the red cell is usually run by the intelligence branch and acts as the enemy.", "military", "ajp5"]
].forEach(q => QUIZ.push(q));

// Facts that date: [group, name, what the app says, last checked, check again by, source key or address].
// The first value decides where the "last checked" line shows: rules, police, cyber, or "" for this list only.
const DATED = [
["police", "College of Policing guide to analysis", "The app teaches the October 2025 edition, which is under review.", "2026-12-26", "2027-03-31", "copAnalysis"],
["rules", "Criminal investigation code of practice", "The code in force is from 31 December 2020. The Government is consulting on a new one until 2 February 2027.", "2026-12-26", "2027-03-01", "cpia"],
["cyber", "Cyber update deadlines", "The National Cyber Security Centre advises 5, 7 and 14 days.", "2026-12-23", "2027-06-30", "ncscFix"],
["cyber", "ATT&CK", "The library has had 15 tactics since April 2026.", "2026-12-23", "2027-05-31", "https://attack.mitre.org/resources/"],
["", "Strike notice", "UK law has asked for 10 days’ notice since 18 February 2026. The stories about strikes use 10 days.", "2026-12-26", "2027-12-31", "https://www.acas.org.uk/"],
["", "UK probability yardstick", "Seven terms, from remote chance to almost certain.", "2026-12-23", "2027-12-31", "unc"],
["", "3x5x2 grading", "Three source grades, five information grades and two handling codes.", "2026-12-23", "2027-12-31", "copReport"]
];

// Quiz questions by position. The newer ones carry their own source.
const BASIS = { 0: "jdp", 1: "phia", 2: "icoPublic", 3: "berk", 5: "gsc", 6: "distress", 7: "phia", 8: "std", 9: "primer", 11: "unodc", 12: "phia", 14: "cop", 15: "cop", 16: "cop", 17: "cop", 18: "cop", 19: "unodc", 20: "phia", 21: "circ", 22: "berk", 23: "berk", 24: "bcat", 26: "essex", 27: "essex", 28: "nasaRs", 29: "nasaRs", 30: "essex", 31: "sun", 36: "jdp", 37: "std", 38: "circ", 39: "mh17", 41: "copTechniques", 42: "primer", 43: "primer", 44: "primer", 45: "hind", 46: "primer", 47: "primer", 48: "std", 49: "heuer", 50: "primer", 51: "primer", 52: "primer", 53: "ach", 54: "cuba", 56: "unc", 57: "unc", 58: "unc", 59: "unc", 60: "unc", 61: "brier", 62: "i203", 63: "i203", 64: "std", 66: "stats", 67: "titles", 71: "std", 72: "phia", 74: "ncsc", 75: "ncsc", 76: "i203", 82: "i203", 84: "cpia", 85: "copProducts", 86: "cpia", 87: "covert", 89: "anpr", 90: "onsCrime", 93: "copProducts", 94: "unodc", 95: "copProducts", 96: "jdp", 97: "jdp", 98: "jdp", 103: "jdp", 104: "jdp", 105: "i203", 106: "std", 108: "ico", 109: "phia", 111: "scip", 113: "psc", 115: "match", 117: "i203", 118: "trade", 119: "std" };
// Questions that a reader can settle from the question itself, by reasoning or a sum.
const WORKED = [10, 13, 32, 79, 88, 112, 116];
// Specialist meanings that a general dictionary does not give in this sense.
const OWN_WORDS = ["diagnostic", "circumstantial", "posture", "modus", "provenance", "proportionate", "sanitise", "disposition", "reconstitute", "culminate", "denial"];
// Drills and labs that teach a published rule. Their stories and numbers are still invented.
const RULED = { "d-c-role": "ico", "d-p-role": "cpia", "d-p-online": "covert", "d-grade": "cop", "d-p-grade": "cop", "d-m-grade": "jdp", "d-regrade": "cop", "d-convert": "unc", "d-ai-check": "ncsc", "d-title": "titles", "d-pol-sanitise": "copReport", "d-shaky": "quick", "d-their-view": "quick", "d-backwards": "quick",
  "l-humint": "cop", "l-p-time": "aoristic", "l-p-report": "cop", "l-p-online": "covert", "l-p-series": "copTechniques", "l-p-anpr": "anpr", "l-m-source": "jdp", "l-m-coa": "ajp101", "l-c-own": "pscFull", "l-c-talk": "scip", "l-c-screen": "match" };
const BASES = { src: ["Checked against a source", "The main point matches a published source. The wording and the wrong answers are Claude’s."], made: ["Follows from invented facts", "It can be worked out from the story or the numbers given. Please check that it is realistic."], own: ["Claude’s judgement", "No published source was matched. Please look at these first."] };
// Returns [basis, source key] for a review item.
function basisOf(type, id) {
  const k = id.slice(2), src = RULED[id];
  if (type === "q") { const s = QUIZ[k][5] || BASIS[k]; return s === "made" ? ["made"] : s ? ["src", s] : [WORKED.includes(+k) ? "made" : "own"]; }
  if (type === "w") return OWN_WORDS.includes(k) ? ["own"] : ["src", "dict"];
  if (type === "p") return ["own"];
  if (type === "c") return k[0] === "s" ? ["src", CYBER[k.slice(1) - 1].src[0]] : ["src", "copAnalysis"];
  if (type === "s") return [k % 5 === 4 ? "made" : "own"];
  if (type === "m") return ["src", "quick"];
  if (type === "d") return DRILLS.find(d => d.id === k).needs.includes("prob") ? ["own"] : ["made", src];
  if (type === "l") return /fus/.test(k) ? ["own"] : ["made", src];
  if (/^sort/.test(k)) { const t = SORTS[k.split("-")[1]][3]; return SORTS[k.split("-")[1]][4] === "level" ? ["src", "ctiGov"] : t === "method" ? ["src", "quick"] : t === "police" ? ["src", SORTS[k.split("-")[1]][4] ? "copAnalysis" : "copProducts"] : ["own"]; }
  if (/^echo|^ach|^fake/.test(k)) return ["made"];
  return ["own", /^grade/.test(k) ? "cop" : /^nato/.test(k) ? "jdp" : undefined];
}
