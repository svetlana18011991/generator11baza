"""Non-destructive proof of concept: build a compact student site into a new directory.
Never writes source files or publishes Pages. Each original snapshot file stays byte-identical.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil

VERSION = re.compile(r'[0-9a-f]{12}')
WORKER = r'''const scope = new URL(self.registration.scope);
const manifests = new Map();
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function manifest(version) {
  if (!manifests.has(version)) {
    const pending = fetch(new URL(version + '/_files.json', scope), {cache:'no-store'}).then(r => {
      if (!r.ok) throw Error('Missing snapshot manifest');
      return r.json();
    }).catch(e => { manifests.delete(version); throw e; });
    manifests.set(version, pending);
  }
  return manifests.get(version);
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const rel = url.pathname.slice(scope.pathname.length);
  const match = /^([0-9a-f]{12})\/(.+)$/.exec(rel);
  if (!match || match[2] === '_files.json') return;
  e.respondWith((async () => {
    const [_, version, encoded] = match;
    try {
      const name = decodeURIComponent(encoded);
      const files = await manifest(version);
      if (!Object.prototype.hasOwnProperty.call(files, name)) return fetch(e.request);
      const target = new URL(files[name], scope);
      if (target.origin !== scope.origin || !target.pathname.startsWith(scope.pathname + '_objects/')) throw Error('Invalid object path');
      const response = await fetch(target);
      if (!response.ok) throw Error('Missing snapshot object');
      // Do not expose the object's URL as the response URL: relative resources
      // must resolve in the original snapshot directory, not in _objects.
      const headers = new Headers(response.headers);
      headers.delete('content-encoding'); headers.delete('content-length');
      return new Response(response.body, {status:200, headers});
    } catch (error) {
      return new Response('Snapshot temporarily unavailable. Please reload.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
'''
BOOTSTRAP = '''<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Открываем вариант ЕГЭ</title><body style="font:18px system-ui;padding:24px;color:#173951"><p id="status">Открываем интерактивный вариант…</p><button id="retry" hidden>Повторить</button><script>
(async()=>{const status=document.getElementById('status'), retry=document.getElementById('retry'); retry.onclick=()=>location.reload();
const fail=()=>{status.textContent='Не удалось подготовить версию. Обновите страницу или попробуйте другой браузер.';retry.hidden=false;};
if(!('serviceWorker' in navigator))return fail();
const expected=new URL('../_release-worker.js',location.href).href;
let done=false;const ready=()=>{if(!done && navigator.serviceWorker.controller?.scriptURL===expected){done=true;location.reload();}};
navigator.serviceWorker.addEventListener('controllerchange',ready);
try {await navigator.serviceWorker.register(expected,{scope:new URL('../',location.href).href,updateViaCache:'none'});ready();setTimeout(()=>{if(!done)fail();},20000);}catch(e){fail();}
})();</script></body></html>'''

def sha(path):
    h=hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda:f.read(1024*1024),b''): h.update(chunk)
    return h.hexdigest()

def compact(root, dest):
    root=root.resolve();dest=dest.resolve()
    if dest.exists() or dest==root or root in dest.parents:
        raise ValueError('Choose a new output directory outside the source tree')
    release=json.loads((root/'ege-release.json').read_text())
    versions={p.name for p in (root/'student').iterdir() if p.is_dir() and VERSION.fullmatch(p.name)}
    if versions!=set(release['versions']): raise ValueError('Snapshot directory / manifest mismatch')
    shutil.copytree(root,dest,ignore=shutil.ignore_patterns('.git','.github','student','tools','node_modules','__pycache__'))
    (dest/'.nojekyll').touch()
    student=dest/'student'; pool=student/'_objects';pool.mkdir(parents=True)
    (student/'_release-worker.js').write_text(WORKER,encoding='utf-8')
    originals=0; original_bytes=0; object_count=0; object_bytes=0; seen={}
    for version in sorted(versions):
        source=root/'student'/version; target=student/version;target.mkdir()
        mapping={}
        for p in sorted(source.rglob('*')):
            if not p.is_file(): continue
            name=p.relative_to(source).as_posix(); digest=sha(p); originals+=1;original_bytes+=p.stat().st_size
            # Preserve file extension for correct static server MIME handling.
            suffix=p.suffix.lower(); key=(digest,suffix)
            if key not in seen:
                obj=pool/(digest+suffix);shutil.copyfile(p,obj);seen[key]=obj;object_count+=1;object_bytes+=obj.stat().st_size
                if sha(obj)!=digest:raise ValueError('Copy integrity check failed')
            mapping[name]='_objects/'+seen[key].name
        if 'generator.html' not in mapping: raise ValueError('Missing generator for '+version)
        (target/'_files.json').write_text(json.dumps(mapping,ensure_ascii=False),encoding='utf-8')
        (target/'generator.html').write_text(BOOTSTRAP,encoding='utf-8')
        # Every original URL has an exact content-addressed target.
        for name,obj in mapping.items():
            if sha(source/name)!=sha(student/obj):raise ValueError('Mapping integrity check failed: '+version+'/'+name)
    result={'versions':len(versions),'original_files':originals,'original_student_bytes':original_bytes,'unique_objects':object_count,'unique_object_bytes':object_bytes,'published_preview_bytes':sum(p.stat().st_size for p in dest.rglob('*') if p.is_file())}
    print(json.dumps(result,indent=2));return result

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('source',type=Path);parser.add_argument('destination',type=Path);args=parser.parse_args();compact(args.source,args.destination)
