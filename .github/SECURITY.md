# Security

Highly Likely is a set of plain files. It has no server, no accounts, no adverts and no tracking. Progress stays in the browser of the person using it.

## Reporting a problem

Open the **Security** tab of this repository and choose **Report a vulnerability**. If that button is not there, open an issue that says only that you have found a security problem, without the details.

## What protects it

- The page carries a content security policy. The browser refuses any script, font, picture or connection that does not come from this site, and any form that sends data.
- Everything loaded from a link, a code or a file is treated as untrusted: known fields only, sizes capped, and text never run as code.
- It will not run inside another website.
- After every change, GitHub checks each file against `.github/SHA256SUMS` and looks for code that tracks or sends data out. It also uses the app in a real browser. That step downloads one pinned test tool, which is never part of the app.

## What to know

- Challenge, paper, gate and marks links hold their content in the link itself. Anyone who has the link can read it, and marks are not signed, so a link does not prove who marked a paper or signed off a gate.
- Progress is not encrypted on the device. Do not put real, personal or classified information in the app.
