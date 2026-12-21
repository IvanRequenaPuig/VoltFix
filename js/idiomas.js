function iniciarTraductor(){new google.translate.TranslateElement({pageLanguage:'es',autoDisplay:false},'google_translate_element')}
(()=>{const q=s=>document.querySelector(s),panel=q('#idiomas');
const lista='es:Español,ca:Valencià / Català,en:English,fr:Français,pt:Português,it:Italiano,de:Deutsch,nl:Nederlands,ro:Română,pl:Polski,ru:Русский,uk:Українська,bg:Български,el:Ελληνικά,sv:Svenska,no:Norsk,da:Dansk,fi:Suomi,cs:Čeština,hu:Magyar,tr:Türkçe,ar:العربية,fa:فارسی,ur:اردو,hi:हिन्दी,bn:বাংলা,zh-CN:中文（简体）,zh-TW:中文（繁體）,ja:日本語,ko:한국어,vi:Tiếng Việt,th:ไทย,id:Bahasa Indonesia,tl:Filipino,sw:Kiswahili,am:አማርኛ';
const mostrar=v=>{panel.hidden=!v;document.body.style.overflow=v?'hidden':''};
q('#abrir-idioma').onclick=()=>mostrar(true);q('#cerrar').onclick=()=>mostrar(false);
addEventListener('keydown',e=>{if(e.key==='Escape')mostrar(false)});
lista.split(',').forEach(x=>{const[c,n]=x.split(':'),b=document.createElement('button');b.textContent=n;b.lang=c;
b.onclick=()=>{const sel=q('.goog-te-combo');
if(!sel){q('#aviso').textContent='El traductor no ha cargado. Revisa la conexión e inténtalo de nuevo.';return}
// volver al original en español requiere recargar
if(c==='es'){document.cookie='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';location.reload();return}
sel.value=c;sel.dispatchEvent(new Event('change'));q('#actual').textContent=c.slice(0,2).toUpperCase();mostrar(false)};
q('#lista').append(b)})})();
