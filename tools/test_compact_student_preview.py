import functools
import http.server
import json
from pathlib import Path
import tempfile
import threading
from playwright.sync_api import sync_playwright
from compact_student_preview import compact

with tempfile.TemporaryDirectory() as tmp:
    tmp=Path(tmp);source=tmp/'source';source.mkdir();(source/'student').mkdir()
    versions=['000000000001','000000000002'];(source/'ege-release.json').write_text(json.dumps({'active':versions[-1],'versions':dict.fromkeys(versions,{})}))
    for i,version in enumerate(versions):
        p=source/'student'/version;p.mkdir()
        (p/'generator.html').write_text('<!doctype html><script src="task1.js"></script><link rel="stylesheet" href="styles.css"><body><div id="result"></div><script>document.getElementById("result").textContent=window.task+location.hash;fetch("data.txt").then(r=>r.text()).then(t=>document.body.dataset.text=t);</script></body>')
        (p/'task1.js').write_text('window.task="version'+str(i)+'";'); (p/'styles.css').write_text('body{color:rgb(1,2,3)}');(p/'data.txt').write_text('unchanged')
    dest=tmp/'dest';report=compact(source,dest);assert report['unique_objects']<report['original_files']
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(dest)));threading.Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        import os
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox']);context=browser.new_context()
        for i,version in enumerate(versions):
            page=context.new_page();url=f'http://127.0.0.1:{server.server_port}/student/{version}/generator.html?report=test#student=example';page.goto(url)
            page.wait_for_function("document.querySelector('#result')?.textContent.length > 0",timeout=30000)
            assert page.locator('#result').inner_text()=='version'+str(i)+'#student=example'; assert page.url==url
            page.wait_for_function("document.body.dataset.text === 'unchanged'")
            assert page.locator('body').evaluate('(e)=>getComputedStyle(e).color')=='rgb(1, 2, 3)'
            page.reload();page.wait_for_selector('#result');assert page.locator('#result').inner_text()=='version'+str(i)+'#student=example';page.close()
        browser.close()
    server.shutdown()
print('PASS: first visit, exact URL/hash, two independent versions, scripts, CSS, fetch, reload')
