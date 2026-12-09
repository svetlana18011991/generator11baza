// Keep expressions together while the adjacent description can wrap normally.
window.prepareTaskTables = function (root) {
    const mathHeading = /^(?:функции|формулы|числа|отрезки|неравенства|решения|значения производной|области определения)$/iu;
    const interval = /([[(]\s*[+−-]?(?:\d+(?:[.,]\d+)?|[a-zа-я]|∞)\s*;\s*[+−-]?(?:\d+(?:[.,]\d+)?|[a-zа-я]|∞)\s*[\])])/giu;
    for (const table of root.querySelectorAll('table')) {
        const headers = Array.from(table.rows[0]?.cells || []);
        for (const row of table.rows) {
            for (const cell of row.cells) {
                if (cell.tagName === 'TH') {
                    cell.style.overflowWrap = 'anywhere';
                    continue;
                }
                const value = cell.textContent.trim();
                const heading = headers[cell.cellIndex]?.textContent.trim();
                const mathColumn = mathHeading.test(heading) && !/[а-яё]{3,}/iu.test(value);
                if (mathColumn ||
                    /^(?:[А-ГA-D1-4]\)\s*)?(?:y|f\(x\))\s*=/iu.test(value)) {
                    cell.style.whiteSpace = 'nowrap';
                    continue;
                }
                if (!value.includes(';')) continue;
                const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
                const nodes = [];
                while (walker.nextNode()) nodes.push(walker.currentNode);
                for (const node of nodes) {
                    if (node.parentElement.closest('svg,math,mjx-container')) continue;
                    // Preserve TeX delimiters and the contents passed to MathJax.
                    const parts = node.data.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$[^$]*\$)/g);
                    const fragment = document.createDocumentFragment();
                    let changed = false;
                    parts.forEach((part, i) => {
                        if (i % 2) { fragment.append(part); return; }
                        let end = 0;
                        for (const match of part.matchAll(interval)) {
                            fragment.append(part.slice(end, match.index));
                            const span = document.createElement('span');
                            span.style.whiteSpace = 'nowrap';
                            span.textContent = match[0];
                            fragment.append(span);
                            end = match.index + match[0].length;
                            changed = true;
                        }
                        fragment.append(part.slice(end));
                    });
                    if (changed) node.replaceWith(fragment);
                }
            }
        }
    }
};
