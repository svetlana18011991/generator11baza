"""Immutable student versions with plain static HTML; no service worker or extra hosting.
The original generator, task files and asset bytes remain available by content hash.
"""
from pathlib import Path
import argparse, hashlib, json, re, shutil, time

VERSION=re.compile(r'[a-f0-9]{12}')
ASSET_EXT={'.png','.jpg','.jpeg','.gif','.webp','.svg','.ico','.css','.woff','.woff2','.ttf','.mp3','.wav'}
LIBS={'mathjax-tex-mml-svg.js','html2canvas.min.js','jspdf.umd.min.js'}
INDEX='files.json'

def sha(path):
    h=hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda:f.read(1024*1024),b''): h.update(chunk)
    return h.hexdigest()

def write_json(path, value):
    tmp=path.with_suffix(path.suffix+'.tmp'); tmp.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');tmp.replace(path)

def split_asset(name):return Path(name).suffix.lower() in ASSET_EXT or name in LIBS

def samecopy(source,dest,digest):
    if dest.exists():
        if sha(dest)!=digest:raise ValueError('Immutable object conflict: '+str(dest))
    else:
        dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source,dest)
        if sha(dest)!=digest:raise ValueError('Copy verification failed: '+str(dest))

def render_generator(source, asset_id, mapping):
    # The first base applies to all relative image/CSS/library URLs, including
    # task drawings, stickers, and result cards. The URL in the address bar stays
    # student/<version>/generator.html, so the existing release check is intact.
    html=source.read_text(encoding='utf-8')
    names={name:Path(v['path']).name for name,v in mapping.items() if not split_asset(name)}
    lookup=json.dumps(names,ensure_ascii=False).replace('<','\\u003c')
    inject=f'<base href="../assets/{asset_id}/"><script>window.__EGE_ASSET_BASE=document.baseURI;window.__EGE_STATIC_FILES={lookup};window.__EGE_COMPAT_URL=function(src){{const u=String(src),m=/^([^?#]+)([?#].*)?$/.exec(u);return m&&Object.prototype.hasOwnProperty.call(window.__EGE_STATIC_FILES,m[1])?window.__EGE_STATIC_FILES[m[1]]+(m[2]||\'\'):src;}};</script>'
    html,n=re.subn(r'<head\b[^>]*>',lambda m:m.group(0)+inject,html,count=1,flags=re.I)
    if n!=1:raise ValueError('No real head in generator')
    # All version-specific script files are preserved byte-for-byte; change only
    # their references in the generated HTML, retaining cache-busting queries.
    pat=r'(<script\b[^>]*?\bsrc\s*=\s*[\"\'])([A-Za-z0-9_.-]+)(?=[?\"\'])'
    html=re.sub(pat,lambda m:m.group(1)+names.get(m.group(2),m.group(2)),html,flags=re.I)
    html=re.sub(r'\bscript\.src\s*=\s*src\s*;', 'script.src=window.__EGE_COMPAT_URL(src);',html)
    html=re.sub(r'(\bscript\.src\s*=\s*[\"\'])([A-Za-z0-9_.-]+)(?=[?\"\'])',lambda m:m.group(1)+names.get(m.group(2),m.group(2)),html)
    # One archived release lazily writes bank script tags based on the link.
    # Route those dynamic bank filenames to the same immutable originals.
    lazy_old = '''document.write('<script src="task'+n+'.js"><\\/script>');'''
    lazy_new = '''document.write('<script src="'+window.__EGE_COMPAT_URL('task'+n+'.js')+'"><\\/script>');'''
    html=html.replace(lazy_old,lazy_new)
    # These occurrences in the generator define asset/embedded HTML bases, not
    # the release root (which lives in the original student-release.js).
    html=re.sub(r"new URL\(\s*['\"]\./['\"]\s*,\s*(?:window\.)?location\.href\s*\)\.href",'window.__EGE_ASSET_BASE',html)
    return html

def make_version(files, student, version):
    if not VERSION.fullmatch(version):raise ValueError('Invalid release ID')
    if 'generator.html' not in files or 'student-release.js' not in files:raise ValueError('Incomplete release')
    for name in files:
        if Path(name).name!=name or name==INDEX:raise ValueError('Unexpected snapshot filename: '+name)
    hashes={name:sha(path) for name,path in files.items()}
    assets=sorted(name for name in files if split_asset(name))
    asset_id=hashlib.sha256(json.dumps([(n,hashes[n]) for n in assets],ensure_ascii=False).encode()).hexdigest()[:20]
    mapping={}
    for name,path in sorted(files.items()):
        filename=name if name in assets else hashes[name]+Path(name).suffix.lower()
        rel=f'assets/{asset_id}/{filename}'
        samecopy(path,student/rel,hashes[name]); mapping[name]={'path':rel,'sha256':hashes[name]}
    target=student/version;index={'format':1,'asset_id':asset_id,'files':mapping}
    if target.exists():
        if json.loads((target/INDEX).read_text())!=index:raise ValueError('Cannot change existing release: '+version)
        return
    target.mkdir(parents=True); write_json(target/INDEX,index)
    (target/'generator.html').write_text(render_generator(files['generator.html'],asset_id,mapping),encoding='utf-8')

def read_index(student, version):
    index=json.loads((student/version/INDEX).read_text()); assert index['format']==1
    return index

def verify(student, versions, original=None):
    seen={}; refs=set()
    for version in versions:
        if not VERSION.fullmatch(version):raise ValueError('Bad release ID')
        index=read_index(student,version);files=index['files']
        if not (student/version/'generator.html').is_file():raise ValueError('Missing entrypoint '+version)
        if original is not None:
            src=original/version
            if {p.name for p in src.iterdir() if p.is_file()}!=set(files):raise ValueError('File set differs '+version)
        for name,obj in files.items():
            rel=obj['path']; target=(student/rel).resolve()
            if not target.is_relative_to((student/'assets').resolve()) or not target.is_file():raise ValueError('Missing/invalid asset '+rel)
            if target not in seen:seen[target]=sha(target)
            if seen[target]!=obj['sha256']:raise ValueError('Invalid hash '+rel)
            if original is not None and sha(original/version/name)!=obj['sha256']:raise ValueError('Original bytes differ '+version+'/'+name)
            refs.add(target)
    return refs

def migrate(root, dest):
    root=root.resolve();dest=dest.resolve()
    if dest.exists() or root in dest.parents:raise ValueError('Use a new preview folder outside checkout')
    release=json.loads((root/'ege-release.json').read_text()); versions=release['versions'];src=root/'student'
    if {p.name for p in src.iterdir() if p.is_dir() and VERSION.fullmatch(p.name)}!=set(versions):raise ValueError('Version manifest differs from directories')
    shutil.copytree(root,dest,ignore=shutil.ignore_patterns('.git','.github','student','tools','node_modules','__pycache__'))
    student=dest/'student';student.mkdir()
    for version in versions:
        directory=src/version
        make_version({p.name:p for p in directory.iterdir() if p.is_file()},student,version)
    verify(student,versions,src)
    result={'versions':len(versions),'original_student_bytes':sum(p.stat().st_size for p in src.rglob('*') if p.is_file()),'compact_student_bytes':sum(p.stat().st_size for p in student.rglob('*') if p.is_file()),'published_preview_bytes':sum(p.stat().st_size for p in dest.rglob('*') if p.is_file())}
    print(json.dumps(result,indent=2));return result

def refresh(root, now=None):
    root=root.resolve();student=root/'student';manifest_file=root/'ege-release.json';manifest=json.loads(manifest_file.read_text());versions=manifest['versions'];old=manifest['active'];now=int(time.time()) if now is None else now
    refs=verify(student,versions)
    active=read_index(student,old)['files']
    names=sorted((set(active)|{p.name for p in root.glob('task*.js')}|{'reference_baza.js'})-{'student-release.js'})
    names=[n for n in names if (root/n).is_file()]
    if 'generator.html' not in names:raise ValueError('Missing teacher generator')
    digest=hashlib.sha256();hashes={}
    for name in names:
        hashes[name]=sha(root/name);digest.update(name.encode()+b'\0'+bytes.fromhex(hashes[name]))
    changed=set(hashes)!=(set(active)-{'student-release.js'}) or any(active.get(n,{}).get('sha256')!=h for n,h in hashes.items())
    if changed:
        release=digest.hexdigest()[:12];runtime=root/'student-release.js';old_text=runtime.read_text(encoding='utf-8')
        new_text=old_text.replace("'"+old+"'","'"+release+"'")
        if new_text==old_text and release!=old:raise ValueError('Could not update active release in runtime')
        import tempfile
        with tempfile.TemporaryDirectory() as tmp:
            tmp_runtime=Path(tmp)/runtime.name;tmp_runtime.write_text(new_text,encoding='utf-8')
            files={name:root/name for name in names};files[runtime.name]=tmp_runtime
            make_version(files,student,release)
        if release!=old:
            versions[old]={'retired':now};versions[release]={};manifest['active']=release;runtime.write_text(new_text,encoding='utf-8')
    # Old versions can only be removed after the 21-day lifetime plus a full day
    # of safety margin. Never remove the active version or a still-live legacy ID.
    expired=[v for v,data in versions.items() if v!=manifest['active'] and data.get('retired',now)<now-22*86400 and not(v==manifest.get('legacy') and manifest.get('legacy_until',0)>now)]
    keep={v:data for v,data in versions.items() if v not in expired};refs=verify(student,keep)
    # Publish manifest only after validating all retained references. The workflow
    # commits metadata, entrypoints and assets atomically in one Git commit.
    manifest['versions']=keep;write_json(manifest_file,manifest)
    for version in expired:shutil.rmtree(student/version)
    assets=student/'assets'
    for p in assets.rglob('*'):
        if p.is_file() and p.resolve() not in refs:p.unlink()
    for p in sorted(assets.rglob('*'),key=lambda p:len(p.parts),reverse=True):
        if p.is_dir() and not any(p.iterdir()):p.rmdir()
    print(json.dumps({'active':manifest['active'],'versions':len(keep),'changed':changed,'expired':expired,'student_bytes':sum(p.stat().st_size for p in student.rglob('*') if p.is_file())}))

if __name__=='__main__':
    p=argparse.ArgumentParser();sub=p.add_subparsers(dest='command',required=True)
    m=sub.add_parser('migrate');m.add_argument('source',type=Path);m.add_argument('destination',type=Path)
    r=sub.add_parser('refresh');r.add_argument('source',type=Path)
    a=p.parse_args();migrate(a.source,a.destination) if a.command=='migrate' else refresh(a.source)
