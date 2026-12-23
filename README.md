# Highly Likely (HL)

A training app for new intelligence analysts: daily quizzes, games, vocabulary, writing drills and discipline labs, with police, military and corporate tracks. It runs in a browser, installs to a phone's Home Screen and works offline.

All people, places and events in the exercises are fictional. Progress is saved only on the device that uses the app.

## Put it online with GitHub Pages

Keep every file in the top folder of the repository. Then open Settings, choose Pages, set the source to "Deploy from a branch", pick `main` and `/ (root)`, and save.

## Review the content

No practitioner has reviewed the content yet. An experienced analyst can open the site address with `#review` at the end, mark each item and send back their notes.

## Mark a trainee's paper

A trainee's link opens their paper beside the rubric. The paper and the marks travel inside the links, so nothing is stored on a server. Anyone who has a link can read what it holds.

## Use it on more than one device

There is no account or server, so each device keeps its own progress. In the app, open Program, then "Phone, backup and other devices", to send a copy across.

## Change the content

Questions, words and drills are in `content.js`. Labs are in `labs.js`, sector tracks and their cases in `sectors.js`, and more writing drills in `drills.js`. Techniques are in `methods.js`. Longer papers, the skill areas and the trial questions are in `papers.js`. The `remind` folder holds the calendar files for the daily reminder. Sources, and the record of what each item rests on, are in `sources.js`. After any change, edit the version text on line 2 of `sw.js` so that installed copies update.

The Cabin font is used under the SIL Open Font License (`font-license.txt`).

Pictures, all cropped and recoloured for this app:

- `bg-today.webp`: World Bank [Light Every Night](https://registry.opendata.aws/wb-light-every-night/), monthly composite for October 2023, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The other `bg-` files: contains modified Copernicus Sentinel data 2023 and 2025, from the [Sentinel-2 open archive](https://registry.opendata.aws/sentinel-2-l2a-cogs/).
