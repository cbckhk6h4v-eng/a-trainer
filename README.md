# Highly Likely (HL)

A training app for new intelligence analysts: daily quizzes, games, vocabulary, writing drills and discipline labs, with police, military and corporate tracks. It runs in a browser, installs to a phone's Home Screen and works offline.

All people, places and events in the exercises are fictional. Progress is saved only on the device that uses the app.

## Put it online with GitHub Pages

Keep every file in the top folder of the repository. Then open Settings, choose Pages, set the source to "Deploy from a branch", pick `main` and `/ (root)`, and save.

## Review the content

No practitioner has reviewed the content yet. An experienced analyst can open the site address with `#review` at the end, mark each item and send back their notes.

## Use it on more than one device

There is no account or server, so each device keeps its own progress. In the app, open Program, then "Phone, backup and other devices", to send a copy across.

## Change the content

Questions, words and drills are in `content.js`. Labs are in `labs.js`, sector tracks and their cases in `sectors.js`, and more writing drills in `drills.js`. Techniques are in `methods.js`. Sources, and the record of what each item rests on, are in `sources.js`. After any change, edit the version text on line 2 of `sw.js` so that installed copies update.

The Cabin font is used under the SIL Open Font License (`font-license.txt`).
