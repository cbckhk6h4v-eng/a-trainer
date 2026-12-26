# Highly Likely (HL)

A training app for new intelligence analysts: daily quizzes, games, vocabulary, writing drills and discipline labs, with police, military and corporate tracks. It runs in a browser, installs to a phone's Home Screen and works offline.

All people, places and events in the exercises are fictional. Progress is saved only on the device that uses the app.

## Put it online with GitHub Pages

Keep every file in the top folder of the repository. Then open Settings, choose Pages, set the source to "Deploy from a branch", pick `main` and `/ (root)`, and save.

## Review the content

No practitioner has reviewed the content yet. An experienced analyst can open the site address with `#review` at the end, mark each item and send back their notes.

## Mark a trainee's paper

A trainee's link opens their paper beside the rubric. The paper and the marks travel inside the links, so nothing is stored on a server. Anyone who has a link can read what it holds.

## Sign off a gate

Weeks 3, 6, 9 and 12 end with a gate, which only a mentor's marks can pass. The trainee copies a message from the week page, the mentor marks the rubric it opens, and sends a message back. The app has no accounts, so a message cannot prove who wrote it.

## Use it on more than one device

There is no account or server, so each device keeps its own progress. In the app, open Programme, then "Phone, backup and other devices", to send a copy across.

## Change the content

Questions, words and drills are in `content.js`. Labs are in `labs.js`, sector tracks and their cases in `sectors.js`, police lessons in `police.js`, security and cyber lessons in `cyber.js`, more writing drills in `drills.js`, and more quiz questions in `more.js`. Add new questions at the end, because saved progress goes by position. Techniques are in `methods.js`. Longer papers, the skill areas and the trial questions are in `papers.js`. The `remind` folder holds the calendar files for the daily reminder. Sources, and the record of what each item rests on, are in `sources.js`. The `DATED` list there holds facts that change, such as rules under consultation, with the date to check each one again. `boot.js` tells people with a very old browser what to do. After any change, edit the version text on line 2 of `sw.js` so that installed copies update, then run `python3 .github/check.py --list` so that the safety check knows the new files.

## Test it

GitHub uses the app in a real browser after each change. To run the same tests yourself, install `playwright-core`, then run `node .github/tests/app.test.js .` in this folder. Set `CHROME` to your browser's path if it is not found.

## Security

The app sends nothing anywhere and loads nothing from other sites. [How it is protected, and how to report a problem](.github/SECURITY.md).

## Fonts and pictures

The Cabin font is used under the SIL Open Font License (`font-license.txt`).

Pictures, all cropped and recoloured for this app:

- `bg-today.webp`: World Bank [Light Every Night](https://registry.opendata.aws/wb-light-every-night/), monthly composite for October 2023, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The other `bg-` files: contains modified Copernicus Sentinel data 2023 and 2025, from the [Sentinel-2 open archive](https://registry.opendata.aws/sentinel-2-l2a-cogs/).

## The College of Policing guide

`Intelligence-management-app-professional-guidance-2025.pdf` is a complete, unaltered copy of *Intelligence management APP: Professional guidance to analysis* (October 2025), from the [College of Policing](https://library.college.police.uk/docs/CoP/Intelligence-management-app-professional-guidance-2025.pdf). © College of Policing Limited (2025).

Contains information licensed under the [Non-commercial College licence](https://www.college.police.uk/non-commercial-college-licence), version 1.2. The licence does not allow commercial use or adapted versions. The police lessons in the app explain the guide's ideas in our own words. This project is not produced or endorsed by the College.
