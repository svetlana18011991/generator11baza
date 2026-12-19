"""Compare actual student variants under old and static compact snapshots."""
import functools, http.server, json, os, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

source,dest=map(Path,sys.argv[1:3]);manifest=json.loads((source/'ege-release.json').read_text());ids=list(manifest['versions']);sample=list(dict.fromkeys([ids[0],ids[len(ids)//2],manifest['active']]))
engine=sys.argv[3] if len(sys.argv)>3 else 'chromium';versions=ids[int(os.environ.get('CHROMIUM_START','0')):] if engine=='chromium' else sample
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass

def serve(root):
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)));threading.Thread(target=server.serve_forever,daemon=True).start();return server,f'http://127.0.0.1:{server.server_port}/'
servers=[serve(source),serve(dest)]
with sync_playwright() as pw:
    browser=getattr(pw,engine).launch(args=['--no-sandbox'] if engine=='chromium' else []);context=browser.new_context(service_workers='block',viewport={'width':390,'height':844} if engine!='chromium' else {'width':1280,'height':800})
    for i,version in enumerate(versions):
        print('CHECK',engine,version,flush=True)
        baseline=servers[0][1];preview=servers[1][1];p=context.new_page()
        js=(source/'student'/version/'link_trial.js').read_text();end=js.rfind('})();');assert end>=0
        injected='''\nwindow.__makeDedupTestToken=(n)=>{const q=[];for(let i=1;i<=n;i++){const tid='task'+i;try{q.push([tid,0,0,0,taskFingerprint(tid,'main',0,0)]);}catch(e){}}if(!q.length)throw Error('No test tasks');return encode({v:1,release:release().id,expires:nowMinute()+60,r:0,n:0,q,c:[1,1,0,1],o:['winter',n>=5?'cat':'none',0,0,'female','','']},true);};\n'''
        p.route('**/link_trial.js*',lambda route:route.fulfill(content_type='application/javascript',body=js[:end]+injected+js[end:]))
        p.goto(baseline+'student/'+version+'/generator.html#student=invalid',wait_until='domcontentloaded',timeout=120000);p.wait_for_function('typeof window.__makeDedupTestToken === "function"',timeout=30000);tokens=[(n,p.evaluate('n=>window.__makeDedupTestToken(n)',n)) for n in (21,5,1)];p.close()
        def open_render(origin,token,n):
            page=context.new_page();kind='original' if origin==baseline else 'compact';direct=origin+'student/'+version+'/generator.html?report='+('20261213-2' if i%2 else 'test')+'#student='+token;url=origin+'v.html#student='+token if i%2 else direct
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            try:
                page.goto(url,wait_until='domcontentloaded',timeout=40000)
                page.wait_for_function('window.__EGE_LINK_STUDENT_VIEWER_RENDERED === true',timeout=15000)
                assert page.url==direct, (page.url,direct)
                page.wait_for_selector('.paper #btn-check',timeout=20000)
                page.wait_for_function("document.querySelectorAll('input[id^=ans-interactive-]').length > 0",timeout=15000)
                page.evaluate("async()=>{const wait=async()=>{if(window.MathJax?.startup?.promise) await window.MathJax.startup.promise; await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));}; await Promise.race([wait(),new Promise(resolve=>setTimeout(resolve,8000))]);}")
                stickers=page.evaluate("()=>[...document.querySelectorAll('.generated-sticker img')].map(i=>({loaded:i.complete&&i.naturalWidth>0,source:i.getAttribute('src')}))")
                assert all(s['loaded'] for s in stickers), ('Sticker assets failed',version,stickers)
                result=page.evaluate("()=>({text:document.querySelector('.paper').innerText, inputs:[...document.querySelectorAll('input[id^=ans-interactive-]')].map(e=>[e.id,e.getAttribute('data-correct'),e.getAttribute('data-accepts')]),svg:document.querySelector('.paper').querySelectorAll('svg').length, images:[...document.images].filter(i=>!i.closest('.generated-sticker')).map(i=>[i.complete,i.naturalWidth,i.naturalHeight]), background:getComputedStyle(document.querySelector('.theme-wrapper')).backgroundImage.replace(/https?:[^\\\"\\)]+\\//g,'')})")
                return result
            except Exception as e:
                print('TEST ISSUE',engine,version,kind,'task count',n,'page:',page.locator('body').inner_text(timeout=3000)[:450], 'errors:',errors[:3],str(e),flush=True);raise
            finally:page.close()
        original=None
        # A synthetic selection itself can be unsupported by an old generator.
        # If so, try a smaller valid selection on the unmodified original. Do
        # not suppress any failure on the compact version of a working selection.
        for n,token in tokens:
            try:original=open_render(baseline,token,n);break
            except Exception:continue
        if original is None:raise AssertionError('No valid baseline sample for '+version)
        compact=open_render(preview,token,n)
        if original!=compact:
            import difflib
            print('DIFF', '\n'.join(difflib.unified_diff(json.dumps(original,ensure_ascii=False,indent=2).splitlines(),json.dumps(compact,ensure_ascii=False,indent=2).splitlines()))[:4000],flush=True)
            raise AssertionError('Rendered variant differs for '+version)
        print('PASS: '+engine+', identical work and address: '+version+' (sample '+str(n)+')',flush=True)
    browser.close()
for server,_ in servers:server.shutdown()
