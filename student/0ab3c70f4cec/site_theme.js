(function(){
'use strict';
const root=document.documentElement,key='generator11baza.site-theme.v1';
if(location.hash.startsWith('#student='))return;
try{root.dataset.siteTheme=localStorage.getItem(key)==='light'?'light':'dark';}catch(e){root.dataset.siteTheme='dark';}
const css=document.createElement('style');css.textContent=`
@media screen {
.site-theme-switch{position:fixed;top:12px;right:12px;z-index:2147483647;display:inline-flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #a56e32;border-radius:24px;background:#29231e;color:#ffd69c;font:600 13px/1.2 'Segoe UI',Arial,sans-serif;cursor:pointer;box-shadow:0 4px 16px #0002;}
.site-theme-switch:focus-visible{outline:3px solid #bf8c45;outline-offset:3px}
body.auth-locked>.site-theme-switch{display:inline-flex!important}
#passwordGate .site-theme-switch{position:fixed}
html[data-site-theme=light]{color-scheme:light;--orange:#17679c;--border:#a9c7df;--ink:#18354b;}
html[data-site-theme=light] body,html[data-site-theme=light] #passwordGate{background:radial-gradient(ellipse at 10% 0%,#d7edff 0%,transparent 48%),radial-gradient(ellipse at 90% 90%,#d7edff 0%,transparent 50%),#edf6ff!important;color:#18354b!important;}
html[data-site-theme=light] .generator-starfield{opacity:.18;background:none}
html[data-site-theme=light] .sidebar,html[data-site-theme=light] .main-content,html[data-site-theme=light] .panel,html[data-site-theme=light] .password-gate-card{background:linear-gradient(145deg,#f6fbff,#edf6ff)!important;color:#18354b!important;border-color:#a9c7df!important;box-shadow:0 12px 35px #27466115!important;}
html[data-site-theme=light] .task-row,html[data-site-theme=light] .task-total-panel{background:#ffffff!important;color:#18354b!important;border-color:#aecbdd;}
html[data-site-theme=light] .random-variant-panel,html[data-site-theme=light] .ege-variant-switch{background:#e9f4fc!important;color:#22475e!important;border-color:#afcddd!important;}
html[data-site-theme=light] :is(.main-content,.sidebar,.panel,#passwordGate)>:is(h1,h2),html[data-site-theme=light] .header h1,html[data-site-theme=light] #passwordGate :is(.gate-main-title,.password-gate-title),html[data-site-theme=light] .random-variant-panel-title,html[data-site-theme=light] .task-total-text,html[data-site-theme=light] .extra-task-title,html[data-site-theme=light] .ege-variant-count-label{color:#215578!important;}
html[data-site-theme=light] :is(.sub,.brand,.panel p,.free-modes legend,#variantStatus,.proto-item,.random-variant-panel-note,.ege-fast-manual-tip,.ege-manual-hint,.password-gate-text,.password-gate-remember,.password-gate-note),html[data-site-theme=light] #passwordGate :is(.gate-main-subtitle,.gate-caption,.gate-brand,.gate-back){color:#415c70!important;}
html[data-site-theme=light] :is(.nav a,.social-btn,.btn-generate,.task-total-reset,.count-btn,.outline,.instruction-small-btn),html[data-site-theme=light] #passwordGate :is(.gate-top-link,.gate-option-outline,.gate-option-video){background:#f6fbff!important;color:#215578!important;border-color:#a9c7df!important;}
html[data-site-theme=light] :is(.btn-generate,.social-btn,.outline,.nav a,.count-btn):hover{background:#dceefa!important;color:#154975!important;}
html[data-site-theme=light] :is(.primary,.btn-random-variant,.task-total-jump,.password-gate-submit),html[data-site-theme=light] #passwordGate .gate-option-primary{background:#176797!important;color:#ffffff!important;border-color:#16587e!important;}
html[data-site-theme=light] :is(.theme-select,.task-row input[type=number],#ege-variant-count,.ege-variant-switch select,.btn-settings){background:#ffffff!important;color:#214760!important;border-color:#aac6d8!important;}
html[data-site-theme=light] .task-row [style*="color: #bbb"],html[data-site-theme=light] .main-content>div[style*="color: #bbb"],html[data-site-theme=light] .sidebar [style*="color: #bbb"],html[data-site-theme=light] .sidebar [style*="color: #ddd"],html[data-site-theme=light] .task-row [style*="color: #888"]{color:#415c70!important;}
html[data-site-theme=light] .sidebar [style*="background: #2a2a2a"]{background:#eaf4fb!important;}
html[data-site-theme=light] .proto-select-all,html[data-site-theme=light] .ege-manual-hint a{color:#215578!important;}
html[data-site-theme=light] .error,html[data-site-theme=light] .password-gate-error{color:#a42626!important;}
html[data-site-theme=light] .site-theme-switch{background:#f6fbff;color:#215578;border-color:#a9c7df}
html[data-site-theme=light] .upgrade{border-color:#a9c7df}
html[data-site-theme=light] .paper .outline{color:#215578!important}
html[data-site-theme=light] .row-header label, html[data-site-theme=light] .row-header label>span{color:#163d58!important}
html[data-site-theme=light] .base-task-proto-count, html[data-site-theme=light] .base-bank-readiness{color:#476579!important}
html[data-site-theme=light] .base-bank-readiness{background:#edf5fb!important;border-color:#acc9da!important}
html[data-site-theme=light] .base-bank-readiness :is(b,strong){color:#21455e!important}
html[data-site-theme=light] .base-task-state{color:#435c70;background:#edf3f6;border-color:#afc5d1}
html[data-site-theme=light] .base-task-state.ready{color:#165553;background:#e1f4f0;border-color:#85b9ad}
html[data-site-theme=light] .proto-item:hover .proto-label-text{color:#145887!important}
html[data-site-theme=light] #ege-link-share-box{background:#eaf5fc!important;border-color:#a1bfd1!important;color:#173e59!important}
html[data-site-theme=light] #ege-link-share-box p, html[data-site-theme=light] #ege-link-share-status{color:#36576d!important}
html[data-site-theme=light] #ege-link-share-url{border-color:#91adbf!important;color:#213d50!important}
html[data-site-theme=light] #ege-link-share-box button{background:#176797!important;color:white!important}
html[data-site-theme=light] #ege-link-open{color:#145580!important}
html[data-site-theme=light] .task-row, html[data-site-theme=light] .task-total-panel{box-shadow:0 2px 8px #244a6910!important}
html[data-site-theme=light] .row-header .btn-settings{flex-shrink:0}
@media(max-width:800px){body:not(.auth-locked){padding-top:60px!important}#passwordGate{padding-top:60px!important}.site-theme-switch{top:8px;right:8px;}}
}
@media print{.site-theme-switch{display:none!important}}
`;document.head.append(css);
function init(){
 const button=document.createElement('button');button.type='button';button.className='site-theme-switch';
 function update(){const light=root.dataset.siteTheme==='light';button.textContent=light?'☾ Тёмная тема':'☀ Светлая тема';button.setAttribute('aria-label',light?'Включить тёмную тему':'Включить светлую тему');button.setAttribute('aria-pressed',String(light));}
 button.addEventListener('click',()=>{root.dataset.siteTheme=root.dataset.siteTheme==='light'?'dark':'light';try{localStorage.setItem(key,root.dataset.siteTheme);}catch(e){}update();});
 window.addEventListener('storage',e=>{if(e.key===key){root.dataset.siteTheme=e.newValue==='light'?'light':'dark';update();}});
 document.body.append(button);update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
