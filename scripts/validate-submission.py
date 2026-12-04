"""Validate the official working sources without claiming final release readiness."""
import csv
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

root = Path(__file__).resolve().parent.parent
errors = []


def require(condition, message):
    if not condition:
        errors.append(message)


required = [
    "README.md", "AGENTS.md", "LICENSES.md", "submission.json",
    "frontend/package.json", "frontend/package-lock.json", "src",
    "docs/01_requirements.md", "docs/02_content_privacy.md", "docs/03_design.md",
    "docs/04_testing.md", "docs/05_ai_review.md", "docs/06_deployment.md",
    "docs/07_reflection.md", "docs/08_checkpoints.md", "docs/diagrams",
    "docs/evidence", "submission/02_Source.txt", "submission/04_Demo.txt",
] + [f"ai/exchange-{number:02}.md" for number in range(1, 7)]
for name in required:
    require((root / name).exists(), f"Missing required working path: {name}")

metadata = json.loads((root / "submission.json").read_text())
keys = ["student_id", "full_name", "group", "site_url", "repo_url", "release_tag",
        "vibe_platform", "vibe_project_url", "languages", "has_auth", "known_limitations"]
require(set(metadata) == set(keys), "submission.json keys differ from the official schema")
for key in keys[:8]:
    require(isinstance(metadata[key], str), f"Metadata field {key} must be a string")
require(metadata["group"] in {"Tue, 13 - 16", "Tue, 16 - 19", "Thu, 14 - 17"}, "Invalid group")
require(metadata["languages"] == ["kk", "ru", "en"], "Invalid language list")
require(metadata["has_auth"] is False, "This portfolio has no authentication")
require(isinstance(metadata["known_limitations"], list) and all(isinstance(item, str) for item in metadata["known_limitations"]), "Limitations must be strings")
require(metadata["repo_url"].endswith("/tsis01-" + metadata["student_id"]), "Repository name does not match metadata")
require(metadata["vibe_platform"] == "OpenAI Codex", "Actual AI platform must be recorded")
require(metadata["release_tag"] == "v1.0", "Final release reference must be v1.0")

def read_csv(name, expected):
    with (root / name).open(newline="", encoding="utf-8-sig") as source:
        reader = csv.DictReader(source)
        require(reader.fieldnames == expected.split(","), f"Wrong CSV header: {name}")
        rows = list(reader)
    require(all(None not in row and all(value is not None for value in row.values()) for row in rows), f"Malformed row: {name}")
    return rows

requirements = read_csv("docs/requirements.csv", "id,type,parent,text,priority,iteration")
by_id = {row["id"]: row for row in requirements}
require(len(by_id) == len(requirements), "Duplicate requirement ID")
counts = Counter(row["type"] for row in requirements)
require(counts == Counter(FR=14, NFR=12, US=14, AC=19), "Existing baseline counts changed")
for row in requirements:
    kind = row["type"]
    require(bool(re.fullmatch(kind + r"-\d{2}", row["id"])), f"Invalid ID: {row['id']}")
    require(row["priority"] in {"high", "medium", "low"}, f"Invalid priority: {row['id']}")
    require(row["iteration"] in {"1", "2"}, f"Invalid iteration: {row['id']}")
    require(bool(row["text"].strip()), f"Empty requirement: {row['id']}")
    parent = by_id.get(row["parent"])
    if kind == "US":
        require(parent is not None and parent["type"] in {"FR", "NFR"}, f"Invalid story parent: {row['id']}")
        require(any(child["parent"] == row["id"] and child["type"] == "AC" for child in requirements), f"Story has no criterion: {row['id']}")
    elif kind == "AC":
        require(parent is not None and parent["type"] == "US", f"Invalid criterion parent: {row['id']}")
    else:
        require(not row["parent"], f"Unexpected requirement parent: {row['id']}")
require({row["iteration"] for row in requirements} == {"1", "2"}, "Two iterations required")

tests = read_csv("docs/tests.csv", "test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix")
require(len({row["test_id"] for row in tests}) == len(tests), "Duplicate test ID")
for row in tests:
    require(bool(re.fullmatch(r"T-\d{2}", row["test_id"])), "Invalid official test ID")
    require(not row["ac_id"] or by_id.get(row["ac_id"], {}).get("type") == "AC", "Test references an unknown criterion")
    require(row["result"] in {"PASS", "FAIL"}, "Official CSV allows only executed PASS or FAIL")
    require(bool(row["actual"].strip()) and bool(row["steps"].strip()), "Test lacks actual observations or steps")
    require(bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", row["date"])), "Invalid test date")
    require((root / row["evidence"].split("#")[0]).is_file(), "Test evidence does not resolve")

catalogs = {language: json.loads((root / f"frontend/src/i18n/locales/{language}.json").read_text()) for language in ["en", "ru", "kk"]}
for language, catalog in catalogs.items():
    require(catalog.keys() == catalogs["en"].keys(), f"Locale key mismatch: {language}")
    require(all(isinstance(value, str) and value.strip() for value in catalog.values()), f"Empty locale value: {language}")

for path in list((root / "frontend/src").rglob("*")) + list((root / "frontend/public").rglob("*")):
    if path.is_file():
        # Scan every file, including raster bytes; image metadata/visible content also need asset review.
        content = path.read_bytes()
        require(metadata["student_id"].encode("utf-8") not in content and metadata["group"].encode("utf-8") not in content, f"Submission identifier in site source: {path.relative_to(root)}")

# Check current documentation links. Archived transcripts preserve historical links.
documents = [root / "README.md", root / "AGENTS.md"]
documents += [path for path in (root / "docs").rglob("*.md") if "ai-evidence" not in path.parts and "initial" not in path.parts]
documents += list((root / "submission").glob("*.md"))
for path in documents:
    source = re.sub(r"```.*?```", "", path.read_text(), flags=re.S)
    for target in re.findall(r"\[[^\]]*\]\(([^)]+)\)", source):
        target = unquote(target.strip().strip("<>").split("#")[0])
        if not target or re.match(r"[a-zA-Z][a-zA-Z\d+.-]*:", target):
            continue
        require((path.parent / target).exists(), f"Broken documentation link in {path.relative_to(root)}: {target}")

if errors:
    print("\n".join(errors))
    raise SystemExit(1)
print(f"PASS: official working schemas; {len(requirements)} baseline IDs; {len(tests)} executed acceptance record(s); {len(catalogs['en'])} keys per locale; current documentation links.")
print("Working-source validation is not final acceptance; consult the current test plan, checkpoints and deployment handoff for remaining release work.")
