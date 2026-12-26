"""Warns when a fact in the app is due to be checked at its source. It never fails the check, because the files are not at fault."""
import datetime, pathlib, re

text = (pathlib.Path(__file__).resolve().parent.parent / "sources.js").read_text()
block = text.split("const DATED = [", 1)[1].split("\n];", 1)[0]
rows = re.findall(r'^\["[a-z]*", "([^"]+)", ".*?", "(\d{4}-\d\d-\d\d)", "(\d{4}-\d\d-\d\d)", "', block, re.M)
assert rows, "No dated facts found in sources.js"
today = datetime.date.today().isoformat()
due = [r for r in rows if r[2] <= today]
for name, checked, again in due:
    print(f"::warning title=Check this fact::{name} was last checked on {checked} and was due again by {again}. Update sources.js.")
print(f"{len(rows)} dated facts, {len(due)} due.")
