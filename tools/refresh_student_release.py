"""Refresh the immutable bank used for 21-day links after a generator update."""
from pathlib import Path
import hashlib
import json
import re
import shutil
import time

root = Path(__file__).resolve().parents[1]
manifest_file = root / 'ege-release.json'
manifest = json.loads(manifest_file.read_text())
old = manifest['active']
versions = manifest['versions']
template = root / 'student' / old
files = sorted({p.name for p in template.iterdir() if p.is_file()} | {p.name for p in root.glob('task*.js')} | {'reference_baza.js'})
files.remove('student-release.js')
files = [name for name in files if (root / name).is_file()]
# Repair already issued links only where the new generator requires the missing module.
reference = root / 'reference_baza.js'
if reference.is_file():
    for key in versions:
        if not re.fullmatch('[a-f0-9]{12}', key):
            continue
        snapshot = root / 'student' / key
        generator = snapshot / 'generator.html'
        target = snapshot / reference.name
        if generator.is_file() and not target.exists():
            source = generator.read_text(encoding='utf-8')
            if 'reference_baza.js' in source and 'window.injectReferenceHelpIntoHtml(' in source:
                shutil.copyfile(reference, target)

digest = hashlib.sha256()
for name in files:
    digest.update(name.encode() + b'\0' + hashlib.sha256((root / name).read_bytes()).digest())
if all((template / name).is_file() and (template / name).read_bytes() == (root / name).read_bytes() for name in files) and set(files) == {p.name for p in template.iterdir() if p.name != 'student-release.js'}:
    raise SystemExit(0)
release = digest.hexdigest()[:12]
archive = root / 'student' / release
archive.mkdir(exist_ok=True)
for name in files:
    shutil.copyfile(root / name, archive / name)
runtime = root / 'student-release.js'
runtime.write_text(runtime.read_text().replace("'" + old + "'", "'" + release + "'"))
shutil.copyfile(runtime, archive / runtime.name)
now = int(time.time())
versions[old] = {'retired': now}
versions[release] = {}
for key, data in list(versions.items()):
    if data.get('retired', now) < now - 22 * 86400 and re.fullmatch('[a-f0-9]{12}', key):
        shutil.rmtree(root / 'student' / key, ignore_errors=True)
        del versions[key]
manifest['active'] = release
manifest_file.write_text(json.dumps(manifest, indent=2) + '\n')
