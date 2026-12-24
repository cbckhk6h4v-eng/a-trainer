"""Checks the Highly Likely files: nothing added, changed or missing, and no code that tracks, hides or phones out.

  python3 .github/check.py          check the files in this folder
  python3 .github/check.py --list   write a new list after a deliberate change

The list shows that the files match the last release. It cannot show that a release was safe to begin with.
"""
import hashlib, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LIST = ROOT / ".github" / "SHA256SUMS"
files = sorted(p for p in ROOT.rglob("*") if p.is_file() and ".git" not in p.relative_to(ROOT).parts and p != LIST)
now = {p.relative_to(ROOT).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest() for p in files}

if "--list" in sys.argv:
    LIST.write_text("".join(f"{h}  {n}\n" for n, h in now.items()))
    print(f"Listed {len(now)} files.")
    sys.exit()

faults = []
was = dict(reversed(line.split("  ", 1)) for line in LIST.read_text().splitlines())
for name in sorted(was.keys() | now.keys()):
    if name not in now:
        faults.append(f"{name}: missing")
    elif name not in was:
        faults.append(f"{name}: not on the list")
    elif was[name] != now[name]:
        faults.append(f"{name}: changed since the last release")

# Things the app never uses. sw.js alone may fetch, and only from this site.
BANNED = {
    "runs text as code": r"\beval\s*\(|new\s+Function\b|document\.write|importScripts|javascript:",
    "can send data out": r"XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection",
    "reads cookies, location, camera or microphone": r"document\.cookie|navigator\.geolocation|getUserMedia|enumerateDevices",
}
for path in ROOT.glob("*.js"):
    text = path.read_text()
    for what, pattern in BANNED.items():
        if found := re.search(pattern, text):
            faults.append(f"{path.name}: {what} ({found[0]})")
    if path.name != "sw.js" and re.search(r"\bfetch\s*\(", text):
        faults.append(f"{path.name}: calls fetch")

page = (ROOT / "index.html").read_text()
policy = re.search(r'http-equiv="Content-Security-Policy" content="([^"]*)"', page)
if not policy or "default-src 'none'" not in policy[1] or "script-src 'self';" not in policy[1] or "connect-src 'self';" not in policy[1]:
    faults.append("index.html: the content security policy is missing or weaker")
if re.search(r"<script(?![^>]*\bsrc=)|<iframe|(?:src|href)=\"(?:https?:)?//", page):
    faults.append("index.html: runs inline code or loads something from another site")
if re.search(r"url\(['\"]?(?:https?:)?//|@import", (ROOT / "style.css").read_text()):
    faults.append("style.css: loads something from another site")

print("\n".join(faults) or f"All {len(now)} files match the list, and no banned code was found.")
sys.exit(1 if faults else 0)
