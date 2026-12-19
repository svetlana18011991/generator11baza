"""Compare rendered student work for sampled actual snapshots, without teacher data."""
import functools
import http.server
import json
from pathlib import Path
import sys
import threading
from playwright.sync_api import sync_playwright

source,dest=map(Path,sys.argv[1:]);versions=json.loads((source/'ege-release.json').read_text())
ids=list(versions['versions']); sample=list(dict.fromkeys([ids[0],ids[len(ids)//2],versions['active']]))
def serve(root):
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root)))
    threading.Thread(target=server.serve_forever,daemon=True).start();return server,f'http://127.0.0.1:{server.server_port}/'
servers=[serve(source),serve(dest)]
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--no-sandbox']); context=browser.new_context()
    for version in sample:
        baseline=servers[0][1];preview=servers[1][1]; p=context.new_page()
        js=(source/'student'/version/'link_trial.js').read_text();end=js.rfind('})();');assert end>=0
        injected='''\nwindow.__makeDedupTestToken=()=>{const q=[];for(let i=1;i<=21;i++){const tid='task'+i;try{q.push([tid,0,0,0,taskFingerprint(tid,'main',0,0)]);}catch(e){}}if(!q.length)throw Error('No test tasks');return encode({v:1,release:release().id,expires:nowMinute()+60,r:0,n:0,q,c:[1,1,0,1],o:['none','none',0,0,'female','','']},true);};\n'''
        p.route('**/link_trial.js*',lambda route:route.fulfill(content_type='application/javascript',body=js[:end]+injected+js[end:]))
        p.goto(baseline+'student/'+version+'/generator.html#student=invalid',wait_until='domcontentloaded',timeout=120000);p.wait_for_function('typeof window.__makeDedupTestToken === "function"',timeout=120000);token=p.evaluate('window.__makeDedupTestToken()');p.close()
        rendered=[]
        for origin in [baseline,preview]:
            page=context.new_page();url=origin+'student/'+version+'/generator.html?report=test#student='+token
            page.goto(url,wait_until='domcontentloaded',timeout=120000)
            page.wait_for_function('window.__EGE_LINK_STUDENT_VIEWER_RENDERED === true',timeout=120000)
            assert page.url==url
            # The renderer sets its flag before document.write has finished parsing.
            page.wait_for_selector('.paper #btn-check',timeout=120000)
            page.wait_for_function("document.querySelectorAll('input[id^=ans-interactive-]').length > 0",timeout=120000)
            page.evaluate("async()=>{ if(window.MathJax?.startup?.promise) await window.MathJax.startup.promise; }")
            # Compare actual task panel, excluding its independent elapsed-time counter.
            rendered.append(page.evaluate("()=>({text:document.querySelector('.paper').innerText, inputs:[...document.querySelectorAll('input[id^=ans-interactive-]')].map(e=>[e.id,e.getAttribute('data-correct'),e.getAttribute('data-accepts')]),svg:document.querySelector('.paper').querySelectorAll('svg').length})"));page.close()
        if rendered[0]!=rendered[1]:
            import difflib
            print('DIFF', '\n'.join(difflib.unified_diff(json.dumps(rendered[0],ensure_ascii=False,indent=2).splitlines(),json.dumps(rendered[1],ensure_ascii=False,indent=2).splitlines()))[:3000])
            raise AssertionError('Rendered variant differs for '+version)
        print('PASS: identical rendered student work, original address preserved:',version)
    browser.close()
for server,_ in servers:server.shutdown()
