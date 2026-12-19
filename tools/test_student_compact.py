import json, tempfile
from pathlib import Path
from student_compact import make_version, refresh, verify, read_index, sha

with tempfile.TemporaryDirectory() as tmp:
    root=Path(tmp);student=root/'student';student.mkdir();a='000000000001';b='000000000002'
    (root/'generator.html').write_text('<html><head><script src="student-release.js"></script><script src="task1.js"></script></head><body></body></html>');(root/'task1.js').write_text('window.task=1;');(root/'photo.jpg').write_bytes(b'image');(root/'student-release.js').write_text("let release='"+a+"';")
    files={p.name:p for p in root.iterdir() if p.is_file()};make_version(files,student,a)
    (root/'task1.js').write_text('window.task=2;');(root/'student-release.js').write_text("let release='"+b+"';");make_version(files,student,b)
    now=10000000;(root/'ege-release.json').write_text(json.dumps({'active':b,'legacy':a,'legacy_until':0,'versions':{a:{'retired':now-20*86400},b:{}}}))
    old_index=read_index(student,a);before=read_index(student,b);(root/'task1.js').write_text('window.task=3;');refresh(root,now)
    release=json.loads((root/'ege-release.json').read_text());c=release['active'];assert c not in (a,b);assert set(release['versions'])=={a,b,c};assert read_index(student,b)==before;assert read_index(student,a)==old_index
    assert read_index(student,c)['asset_id']==before['asset_id'];assert sha(student/read_index(student,c)['files']['task1.js']['path'])==sha(root/'task1.js')
    assert (student/a/'generator.html').exists();refresh(root,now+3*86400);release=json.loads((root/'ege-release.json').read_text());assert set(release['versions'])=={b,c};assert not (student/a).exists();assert read_index(student,b)==before;verify(student,release['versions'])
    # Idempotence: identical editor assets do not create new versions.
    refresh(root,now+4*86400);assert json.loads((root/'ege-release.json').read_text())['active']==c;verify(student,{b,c})
print('PASS: new release keeps previous versions, same asset bundle, expired-only cleanup, identical-update stability')
