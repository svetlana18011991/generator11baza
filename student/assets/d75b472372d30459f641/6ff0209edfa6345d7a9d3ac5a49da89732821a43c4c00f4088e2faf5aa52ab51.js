/* Direct PDF export for EGE printable HTML. Independent of Edge print headers/footers.
   Libraries load on demand. PDF export does not fall back to HTML. */
(function () {
  'use strict';
  const libraryBase = new URL('.', document.currentScript ? document.currentScript.src : document.baseURI);
  const CDNS = [
    ['html2canvas', new URL('html2canvas.min.js', libraryBase).href],
    ['jspdf', new URL('jspdf.umd.min.js', libraryBase).href]
  ];
  const loaded = new Map();
  function ensureLibrary(key, url) {
    if (key === 'html2canvas' && typeof window.html2canvas === 'function') return Promise.resolve();
    if (key === 'jspdf' && window.jspdf && window.jspdf.jsPDF) return Promise.resolve();
    if (loaded.has(key)) return loaded.get(key);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url; script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error('Не удалось загрузить библиотеку PDF: ' + key));
      document.head.appendChild(script);
    });
    loaded.set(key, promise);
    promise.catch(() => loaded.delete(key));
    return promise;
  }
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  async function waitAssets(doc) {
    await Promise.race([doc.fonts ? doc.fonts.ready : Promise.resolve(), pause(8000)]);
    await Promise.all([...doc.images].map(img => img.complete ? Promise.resolve() :
      Promise.race([new Promise(resolve => { img.addEventListener('load', resolve, {once:true}); img.addEventListener('error', resolve, {once:true}); }), pause(6500)])));
    const broken = [...doc.images].filter(img => img.src && (!img.complete || !img.naturalWidth));
    if (broken.length) throw new Error('Изображения не загрузились: ' + broken.slice(0, 2).map(i => i.getAttribute('src')).join(', '));
  }
  function forcePrintRules(doc) {
    // html2canvas captures screen media. Append the original print rules as screen rules.
    const collected = [];
    function read(rules, active) {
      for (const rule of rules) {
        if (rule.type === 4) { // CSSMediaRule
          const media = rule.conditionText || rule.media.mediaText || '';
          const isPrint = /(?:^|[,\s])print(?:$|[,\s])/i.test(media);
          read(rule.cssRules, active || isPrint);
        } else if (active && rule.type === 1) collected.push(rule.cssText);
      }
    }
    [...doc.styleSheets].forEach(sheet => {
      try { read(sheet.cssRules, false); } catch (_) { /* cross-origin library styles */ }
    });
    const css = doc.createElement('style');
    css.textContent = collected.join('\n') + '\nhtml,body{margin:0!important;padding:0!important;background:#fff!important;}' +
      '\n.ege-exam-page,.ege-selective-sheet{box-shadow:none!important;}\n';
    doc.head.appendChild(css);
  }
  function paginatePlain(doc) {
    const main = doc.querySelector('main.print-page');
    const origin = main || doc.body;
    const header = main ? main.querySelector('header.print-header') : doc.querySelector('h2');
    const footer = doc.querySelector('#print-footer-fixed');
    const all = main ? [...main.querySelectorAll('h3, .task-print-block')] :
      [...doc.body.children].filter(el => !['SCRIPT', 'STYLE', 'LINK'].includes(el.tagName));
    const holder = doc.createElement('div');
    holder.style.cssText = 'margin:0;padding:0;width:210mm;background:#fff;';
    origin.replaceWith(holder);
    let page, content;
    function newPage(first) {
      page = doc.createElement('section'); page.className = 'ege-direct-pdf-sheet';
      page.style.cssText = 'position:relative;width:210mm;height:297mm;padding:12mm 12mm 16mm;box-sizing:border-box;background:white;overflow:hidden;';
      content = doc.createElement('div');
      content.style.cssText = 'height:269mm;overflow:hidden;box-sizing:border-box;display:flow-root;';
      page.appendChild(content);
      if (footer) {
        const ownFooter = footer.cloneNode(true); ownFooter.removeAttribute('id');
        ownFooter.style.cssText = 'position:absolute;bottom:5mm;left:12mm;right:12mm;text-align:center;font:12px serif;color:#777;';
        page.appendChild(ownFooter);
      }
      holder.appendChild(page);
      if (first && header) content.appendChild(header);
    }
    newPage(true);
    const units = [];
    let pending = [];
    for (const el of all.filter(el => el !== header)) {
      if (el.matches('h3')) { pending.push(el); continue; }
      const unit = doc.createElement('div');
      pending.forEach(node => unit.appendChild(node)); pending = [];
      unit.appendChild(el); units.push(unit);
    }
    if (pending.length) { const unit = doc.createElement('div'); pending.forEach(node => unit.appendChild(node)); units.push(unit); }
    for (let i = 0; i < units.length; i++) {
      const elem = units[i];
      const clone = elem;
      content.appendChild(clone);
      if (content.scrollHeight > content.clientHeight + 3 && content.children.length > 1) {
        clone.remove(); newPage(false); content.appendChild(clone);
      }
      if (content.scrollHeight > content.clientHeight + 5) {
        throw new Error('Задание не помещается на одну страницу PDF. Уменьшите количество заданий или выберите другой формат.');
      }
    }
    const sheets = [...holder.querySelectorAll('.ege-direct-pdf-sheet')];
    if (!sheets.length) throw new Error('Пустой документ');
    if (footer) footer.remove();
    return sheets;
  }
  function statusView() {
    const div = document.createElement('div');
    div.setAttribute('role','status');
    div.style.cssText = 'position:fixed;z-index:2147483646;right:14px;bottom:14px;background:#193c58;color:#fff;padding:12px 17px;border-radius:8px;font:14px Arial,sans-serif;box-shadow:0 3px 14px #0005;';
    div.textContent = 'Готовлю PDF…'; document.body.appendChild(div);
    return div;
  }
  let exporting = false;
  window.egeDownloadReadyPrintPdf = async function (html, filename) {
    if (exporting) return false;
    exporting = true;
    const indicator = statusView();
    let frame = null;
    try {
      await Promise.all(CDNS.map(([key, url]) => ensureLibrary(key, url)));
      if (!window.jspdf || !window.jspdf.jsPDF || !window.html2canvas)
        throw new Error('Библиотеки PDF не загрузились');
      // Override the generated document's automatic browser printing before its scripts run.
      const inject = '<script>window.print=function(){window.__egePDFReady=true;};<\\/script>'.replace('<\\/script>', '</script>');
      // Render print math using path-based SVG, not CHTML webfont glyphs.
      // The local bundle is already shared with the free generator.
      html = html.replace(/https?:\/\/[^"'\s<>]+\/tex-mml-chtml\.js(?:\?[^"'\s<>]*)?/gi, new URL('mathjax-tex-mml-svg.js?v=3.2.2', libraryBase).href);
      html = html.replace(/chtml\s*:\s*\{adaptiveCSS\s*:\s*false\}/g,"svg:{fontCache:'local'}");
      // Set SVG cache even for templates without an explicit output configuration.
      const mathConfig = '<script>if(window.MathJax&&!window.MathJax.startup?.promise){window.MathJax.svg=Object.assign({},window.MathJax.svg,{fontCache:"local"});}</'+'script>';
      html = html.replace(/(<script\b[^>]*\bsrc=["'][^"']*mathjax-tex-mml-svg\.js[^"']*["'][^>]*>)/gi,mathConfig+'$1');
      const prepared = html.replace(/<\/head\s*>/i, inject + '<script>document.addEventListener("DOMContentLoaded",function(){(' + forcePrintRules.toString() + ')(document);});</' + 'script></head>');
      frame = document.createElement('iframe');
      frame.title = 'Подготовка PDF';
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:fixed;left:-1600px;top:0;width:1200px;height:900px;border:0;pointer-events:none;opacity:0;';
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Не удалось открыть печатный макет')), 45000);
        frame.onload = () => {clearTimeout(timer); resolve();};
        frame.srcdoc = prepared;
        document.body.appendChild(frame);
      });
      const doc = frame.contentDocument;
      if (!doc) throw new Error('Недоступен печатный документ');
      if (/window\.print\s*\(/.test(html)) {
        const deadline = Date.now() + 45000;
        while (frame.contentWindow && !frame.contentWindow.__egePDFReady && Date.now() < deadline) {
          await pause(200);
        }
        if (!frame.contentWindow || !frame.contentWindow.__egePDFReady)
          throw new Error('Не завершена компоновка печатного варианта. PDF не сохранён, чтобы не потерять задания.');
      }
      if (html.includes('mathjax-tex-mml-svg.js') && !frame.contentWindow.MathJax?.startup?.promise) throw new Error('Не загрузился MathJax. Проверьте интернет.');
      if (frame.contentWindow.MathJax?.startup?.promise) await frame.contentWindow.MathJax.startup.promise;
      forcePrintRules(doc);
      // Freeze math into independent SVG images before rasterizing. Preserve
      // the original container and baseline geometry to keep the paginator valid.
      const mathImages=[];
      // Assistive MathML is invisible in normal browser rendering, but may
      // be painted by canvas capture. This print-only document needs no duplicate layer.
      doc.querySelectorAll('mjx-assistive-mml, .MJX_Assistive_MathML').forEach(node=>node.remove());
      for(const container of doc.querySelectorAll('mjx-container')) {
        const svg=container.querySelector('svg');
        if(!svg) {
          if(container.querySelector('mjx-math'))throw new Error('Формула не преобразована в SVG. PDF не сохранён.');
          continue;
        }
        const r=svg.getBoundingClientRect();
        if(!r.width||!r.height)continue;
        const copy=svg.cloneNode(true);
        const color=doc.defaultView.getComputedStyle(svg).color;
        copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
        copy.setAttribute('width',String(r.width));copy.setAttribute('height',String(r.height));
        copy.style.cssText='color:'+color+';overflow:visible;';
        // MathJax paths use currentColor and local glyph references.
        const img=doc.createElement('img');
        img.alt='';img.className='ege-pdf-math';
        img.style.cssText='display:inline-block!important;width:'+r.width+'px!important;height:'+r.height+'px!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;vertical-align:'+doc.defaultView.getComputedStyle(svg).verticalAlign+'!important;object-fit:contain!important;';
        img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
        const display=container.getAttribute('display')==='true';
        if(display){img.style.setProperty('display','block','important');img.style.setProperty('margin','0 auto','important');const wrap=doc.createElement('div');wrap.style.cssText='display:block;text-align:center;margin:.65em 0;line-height:0;';wrap.append(img);container.replaceWith(wrap);}
        else container.replaceWith(img);
        mathImages.push(img);
      }
      await waitAssets(doc);
      let pages = [...doc.querySelectorAll('.ege-exam-page')];
      let landscape = pages.length > 0;
      const fullExam = landscape;
      if (!pages.length) pages = [...doc.querySelectorAll('.ege-selective-sheet')];
      if (!pages.length && /@page\s*\{[^}]*landscape/i.test(html) && doc.querySelector('body > section')) {
        // Separate landscape answer sheets: preserve their original 297mm tables.
        pages = [...doc.querySelectorAll('body > section')];
        for (const section of pages) {
          section.style.cssText += ';width:297mm!important;height:210mm!important;padding:12mm 16mm!important;background:#fff!important;box-sizing:border-box!important;margin:0!important;';
        }
        landscape = true;
      }
      if (!pages.length) pages = paginatePlain(doc);
      const fixedFooter = doc.querySelector('#print-footer-fixed');
      if (fixedFooter && pages[0]?.classList.contains('ege-selective-sheet')) {
        for (const page of pages) {
          page.style.position = 'relative';
          const footer = fixedFooter.cloneNode(true);
          footer.removeAttribute('id');
          footer.style.cssText = 'position:absolute;bottom:21mm;left:0;right:0;text-align:center;font:15px Caveat,cursive;color:rgba(0,0,0,.42);height:7mm;line-height:7mm;';
          page.appendChild(footer);
        }
        fixedFooter.remove();
      }
      if (!pages.length) throw new Error('Нет страниц для PDF');
      // The source paginator runs before all final font/image metrics settle.
      // Fit only overflowing print columns, keeping the complete content together.
      // CSS zoom changes layout dimensions as well as painting; unlike a transform
      // it lets us verify that nothing remains outside the printable area.
      for (const page of pages) {
        for (const area of page.querySelectorAll('.ege-exam-column,.ege-selective-sheet-content')) {
          if (area.scrollHeight <= area.clientHeight + 5 && area.scrollWidth <= area.clientWidth + 5) continue;
          const win = doc.defaultView;
          const style = win.getComputedStyle(area);
          const px = name => parseFloat(style[name]) || 0;
          const availableW = area.clientWidth - px('paddingLeft') - px('paddingRight');
          const availableH = area.clientHeight - px('paddingTop') - px('paddingBottom');
          if (availableW <= 0 || availableH <= 0) throw new Error('Не удалось измерить область печати.');
          let inner = area.querySelector(':scope > .ege-exam-column-content');
          if (!inner) {
            inner = doc.createElement('div');
            inner.style.display = 'flow-root';
            while (area.firstChild) inner.appendChild(area.firstChild);
            area.appendChild(inner);
          }
          inner.style.setProperty('width', availableW + 'px', 'important');
          inner.style.setProperty('max-width', 'none', 'important');
          inner.style.setProperty('min-width', '0', 'important');
          inner.style.setProperty('box-sizing', 'border-box', 'important');
          const naturalH = Math.max(inner.scrollHeight, inner.getBoundingClientRect().height);
          const naturalW = Math.max(inner.scrollWidth, availableW);
          let scale = Math.min(1, (availableH - 3) / Math.max(1,naturalH), (availableW - 2) / Math.max(1,naturalW));
          for (let attempt=0; attempt<12; attempt++) {
            inner.style.setProperty('zoom', String(scale), 'important');
            if (area.scrollHeight <= area.clientHeight + 2 && area.scrollWidth <= area.clientWidth + 2) break;
            scale *= .96;
          }
          if (area.scrollHeight > area.clientHeight + 5 || area.scrollWidth > area.clientWidth + 5)
            throw new Error('Не удалось разместить задание целиком без обрезки.');
        }
      }
      const paperW = landscape ? 297 : 210;
      const paperH = landscape ? 210 : 297;
      const pdf = new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation: landscape?'landscape':'portrait',compress:true});
      // html2canvas clones the entire owner document for every capture.
      // Detach already-paginated sheets so each clone contains only one sheet.
      // Preserve the original parent and sibling positions using placeholders.
      const slots = pages.map(page => {
        const slot = doc.createComment('pdf-page-slot');
        page.replaceWith(slot);
        return slot;
      });
      const started = performance.now();
      for (let n = 0; n < pages.length; n++) {
        slots[n].parentNode.insertBefore(pages[n], slots[n]);
        indicator.textContent = 'Готовлю PDF: страница ' + (n + 1) + ' из ' + pages.length;
        if (n) pdf.addPage('a4', landscape?'landscape':'portrait');
        const canvas = await window.html2canvas(pages[n], {
          backgroundColor:'#ffffff', scale:2.4, useCORS:true, allowTaint:false,
          logging:false, scrollX:0, scrollY:0, windowWidth:1200, windowHeight:900
        });
        // Each canvas is one paper page, not a long raster split across page boundaries.
        const x = fullExam ? 10 : 0, y = fullExam ? 9 : 0;
        const w = fullExam ? 277 : paperW, h = fullExam ? 181 : paperH;
        const jpeg = await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Не удалось закодировать страницу PDF')),'image/jpeg',0.93));
        pdf.addImage(new Uint8Array(await jpeg.arrayBuffer()), 'JPEG', x, y, w, h, undefined, 'FAST');
        const bounds = pages[n].getBoundingClientRect();
        for (const link of pages[n].querySelectorAll('a[href]')) {
          if (!/^https?:\/\//i.test(link.href)) continue;
          for (const rect of link.getClientRects()) {
            if (rect.width && rect.height) pdf.link(x+(rect.left-bounds.left)*w/bounds.width,y+(rect.top-bounds.top)*h/bounds.height,rect.width*w/bounds.width,rect.height*h/bounds.height,{url:link.href});
          }
        }
        canvas.width = 0; canvas.height = 0;
        pages[n].remove();
        await pause(0);
      }
      console.info('[ЕГЭ PDF] Отрисовка '+pages.length+' стр.: '+Math.round(performance.now()-started)+' мс');
      pdf.save(filename.replace(/\.html?$/i, '.pdf'));
      return true;
    } catch (error) {
      console.error('Прямой экспорт PDF', error);
      alert('Не удалось создать PDF без служебных надписей: ' + (error.message || error));
      return false;
    } finally {
      if (frame) frame.remove();
      indicator.remove();
      exporting = false;
    }
  };
})();
