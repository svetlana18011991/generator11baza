/* Черновик из полного генератора; только для бесплатной страницы. */
(function(){
    function buildDraftDiagramCardHTML(draftId, diagramSource) {
        if (!diagramSource) return "";
        return `<style>
            .draft-diagram-card-${draftId} {
                position:absolute;
                left:12px;
                top:22px;
                width:fit-content;
                height:fit-content;
                max-width:42%;
                max-height:76%;
                background:#fff;
                border:1px solid #d7d7d7;
                border-radius:8px;
                box-shadow:0 2px 8px rgba(0,0,0,0.08);
                padding:24px 12px 10px;
                box-sizing:border-box;
                display:block;
                overflow:visible;
                z-index:1;
                pointer-events:none;
            }
            .draft-diagram-card-${draftId} svg,
            .draft-diagram-card-${draftId} img,
            .draft-diagram-card-${draftId} picture,
            .draft-diagram-card-${draftId} canvas {
                display:block !important;
                max-width:min(300px, calc(100vw - 120px)) !important;
                max-height:220px !important;
                width:auto !important;
                height:auto !important;
                object-fit:contain !important;
                overflow:visible !important;
                margin:0 !important;
            }
        </style><div id="draft-diagram-card-${draftId}" class="draft-diagram-card-${draftId}">${diagramSource}</div>`;
    }

    function buildInlineScratchpadHTML(draftId, isSecondPart = false, diagramHTML = "") {
        // Один общий шаблон черновика для обычной задачи, задач для отработки и аналогов.
        // Для обеих частей: окно 320 px и прокручиваемая область вдвое длиннее
        // прежнего черновика второй части: 960 × 2 = 1920 px.
        const scratchViewportStyle = "height:320px;overflow-y:scroll;overflow-x:hidden;scrollbar-gutter:stable;border:2px solid #bbdefb;border-radius:8px;background:#fff;";
        const scratchWorkspaceHeight = 1920;

        return `<div id="draw-wrapper-${draftId}" class="${isSecondPart ? 'second-part-scratchpad' : ''}" style="display:none; margin-top:20px; width:100%; transition:all 0.3s ease; clear:both;">
            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:5px; background:#e3f2fd; padding:8px 15px; border-radius:8px; border:1px solid #bbdefb; color:#333;">
                <button type="button" onclick="window.setTool('${draftId}', 'scroll')" style="background:none;border:none;cursor:pointer;font-size:18px;" title="Прокрутка пальцем" aria-label="Прокрутка пальцем">↕️</button>
                <button onclick="window.setTool('${draftId}', 'pointer')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Указатель (Перетаскивание)">👆</button>
                <button onclick="window.setTool('${draftId}', 'zoom')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Лупа: нажмите на чертёж, чтобы открыть его крупно">🔍</button>
                <button onclick="window.setTool('${draftId}', 'pen')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Карандаш">🖊️</button>
                <button onclick="window.setTool('${draftId}', 'highlighter')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Выделитель — полупрозрачный маркер">🖍️</button>
                <button onclick="window.undoCanvas('${draftId}')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Отменить действие">↶</button>
                <button onclick="window.redoCanvas('${draftId}')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Повторить действие">↷</button>
                <select id="tool-select-${draftId}" onchange="window.setTool('${draftId}', this.value)" style="background:#fff; border:1px solid #90caf9; border-radius:4px; padding:4px 8px; font-size:14px; cursor:pointer; outline:none; color:#003399; font-weight:500;">
                    <option value="" disabled selected hidden>🔺 Фигуры</option>
                    <option value="line">📏 Прямая</option>
                    <option value="vector">↗️ Вектор</option>
                    <option value="circle">⭕ Окружность</option>
                    <option value="triangle">🔺 Треугольник</option>
                    <option value="cylinder">🛢️ Цилиндр</option>
                    <option value="cone">🍦 Конус</option>
                    <option value="sphere">🔮 Сфера</option>
                </select>
                <input type="color" id="color-${draftId}" value="#003399" style="cursor:pointer; height:30px; width:35px; border:none; background:transparent; padding:0;" title="Цвет">
                <input type="range" id="size-${draftId}" min="1" max="15" step="0.1" value="2" style="cursor:pointer; width:80px;" title="Толщина линии">
                <button onclick="window.setTool('${draftId}', 'eraser')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Ластик">🧽</button>
                <div style="flex-grow:1;"></div>
                <button onclick="window.clearCanvas('${draftId}')" style="background:none; border:none; cursor:pointer; font-size:20px;" title="Очистить всё">🗑️</button>
                <input type="hidden" id="tool-${draftId}" value="pen">
            </div>
            <div style="${scratchViewportStyle}">
                <div style="position:relative; width:100%; height:${scratchWorkspaceHeight}px; background-color:#fff; background-size:20px 20px; background-image:linear-gradient(to right,#d2e3f2 1px,transparent 1px),linear-gradient(to bottom,#d2e3f2 1px,transparent 1px);">
                    ${diagramHTML || ''}
                    <canvas id="canvas-${draftId}" style="position:absolute; left:0; top:0; z-index:2; display:block; width:100%; height:100%; touch-action:none; cursor:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAYFBMVEVaYm+eoKIUIDTg4OXd3ttdaYCPeDsqNUm2vMT+/v56go+8lzfLpT7///+TfECmprw/S19/gH6yzMzSqkHHvq3/0D8AAAD8/Pz8xkD+/v39/f34+PkIFzH/1EEzNC4ABidU/VR+AAAAIHRSTlP8/v4a/vv//f+h/v//d/8L/P8K////AAf//MtQ/P///By7Fz4AAADQSURBVHjabdKJDoMgDIDhckznLneKBZT3f8u1dSHUjMSYfD8gMcDUjkCPe8oLtIdhwOi4gPaI3hylwM4POWcpsPN1tVYKKId1vlgpdcVv/jwvF5tzjwn0/JnLSuG3onEqUA5x+0bdR/xWAJOs0PNv5YRJjqu925y2CqHdpytGXMI/nyBMDk05LzvnkPDeGy5Ll6tzuKJ9oDl/yH11DoMvb4/mpZxDNBa8gdy3TqcaEWxP/w2UU3AIcDp6ROUUEhHG4Zpc6xyIxnpHmrAZD3WTvqe9Li0F4UdYAAAAAElFTkSuQmCC) 4 20, crosshair;"></canvas>
                </div>
            </div>
        </div>`;
    }


window.freeScratchpadHTML = (id, second, diagram) => buildInlineScratchpadHTML(id, second, buildDraftDiagramCardHTML(id, diagram));

        window.mainCanvases = {};

        window.openDraftVisualZoom = window.openDraftVisualZoom || function(sourceEl) {
            if (!sourceEl) return;
            const visual = sourceEl.matches && sourceEl.matches('svg,img,picture,canvas') ? sourceEl : sourceEl.querySelector('svg,img,picture,canvas');
            if (!visual) return;

            let overlay = document.getElementById('draftVisualZoomOverlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'draftVisualZoomOverlay';
                overlay.style.cssText = 'position:fixed;inset:0;z-index:1000000;background:rgba(0,0,0,.82);display:none;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;';
                overlay.innerHTML = '<div data-z="dialog" style="position:relative;width:min(1180px,97vw);height:min(860px,94vh);background:#fff;border-radius:18px;box-shadow:0 24px 80px rgba(0,0,0,.55);overflow:hidden;display:flex;flex-direction:column;"><div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:9px;background:#eef6ff;border-bottom:1px solid #c9dff2;flex:0 0 auto;"><button type="button" data-z="out" title="Уменьшить" style="font-size:20px;border:1px solid #90caf9;background:#fff;border-radius:8px;min-width:38px;height:36px;cursor:pointer;">−</button><button type="button" data-z="reset" title="Показать целиком" style="font-size:16px;border:1px solid #90caf9;background:#fff;border-radius:8px;height:36px;cursor:pointer;">100%</button><button type="button" data-z="in" title="Увеличить" style="font-size:20px;border:1px solid #90caf9;background:#fff;border-radius:8px;min-width:38px;height:36px;cursor:pointer;">+</button><button type="button" data-z="close" title="Закрыть" style="margin-left:auto;font-size:24px;border:1px solid #ffcc80;background:#fff3e0;color:#e65100;border-radius:8px;width:38px;height:36px;cursor:pointer;">×</button></div><div data-z="viewport" style="flex:1;min-height:0;overflow:auto;padding:18px;box-sizing:border-box;background:#fff;"><div data-z="stage" style="min-width:100%;min-height:100%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;"><div data-z="content" style="flex:0 0 auto;line-height:0;"></div></div></div></div>';
                document.body.appendChild(overlay);

                const close = () => {
                    overlay.style.display = 'none';
                    document.body.style.overflow = overlay.dataset.oldOverflow || '';
                };
                overlay.addEventListener('click', e => {
                    if (e.target === overlay || e.target.closest('[data-z="close"]')) close();
                });
                document.addEventListener('keydown', e => {
                    if (e.key === 'Escape' && overlay.style.display !== 'none') close();
                });

                const changeScale = delta => {
                    if (!overlay._apply) return;
                    overlay._scale = Math.max(.5, Math.min(4, (overlay._scale || 1) + delta));
                    overlay._apply();
                };
                overlay.querySelector('[data-z="in"]').addEventListener('click', () => changeScale(.25));
                overlay.querySelector('[data-z="out"]').addEventListener('click', () => changeScale(-.25));
                overlay.querySelector('[data-z="reset"]').addEventListener('click', () => {
                    if (!overlay._apply) return;
                    overlay._scale = 1;
                    overlay._apply();
                });
                overlay.querySelector('[data-z="viewport"]').addEventListener('wheel', e => {
                    if (!e.ctrlKey) return;
                    e.preventDefault();
                    changeScale(e.deltaY < 0 ? .15 : -.15);
                }, {passive:false});
                window.addEventListener('resize', () => {
                    if (overlay.style.display !== 'none' && overlay._refit) overlay._refit();
                });
            }

            const content = overlay.querySelector('[data-z="content"]');
            const stage = overlay.querySelector('[data-z="stage"]');
            const viewport = overlay.querySelector('[data-z="viewport"]');
            content.innerHTML = '';

            let clone;
            if (visual.tagName && visual.tagName.toLowerCase() === 'canvas') {
                clone = document.createElement('img');
                try {
                    clone.src = visual.toDataURL('image/png');
                } catch(e) {
                    return;
                }
            } else {
                clone = visual.cloneNode(true);
            }

            clone.removeAttribute && clone.removeAttribute('id');
            clone.style.cssText = 'display:block!important;max-width:none!important;max-height:none!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;object-fit:contain!important;margin:0!important;';

            if (clone.tagName && clone.tagName.toLowerCase() === 'picture') {
                const pictureImg = clone.querySelector('img');
                if (pictureImg) {
                    pictureImg.style.cssText = 'display:block!important;max-width:none!important;max-height:none!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;object-fit:contain!important;margin:0!important;';
                }
            }

            content.appendChild(clone);

            const sourceRect = visual.getBoundingClientRect();
            let ratio = sourceRect.width > 0 && sourceRect.height > 0 ? sourceRect.width / sourceRect.height : 1;
            const tag = visual.tagName ? visual.tagName.toLowerCase() : '';

            if (tag === 'img' && visual.naturalWidth > 0 && visual.naturalHeight > 0) {
                ratio = visual.naturalWidth / visual.naturalHeight;
            } else if (tag === 'canvas' && visual.width > 0 && visual.height > 0) {
                ratio = visual.width / visual.height;
            } else if (tag === 'svg' && visual.viewBox && visual.viewBox.baseVal && visual.viewBox.baseVal.width > 0 && visual.viewBox.baseVal.height > 0) {
                ratio = visual.viewBox.baseVal.width / visual.viewBox.baseVal.height;
            } else if (tag === 'picture') {
                const sourceImg = visual.querySelector('img');
                if (sourceImg && sourceImg.naturalWidth > 0 && sourceImg.naturalHeight > 0) {
                    ratio = sourceImg.naturalWidth / sourceImg.naturalHeight;
                }
            }

            if (!isFinite(ratio) || ratio <= 0) ratio = 1;
            overlay._ratio = ratio;
            overlay._scale = 1;

            overlay._apply = () => {
                const scale = overlay._scale || 1;
                const width = Math.max(1, (overlay._baseWidth || 1) * scale);
                const height = Math.max(1, (overlay._baseHeight || 1) * scale);

                content.style.width = width + 'px';
                content.style.height = height + 'px';

                const viewportWidth = Math.max(0, viewport.clientWidth - 36);
                const viewportHeight = Math.max(0, viewport.clientHeight - 36);
                stage.style.justifyContent = width <= viewportWidth + 1 ? 'center' : 'flex-start';
                stage.style.alignItems = height <= viewportHeight + 1 ? 'center' : 'flex-start';

                overlay.querySelector('[data-z="reset"]').textContent = Math.round(scale * 100) + '%';
            };

            overlay._refit = () => {
                const styles = window.getComputedStyle(viewport);
                const padX = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
                const padY = (parseFloat(styles.paddingTop) || 0) + (parseFloat(styles.paddingBottom) || 0);
                const availableWidth = Math.max(120, viewport.clientWidth - padX);
                const availableHeight = Math.max(120, viewport.clientHeight - padY);
                const ratioNow = overlay._ratio || 1;

                let baseWidth = availableWidth;
                let baseHeight = baseWidth / ratioNow;
                if (baseHeight > availableHeight) {
                    baseHeight = availableHeight;
                    baseWidth = baseHeight * ratioNow;
                }

                overlay._baseWidth = Math.max(1, Math.floor(baseWidth));
                overlay._baseHeight = Math.max(1, Math.floor(baseHeight));
                overlay._apply();
            };

            overlay.dataset.oldOverflow = document.body.style.overflow || '';
            document.body.style.overflow = 'hidden';
            overlay.style.display = 'flex';

            requestAnimationFrame(() => overlay._refit());
        };
        window.openTheoryModalLocal = function(dataId) {
            let el = document.getElementById(dataId);
            if(el) {
                document.getElementById('modal-content-box').innerHTML = decodeURIComponent(el.textContent);
                document.getElementById('modal-overlay').style.display = 'flex';
                if (window.MathJax && typeof MathJax.typesetPromise === 'function') MathJax.typesetPromise([document.getElementById('modal-overlay')]).catch(console.error);
            }
        };
        window.showSecondPartAnswer = function(id) {
            const data = document.getElementById('second-answer-data-' + id);
            const target = document.getElementById('second-final-answer-' + id);
            const btn = document.getElementById('second-answer-btn-' + id);
            if (!data || !target) return;
            target.innerHTML = '<b>Ответ:</b> ' + decodeURIComponent(data.textContent || '');
            target.style.display = 'block';
            if (btn) btn.style.display = 'none';
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([target]).catch(()=>{});
        };
        window.toggleCanvas = function(id) {
            let w = document.getElementById('draw-wrapper-' + id);
            if (w.style.display === 'none' || w.style.display === '') { w.style.display = 'block'; setTimeout(() => window.initMainCanvas(id), 50); } else { w.style.display = 'none'; }
        };
        window.initMainCanvas = function(id) {
            let canvas = document.getElementById('canvas-' + id); 
            if(!canvas) return;
            if (window.mainCanvases[id] && window.mainCanvases[id].canvas === canvas) return;
            if (window.mainCanvases[id] && window.mainCanvases[id].canvas !== canvas) delete window.mainCanvases[id];
            let ctx = canvas.getContext('2d');
            const canvasRect = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.round(canvasRect.width || canvas.clientWidth || canvas.parentElement.clientWidth || 750));
            canvas.height = Math.max(1, Math.round(canvasRect.height || canvas.clientHeight || canvas.parentElement.clientHeight || 250)); 
            ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            
            let objects = []; let currentObj = null; let draggingObj = null; let action = null; 
            let history = []; let historyIndex = -1;
            let dragStartX = 0, dragStartY = 0; let dragStartDist = 1, initialScale = 1; let dragStartAngle = 0, initialAngle = 0; let isDrawing = false;

            function cloneObjects() { return JSON.parse(JSON.stringify(objects)); }
            function restoreObjects(snapshot) { objects.length = 0; snapshot.forEach(obj => objects.push(JSON.parse(JSON.stringify(obj)))); draggingObj = null; currentObj = null; action = null; renderAll(); }
            function saveHistory() { history = history.slice(0, historyIndex + 1); history.push(cloneObjects()); if (history.length > 80) history.shift(); historyIndex = history.length - 1; }
            function undo() { if (historyIndex <= 0) return; historyIndex--; restoreObjects(history[historyIndex]); }
            function redo() { if (historyIndex >= history.length - 1) return; historyIndex++; restoreObjects(history[historyIndex]); }

            function getRawBounds(obj) {
                let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                if (obj.tool === 'pen' || obj.tool === 'highlighter' || obj.tool === 'eraser') {
                    if(!obj.points || obj.points.length === 0) return {minX:0, minY:0, maxX:0, maxY:0};
                    obj.points.forEach(p => { minX = Math.min(minX, p.x); minY = Math.min(minY, p.y); maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y); });
                } else {
                    let sx = obj.sx, sy = obj.sy, ex = obj.ex, ey = obj.ey; let dx = ex - sx, dy = ey - sy; let rx = Math.abs(dx), ry = Math.abs(dy); let r = Math.sqrt(dx*dx + dy*dy);
                    if (obj.tool === 'line' || obj.tool === 'vector') { minX = Math.min(sx, ex); maxX = Math.max(sx, ex); minY = Math.min(sy, ey); maxY = Math.max(sy, ey); }
                    else if (obj.tool === 'circle' || obj.tool === 'sphere') { minX = sx - r; maxX = sx + r; minY = sy - r; maxY = sy + r; }
                    else if (obj.tool === 'triangle') { minX = Math.min(sx, ex, sx + dx/2); maxX = Math.max(sx, ex, sx + dx/2); minY = Math.min(sy, ey); maxY = Math.max(sy, ey); }
                    else if (obj.tool === 'cylinder' || obj.tool === 'cone') { minX = sx - rx; maxX = sx + rx; let h = ry * 0.2; minY = Math.min(sy - h, ey - h); maxY = Math.max(sy + h, ey + h); }
                }
                let pad = obj.tool === 'highlighter' ? Math.max(12, (parseFloat(obj.size) || 3) * 4) / 2 : (parseFloat(obj.size) || 3); return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
            }
            
            function drawSmoothFreehandPath(targetCtx, points) {
                if (!points || points.length === 0) return;
                targetCtx.beginPath();
                targetCtx.moveTo(points[0].x, points[0].y);
                if (points.length === 1) {
                    targetCtx.lineTo(points[0].x + 0.01, points[0].y + 0.01);
                } else if (points.length === 2) {
                    targetCtx.lineTo(points[1].x, points[1].y);
                } else {
                    for (let i = 1; i < points.length - 1; i++) {
                        const midX = (points[i].x + points[i + 1].x) / 2;
                        const midY = (points[i].y + points[i + 1].y) / 2;
                        targetCtx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
                    }
                    const last = points[points.length - 1];
                    targetCtx.lineTo(last.x, last.y);
                }
                targetCtx.stroke();
            }

            function drawObj(ctx, obj, isSelected) {
                ctx.save(); let cx = obj.cx || 0; let cy = obj.cy || 0; let s = obj.scale || 1;
                ctx.translate((obj.x || 0) + cx, (obj.y || 0) + cy); ctx.rotate(obj.angle || 0); ctx.scale(s, s); ctx.translate(-cx, -cy);
                ctx.strokeStyle = obj.color; ctx.lineWidth = obj.size;
                ctx.globalAlpha = obj.tool === 'highlighter' ? 0.28 : 1;
                if (obj.tool === 'highlighter') ctx.lineWidth = Math.max(12, (parseFloat(obj.size) || 3) * 4);
                if (obj.tool === 'pen' || obj.tool === 'highlighter' || obj.tool === 'eraser') {
                    ctx.globalCompositeOperation = obj.tool === 'eraser' ? 'destination-out' : 'source-over';
                    if(obj.tool === 'eraser') ctx.lineWidth = obj.size * 3;
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';
                    drawSmoothFreehandPath(ctx, obj.points || []);
                } else {
                    ctx.globalCompositeOperation = 'source-over'; ctx.beginPath();
                    let sx = obj.sx, sy = obj.sy, ex = obj.ex, ey = obj.ey; let dx = ex - sx, dy = ey - sy; let rx = Math.abs(dx), ry = Math.abs(dy); let r = Math.sqrt(dx*dx + dy*dy);
                    if (obj.tool === 'line' || obj.tool === 'vector') { 
                        ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); 
                        if(obj.tool === 'vector') { 
                            let angle = Math.atan2(ey - sy, ex - sx); 
                            let headlen = 10 + (parseFloat(obj.size)||3); 
                            ctx.beginPath(); 
                            ctx.moveTo(ex, ey); 
                            ctx.lineTo(ex - headlen * Math.cos(angle - Math.PI / 6), ey - headlen * Math.sin(angle - Math.PI / 6)); 
                            ctx.moveTo(ex, ey); 
                            ctx.lineTo(ex - headlen * Math.cos(angle + Math.PI / 6), ey - headlen * Math.sin(angle + Math.PI / 6)); 
                            ctx.stroke(); 
                        } 
                    }
                    else if (obj.tool === 'circle') { ctx.arc(sx, sy, r, 0, 2 * Math.PI); ctx.stroke(); }
                    else if (obj.tool === 'triangle') { ctx.moveTo(sx + dx/2, sy); ctx.lineTo(sx, ey); ctx.lineTo(ex, ey); ctx.closePath(); ctx.stroke(); }
                    else if (obj.tool === 'cylinder') { let w = rx, h = ry * 0.2; if(w>0 && h>0){ctx.ellipse(sx, sy, w, h, 0, 0, 2*Math.PI); ctx.moveTo(sx - w, sy); ctx.lineTo(sx - w, ey); ctx.moveTo(sx + w, sy); ctx.lineTo(sx + w, ey); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx, ey, w, h, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.setLineDash([5, 5]); ctx.ellipse(sx, ey, w, h, 0, Math.PI, 2*Math.PI); ctx.stroke(); ctx.setLineDash([]);} }
                    else if (obj.tool === 'cone') { let w = rx, h = ry * 0.2; if(w>0 && h>0){ctx.moveTo(sx, sy); ctx.lineTo(sx - w, ey); ctx.moveTo(sx, sy); ctx.lineTo(sx + w, ey); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx, ey, w, h, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.setLineDash([5, 5]); ctx.ellipse(sx, ey, w, h, 0, Math.PI, 2*Math.PI); ctx.stroke(); ctx.setLineDash([]);} }
                    else if (obj.tool === 'sphere') { ctx.arc(sx, sy, r, 0, 2 * Math.PI); ctx.stroke(); if(r>0){ctx.beginPath(); ctx.ellipse(sx, sy, r, r*0.3, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.setLineDash([5, 5]); ctx.ellipse(sx, sy, r, r*0.3, 0, Math.PI, 2*Math.PI); ctx.stroke(); ctx.setLineDash([]);} }
                }
                ctx.globalAlpha = 1;
                ctx.globalCompositeOperation = 'source-over';
                if (isSelected) {
                    let b = getRawBounds(obj); ctx.strokeStyle = 'rgba(255, 140, 0, 0.7)'; ctx.lineWidth = 1.5 / s; ctx.setLineDash([5 / s, 5 / s]); ctx.strokeRect(b.minX - 5, b.minY - 5, b.maxX - b.minX + 10, b.maxY - b.minY + 10); ctx.setLineDash([]);
                    let rotHX = (b.minX + b.maxX)/2; let rotHY = b.minY - 25; ctx.beginPath(); ctx.moveTo(rotHX, b.minY - 5); ctx.lineTo(rotHX, rotHY); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(rotHX, rotHY, 5 / s, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                    let scaleHX = b.maxX + 5; let scaleHY = b.maxY + 5; let hSize = 10 / s; ctx.fillStyle = '#ff8c00'; ctx.fillRect(scaleHX - hSize/2, scaleHY - hSize/2, hSize, hSize);
                }
                ctx.restore();
            }

            function getLocalPos(p, obj) { let cx = obj.cx || 0, cy = obj.cy || 0; let tx = (obj.x || 0) + cx, ty = (obj.y || 0) + cy; let nx = p.x - tx, ny = p.y - ty; let angle = -(obj.angle || 0); let rx = nx * Math.cos(angle) - ny * Math.sin(angle); let ry = nx * Math.sin(angle) + ny * Math.cos(angle); let scale = obj.scale || 1; return {x: (rx / scale) + cx, y: (ry / scale) + cy}; }
            function renderAll() { ctx.clearRect(0, 0, canvas.width, canvas.height); objects.forEach(obj => drawObj(ctx, obj, draggingObj === obj)); if (currentObj) drawObj(ctx, currentObj, false); }
            function getPos(e) {
                const rect = canvas.getBoundingClientRect();
                let x = e.clientX, y = e.clientY;
                if (e.touches && e.touches.length > 0) { x = e.touches[0].clientX; y = e.touches[0].clientY; }
                const scaleX = rect.width ? canvas.width / rect.width : 1;
                const scaleY = rect.height ? canvas.height / rect.height : 1;
                return { x: (x - rect.left) * scaleX, y: (y - rect.top) * scaleY };
            }

            function appendFreehandPoint(obj, p, drawIncrementally = true) {
                if (!obj || !obj.points) return;
                const pts = obj.points;
                const prev = pts[pts.length - 1];
                if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) < 0.45) return;
                pts.push(p);
                if (!drawIncrementally || pts.length < 2) return;

                ctx.save();
                ctx.strokeStyle = obj.color;
                ctx.lineWidth = obj.tool === 'highlighter' ? Math.max(12, (parseFloat(obj.size) || 3) * 4) : (obj.tool === 'eraser' ? (parseFloat(obj.size) || 3) * 3 : (parseFloat(obj.size) || 3));
                ctx.globalAlpha = obj.tool === 'highlighter' ? 0.28 : 1;
                ctx.globalCompositeOperation = obj.tool === 'eraser' ? 'destination-out' : 'source-over';
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.beginPath();

                if (pts.length === 2) {
                    const a = pts[0], b = pts[1];
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo((a.x + b.x) / 2, (a.y + b.y) / 2);
                } else {
                    const a = pts[pts.length - 3];
                    const b = pts[pts.length - 2];
                    const c = pts[pts.length - 1];
                    const startX = (a.x + b.x) / 2;
                    const startY = (a.y + b.y) / 2;
                    const endX = (b.x + c.x) / 2;
                    const endY = (b.y + c.y) / 2;
                    ctx.moveTo(startX, startY);
                    ctx.quadraticCurveTo(b.x, b.y, endX, endY);
                }
                ctx.stroke();
                ctx.restore();
            }

            function startDraw(e) {
                if (document.getElementById('tool-' + id).value === 'scroll') return;
                isDrawing = true; let p = getPos(e); 
                let tool = document.getElementById('tool-' + id).value; let color = document.getElementById('color-' + id).value; let size = document.getElementById('size-' + id).value;
                if (tool === 'zoom') {
                    isDrawing = false;
                    const card = document.getElementById('draft-diagram-card-' + id);
                    const visual = card && card.querySelector('svg,img,picture,canvas');
                    if (visual) {
                        const point = (e.touches && e.touches[0]) ? e.touches[0] : e;
                        const r = visual.getBoundingClientRect();
                        if (point.clientX >= r.left && point.clientX <= r.right && point.clientY >= r.top && point.clientY <= r.bottom) window.openDraftVisualZoom(visual);
                    }
                    if (e.cancelable) e.preventDefault();
                    return;
                }
                if (tool === 'pointer') {
                    let hitHandle = false;
                    if (draggingObj) {
                        let b = getRawBounds(draggingObj); let lp = getLocalPos(p, draggingObj); let hr = 10 / (draggingObj.scale || 1); 
                        if (Math.abs(lp.x - (b.maxX + 5)) < hr && Math.abs(lp.y - (b.maxY + 5)) < hr) { action = 'scale'; let tx = (draggingObj.x||0) + (draggingObj.cx||0); let ty = (draggingObj.y||0) + (draggingObj.cy||0); dragStartDist = Math.hypot(p.x - tx, p.y - ty); initialScale = draggingObj.scale || 1; hitHandle = true; }
                        if (!hitHandle && Math.abs(lp.x - ((b.minX + b.maxX)/2)) < hr && Math.abs(lp.y - (b.minY - 25)) < hr) { action = 'rotate'; initialAngle = draggingObj.angle || 0; let tx = (draggingObj.x||0) + (draggingObj.cx||0); let ty = (draggingObj.y||0) + (draggingObj.cy||0); dragStartAngle = Math.atan2(p.y - ty, p.x - tx); hitHandle = true; }
                        if (!hitHandle && lp.x >= b.minX - 5 && lp.x <= b.maxX + 5 && lp.y >= b.minY - 5 && lp.y <= b.maxY + 5) { action = 'move'; dragStartX = p.x; dragStartY = p.y; hitHandle = true; }
                    }
                    if (!hitHandle) { draggingObj = null; action = null; for (let i = objects.length - 1; i >= 0; i--) { if (objects[i].tool === 'eraser') continue; let lp = getLocalPos(p, objects[i]); let b = getRawBounds(objects[i]); if (lp.x >= b.minX && lp.x <= b.maxX && lp.y >= b.minY && lp.y <= b.maxY) { draggingObj = objects[i]; action = 'move'; dragStartX = p.x; dragStartY = p.y; break; } } }
                    renderAll();
                } else { currentObj = { tool: tool, color: color, size: size, x: 0, y: 0, scale: 1, angle: 0 }; if (tool === 'pen' || tool === 'highlighter' || tool === 'eraser') { currentObj.points = [p]; } else { currentObj.sx = p.x; currentObj.sy = p.y; currentObj.ex = p.x; currentObj.ey = p.y; } }
                if (e.cancelable) e.preventDefault();
            }

            function draw(e) {
                if (!isDrawing) return;
                if (e.cancelable) e.preventDefault();
                let p = getPos(e);
                if (document.getElementById('tool-' + id).value === 'pointer' && draggingObj && action) {
                    if (action === 'move') { draggingObj.x = (draggingObj.x || 0) + (p.x - dragStartX); draggingObj.y = (draggingObj.y || 0) + (p.y - dragStartY); dragStartX = p.x; dragStartY = p.y; }
                    else if (action === 'scale') { let tx = (draggingObj.x||0) + (draggingObj.cx||0); let ty = (draggingObj.y||0) + (draggingObj.cy||0); let currentDist = Math.hypot(p.x - tx, p.y - ty); draggingObj.scale = Math.max(0.1, initialScale * (currentDist / dragStartDist)); }
                    else if (action === 'rotate') { let tx = (draggingObj.x||0) + (draggingObj.cx||0); let ty = (draggingObj.y||0) + (draggingObj.cy||0); let currentAngle = Math.atan2(p.y - ty, p.x - tx); draggingObj.angle = initialAngle + (currentAngle - dragStartAngle); }
                    renderAll();
                } else if (currentObj) {
                    if (currentObj.tool === 'pen' || currentObj.tool === 'highlighter' || currentObj.tool === 'eraser') {
                        const samples = (typeof e.getCoalescedEvents === 'function') ? e.getCoalescedEvents() : [];
                        if (samples && samples.length) {
                            samples.forEach(sample => appendFreehandPoint(currentObj, getPos(sample), true));
                        } else {
                            appendFreehandPoint(currentObj, p, true);
                        }
                    } else {
                        currentObj.ex = p.x;
                        currentObj.ey = p.y;
                        renderAll();
                    }
                }
            }

            function stopDraw(e) {
                if(!isDrawing) return;
                if (currentObj && e && (currentObj.tool === 'pen' || currentObj.tool === 'highlighter' || currentObj.tool === 'eraser')) {
                    const hasPointerCoords = Number.isFinite(e.clientX) && Number.isFinite(e.clientY);
                    const hasTouchCoords = e.changedTouches && e.changedTouches.length > 0;
                    if (hasPointerCoords || hasTouchCoords) {
                        const sourceEvent = hasPointerCoords ? e : e.changedTouches[0];
                        const finalPoint = getPos(sourceEvent);
                        appendFreehandPoint(currentObj, finalPoint, true);
                    }
                }
                isDrawing = false;
                let changed = false;
                if (currentObj) {
                    let b = getRawBounds(currentObj);
                    currentObj.cx = (b.minX + b.maxX) / 2;
                    currentObj.cy = (b.minY + b.maxY) / 2;
                    objects.push(currentObj);
                    currentObj = null;
                    changed = true;
                } else if (draggingObj && action) { changed = true; }
                action = null;
                if (changed) saveHistory();
                renderAll();
            }

            if (window.PointerEvent) {
                canvas.addEventListener('pointerdown', function(e) {
                    if (document.getElementById('tool-' + id).value === 'scroll') return;
                    if (canvas.setPointerCapture && e.pointerId !== undefined) {
                        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
                    }
                    startDraw(e);
                });
                canvas.addEventListener('pointermove', draw);
                canvas.addEventListener('pointerup', stopDraw);
                canvas.addEventListener('pointercancel', stopDraw);
            } else {
                canvas.addEventListener('mousedown', startDraw);
                canvas.addEventListener('mousemove', draw);
                window.addEventListener('mouseup', stopDraw);
                canvas.addEventListener('touchstart', startDraw, {passive: false});
                canvas.addEventListener('touchmove', draw, {passive: false});
                window.addEventListener('touchend', stopDraw);
            }
            
            window.mainCanvases[id] = { canvas, ctx, objects, renderAll, undo, redo, saveHistory };
            saveHistory();
        };
        window.clearCanvas = function(id) { if (window.mainCanvases[id]) { window.mainCanvases[id].objects.length = 0; window.mainCanvases[id].saveHistory(); window.mainCanvases[id].renderAll(); } };
        window.undoCanvas = function(id) { if (window.mainCanvases[id] && window.mainCanvases[id].undo) window.mainCanvases[id].undo(); };
        window.redoCanvas = function(id) { if (window.mainCanvases[id] && window.mainCanvases[id].redo) window.mainCanvases[id].redo(); };
        window.setTool = function(id, tool) {
            let t = document.getElementById('tool-' + id); if(t) t.value = tool; 
            let sel = document.getElementById('tool-select-' + id); if(sel && (tool === 'pen' || tool === 'highlighter' || tool === 'eraser' || tool === 'pointer' || tool === 'zoom' || tool === 'scroll')) sel.value = "";
            let canvas = document.getElementById('canvas-' + id);
            if(canvas) {
                canvas.style.touchAction = tool === 'scroll' ? 'pan-y' : 'none';
                if (tool === 'scroll') { canvas.style.cursor = 'ns-resize'; }
                else if (tool === 'eraser') { canvas.style.cursor = "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22><text y=%2220%22 font-size=%2220%22>🧽</text></svg>') 0 20, auto"; } 
                else if (tool === 'pointer') { canvas.style.cursor = 'move'; } else if (tool === 'zoom') { canvas.style.cursor = 'zoom-in'; } else { canvas.style.cursor = (tool === 'pen' || tool === 'highlighter' ? 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAYFBMVEVaYm+eoKIUIDTg4OXd3ttdaYCPeDsqNUm2vMT+/v56go+8lzfLpT7///+TfECmprw/S19/gH6yzMzSqkHHvq3/0D8AAAD8/Pz8xkD+/v39/f34+PkIFzH/1EEzNC4ABidU/VR+AAAAIHRSTlP8/v4a/vv//f+h/v//d/8L/P8K////AAf//MtQ/P///By7Fz4AAADQSURBVHjabdKJDoMgDIDhckznLneKBZT3f8u1dSHUjMSYfD8gMcDUjkCPe8oLtIdhwOi4gPaI3hylwM4POWcpsPN1tVYKKId1vlgpdcVv/jwvF5tzjwn0/JnLSuG3onEqUA5x+0bdR/xWAJOs0PNv5YRJjqu925y2CqHdpytGXMI/nyBMDk05LzvnkPDeGy5Ll6tzuKJ9oDl/yH11DoMvb4/mpZxDNBa8gdy3TqcaEWxP/w2UU3AIcDp6ROUUEhHG4Zpc6xyIxnpHmrAZD3WTvqe9Li0F4UdYAAAAAElFTkSuQmCC) 4 20, crosshair' : 'crosshair'); }
            }
        };
    
})();
