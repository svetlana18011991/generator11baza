(function(){
    'use strict';
    const el = id => document.getElementById(id);
    const bank = window.EGE_FREE_BANK;
    const generateButton=el('generateFree'),anotherButton=el('generateAnother');
    const interactiveBtn=el('topInteractive'), answerButtons=[interactiveBtn];
    const paper=el('freePaper'),tasksEl=el('freeTasks'),answers=el('freeAnswers'),answersList=el('answerList');
    const checkButton=el('checkFree'), printButtons=[el('topPrint'),el('bottomPrint')], results=el('freeResults');
    const last=new Map();
    let selected=[],generating=false,solveStarted=0,solveInterval=0,solveElapsed=0,exporting=false,checkMode="final";
    const modes=[...document.querySelectorAll('[name="freeMode"]')], keyButtons=[el('printKeys')];
    const topics=["",...(bank?.groups||[]).map(group=>group.title)];
    const mode=()=>modes.find(x=>x.checked)?.value||'full';
    function updateSolveTimer(){const seconds=Math.floor((solveElapsed+(solveStarted?Date.now()-solveStarted:0))/1000);const h=Math.floor(seconds/3600),m=Math.floor(seconds/60)%60,sec=seconds%60;el('solveTimer').textContent='⏱ '+(h?String(h).padStart(2,'0')+':':'')+[m,sec].map(x=>String(x).padStart(2,'0')).join(':');}
    function startSolveTimer(){if(solveStarted)return;solveStarted=Date.now();el('solveTimer').hidden=false;updateSolveTimer();solveInterval=setInterval(updateSolveTimer,250);}
    function resetSolveTimer(){clearInterval(solveInterval);solveInterval=0;solveStarted=0;solveElapsed=0;el('solveTimer').hidden=true;updateSolveTimer();}
    window.addEventListener('afterprint',()=>document.body.classList.remove('print-keys'));
    function showError(message){el('freeError').textContent=message;el('freeError').hidden=false;}
    function clearError(){el('freeError').textContent='';el('freeError').hidden=true;}
    // Trusted, verbatim task-bank HTML. Escape TeX comparators only inside math delimiters,
    // otherwise the browser may interpret <x or <a as HTML markup rather than math.
    function mathHTML(value){return String(value??'').replace(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$[^$]*\$)/g,
        m=>m.replace(/</g,'&lt;').replace(/>/g,'&gt;'));}
    function validBank(){return bank&&Array.isArray(bank.groups)&&bank.groups.length===21&&Array.isArray(bank.diagrams)&&bank.groups.every((g,i)=>
        g.number===i+1&&g.part===1&&Array.isArray(g.tasks)&&g.tasks.length>0&&g.tasks.every(t=>Array.isArray(t)&&t.length===4&&Array.isArray(t[3])&&typeof t[0]==='string'&&typeof t[1]==='string'&&Number.isInteger(t[2])&&t[2]>=-1&&t[2]<bank.diagrams.length));}
    function clearTypeset(root){try{window.MathJax?.typesetClear?.([root]);}catch(e){}}
    async function typeset(root){if(window.MathJax?.startup?.promise)await window.MathJax.startup.promise;if(typeof window.MathJax?.typesetPromise!=='function')throw Error('Не загрузился модуль математических формул. Обновите страницу.');await window.MathJax.typesetPromise([root]);if(root.querySelector('mjx-merror'))throw Error('Не удалось отобразить математические формулы.');}
    function drawTasks(items){
        const frag=document.createDocumentFragment();
        for(const {group,task} of items){
            if(group.number===1){
                const h=document.createElement('h3');h.className='part-title';h.textContent=group.part===1?'Задания с кратким ответом':'Часть 2. Задания с развёрнутым ответом';frag.append(h);
                const note=document.createElement('p');note.className='part-note';note.textContent=group.part===1?'Запишите ответ к каждому заданию.':'Запишите полное решение с обоснованием.';frag.append(note);
            }
            const article=document.createElement('article');article.className='task';article.dataset.number=group.number;
            const row=document.createElement('div');row.className='task-row-free';
            const num=document.createElement('div');num.className='task-number';num.textContent=group.number+'.';
            const content=document.createElement('div');content.className='task-content';
            const text=document.createElement('div');text.className='task-text';text.innerHTML=mathHTML(task[0]);window.prepareTaskTables?.(text);content.append(text);
            let diagram=null; if(task[2]>=0){diagram=document.createElement('div');diagram.className='task-diagram';diagram.innerHTML=bank.diagrams[task[2]];}
            if(group.part===1){
                const entry=document.createElement('div');entry.className='answer-entry';
                const input=document.createElement('input');input.type='text';input.className='ans-box';input.id='free-answer-'+group.number;input.placeholder='Ответ...';input.inputMode='decimal';input.autocomplete='off';input.setAttribute('aria-label','Ответ на задание '+group.number);
                const feedback=document.createElement('span');feedback.className='answer-feedback';feedback.setAttribute('aria-live','polite');
                input.addEventListener('input',()=>{delete input.dataset.status;delete feedback.dataset.status;feedback.textContent='';results.hidden=true;});
                const single=document.createElement('button');single.type='button';single.className='instant-check';single.textContent='✓ Проверить';single.addEventListener('click',()=>{if(checkMode==='instant')checkOne(group,task);});
                input.addEventListener('keydown',e=>{if(e.key==='Enter'&&checkMode==='instant'){e.preventDefault();checkOne(group,task);}});
                entry.append(input,single,feedback);content.append(entry);
            }
            const line=document.createElement('div');line.className='print-answer';line.textContent=group.part===1?'Ответ: __________________________':'Решение выполняется с полным обоснованием.';content.append(line);
            row.append(num);if(diagram)row.append(diagram);row.append(content);article.append(row);
            if(group.part===2){const show=document.createElement('button');show.type='button';show.className='manual-check';show.textContent='Показать ответ';const answer=document.createElement('div');answer.className='manual-answer';answer.hidden=true;show.addEventListener('click',()=>{if(checkMode!=='instant')return;answer.hidden=!answer.hidden;show.textContent=answer.hidden?'Показать ответ':'Скрыть ответ';if(!answer.hidden){answer.innerHTML=mathHTML(task[1]);typeset(answer);}});content.append(show,answer);}
            const draft=document.createElement('div');draft.className='free-draft';const toggle=document.createElement('button');toggle.type='button';toggle.className='free-draft-toggle';toggle.textContent='✏️ Черновик';toggle.setAttribute('aria-expanded','false');const id='free-'+group.number;toggle.setAttribute('aria-controls','draw-wrapper-'+id);draft.append(toggle);
            const source=diagram?diagram.innerHTML:(text.querySelector('svg,img,picture,canvas')?.outerHTML||'');
            toggle.addEventListener('click',()=>{if(typeof window.freeScratchpadHTML!=='function'){showError('Черновик не загрузился. Обновите страницу.');return;}let wrapper=el('draw-wrapper-'+id);if(!wrapper){draft.insertAdjacentHTML('beforeend',window.freeScratchpadHTML(id,group.part===2,source));wrapper=el('draw-wrapper-'+id);const hint=document.createElement('p');hint.className='draft-hint';hint.textContent='Поле прокручивается вниз. На телефоне выберите ↕️ для прокрутки пальцем, затем карандаш для записи.';wrapper.append(hint);}const active=wrapper.style.display==='none'||!wrapper.style.display;window.toggleCanvas(id);toggle.setAttribute('aria-expanded',String(active));toggle.textContent=active?'✏️ Свернуть черновик':'✏️ Черновик';});
            article.append(draft);frag.append(article);
        }
        tasksEl.replaceChildren(frag);window.mainCanvases={};
    }
    function drawAnswers(){const frag=document.createDocumentFragment();for(const {group,task} of selected){
        const row=document.createElement('div');row.className='answer-row';row.dataset.number=group.number;
        const num=document.createElement('div');num.className='answer-num';num.textContent=group.number+'.';
        const value=document.createElement('div');value.className='answer-value';value.innerHTML=mathHTML(task[1]);row.append(num,value);frag.append(row);
    }answersList.replaceChildren(frag);}
    function hideAnswers(){clearTypeset(answersList);answersList.replaceChildren();answers.hidden=true;}
    function updateCheckBar(){const active=paper.classList.contains('interactive');el('freeCheckBar').hidden=!active;paper.classList.toggle('instant-mode',active&&checkMode==='instant');el('freeCheckLabel').textContent=checkMode==='instant'?'Режим: мгновенная проверка':'Режим: проверка всего варианта в конце';el('changeFreeCheck').disabled=false;}
    function setInteractive(active){paper.classList.toggle('interactive',active);interactiveBtn.setAttribute('aria-pressed',String(active));checkButton.hidden=!active;if(!active)results.hidden=true;else startSolveTimer();updateCheckBar();}
    function chooseCheckMode(value){if(generating||exporting)return;const changed=checkMode!==value;checkMode=value;if(changed){results.hidden=true;for(const input of tasksEl.querySelectorAll('.ans-box')){delete input.dataset.status;const feedback=input.parentElement.querySelector('.answer-feedback');delete feedback.dataset.status;feedback.textContent='';}for(const answer of tasksEl.querySelectorAll('.manual-answer')){answer.hidden=true;answer.previousElementSibling.textContent='Показать ответ';}}el('freeCheckDialog').close();setInteractive(true);paper.scrollIntoView({behavior:'smooth',block:'start'});}
    function openInteractive(){if(!selected.length||generating||exporting)return;el('freeCheckDialog').showModal();}
    function checkOne(group,task){const input=el('free-answer-'+group.number),feedback=input.parentElement.querySelector('.answer-feedback');const status=!input.value.trim()?'empty':[task[1],...task[3]].some(a=>normalize(input.value)===normalize(a))?'correct':'wrong';input.dataset.status=feedback.dataset.status=status;feedback.textContent={correct:'✓ Верно',wrong:'✗ Неверно',empty:'Не решено'}[status];return status;}
    function normalize(value){const s=String(value).trim().replace(/\u2212/g,'-').replace(',','.');return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)&&Number.isFinite(Number(s))?Number(s):s;}
    function check(){if(generating||!selected.length)return;const lists={correct:[],wrong:[],empty:[],manual:[]}, statuses=[];
        for(const {group,task} of selected){const n=group.number;if(group.part!==1){lists.manual.push(n);statuses.push({n,status:'manual'});continue;}const status=checkOne(group,task);lists[status].push(n);statuses.push({n,status});}
        const total=selected.length-lists.manual.length;results.replaceChildren();const title=document.createElement('h3');title.textContent=total?'Результат: '+lists.correct.length+' из '+total+' заданий первой части':'Вторая часть — самостоятельная проверка';results.append(title);
        const grid=document.createElement('div');grid.className='diag-grid';const marks={correct:'✓',wrong:'✗',empty:'—',manual:'Р'};const names={correct:'Верно',wrong:'Неверно',empty:'Не решено',manual:'Ручная проверка'};for(const {n,status} of statuses){const cell=document.createElement('div');cell.className='diag-cell';cell.dataset.status=status;cell.title='№ '+n+': '+names[status];cell.textContent=n+' '+marks[status];grid.append(cell);}results.append(grid);
        for(const [key,label] of Object.entries(names)){if(key==='manual'&&!lists.manual.length||key!=='manual'&&!total)continue;const p=document.createElement('p');p.textContent=label+': '+(lists[key].join(', ')||'—');results.append(p);}
        const missed=statuses.filter(x=>x.status==='wrong'||x.status==='empty');if(missed.length){const h=document.createElement('h3');h.textContent='Рекомендуем повторить';h.style.marginTop='16px';results.append(h);const ul=document.createElement('ul');ul.className='diag-topics';for(const {n,status} of missed){const li=document.createElement('li');li.textContent='№ '+n+' — '+topics[n]+(status==='empty'?' (нет ответа)':' (ошибка)');ul.append(li);}results.append(ul);}else if(total){const p=document.createElement('p');p.textContent='Все проверяемые задания решены верно!';results.append(p);}
        if(lists.manual.length){const note=document.createElement('p');note.textContent='Вторая часть проверяется по полному решению. Автоматическая оценка не выставляется.';results.append(note);}results.hidden=false;results.scrollIntoView({behavior:'smooth',block:'nearest'});}
    // Build a static, printable copy of the current variant. Never export the interactive controls.
    function preparePrintFigures(node){
        for(const svg of node.querySelectorAll('svg')){
            const box=svg.viewBox.baseVal;
            const width=box.width || parseFloat(svg.getAttribute('width'));
            const height=box.height || parseFloat(svg.getAttribute('height'));
            if(!(width>0 && height>0))continue;
            // Give the standalone image its own viewport. Percentage widths and
            // page margins inside the serialized SVG can clip html2canvas output.
            const copy=svg.cloneNode(true);
            for(const prop of ['width','height','max-width','max-height','margin','display'])copy.style.removeProperty(prop);
            copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
            copy.setAttribute('width',width);copy.setAttribute('height',height);
            if(!copy.hasAttribute('viewBox'))copy.setAttribute('viewBox','0 0 '+width+' '+height);
            const img=document.createElement('img');
            img.className='free-print-figure';
            img.alt=svg.getAttribute('aria-label')||'';
            img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
            const sideDiagram=svg.closest('.task-diagram');
            const scale=Math.min(1,(sideDiagram?166:450)/width,(sideDiagram?145:235)/height);
            img.style.cssText='display:block;margin:4px auto;width:'+width*scale+'px!important;max-width:100%!important;height:auto!important;max-height:none!important';
            svg.replaceWith(img);
        }
    }
    function appendPrintTask(blocks,node){
        const text=node.querySelector('.task-text');
        const body=text?.querySelector(':scope > .statement:only-child')||text;
        // Allow a break between the illustration and the matching exercise.
        // Keep the introduction with its figure and the question with its table.
        const figure=body && Array.from(body.children).find(child=>
            child.matches('.free-print-figure')||child.querySelector('.free-print-figure'));
        const next=figure?.nextElementSibling;
        if(!next || !next.nextElementSibling || node.querySelector('.task-diagram')){
            blocks.push(node.outerHTML);return;
        }
        const continuation=node.cloneNode(true);
        const copy=continuation.querySelector('.task-text');
        const copyBody=body===text?copy:copy.querySelector(':scope > .statement');
        copyBody.replaceChildren();
        while(figure.nextSibling)copyBody.append(figure.nextSibling);
        continuation.querySelector('.task-number').textContent='';
        blocks.push(node.outerHTML,continuation.outerHTML);
    }
    function printableHTML(keys){
        const blocks=[];
        const root=keys?answersList:tasksEl;
        for(const item of root.children){
            if(item.classList.contains('part-note'))continue;
            const node=item.cloneNode(true);
            // Preserve glyph positions by letting the browser render a standalone SVG.
            const sources=[...item.querySelectorAll('mjx-container')];
            [...node.querySelectorAll('mjx-container')].forEach((math,i)=>{
                const original=sources[i],svg=original?.querySelector('svg');
                if(!svg)return;
                const copy=svg.cloneNode(true);
                const rect=svg.getBoundingClientRect();
                const vb=svg.viewBox.baseVal;
                const em=parseFloat(getComputedStyle(original).fontSize)||16;
                const ex=em*.442;
                const measure=(name,fallback)=>{const a=svg.getAttribute(name)||'';return a.endsWith('ex')?parseFloat(a)*ex:fallback;};
                const w=rect.width||measure('width',Math.max(1,vb.width/1000*em));
                const h=rect.height||measure('height',Math.max(1,vb.height/1000*em));
                copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
                copy.setAttribute('width',String(w));copy.setAttribute('height',String(h));
                copy.setAttribute('color','#111');copy.style.color='#111';
                const img=document.createElement('img');img.className='free-print-math';
                img.alt='';img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
                const display=original.getAttribute('display')==='true';
                img.style.cssText='width:'+w+'px!important;height:'+h+'px!important;max-width:100%!important;max-height:none!important;object-fit:contain!important;margin:'+(display?'4px auto':'0')+'!important;display:'+(display?'block':'inline-block')+'!important;vertical-align:'+(svg.style.verticalAlign||'middle')+'!important;';
                math.replaceWith(img);
            });
            node.querySelectorAll('.free-draft,.manual-answer,.answer-entry,.print-answer,button,input,textarea').forEach(x=>x.remove());
            if(!node.matches('h3'))node.classList.add('task-print-block');
            preparePrintFigures(node);
            appendPrintTask(blocks,node);
        }
        const styles=[...document.querySelectorAll('style')].map(x=>x.textContent).join('\n');
        const qr=styles.match(/data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+/);
        const footer='<div id="print-footer-fixed">Шкатулка математических интерактивов · <a href="https://baza.sistema-math.ru/">baza.sistema-math.ru</a>'+(qr?'<img alt="QR" style="position:absolute;right:0;bottom:0;width:10mm;height:10mm" src="'+qr[0]+'">':'')+'</div>';
        const base=document.createElement('base');base.href=location.href;
        return '<!doctype html><html lang="ru"><head><meta charset="utf-8">'+base.outerHTML+'<style>'+styles+`
            :root{color-scheme:light}html,body{background:#fff;color:#111;font:11pt/1.35 Arial,sans-serif;margin:0;padding:0;min-height:0}
            main.print-page{margin:0;max-width:none}.print-header{text-align:center;font-size:15pt;font-weight:600;border-bottom:1px solid #aaa;padding-bottom:3mm;margin-bottom:3mm}
            .answer-row{display:flex;gap:3mm;align-items:baseline;padding:2mm 0;border-bottom:1px solid #ddd;font:11pt/1.35 Arial,sans-serif;color:#111}.answer-num{min-width:7mm;color:#111}.answer-value{color:#111;min-width:0}
            .task-print-block{break-inside:avoid}.task-text mjx-container,.answer-value mjx-container{overflow:visible!important}.task-text mjx-container svg,.answer-value mjx-container svg{max-width:none}
            @media print{
                body[data-free-pdf] .task{margin:0;padding:1.6mm 0}
                body[data-free-pdf] .task-text{font:11pt/1.28 Arial,sans-serif}
                body[data-free-pdf] .task-text p{margin:1mm 0!important;line-height:1.28!important}
                body[data-free-pdf] .task-diagram{padding:0;margin:0}
                body[data-free-pdf] .task-text td,body[data-free-pdf] .task-text th{padding:1mm 1.5mm!important}
            }
            </style></head><body data-free-pdf="1"><main class="print-page"><header class="print-header">ЕГЭ. Базовая математика — `+(keys?'ответы к варианту':'вариант')+'</header>'+blocks.join('')+'</main>'+footer+'</body></html>';
    }
    async function exportPdf(keys){
        if(generating||exporting||!selected.length)return;
        exporting=true;const controls=[generateButton,anotherButton,interactiveBtn,...printButtons,...keyButtons,...modes];const states=controls.map(b=>b.disabled);controls.forEach(b=>b.disabled=true);
        try{
            clearError();if(typeof window.egeDownloadReadyPrintPdf!=='function')throw Error('Модуль PDF не загрузился. Обновите страницу.');
            if(!window.MathJax?.typesetPromise)throw Error('Дождитесь загрузки математических формул.');
            if(keys){drawAnswers();answers.hidden=false;answers.style.cssText='position:absolute;left:-10000px;top:0;width:700px;visibility:hidden';await typeset(answersList);}
            else if(!tasksEl.querySelector('mjx-container')){await typeset(tasksEl);}
            const root=keys?answersList:tasksEl;
            if(root.querySelector('mjx-merror'))throw Error('Не удалось отобразить математические формулы.');
            await window.egeDownloadReadyPrintPdf(printableHTML(keys),keys?'ЕГЭ_база_ответы.pdf':'ЕГЭ_база_вариант.pdf');
        }catch(e){showError(e.message||'Не удалось создать PDF.');}
        finally{if(keys){answers.style.cssText='';hideAnswers();}exporting=false;controls.forEach((b,i)=>b.disabled=states[i]);}
    }
    const printKeys=()=>exportPdf(true),printVariant=()=>exportPdf(false);
    async function generate(forceFull=false){if(generating||exporting)return;resetSolveTimer();checkMode='final';if(!validBank()){showError('Не удалось загрузить бесплатный банк заданий. Обновите страницу.');return;}
        generating=true;generateButton.disabled=anotherButton.disabled=true;for(const b of answerButtons)b.disabled=true;
        clearError();hideAnswers();setInteractive(false);results.hidden=true;results.replaceChildren();
        try{
            selected=bank.groups.map(group=>{const n=group.tasks.length,prev=last.get(group.number);let i=n>1&&Number.isInteger(prev)?(prev+1+Math.floor(Math.random()*(n-1)))%n:Math.floor(Math.random()*n);last.set(group.number,i);return {group,task:group.tasks[i]};});
            el('variantTitle').textContent='Вариант';clearTypeset(tasksEl);drawTasks(selected);paper.hidden=false;interactiveBtn.hidden=false;el('topPrint').hidden=false;
            generateButton.textContent='Сгенерировать новый вариант';el('variantStatus').textContent='Готово: '+selected.length+' заданий.';for(const b of keyButtons)b.hidden=false;checkButton.textContent=selected.some(x=>x.group.part===1)?'Проверить ответы':'Результаты и ручная проверка';
            await typeset(tasksEl);
            window.egePreparePrintPdf?.(printableHTML(false));
            paper.scrollIntoView({behavior:'smooth',block:'start'});
        }catch(e){console.error(e);selected=[];paper.hidden=true;for(const b of keyButtons)b.hidden=true;interactiveBtn.hidden=true;el('topPrint').hidden=true;showError('Не удалось сформировать вариант. Попробуйте ещё раз.');}
        finally{generating=false;generateButton.disabled=anotherButton.disabled=false;for(const b of answerButtons)b.disabled=false;}
    }
    generateButton.addEventListener('click',generate);anotherButton.addEventListener('click',generate);interactiveBtn.addEventListener('click',openInteractive);el('changeFreeCheck').addEventListener('click',openInteractive);for(const button of el('freeCheckDialog').querySelectorAll('[data-check-mode]'))button.addEventListener('click',()=>chooseCheckMode(button.dataset.checkMode));
    checkButton.addEventListener('click',check);el('printKeys').addEventListener('click',printKeys);for(const b of printButtons)b.addEventListener('click',printVariant);
    if(!validBank()){generateButton.disabled=true;showError('Бесплатный банк не загрузился. Обновите страницу.');}
})();

