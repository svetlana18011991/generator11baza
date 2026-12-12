(function(){
const by=id=>document.getElementById(id), args=new URLSearchParams(location.search);
const form=by('passwordGateForm'),choice=by('egeChoicePanel'),input=by('passwordGateInput'),error=by('passwordGateError');
const purchaseUrl='https://payform.ru/7sdeiO7/'; // Ссылка оплаты базового ЕГЭ.
if(purchaseUrl){const link=by('egePurchaseLink');link.href=purchaseUrl;link.removeAttribute('aria-disabled');link.textContent='Приобрести доступ';}
function go(){location.replace('generator.html');}
function password(){if(baseAccess.hasAccess())return go();choice.hidden=true;form.hidden=false;input.focus();}
if(args.get('access')==='free'){location.replace('free.html');return;}
// Always honor the explicit choice; remembered access is checked only on full entry.
by('egeFullEntry').onclick=password;by('egeBackToChoice').onclick=()=>{form.hidden=true;choice.hidden=false;input.value='';error.hidden=true;by('egeFullEntry').focus();};
by('passwordGateEye').onclick=e=>{const masked=input.classList.toggle('password-gate-masked');e.currentTarget.textContent=masked?'👁':'●●●';e.currentTarget.setAttribute('aria-label',masked?'Показать пароль':'Скрыть пароль');input.focus();};
form.onsubmit=e=>{e.preventDefault();if(baseAccess.enter(input.value,by('passwordGateRemember').checked))go();else{error.hidden=false;input.value='';input.focus();}};
input.oninput=()=>error.hidden=true;if(args.get('access')==='full')password();
})();