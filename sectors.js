// Sector tracks: police, military, corporate. Each adds quiz questions, words, game rounds and a case of its own.
// Every item carries its track id ("police", "military", "corporate"). All people, places, firms and events are fictional.
const TRACKS = [
{ id: "all", n: "General", is: "The core program, with practice drawn from all three sectors." },
{ id: "police", n: "Police", is: "Crime patterns, suspects, victims and tasking.", who: "Tasking and coordination groups, investigators, neighbourhood and safeguarding teams.",
  products: [["Strategic assessment", "The current and long-term issues that affect, or are likely to affect, a force."], ["Tactical assessment", "The short-term issues for a tactical tasking and coordination group."], ["Subject profile", "A detailed report on a suspect or a victim."], ["Problem profile", "A closer look at an established or emerging series of crimes or incidents."]],
  rules: ["Follow every reasonable line of inquiry, whether it points towards or away from the suspect.", "Record and keep material that may be relevant, including what weakens the case. Tell the investigator about it, and ask your force for the current disclosure rules.", "Repeated or systematic online checks on a named person may need authorisation as directed surveillance. Ask before you start.", "Before you share a report, take out anything that points to who the source is.", "Guilt is for a court. Write what the intelligence suggests, its grade and what is missing."],
  terms: "Grade with 3x5x2, taught in week 3. The number grades the source and the letter grades the information. The military scale is the other way round, so never mix the two.",
  links: [["College of Policing: intelligence products", "https://production.copweb.aws.college.police.uk/app/intelligence-management/intelligence-products"], ["College of Policing: analytical techniques", "https://production.copweb.aws.college.police.uk/app/intelligence-management/analysis/analytical-techniques"], ["College of Policing guide to analysis (October 2025, under review)", "https://library.college.police.uk/docs/CoP/Intelligence-management-app-professional-guidance-2025.pdf"], ["UN criminal intelligence manual for analysts", "https://www.azdps.gov/sites/default/files/2023-07/Criminal_Intelligence_Manual_for_Analysts.pdf"], ["College of Policing: 3x5x2 intelligence report", "https://www.college.police.uk/app/intelligence-management/completing-intelligence-report"], ["Covert surveillance code, paragraphs 3.10 to 3.17 on online activity", "https://www.gov.uk/government/publications/covert-surveillance-and-covert-human-intelligence-sources-codes-of-practice/covert-surveillance-and-property-interference-code-of-practice-accessible"], ["Criminal investigation code of practice (2015 text; check for a newer one)", "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/447967/code-of-practice-approved.pdf"]] },
{ id: "military", n: "Military", is: "Ground, forces, courses of action and warning.", who: "Commanders, planners, and operations and targeting staff.",
  products: [["Answer to a priority intelligence requirement", "A direct reply to a question the commander has ranked as a priority."], ["Courses of action assessment", "What the other side is most likely to do, and what would be most dangerous to us."], ["Indicators and warnings report", "Time-sensitive signs that something is developing."], ["Intelligence summary", "What changed in a set period, and what it means."]],
  rules: ["Use only public or fictional material here. Never enter real unit positions, plans or reporting.", "When every source points neatly to one answer, ask whether you are being deceived.", "Do not repost footage that shows where friendly forces are.", "Say how you know. A count from imagery and a claim from a prisoner are different things.", "Give the commander both the most likely and the most dangerous course of action."],
  terms: "NATO forces grade the source A to F and the information 1 to 6. A is completely reliable and F means reliability cannot be judged. 1 is confirmed by other sources and 6 means truth cannot be judged. This is the reverse of the police 3x5x2 order, so always say which scale you are using. Your unit’s own instructions come first.",
  links: [["JDP 2-00, UK intelligence doctrine", "https://assets.publishing.service.gov.uk/media/653a4b0780884d0013f71bb0/JDP_2_00_Ed_4_web.pdf"], ["ATP 2-33.4, US Army intelligence analysis", "https://irp.fas.org/doddir/army/atp2-33-4.pdf"], ["US Army and Marine Corps battlefield preparation manual (2014)", "https://www.marines.mil/Portals/1/MCRP%202-10B.1.pdf"], ["JP 2-01.3, US guide to intelligence preparation", "https://irp.fas.org/doddir/dod/jp2-01-3.pdf"], ["Research on how analysts use the A to F and 1 to 6 scales", "https://www.cambridge.org/core/product/E67548E8010A47345C3439D45D9EC6B3/core-reader"]] },
{ id: "corporate", n: "Corporate", is: "Suppliers, owners, markets and security risk.", who: "Boards, security, procurement, compliance and deal teams.",
  products: [["Due diligence report", "Who a firm is, who owns it, and what could go wrong if you deal with it."], ["Country or site risk assessment", "Threats to people, assets and operations in one place, over a set period."], ["Market or competitor assessment", "What rivals are likely to do, from lawful sources."], ["Threat alert", "A short warning with a clear action for the business."]],
  rules: ["Before you process personal data on the basis of legitimate interests, test three things: purpose, necessity and balance.", "Say who you are and whom you work for before you interview anyone.", "Do not seek or use trade secrets. If confidential material reaches you, stop reading and tell your legal team.", "A name match is a lead, not a finding. Compare dates of birth, addresses and nationality."],
  terms: "Many firms have no formal grading scheme. Use the one from week 3, or agree one with your team and state it in the report.",
  links: [["Companies House: people with significant control", "https://www.gov.uk/government/publications/people-with-significant-control-summary-guidance/summary-guidance-for-companies-register-of-people-with-significant-control-pscs"], ["The UK Sanctions List", "https://www.gov.uk/government/publications/the-uk-sanctions-list"], ["ICO on legitimate interests", "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/legitimate-interests/what-is-the-legitimate-interests-basis/"], ["Trade secrets regulations 2018", "https://legislation.gov.uk/uksi/2018/597/made"]] }
];

/* ---------- quiz: one a week for each track. Added at the end, so earlier positions do not move ---------- */
const TQ = {
police: [
[1,"In a criminal investigation, which lines of inquiry should be followed?",["All reasonable ones, for or against the suspect","Those most likely to lead to a charge this month","Those that the victim has asked officers to follow","Those that support the leading hypothesis so far"],"The investigation code says inquiries should follow all reasonable lines, whether they point towards or away from the suspect."],
[2,"Burglaries are rising on one estate. Which product examines the series?",["Problem profile","Subject profile","Strategic assessment","Crime report"],"A problem profile looks at an established or emerging series. A subject profile looks at a person."],
[3,"You find a log entry that weakens the case against a suspect. What do you do?",["Keep it and tell the investigator","Leave it out, as it may confuse the team","Mention it only if the defence asks","Hold it back until the case is closed"],"Material that may be relevant must be kept, including anything that points away from the suspect."],
[4,"You are asked to check a named man’s open profile every day and save his posts. What comes first?",["Ask if it needs authorisation","Set up an account that hides your name","Start now, because the profile is public","Send him a message to test his reaction"],"Systematic collection about a named person should be considered for directed surveillance authorisation, even when the posts are open."],
[5,"A shop camera’s clock runs seven minutes fast. How do you use its footage?",["Record the error and correct the time","Leave the footage out of the timeline","Use the time shown and say nothing","Round each time to the nearest hour"],"Check every clock against a known time. State the error, so that others can repeat the correction."],
[6,"A plate-reading camera records a suspect’s number plate at 0112. What does this show by itself?",["A vehicle showing that plate passed","The suspect drove past at 0112","The suspect’s own car was at the scene","The car was used to commit the offence"],"Plates can be copied and cars can be lent. The driver’s identity needs other evidence."],
[7,"Recorded drug offences double after extra patrols start. What should you consider first?",["More patrols may simply find more offences","Drug use in the area has doubled since then","The patrols have pushed people into drug use","The recording system must have broken down"],"Recorded crime reflects police activity as well as offending. Look for a measure that patrols do not affect."],
[8,"Most bike thefts are recorded near the station. What do you need before calling it high risk?",["How many bikes are parked there","The names of the officers on duty","The colours of the stolen bikes","The price of a train ticket there"],"More bikes mean more chances for theft. A rate tells you about risk; a count does not."],
[9,"Robberies rose from two to four in a month. Which sentence is fairest?",["“Robberies rose from two to four.”","“Robberies have soared by 100%.”","“Robbery is now out of control.”","“Robberies will reach eight next month.”"],"With small numbers, a percentage misleads. Give the counts and compare them with earlier months."],
[10,"Which product is a detailed report on one suspect or victim?",["Subject profile","Problem profile","Tactical assessment","Control strategy"],"A subject profile can cover a victim as well as a suspect."],
[11,"At a briefing you are asked, “So he did it?” What is the best reply?",["“Here is what we have, and how it is graded.”","“Yes. Every piece of intelligence points to him.”","“I cannot discuss any of the intelligence today.”","“He has done this before, so it is very likely.”"],"Intelligence is not proof. Say what it supports, how strong it is and what is missing."],
[12,"Which product covers current and long-term issues facing a force?",["Strategic assessment","Tactical assessment","Subject profile","Incident log"],"The tactical assessment covers short-term issues instead."]],
military: [
[1,"What makes an intelligence requirement a priority one?",["The commander has said it is a priority","It is the hardest question to answer","It came from the highest headquarters","It needs more than one kind of source"],"UK doctrine ties a priority requirement to the commander’s stated priority. Intelligence staff help to write it."],
[2,"What is a named area of interest?",["A place where collection could answer a question","A place that friendly forces have already secured","Any area marked on the commander’s wall map","The area where the enemy headquarters is based"],"You choose it because activity there would confirm or rule out a course of action."],
[3,"On the NATO scale, what does source grade F mean?",["Reliability cannot be judged","The source has always lied","The source is fairly reliable","The report has been confirmed"],"F means there is no basis for a judgement. It does not mean that the source is bad. E is for unreliable."],
[4,"You find a public video that shows a friendly unit’s position. What should you do?",["Report it, and do not share it further","Repost it with a warning to other users","Add the unit’s name in the comments","Contact the person who filmed the video"],"Sharing spreads the harm. Report it through your unit’s security route."],
[5,"Imagery shows 30 tank-shaped objects that have not moved in three weeks. What should you consider?",["Some may be decoys or out of use","An attack is due within a few days","The crews have all been sent home","The image must have been altered"],"Look for tracks, fuel and maintenance. A count of shapes is not a count of working tanks."],
[6,"A headquarters suddenly stops using its radios. What can you conclude?",["Not much without other sources","It has been destroyed by an attack","It is about to launch an offensive","It has run out of trained operators"],"Silence can mean a move, new equipment, landlines or damage. Use another source to separate them."],
[7,"“Their doctrine says they never attack at night.” What is the risk?",["Treating doctrine as a promise","Giving doctrine too little weight","Reading doctrine in the original","Sharing doctrine with allied staff"],"Doctrine shows a habit. Commanders depart from it, above all when they want surprise."],
[8,"Why report the most dangerous course of action as well as the most likely?",["To let the commander plan for the worst case","To avoid having to choose between the two","To show that every option is equally likely","To fill the space left by a missing report"],"The two serve different needs. One shapes the main plan and the other shapes the reserve."],
[9,"A force has the means to attack but shows no sign of wanting to. Which part of the threat is weak?",["Intent","Capability","Reach","Equipment"],"Threat is commonly judged from capability and intent together. Report on each one separately."],
[10,"What should open a report to a commander who must decide by 1800?",["The judgement that affects the decision","A history of the unit since it was formed","A list of the sources in order of arrival","The method used to analyse the imagery"],"Lead with what the decision needs. The rest can follow for those who want it."],
[11,"The commander prefers a plan that your judgement does not support. What do you do?",["State the judgement and its basis plainly","Soften it until it no longer conflicts","Leave it out and tell a colleague later","Rewrite the evidence to suit the plan"],"The commander may still accept the risk, but should do so knowingly."],
[12,"Pilots report 12 vehicles destroyed. Imagery confirms five. What do you report?",["Both figures and the basis for each","Twelve, because the pilots were there","Eight or nine, the midpoint of the two","Five, without mentioning the pilots"],"The figures measure different things at different times. Show the gap and say what would close it."]],
corporate: [
[1,"Which three tests apply before you rely on legitimate interests for personal data?",["Purpose, necessity and balance","Consent, contract and cost","Speed, accuracy and storage","Notice, payment and appeal"],"Is there a legitimate interest, is the processing necessary for it, and do the person’s own interests override it?"],
[2,"A director asks, “Is this supplier safe?” What is the best first step?",["Ask what decision depends on the answer","Search the supplier’s name in the news","Send the director a list of all its rivals","Tell the director that no firm is safe"],"“Safe” might mean solvent, honest or secure. The decision tells you which one matters."],
[3,"A firm’s press release says its factory is “fully operational”. How do you treat it?",["As a claim from an interested source","As proof that the factory is running","As worthless, since firms always lie","As confirmed, once the news repeats it"],"It may be true. Look for something the firm does not control, such as deliveries or energy use."],
[4,"You want to interview a rival’s former employee. What must you do first?",["Say who you are and whom you work for","Say that you are a student doing research","Offer payment for any internal documents","Ask a friend to make the call for you"],"Honest introduction is a long-standing rule in the field. Do not ask for confidential information either."],
[5,"One image shows a rival’s car park half empty. What can you say?",["It was half empty at that date and time","The rival has cut half of its workforce","Sales at the rival have fallen by half","The rival is about to close the site"],"One image is one moment. Compare the same hour and weekday across several dates."],
[6,"In UK law, holding what share of a company makes someone a person with significant control?",["More than 25%","More than 10%","More than 50%","More than 75%"],"Voting rights above 25%, or the right to appoint most of the board, also count."],
[7,"A study of successful start-ups says risk-taking pays. What is missing?",["The risk-takers that failed","The start-ups that are still small","The names of the founders","The date of the first sale"],"This is survivorship bias. Failures leave the sample, so the survivors look wiser than they were."],
[8,"A supplier’s director has the same name as a person under sanctions. What next?",["Compare other details, such as birth date","End the contract before the day is over","Ignore it, because many people share names","Tell the press that the firm is under sanctions"],"A name match is a lead. Check identifiers against the UK Sanctions List, and involve your compliance team."],
[9,"Sales rose 10% in a year when prices rose 8%. About how much did volume grow?",["2%","10%","18%","80%"],"1.10 divided by 1.08 is about 1.02. Take out price changes before you call it growth."],
[10,"What should a board paper on supply risk open with?",["The judgement and what it means for the firm","The search terms used to find each source","A full history of the supplier since 1987","A table of every article that you have read"],"Directors need to know what is likely, by when, and what choice it leaves them."],
[11,"Someone emails you a rival’s confidential price file. What do you do?",["Stop reading and tell your legal team","Use the figures but do not name the source","Forward it to sales, who will find it useful","Delete it and do not mention it to anyone"],"Using it could break trade secrets law. Deleting it silently also removes the record of what happened."],
[12,"Your checks on a firm found nothing bad. How should you report that?",["Say what you searched and what you could not","Say that the firm is clean and safe to use","Leave the section out, as there is no news","Say that the firm hides its problems well"],"Finding nothing is only as strong as the search. List the registers, languages and dates you covered."]]
};
Object.entries(TQ).forEach(([tr, l]) => l.forEach(q => QUIZ.push([...q, tr])));

// From published police and military training guidance. The last value names the source in SRC.
const SRC = {
 "copAnalysis": [
  "College of Policing guide to analysis (October 2025, under review)",
  "https://library.college.police.uk/docs/CoP/Intelligence-management-app-professional-guidance-2025.pdf"
 ],
 "copTechniques": [
  "College of Policing analytical techniques",
  "https://production.copweb.aws.college.police.uk/app/intelligence-management/analysis/analytical-techniques"
 ],
 "copProducts": [
  "College of Policing intelligence products",
  "https://production.copweb.aws.college.police.uk/app/intelligence-management/intelligence-products"
 ],
 "copReport": [
  "College of Policing intelligence report guidance",
  "https://www.college.police.uk/app/intelligence-management/completing-intelligence-report"
 ],
 "copRole": [
  "Police intelligence analyst role profile",
  "https://www.college.police.uk/career-learning/support-for-career-development/policing-professional-profiles/intelligence-profiles/intelligence-analyst"
 ],
 "unodc": [
  "UN Criminal Intelligence Manual for Analysts",
  "https://www.azdps.gov/sites/default/files/2023-07/Criminal_Intelligence_Manual_for_Analysts.pdf"
 ],
 "leStandards": [
  "US Law Enforcement Analytic Standards",
  "https://www.azdps.gov/sites/default/files/2023-07/Law_Enforcement_Analytic_Standards_2nd_edition.pdf"
 ],
 "jdp": [
  "JDP 2-00, UK intelligence doctrine",
  "https://assets.publishing.service.gov.uk/media/653a4b0780884d0013f71bb0/JDP_2_00_Ed_4_web.pdf"
 ],
 "atpAnalysis": [
  "ATP 2-33.4, US Army intelligence analysis",
  "https://irp.fas.org/doddir/army/atp2-33-4.pdf"
 ],
 "ipb": [
  "US Army and Marine Corps battlefield preparation manual (2014)",
  "https://www.marines.mil/Portals/1/MCRP%202-10B.1.pdf"
 ],
 "cpia": [
  "Criminal investigation code of practice (2015 text)",
  "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/447967/code-of-practice-approved.pdf"
 ],
 "covert": [
  "Covert surveillance code of practice",
  "https://www.gov.uk/government/publications/covert-surveillance-and-covert-human-intelligence-sources-codes-of-practice/covert-surveillance-and-property-interference-code-of-practice-accessible"
 ],
 "jp": [
  "JP 2-01.3, US guide to intelligence preparation",
  "https://irp.fas.org/doddir/dod/jp2-01-3.pdf"
 ],
 "ico": [
  "ICO on legitimate interests",
  "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/legitimate-interests/what-is-the-legitimate-interests-basis/"
 ],
 "psc": [
  "Companies House: people with significant control",
  "https://www.gov.uk/government/publications/people-with-significant-control-summary-guidance/summary-guidance-for-companies-register-of-people-with-significant-control-pscs"
 ],
 "trade": [
  "Trade secrets regulations 2018",
  "https://legislation.gov.uk/uksi/2018/597/made"
 ],
 "gsc": [
  "Government security classifications policy",
  "https://gov.uk/government/publications/government-security-classifications/government-security-classifications-policy-html"
 ],
 "ach": [
  "2019 experiment on competing hypotheses",
  "https://strathprints.strath.ac.uk/id/eprint/69049"
 ]
};
Object.assign(SRC, L);
[
[1, "What must a police analyst be ready to do with a product when required?", ["Present it in court", "Sell it to partner agencies", "Publish it on social media", "Keep it from the prosecutor"], "The College of Policing role profile lists preparing and presenting analytical products for court.", "copRole"],
[2, "What is agreed before a police analytical product is started?", ["Terms of reference", "The final recommendations", "The name of the offender", "The number of arrests"], "They set the aim, data sources, scope, limits, timescale and audience, and are used later to review the work.", "copAnalysis"],
[2, "Which product supports short-term tasking of police resources?", ["Tactical assessment", "Strategic assessment", "Subject profile", "Demographic analysis"], "It covers the period since the last tasking meeting and the one ahead. The strategic assessment looks long term.", "copProducts"],
[3, "A report says, “The barmaid at the Swan told us.” What should happen before it is shared?", ["Sanitise it so the source cannot be identified", "Add her surname for accuracy", "Raise the source grade", "Send it as written, marked urgent"], "Remove anything that states or implies who the source is, or how close they were to the information.", "copReport"],
[3, "One source gives you items about a burglary and, separately, a fraud. What do you record?", ["A separate report for each matter", "One report covering both", "Only the more serious matter", "Nothing until both are proven"], "Different matters from one source go in separate intelligence reports.", "copReport"],
[6, "Phone records show that number A called number B 40 times. What do they prove?", ["Contact between two numbers", "Who was holding each phone", "What was discussed", "That the owners planned a crime"], "Call data shows which numbers were in contact, when and for how long. It does not show the caller or the content.", "unodc"],
[7, "In inference development, what is a premise?", ["A fact that supports the inference", "A guess to be proved later", "The building where a crime took place", "The final recommendation"], "Group the facts first and draw the inference from them. Never pick the inference and then look for facts.", "unodc"],
[8, "Six burglaries share an unusual method of entry. Which technique tests whether they are a series?", ["Comparative case analysis", "Force field analysis", "SWOT analysis", "Red teaming"], "It compares method, behaviour, intelligence and forensics across offences to find linked cases.", "copTechniques"],
[8, "What does crime script analysis break an offence into?", ["Stages from preparation to aftermath", "Charges and sentences", "Witness statements", "Shifts and patrol areas"], "Seeing each stage helps you find points where the offence could be prevented or detected.", "copTechniques"],
[8, "On a network chart, one person links two groups that have no other contact. What does this suggest?", ["A possible point to disrupt, and a gap to check", "Proof that they lead both groups", "An error that should be deleted", "That the groups are one gang"], "Position on a chart is a lead, not proof of role. The data may also be missing other links.", "copTechniques"],
[10, "Which recommendation is best?", ["Fit gates to the four Mill Lane alleys by 30 June", "Consider doing more about burglary", "Police should be more visible", "Improve community safety in the area"], "It is specific, measurable and timed. Limit a product to about six or seven recommendations.", "copAnalysis"]].forEach(q => QUIZ.push([...q.slice(0, 4), "police", q[4]]));
[
[2, "What are priority intelligence requirements?", ["The few questions the commander most needs answered", "Every question that the headquarters staff have asked so far", "A list of the best sensors", "The files with the highest classification"], "UK doctrine says they should be limited in number and kept under review.", "jdp"],
[2, "What is a request for information for?", ["Asking another headquarters what it already holds", "Tasking a drone directly", "Requesting more staff for the intelligence cell", "Reporting a security breach"], "UK doctrine says it is not a mechanism for directly requesting collection.", "jdp"],
[2, "Which kind of intelligence is reference material that forms the backdrop for planning?", ["Basic", "Current", "Applied", "Combat"], "Current intelligence describes the situation now and dates quickly. Applied intelligence is tailored to a decision.", "jdp"],
[2, "Engineers move bridging equipment towards a river. Which indicator type does this best fit?", ["Alert or warning", "Identification", "Basic", "Administrative"], "It is a preparation for possible offensive action. Identification indicators tell you which unit you are seeing.", "jdp"],
[3, "On the military scale, what does F6 mean?", ["Neither source nor information can be judged", "The source is lying and the report is known to be false", "The report is confirmed", "The report must be destroyed"], "F and 6 mean “cannot be judged”, not “bad”. Keep the report: it may be regraded as more arrives.", "atpAnalysis"],
[3, "A usually reliable source reports something that other sources have confirmed. Which grade fits?", ["B1", "A6", "E1", "B5"], "The letter grades the source and the number grades the information. Here that is usually reliable, and confirmed.", "atpAnalysis"],
[3, "A police partner sends a report graded 1A. Your unit uses A to F and 1 to 6. What do you do?", ["Keep the original grade and say which scale it uses", "Read it as A1, because the two scales match closely enough", "Convert it to F6", "Remove the grade"], "The scales differ in order and meaning. In 3x5x2 the number is the source; on the military scale it is the information.", "atpAnalysis"],
[6, "What is the first step in preparing intelligence on an operating area?", ["Define the operating environment", "Choose the enemy’s most likely plan of attack", "Write the orders", "List the enemy’s equipment"], "Next come the effects of the environment, then the threat, and only then its courses of action.", "ipb"],
[6, "In the US Army process, what does “screen” mean?", ["Decide which collected information is relevant", "Hide the source of a report", "Show slides to the commander", "Check staff before they join"], "Screening comes before analysing, integrating and producing.", "atpAnalysis"],
[7, "An enemy course of action needs more fuel than the enemy has. Which test does it fail?", ["Feasible", "Unique", "Suitable", "Consistent with doctrine"], "A valid course of action is suitable, feasible, acceptable, unique and consistent with the enemy’s doctrine.", "ipb"],
[8, "Two courses of action look the same until day three. What makes the best indicator?", ["Something expected in one but not the other", "Something seen in both", "Something that happened before either plan could start", "Something that cannot be observed"], "Watch the places and times where the two would first differ.", "ipb"],
[11, "What should you raise when every source points neatly to one answer?", ["The possibility of deception", "The classification", "The number of slides", "The source grades, by one letter"], "US Army guidance lists possible deception as a factor in confidence. Look for what would disprove the picture.", "atpAnalysis"]].forEach(q => QUIZ.push([...q.slice(0, 4), "military", q[4]]));
// Published sources behind earlier questions, by position. The rest follow the program's own rules or general practice.
const BASIS = { 0: "jdp", 2: "ico", 5: "gsc", 14: "cop", 15: "cop", 16: "cop", 17: "cop", 18: "cop", 53: "ach", 54: "cuba", 56: "unc", 57: "unc", 58: "unc", 60: "unc", 84: "cpia", 85: "copProducts", 86: "cpia", 87: "covert", 93: "copProducts", 95: "copProducts", 96: "jdp", 97: "jp", 98: "atpAnalysis", 103: "jp", 108: "ico", 113: "psc", 118: "trade" };

/* ---------- words ---------- */
GROUPS.push("Police", "Military", "Corporate");
const TW = {
police: [
["offender","offenders","a person who commits a crime","The profile separates known ___ from people who are only associates."],
["disrupt","disrupted","stop an activity from working normally","Early arrests ___ the group’s supply route."],
["safeguard","safeguard","protect someone from harm or abuse","The first aim is to ___ the two children at the address."],
["prolific","prolific","producing a lot, or offending very often","One ___ thief is linked to 31 of the 54 reports."],
["displace","displaced","push something from one place to another","Patrols ___ the dealing to the next estate; they did not end it."],
["proportionate","proportionate","no more than the situation requires","Checking one public register is ___ to the risk."],
["vulnerable","vulnerable","at greater risk of harm","The callers target ___ people who live alone."],
["exploit","exploit","use someone or something unfairly for gain","Dealers ___ teenagers by paying them to carry drugs."],
["exculpatory","exculpatory","tending to show that someone is not guilty","The camera footage was ___: it showed him 40 miles away."],
["sanitise","sanitised","remove details that could identify a source or method","The report was ___ before it went to the council."],
["provenance","provenance","where information came from and how it reached you","Without clear ___, two reports may turn out to be one."],
["modus","modus operandi","a person’s usual method of doing something","Both raids used the same ___: a stolen van and a cut phone line."],
["recidivist","recidivist","a person who keeps reoffending","The thefts were traced to one ___ released in March."]],
military: [
["deploy","deployed","move forces into position for use","The brigade ___ two battalions to the river line."],
["reinforce","reinforced","strengthen with more people or equipment","The garrison was ___ with an artillery battery on 4 May."],
["withdraw","withdrew","pull back from a position","The northern column ___ 15 km after the shelling."],
["interdict","interdict","stop movement or supply before it arrives","Aircraft could ___ the road by which fuel reaches the front."],
["feint","feint","a false move meant to draw attention away","The northern crossing was a ___ to hold our reserve in place."],
["attrition","attrition","gradual loss of people or equipment","At this rate of ___, the unit will lose half its vehicles by July."],
["garrison","garrison","troops based in a town or fort","The ___ at Lenn has not left its barracks."],
["mobilise","mobilised","prepare and assemble forces for action","The government ___ 8,000 reservists in March."],
["disposition","disposition","how forces are positioned on the ground","The brigade’s ___ favours defence of the river line."],
["reconstitute","reconstitute","rebuild a force after losses","The battalion needs six weeks to ___ after the fighting."],
["tempo","tempo","the rate of activity over time","Flights rose to 30 a day, the highest ___ since May."],
["culminate","culminate","reach the point where an operation cannot continue","Without fuel, the advance is likely to ___ at the ridge."],
["denial","denial","stopping others from seeing or using something","Covering the hangars is a simple form of ___."]],
corporate: [
["divest","divest","sell off part of a business","The group plans to ___ its shipping arm by the end of the year."],
["subsidiary","subsidiary","a company controlled by another company","The contract is with a ___, not with the parent firm."],
["insolvent","insolvent","unable to pay debts when they fall due","The haulier became ___ after its lender refused new credit."],
["liability","liability","a debt or a legal responsibility","The buyer would take on a ___ of £4 million for site repairs."],
["disclose","disclosed","make information known, often because rules require it","The firm ___ the fine in a note to its accounts."],
["litigate","litigate","take a dispute to court","The supplier has threatened to ___ over unpaid invoices."],
["dilute","diluted","reduce the strength or share of something","The new share issue ___ the founder’s holding to 18%."],
["resilient","resilient","able to recover quickly from trouble","A second port makes the supply chain more ___."],
["creditor","creditors","a person or firm that is owed money","The haulier’s ___ met on 3 June to agree a payment plan."],
["arrears","arrears","money owed that should already have been paid","The tenant is four months in ___ on the warehouse."],
["acquire","acquire","buy or gain control of something","Pell plans to ___ a smaller rival before the autumn."],
["tender","tender","a formal offer to do work at a stated price","Three firms submitted a ___ for the road contract."],
["monopoly","monopoly","control of a market by a single firm","The ferry operator holds a ___ on the northern route."]]
};
Object.entries(TW).forEach(([tr, l], g) => l.forEach(w => { const e = [w[0], w[1], 6 + g, w[2], w[3]]; e.tr = tr; WORDS.push(e); }));

/* ---------- game rounds ---------- */
[["The gang [[clearly|(cut)|Asserts what you should show.]] runs the estate. [[Numerous|Eleven (give the count)|Vague amount.]] residents have reported dealing since 1 March. The suspect [[admitted|said|“Admitted” implies guilt.]] that he knows two members.","Police readers act on this. Count, attribute and leave guilt to the court.","police"],
["Enemy armour will [[definitely|(use a yardstick term)|No one can be sure of this.]] cross [[shortly|by 14 May|A commander needs a time.]]. Imagery shows [[a number of|eight|Give the count.]] bridging lorries at the depot.","A commander needs a time, a count and a probability.","military"],
["The supplier is [[in trouble|unable to cover its short-term debts (give the figures)|Vague and informal.]]. [[Experts say|One trade journalist says|Which experts?]] it [[could|is likely to|“Could” gives no probability.]] lose its largest customer by June.","A board can act on figures, a named source and a probability.","corporate"]
].forEach(x => REDPEN.push(x));
[{t:"Did a man sell stolen tools at the Fenmere market?",r:["A stallholder’s statement that she saw him selling drills","The market’s own camera footage","A neighbourhood post: “My aunt has a stall and saw him”","A caller who says he read the neighbourhood post"],n:2,w:"The footage is one source. The post and the caller lead back to the stallholder, who is most likely the aunt. Check that link.",tr:"police"},
{t:"Has the third brigade left its barracks?",r:["Satellite image of empty vehicle sheds","A baker near the gate who says his orders have stopped","Allied summary based on the same satellite image","A news site quoting the allied summary"],n:2,w:"The image and the baker know in different ways. The summary and the news site both rest on the image.",tr:"military"},
{t:"Is Norvane losing its biggest customer?",r:["Trade magazine: “A Norvane manager told us”","Investor blog citing the trade magazine","The customer’s published tender for a new supplier","A rating agency note that lists the magazine as its source"],n:2,w:"The manager and the tender are separate. The blog and the rating note repeat the magazine.",tr:"corporate"}
].forEach(x => ECHO.push(x));
[{t:"Why have burglaries stopped on the Holt estate?",h:["Extra patrols put burglars off","The main burglar is in custody","Victims have stopped reporting"],e:[
["No burglaries have been recorded since 6 May.",[],"All three explain an empty record."],
["Extra patrols began on 20 May, two weeks after the drop.",[0],"A cause cannot follow its effect."],
["Insurance claims for burglary on the estate also fell to zero.",[2],"People who had stopped calling the police would still claim."],
["A man linked to 14 burglaries was remanded on 5 May.",[],"It fits custody, but does not count against the others."],
["Burglaries carried on as before on the next estate, which he never visited.",[],"This is of little use here. It does not separate the three."]],a:1,tr:"police"},
{t:"Why is the enemy massing lorries at Dalby?",h:["Preparing an attack","A supply hub for the whole front","A deception"],e:[
["About 200 lorries arrived between 1 and 5 June.",[],"All three need lorries."],
["Loaded lorries leave every night for four different sectors.",[0,2],"One attack would not feed four sectors, and a deception would not need full loads."],
["The site is well camouflaged.",[2],"A deception is meant to be seen."],
["No assault units have moved within 60 km.",[0],"An attack needs troops to carry it out."],
["A local radio host says that war is coming.",[],"This is opinion, not evidence."]],a:1,tr:"military"},
{t:"Why did a rival suddenly cut its prices by 20%?",h:["It is short of cash","It wants market share","Its costs have fallen"],e:[
["The cut covers every product.",[],"All three could lead to this."],
["Its latest accounts show cash rising for three years.",[0],"A firm with growing cash is not selling in distress."],
["Its main raw material rose 15% in price this year.",[2],"Costs are going up, not down."],
["It has hired 60 sales staff since March.",[0],"A firm short of cash would not add this cost."],
["An analyst on television called the cut “desperate”.",[],"This is a view with no evidence attached."]],a:1,tr:"corporate"}
].forEach(x => ACH.push(x));
// Vary where the surviving explanation sits.
[[4,1,0],[6,1,2]].forEach(([i, a, b]) => { const c = ACH[i], m = n => n === a ? b : n === b ? a : n; [c.h[a], c.h[b]] = [c.h[b], c.h[a]]; c.e.forEach(e => e[1] = e[1].map(m)); c.a = m(c.a); });
[["A shop worker, new to police, says he watched two people load stolen drills into a grey van.",2,"A","He has no track record, and he saw it himself.","police"],
["A trusted source was told by an associate that tools are sold from a lock-up. Nothing else supports it.",1,"C","The source is reliable, but knows this only at second hand.","police"],
["A caller with a history of false reports says a rival trader handles stolen goods. A trader’s own stock list, graded A, shows the items.",3,"B","A poor source can still be right. He knows it indirectly, and separate information supports it.","police"]
].forEach(x => GRADES.push(x));

// Military grading: [report, source letter, information number, why]
const GRADES6 = [
["A patrol commander with a long, accurate record reports a blown bridge. Two separate units also saw it.", "A", 1, "Completely reliable source, and other sources confirm the report."],
["A contact who is usually right says a depot is being emptied. It fits the pattern, but nothing confirms it.", "B", 2, "Usually reliable. Probably true: no proof, but no reason to doubt it."],
["A driver with a mixed but mostly fair record says a convoy may move tonight. You hold nothing for or against it.", "C", 3, "Fairly reliable. Possibly true: nothing available refutes it."],
["A strongly biased exile, whose earlier reports were not borne out, says the garrison has fled. A recent image shows normal activity.", "D", 4, "Not usually reliable, and other information contradicts the claim."],
["A source caught inventing reports says 50 tanks crossed the river. Two reliable units on the only bridge saw none.", "E", 5, "Unreliable source. The claim contradicts reliable, accurate sources."],
["An unknown radio caller gives a place name and nothing else.", "F", 6, "There is no basis for judging the source or the information. Keep it in case more arrives."]];
// Pick the type: [question, options, index of the right one, why, track]
const KINDS = { police: ["Strategic assessment", "Tactical assessment", "Subject profile", "Problem profile"], military: ["Warning", "Tactical", "Identification"], corporate: ["Due diligence report", "Risk assessment", "Competitor assessment", "Threat alert"] };
const SORTS = [
["The tasking group wants to know which short-term issues to act on this fortnight.", 1, "Tactical assessments deal with the short term and feed tasking.", "police"],
["The chief officer team is setting priorities for the next few years.", 0, "Strategic assessments cover current and long-term issues.", "police"],
["One woman has been burgled four times. The team wants a full picture of her situation and risk.", 2, "A subject profile can cover a victim as well as a suspect.", "police"],
["Thefts from vans have clustered at one junction since March.", 3, "A problem profile looks closely at one crime series or hot spot.", "police"],
["Investigators need detail on one man who is thought to run three gangs.", 2, "It is about one person.", "police"],
["Nobody understands why fires on one estate keep happening at weekends.", 3, "It is a recurring problem, not a person.", "police"],
["A bridging unit moves towards the river two days after leave is cancelled.", 0, "These are preparations for possible action, so they warn.", "military"],
["During a battle, the enemy starts to pull its guns back.", 1, "It shows what the enemy will do next in a fight already under way.", "military"],
["Vehicles carry a badge used by only one brigade.", 2, "It tells you which unit you are looking at.", "military"],
["A type of radar appears that only one kind of missile battery uses.", 2, "Equipment that belongs to one kind of unit identifies it.", "military"],
["Embassies send families home and reservists are called up.", 0, "These come before a conflict, so they warn.", "military"],
["In contact, smoke is laid across one flank of your position.", 1, "It points to an immediate move in the current fight.", "military"],
["You may buy a haulage firm. The board asks who owns it and what it owes.", 0, "It is a check on one firm before a deal.", "corporate"],
["The firm plans to open an office with 60 staff in a new city.", 1, "It looks at threats to people and operations in one place, over a period.", "corporate"],
["Protesters will block the main entrance at 0900 tomorrow.", 3, "It is urgent and needs a clear action.", "corporate"],
["Sales asks whether a rival will cut its prices this winter.", 2, "It is about what a competitor is likely to do.", "corporate"],
["Procurement asks if a new supplier’s director has a record of failed firms.", 0, "It is a background check before signing.", "corporate"],
["Fake invoices in the finance chief’s name are reaching staff this morning.", 3, "Staff need a short warning now.", "corporate"]
];

/* ---------- sector cases: a set of short labs each, ending in a judgement ---------- */
const CASES = [
{ id: "kestrel", n: "The Kestrel group", q: "What is the Kestrel group doing at Carrow airfield?", last: "fusion", drill: "casefile" },
{ id: "police", n: "The Fenmere van thefts", q: "Who is behind the thefts of tools from vans in Fenmere?", last: "p-fuse", drill: "fenmere" },
{ id: "military", n: "The Sorrel crossing", q: "Will the Varran 3rd Brigade cross the river Sorrel before 1 June?", last: "m-fuse", drill: "sorrel" },
{ id: "corporate", n: "The Norvane contract", q: "Is Norvane a safe sole supplier of cold storage for the next 12 months?", last: "c-fuse", drill: "norvane" }
];
const lab = (c, id, ab, title, b, is, good, weak, steps, f) => LABS.push({ case: c, id, ab, n: title, title, core: 0, b, is, good, weak, real: [], steps, f });
const tab1 = (head, rows, cap) => ({ tool: "table", head, rows, cap });

lab("police", "p-map", "Crime pattern", "Crime pattern map", "Find the cluster, then test it.", "Mapping where and when offences happen, to show patterns worth acting on.", "Shows where to put limited patrols.", "It maps recorded crime. It also needs a rate, not only a count.", [
 { k: "choice", tool: "pmap", q: "Eighteen vans were broken into in March. Filter by time of day. Which statement does the map support?", o: ["Night thefts cluster near the ring-road junction", "One crew is responsible for the night thefts", "Vans are safer in the south of Fenmere", "Day thefts are more common than night thefts"], e: "Of the 14 night thefts, 11 lie close to the junction. The map says nothing about who did it." },
 { k: "choice", q: "What would best test whether the junction is truly high risk?", o: ["How many vans are parked there overnight", "How many officers live near the junction", "How much each stolen tool was worth", "How many junctions the ring road has"], e: "If most of the town’s vans park there, a cluster is what you would expect by chance." }],
 "Of 18 van thefts in March, 14 were at night, and 11 of those were near the ring-road junction.");
lab("police", "p-time", "Timeline", "Time analysis", "Work out when a theft could have happened.", "Using the last time a van was seen intact and the time it was found broken into.", "Narrows a search of cameras and calls.", "Wide gaps between the two times make weak evidence.", [
 { k: "slide", q: "A van was intact at 2200 and broken into by 0200. If each hour is equally likely, what is the chance that it happened between 0000 and 0100?", min: 5, max: 100, step: 5, start: 60, target: 25, tol: 0, unit: "%", e: "It is one hour out of four, or 25%. Analysts call this spreading of the odds aoristic analysis." },
 { k: "choice", ...tab1(["Van", "Last seen intact", "Found broken into"], [["Van 7", "2300", "0300"], ["Van 8", "0100", "0500"], ["Van 9", "0000", "0200"]]), q: "Three vans on one street were hit on the night of 12 March. When could one crew have done all three together?", o: ["Between 0100 and 0200", "Between 2300 and 0000", "Between 0200 and 0300", "Between 0300 and 0500"], e: "Only 0100 to 0200 falls inside all three windows. That makes one visit possible. It does not prove it." }],
 "On 12 March, three vans on one street could all have been hit between 0100 and 0200.");
lab("police", "p-anpr", "Vehicle reads", "Number plate reads", "Compare plate reads with the theft windows.", "Cameras that read number plates and log the place and time.", "Exact times, over long periods.", "It records a plate, not a driver. Plates can be copied.", [
 { k: "multi", ...tab1(["Night", "Theft window", "Grey van read nearby"], [["3 March", "0000 to 0300", "0141"], ["7 March", "2200 to 0100", "0420"], ["12 March", "0100 to 0200", "0126"], ["19 March", "2300 to 0200", "0052"], ["26 March", "0000 to 0400", "No read"]]), q: "On which nights was the grey van read inside the theft window?", items: ["3 March", "7 March", "12 March", "19 March", "26 March"], right: [0, 2, 3], e: "Three of five. On 7 March it passed over three hours after the window closed. On 26 March there was no read." },
 { k: "choice", q: "The van is registered to a plumber, Dean Orr. What does this justify?", o: ["Checking whether he has a lawful reason to be there", "Naming him as the thief in the next briefing", "Watching his social media accounts every evening", "Telling the other plumbers to avoid working with him"], e: "He may live or work nearby. Look for reasons that point away from him as well as towards him." }],
 "A grey van registered to a plumber was read nearby during three of five theft windows.");
lab("police", "p-report", "Reports", "Intelligence reports", "Grade two reports and spot a shared origin.", "Reports from the public, officers and other agencies, each graded before use.", "Can reach things that no camera sees.", "Rumour travels, and grudges exist.", [
 { k: "choice", q: "A new caller says that he watched two men move drills from a grey van into lock-up 14. How do you grade it?", o: ["2A: untested, known directly", "1A: reliable, known directly", "2C: untested, known indirectly", "3D: not reliable, not known"], e: "He has no track record, so 2. He saw it himself, so A." },
 { k: "choice", q: "A second caller says that “everyone knows” about lock-up 14. She heard it from the first caller. What does she add?", o: ["Nothing. It is one source, reported twice", "Proof, since two people now say the same", "A second source, but a weaker one", "A reason to raise the first caller to 1"], e: "Ask how each person knows. Both trails end with the same man." }],
 "One untested caller saw drills moved from a grey van into lock-up 14 (2A). A second caller only repeats him.");
lab("police", "p-online", "Online sales", "Online marketplace checks", "Use public listings without crossing a line.", "Checking open sale listings for stolen goods.", "Photos and serial numbers can match a theft report.", "Repeated checks on one person can become surveillance.", [
 { k: "choice", q: "A seller has listed nine used drills. Which check is most useful?", o: ["Compare serial numbers in the photos with theft reports", "Compare the seller’s prices with those in the shops", "Read the seller’s reviews for complaints about delivery", "Look for the same seller’s holiday photos elsewhere"], e: "A serial number can tie an item to one theft. Price and reviews cannot." },
 { k: "choice", q: "Your sergeant wants the seller’s profile checked daily for a month, with every post saved. What do you do?", o: ["Ask whether it needs authorisation before starting", "Start today, because the profile is open to all", "Use a false name so that the seller cannot tell", "Refuse, because police may never look at profiles"], e: "Planned, repeated collection about one person should be considered for directed surveillance authorisation." }],
 "Two of nine drills listed by one online seller carry serial numbers from March theft reports.");
lab("police", "p-series", "Linking offences", "Comparing cases", "Decide which thefts belong together.", "Comparing method, place, time and items across offences to find a series. Police call this comparative case analysis.", "Links offences that nobody has connected.", "A common method links nothing. Look for the unusual detail.", [
 { k: "multi", ...tab1(["Theft", "How they got in", "What was taken"], [["A, 3 March", "Side door peeled", "Drills only"], ["B, 9 March", "Window smashed", "Phone, coins"], ["C, 12 March", "Side door peeled", "Drills, saws"], ["D, 15 March", "Unlocked", "Jacket"], ["E, 19 March", "Side door peeled", "Drills only"], ["F, 26 March", "Side door peeled", "Drills, saws"]]), q: "Here are six of the 18 thefts. Which would you treat as a possible series?", items: ["Theft A", "Theft B", "Theft C", "Theft D", "Theft E", "Theft F"], right: [0, 2, 4, 5], e: "Four share an unusual way in and the same kind of goods. Smashed windows and unlocked doors are too common to link anything." },
 { k: "choice", tool: "netp", q: "The chart shows phone contact. Number 4 is the only link between two groups. What does that suggest?", o: ["A lead to check, and perhaps a point to disrupt", "The person using number 4 is the leader of both groups", "All seven people belong to one organised gang", "Number 4 is a mistake and should be removed"], e: "Position on a chart is not proof of role. Records show contact between numbers, not who held the phones." },
 { k: "order", q: "A crime script sets out the stages of an offence. Put these in order, earliest first.", items: ["Watch where tradespeople park at night", "Borrow a van and tools", "Peel the side door and load the drills", "Store the drills in a lock-up", "Sell them online"], e: "Each stage is a chance to prevent or detect the crime. Here, the lock-up and the listings are easier to find than the thieves." }],
 "Four thefts share an unusual peeled side door and the same goods, so they are a possible series.");
lab("police", "p-fuse", "Judgement", "The Fenmere judgement", "Weigh the findings against three explanations.", "Bringing the six findings together: an organised crew, separate opportunists, or an insider in the trade.", "Independent findings cover each other’s gaps.", "An early suspect can pull everything towards him.", [
 { k: "choice", tool: "findings", q: "Which finding ties a person or place most directly to stolen goods?", o: ["Serial numbers in the online listings", "The cluster near the junction", "The grey van’s plate reads", "The second caller’s report"], e: "Serial numbers match known stolen items. The others show opportunity, or only repeat a claim." },
 { k: "choice", tool: "findings", q: "What is the most important gap?", o: ["Who the online seller is, and any link to the van", "How many drills were made in the same factory", "Whether the junction is due to be rebuilt", "Which newspaper first reported the thefts"], e: "Linking the listings, the lock-up and the van would separate one crew from unrelated thieves." }], "");

lab("military", "m-ground", "Terrain", "Ground and routes", "Work out where a heavy force could cross.", "Studying ground, routes and weather for what they allow and prevent.", "Ground changes slowly, so it limits every plan.", "Hard is not impossible. Engineers change ground.", [
 { k: "choice", tool: "ground", q: "Each tank weighs 45 tonnes. Tap the chips to see each crossing. Which one can tanks use without engineers?", o: ["South bridge", "North bridge", "Mill ford", "None of them"], keep: 1, e: "South bridge carries 60 tonnes and has firm approaches. North bridge carries 20. The ford is too deep, with soft banks." },
 { k: "slide", q: "A column has 120 vehicles, 50 metres apart, moving at 20 km/h. How long does it take to pass one point?", min: 5, max: 60, start: 40, target: 18, tol: 1, unit: " minutes", e: "The column is about 6 km long. At 20 km/h, 6 km takes 18 minutes." }],
 "South bridge is the only crossing that takes 45-tonne tanks without engineer help.");
lab("military", "m-count", "Imagery counts", "Counting equipment", "Find the change that means something.", "Comparing what is visible at the same place on several dates.", "Gives counts and dates that others can check.", "Decoys, cover and the gaps between images.", [
 { k: "choice", ...tab1(["At Orlen depot", "3 May", "10 May", "17 May"], [["Tanks", "12", "12", "31"], ["Bridging lorries", "0", "0", "8"], ["Fuel tankers", "6", "7", "19"], ["Tents", "40", "41", "44"]]), q: "Which change does most to separate a river crossing from a routine exercise?", o: ["Eight bridging lorries have arrived", "The number of tents has risen by four", "One fuel tanker arrived by 10 May", "Tank numbers did not change by 10 May"], e: "Exercises often use tanks and fuel. Bridging equipment matters most if a river is in the way." },
 { k: "choice", q: "Which sentence belongs in the report?", o: ["“Tanks visible at Orlen rose from 12 to 31 between 10 and 17 May.”", "“The enemy has massed at Orlen for an attack across the river.”", "“Tank numbers at Orlen have increased very significantly in May.”", "“All of the 3rd Brigade’s tanks are now based at Orlen depot.”"], e: "It gives what was visible, with counts and dates. Purpose and total strength need other sources." }],
 "Between 10 and 17 May, visible tanks at Orlen depot rose from 12 to 31, and eight bridging lorries arrived.");
lab("military", "m-radio", "Signals", "Radio activity", "Read a sudden silence with care.", "Watching the pattern of transmissions, without needing their content.", "Can show a change in routine before anything moves.", "Silence has many causes.", [
 { k: "slide", ...tab1(["Date", "Brigade HQ transmissions"], [["13 May", "40"], ["14 May", "42"], ["15 May", "38"], ["16 May", "40"], ["17 May", "2"]]), q: "What was the daily average for 13 to 16 May?", min: 10, max: 60, start: 20, target: 40, tol: 0, unit: " a day", e: "40, 42, 38 and 40 add up to 160, and 160 divided by four is 40. You need the normal level before you can call something odd." },
 { k: "multi", q: "Which of these could explain the drop on 17 May? Choose all that apply.", items: ["The headquarters is on the move", "It has ordered radio silence", "It has switched to landlines", "It has gained more radio operators"], right: [0, 1, 2], e: "The first three all cut transmissions. List them, then look for what would separate them." }],
 "Brigade headquarters fell from about 40 transmissions a day to two on 17 May.");
lab("military", "m-source", "Human", "A deserter’s account", "Grade on the NATO scale and separate what he knows.", "Information from people, graded A to F for the source and 1 to 6 for the information.", "Can reach plans and morale.", "Motive, memory and rumour.", [
 { k: "choice", q: "A deserter, never used before, says that crews are practising with bridging equipment. Imagery is consistent with this but does not confirm it. Which grade fits best?", o: ["F2: cannot be judged, probably true", "A1: completely reliable, confirmed", "E5: unreliable, improbable", "B6: usually reliable, cannot be judged"], e: "There is no record to judge him by, so F. His account fits other information without being confirmed, so 2." },
 { k: "multi", q: "Which of his statements does he know directly?", items: ["“I drove a bridging lorry to Orlen on the 14th.”", "“The colonel wants to cross before June.”", "“We trained on the lake for three nights.”", "“Other brigades are coming, people say.”"], right: [0, 2], e: "He did those things himself. The colonel’s aim and the other brigades are hearsay until you know who told him." }],
 "A deserter says that he drove bridging equipment to Orlen and trained with it for three nights (F2).");
lab("military", "m-coa", "Courses of action", "Courses of action", "Set out what they might do and where to look.", "Listing what the other side could do, then choosing signs that would tell the options apart.", "Turns analysis into a watch list.", "It is easy to list only the options you expect.", [
 { k: "order", q: "Put the four steps of preparing intelligence on an operating area in order.", items: ["Define the operating environment", "Describe how the environment affects operations", "Evaluate the threat", "Determine the threat’s courses of action"], e: "Courses of action come last, because they depend on what the ground allows and what the threat can do. The steps are from US Army and Marine Corps guidance." },
 { k: "choice", q: "Which is the most dangerous course of action for a defender whose reserve is in the north?", o: ["A night crossing in the south, with a feint in the north", "A week of shelling along the whole of the river", "A withdrawal from Orlen depot back to barracks", "A public exercise on the lake that ends on 25 May"], e: "It would strike where the defender is weakest while holding the reserve in the wrong place." },
 { k: "choice", q: "You can watch one area. Where would activity do most to confirm a southern crossing?", o: ["The road from Orlen depot to South bridge", "The barracks that the brigade left in April", "The lake where the crews did their training", "The capital, where the defence ministry sits"], e: "Movement there would separate a crossing from an exercise. That makes it a good named area of interest." }],
 "The most dangerous course is a night crossing in the south with a feint in the north. The Orlen road is the place to watch.");
lab("military", "m-fuse", "Judgement", "The Sorrel judgement", "Weigh exercise, crossing and deception.", "Bringing the five findings together to answer the commander’s question.", "Independent findings cover each other’s gaps.", "Preparation shows capability. Intent is harder.", [
 { k: "choice", tool: "findings", q: "Which pair gives the best independent support for a crossing?", o: ["Imagery of bridging lorries, and the deserter’s account", "The tank count, and the tent count from the same images", "The radio silence, and the lack of any other signals", "The terrain study, and the map that it was drawn from"], e: "A satellite and a driver know in different ways, and both point to bridging equipment." },
 { k: "choice", tool: "findings", q: "A new message arrives as you write: “In clear speech, a Varran radio operator says that the brigade will cross at North bridge on 28 May.” How do you treat it?", o: ["As possible deception, to test against other sources", "As the missing proof of intent that you have needed", "As false, since the enemy would never say it aloud", "As a reason to move the friendly reserve further north"], e: "A silent brigade that suddenly announces its plan, at a bridge too weak for its tanks, is too neat. It would hold the reserve in the north." },
 { k: "choice", tool: "findings", q: "What do these findings show least well?", o: ["Intent: whether an order to cross has been given", "Capability: whether the brigade has the equipment", "Location: where the equipment was on 17 May", "Change: what is new since the start of May"], e: "Preparations are clear. Nothing reliable here shows a decision, so say that in the confidence sentence." }], "");

lab("corporate", "c-own", "Ownership", "Who owns Norvane?", "Trace a stake through a holding company.", "Using company registers to show who owns and controls a firm.", "Official, dated and often free.", "Registers can be late, wrong or incomplete, and some countries publish little.", [
 { k: "slide", tool: "owners", q: "Ivo Marsh owns 60% of Halden, which owns 45% of Norvane. What is his share of Norvane’s value?", min: 5, max: 100, start: 60, target: 27, tol: 0, unit: "%", e: "60% of 45% is 27%. Multiply along the chain to find a person’s economic share." },
 { k: "choice", tool: "owners", q: "Norvane’s register entry names no person with significant control. What is the best next step?", o: ["Ask Norvane why Marsh is not listed", "Report that Norvane has broken the law", "Drop it, because the register is official", "List Marsh as Norvane’s only owner"], e: "Marsh controls Halden, and Halden holds more than 25%. An entry seems to be missing. There may be an explanation, so ask." }],
 "Ivo Marsh controls Halden, which holds 45% of Norvane. Norvane’s register entry does not name him.");
lab("corporate", "c-money", "Accounts", "Reading the accounts", "Test whether the firm can pay its bills.", "Reading published accounts for signs of strain.", "Audited figures, in a standard layout.", "They are months old when you read them.", [
 { k: "slide", ...tab1(["At 31 December", "2023", "2024", "2025"], [["Cash and other short-term assets", "£2.4m", "£1.8m", "£1.2m"], ["Debts due within a year", "£1.6m", "£1.8m", "£2.0m"]]), q: "Divide short-term assets by debts due within a year. What is the ratio for 2025?", min: 0, max: 2, step: 0.1, start: 1.5, target: 0.6, tol: 0.01, unit: "", e: "1.2 divided by 2.0 is 0.6. It was 1.5 in 2023. Below 1, a firm may need new money to pay its bills on time." },
 { k: "choice", q: "It is now November 2026. What is the main limit of these figures?", o: ["They are almost a year old", "They come from the firm’s auditor", "They cover more than one year", "They are given in pounds"], e: "A great deal can change in 11 months. Look for newer signs, such as late payments, new loans or court claims." }],
 "Norvane’s short-term assets fell to 0.6 of its short-term debts by December 2025, from 1.5 in 2023.");
lab("corporate", "c-press", "Media", "Tracing a bad story", "Find out how many sources a claim really has.", "Checking news and trade reports for claims about a firm.", "Quick warning of disputes, accidents and claims.", "One story, copied widely, looks like many.", [
 { k: "order", q: "Four items say that Norvane lost power and spoiled stock. Tap them in the order they appeared, earliest first.", items: ["Driver’s post: “Norvane dark since 0400, loads turned away.” 2 October, 0610", "Food Trade News: “Drivers report power cut.” 2 October, 1130", "City Herald, citing Food Trade News. 3 October, 0800", "Investor blog, citing the City Herald. 5 October"], e: "Everything leads back to drivers on 2 October. The Herald and the blog add no new knowledge." },
 { k: "choice", q: "What would best confirm the power cut independently?", o: ["The electricity network’s fault record for that date", "A second blog that cites the City Herald article", "The number of times that the driver’s post was shared", "Norvane’s advert about its reliable service"], e: "The network operator knows in its own way, and has no reason to repeat the driver." }],
 "Drivers reported a power cut at Norvane on 2 October. The network’s fault log records one from 0350 to 1420.");
lab("corporate", "c-talk", "Interviews", "Talking to people lawfully", "Interview a former employee properly.", "Asking customers, suppliers and former staff about a firm.", "Explains what documents leave out.", "Grudges, loyalty and confidentiality.", [
 { k: "ask", q: "A former Norvane shift manager has agreed to talk. You have said who you are and whom you work for. Choose four questions.", budget: 4, items: [
   ["What was a normal shift like when you worked there?", "“Busy. We ran two of the four cold rooms by the end.”", 1, "Open and easy to answer. It brought up something new."],
   ["Can you send me the customer price list?", "“I signed an agreement. I can’t do that.”", 0, "It asks for confidential information. Do not do this."],
   ["When did you leave, and why?", "“In August. They cut my shift.”", 1, "It dates what he knows and shows a possible motive."],
   ["They were badly run, weren’t they?", "“Well, I suppose you could say that.”", 0, "Leading. You gave him the answer."],
   ["How do you know that two rooms were shut?", "“I locked them myself in June.”", 1, "It shows that he knows this directly."],
   ["Is everyone there dishonest?", "“That’s not fair on people.”", 0, "Loaded, and too broad to be useful."],
   ["Who else might see this differently?", "“Ask their engineer. He thought the rooms could be fixed.”", 1, "It finds another view and shows you are open to it."],
   ["Do you think that they will go bust?", "“No idea. I never saw the books.”", 0, "It asks for a guess about something he could not see."]], e: "" },
 { k: "choice", q: "He offers to forward an internal repair report marked confidential. What do you do?", o: ["Decline, and tell your legal team it was offered", "Accept it, since he was the one who offered", "Accept it, but leave it out of your source list", "Ask him to read it aloud to you instead"], e: "Taking it could breach his duty to the firm and expose yours. Hearing it read aloud is no better." }],
 "A former shift manager says that he locked two of Norvane’s four cold rooms in June. He left in August, after his shift was cut.");
lab("corporate", "c-screen", "Screening", "Checking names against lists", "Decide whether a name match is real.", "Comparing people and firms with sanctions lists and other registers.", "A clear legal reason to stop, when a match is real.", "Common names give false matches, and spellings vary.", [
 { k: "choice", ...tab1(["", "Norvane’s director", "Listed person"], [["Name", "Petr Halas", "Petr HALAS"], ["Born", "4 May 1981", "19 January 1962"], ["Nationality", "Czech", "Russian"], ["Town", "Leeds", "Not given"]]), q: "Is the director the listed person?", o: ["Probably not: birth date and nationality differ", "Yes: the first name and surname both match", "Yes: the listed person’s town is not given", "It cannot be checked without a photograph"], e: "The name is the only match. Record the check, the date and why you ruled it out." },
 { k: "choice", q: "How should the report describe the screening?", o: ["State the lists and dates checked, and the result", "State that Norvane has no legal risks at all", "State only that one possible match was found", "Leave it out, since the match was not real"], e: "The reader needs to know what was checked and when. Lists change often, so the date matters." }],
 "One director shares a name with a person under sanctions, but the birth date and nationality differ.");
lab("corporate", "c-fuse", "Judgement", "The Norvane judgement", "Weigh the findings for the board.", "Bringing the five findings together: sound, in financial strain, or hiding its owner’s role.", "Independent findings cover each other’s gaps.", "A dramatic finding can crowd out an important one.", [
 { k: "choice", tool: "findings", q: "Which pair points most strongly to financial strain?", o: ["The falling ratio, and two cold rooms shut", "The power cut, and the driver’s post", "The name match, and the ownership chart", "The register gap, and the blog post"], e: "Accounts and a manager know in different ways. Both suggest a firm that is cutting back." },
 { k: "choice", tool: "findings", q: "The board must choose a sole supplier. Which recommendation follows from the evidence?", o: ["Do not rely on Norvane alone until it shows current finances", "Sign now, because no sanctions match was found", "Report Norvane to the police over its missing register entry", "Reject any firm that has ever lost power for a day"], e: "It fits the strength of the evidence and tells the board what would change the advice." }], "");

/* ---------- drawings for the sector cases (plain SVG and tables) ---------- */
TOOLS.table = { html: (z, s) => `${s.cap ? `<h3>${s.cap}</h3>` : ""}<table class="mx"><thead><tr>${s.head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>` };
const chips = (k, z, l) => `<div class="chips">${l.map((t, i) => { const v = i ? String(i) : "", on = (z[k] ?? "") === v; return `<button data-a="z" data-v="${k}" data-m="${v}" aria-pressed="${on}" class="${on ? "sel" : ""}">${t}</button>`; }).join("")}</div>`;
TOOLS.pmap = { html(z) {
  const night = [[232, 82], [246, 96], [222, 100], [252, 74], [238, 112], [262, 92], [216, 86], [244, 126], [228, 68], [258, 110], [210, 108], [92, 60], [120, 176], [310, 180]], day = [[70, 150], [150, 60], [180, 190], [300, 40]], f = z.when;
  const dot = c => ([x, y]) => c ? `<circle cx="${x}" cy="${y}" r="6" class="pn"/>` : `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" class="pd"/>`;
  return `<svg class="dia" viewBox="0 0 360 230" role="img" aria-label="Map of 18 van thefts. Eleven of 14 night thefts sit close to the ring-road junction in the north-east. Four day thefts are scattered."><path class="rd" d="M0 205C90 150 150 130 236 96S330 40 360 30M236 96C250 150 262 190 268 230M60 0C70 70 90 140 84 230"/>${f === "2" ? "" : night.map(dot(1)).join("")}${f === "1" ? "" : day.map(dot(0)).join("")}<text x="270" y="140">Junction</text><text x="24" y="24">Town</text></svg>${chips("when", z, ["All 18", "Night, 14", "Day, 4"])}<p class="soft">Circles are night thefts. Squares are day thefts.</p>`; } };
TOOLS.ground = { html(z) {
  const P = [["", ""], ["North bridge", "Carries 20 tonnes. Firm road on both banks."], ["Mill ford", "1.6 metres deep in May. Soft banks on both sides."], ["South bridge", "Carries 60 tonnes. Firm road on both banks."]], n = +(z.at || 0), at = [[188, 46], [166, 122], [196, 196]];
  return `<svg class="dia" viewBox="0 0 360 230" role="img" aria-label="Map of the river Sorrel, running north to south, with North bridge, Mill ford and South bridge. Orlen depot is to the east."><path class="rv" d="M196 0C180 40 176 70 166 110S190 180 200 230"/><path class="rd" d="M0 50L360 42M0 200L360 190M310 118L300 44M310 118L306 192"/><path class="rd s" d="M20 128L310 118"/>${at.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" class="${n === i + 1 ? "pn" : "pd"}"/>`).join("")}<rect x="296" y="106" width="28" height="24" class="pn"/><text x="222" y="32">North bridge</text><text x="70" y="112">Mill ford</text><text x="212" y="220">South bridge</text><text x="214" y="104">Orlen depot</text></svg>${chips("at", z, ["Map", "North bridge", "Mill ford", "South bridge"])}${n ? `<p class="note"><b>${P[n][0]}.</b> ${P[n][1]}</p>` : `<p class="soft">Choose a crossing to see its details.</p>`}`; } };
TOOLS.owners = { html: () => { const b = (x, y, t, u) => `<rect x="${x}" y="${y}" width="138" height="46" rx="6" class="bx"/><text x="${x + 69}" y="${y + 20}" text-anchor="middle">${t}</text><text x="${x + 69}" y="${y + 37}" text-anchor="middle" class="sm">${u}</text>`; return `<svg class="dia" viewBox="0 0 360 230" role="img" aria-label="Ownership chart. Ivo Marsh owns 60 percent of Halden. Six family members own the other 40 percent. Halden owns 45 percent of Norvane. Eleven small investors own the other 55 percent."><path class="ln" d="M89 54L166 92M271 54L194 92M180 138L108 176M271 138L200 176"/>${b(20, 8, "Ivo Marsh", "person")}${b(202, 8, "Six relatives", "people")}${b(111, 92, "Halden Ltd", "holding company")}${b(85, 176, "Norvane Ltd", "the supplier")}<text x="96" y="82">60%</text><text x="238" y="82">40%</text><text x="112" y="162">45%</text><text x="260" y="112" class="sm">11 investors,</text><text x="260" y="128" class="sm">5% each: 55%</text></svg>`; } };
TOOLS.netp = { html: () => { const P = [[50, 50], [40, 160], [120, 105], [185, 105], [250, 105], [320, 50], [325, 165]], E = [[0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [5, 6]]; return `<svg class="dia" viewBox="0 0 360 215" role="img" aria-label="Phone contact chart. Numbers 1, 2 and 3 are linked to each other. Numbers 5, 6 and 7 are linked to each other. Number 4 links to 3 and to 5, and is the only connection between the two groups."><path class="ln" d="${E.map(([a, b]) => `M${P[a]}L${P[b]}`).join("")}"/>${P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="18" class="${i === 3 ? "pn" : "bx"}"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" ${i === 3 ? 'class="iv"' : ""}>${i + 1}</text>`).join("")}</svg>`; } };
