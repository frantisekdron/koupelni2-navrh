(()=>{
 'use strict';
 // Cookie lišta + měření Seznam (SEM) pro koupelni.hireal.cz – FD 8. 12. 2026.
 // Měřicí kód Seznamu se načte až po souhlasu. Bez souhlasu se na Seznam nic neposílá.
 // Konverze: odeslaná poptávka z formuláře = Lead, klik na e-mail / telefon = Contact.
 // Zkouška mimo ostrý web: ?k2-cookies=test (platí do zavření karty).
 var PROD='koupelni.hireal.cz',SEM_ID='houy47e6jmsojnoxt2a2lj7e',KEY='k2-cookies',MAX_AGE=365*864e5;
 var test=false;
 try{if(/[?&]k2-cookies=test(&|$)/.test(location.search))sessionStorage.setItem('k2-cookies-test','1');test=sessionStorage.getItem('k2-cookies-test')==='1';}catch(e){}
 if((location.hostname!==PROD&&!test)||window.k2Cookies)return;
 function read(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.v===1&&typeof v.ad==='boolean'&&Date.now()-v.t<MAX_AGE)return v;}catch(e){}return null;}
 function save(ad){try{localStorage.setItem(KEY,JSON.stringify({v:1,ad:ad,t:Date.now()}));}catch(e){}}
 function mode(g){return{consent_mode:{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g,functionality_storage:'denied'}};}
 var sem='off',queue=[];
 function loadSem(){
  if(sem!=='off')return;sem='loading';
  var s=document.createElement('script');s.src='https://l.seznam.cz/sul.js?id='+SEM_ID;s.async=true;
  s.onload=function(){
   if(typeof window.SEM!=='function'){sem='off';return;}
   sem='ready';window.SEM('updateConsent',mode('granted'));window.SEM('track','PageView');
   while(queue.length){var q=queue.shift();window.SEM('track',q[0],q[1]);}
  };
  s.onerror=function(){sem='off';};
  document.head.appendChild(s);
 }
 function track(name,data){
  var c=read();if(!c||!c.ad)return;
  if(sem==='ready'&&typeof window.SEM==='function')window.SEM('track',name,data||{});
  else{queue.push([name,data||{}]);loadSem();}
 }
 function revoke(){
  queue.length=0;
  if(typeof window.SEM==='function'){try{window.SEM('updateConsent',mode('denied'));}catch(e){}}
  // Seznam ukládá sid a udid na celou doménu (hireal.cz), proto mazat i na nadřazených doménách.
  var parts=location.hostname.split('.'),domains=[''];
  for(var i=0;i<parts.length-1;i++)domains.push('; domain='+parts.slice(i).join('.'));
  ['sid','udid'].forEach(function(n){domains.forEach(function(d){document.cookie=n+'=; Max-Age=0; path=/'+d;});});
 }
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
 function link(text,url,blank){var a=el('a','',text);a.href=url;if(blank){a.target='_blank';a.rel='noopener';}return a;}
 var css='.k2c{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;padding:20px 22px;background:#fff;color:#173b47;border:1px solid #d7e1e3;border-top:4px solid #e5c44f;border-radius:6px;box-shadow:0 12px 40px rgba(8,43,55,.22);font-size:15px;line-height:1.5;font-family:inherit}'+
  '.k2c *{box-sizing:border-box}.k2c-t{margin:0 0 8px;font-weight:700;font-size:17px;color:#082b37}.k2c p{margin:0 0 10px}.k2c details{margin:0 0 14px;color:#536b73;font-size:14px}.k2c summary{cursor:pointer;color:#173b47;text-decoration:underline;text-underline-offset:.18em}.k2c details p{margin:8px 0 0}'+
  '.k2c a{color:inherit;text-decoration:underline;text-underline-offset:.18em}.k2c-b{display:flex;flex-wrap:wrap;gap:10px}.k2c-b button{flex:1 1 160px;min-height:46px;padding:10px 16px;border-radius:6px;font:inherit;font-weight:700;cursor:pointer;border:1px solid #082b37}'+
  '.k2c-no{background:#082b37;color:#fff}.k2c-yes{background:#e5c44f;color:#10313f;border-color:#ac9136!important}.k2c-b button:focus-visible{outline:3px solid #173b47;outline-offset:2px}'+
  '.k2c-set{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:.18em}';
 var bar=null;
 function close(){if(bar){bar.remove();bar=null;}}
 function choose(ad){
  var before=read();save(ad);close();
  if(ad)loadSem();else if(before&&before.ad)revoke();
 }
 function showBar(){
  if(bar)return;
  if(!document.getElementById('k2c-css')){var st=el('style');st.id='k2c-css';st.textContent=css;document.head.appendChild(st);}
  bar=el('div','k2c');bar.setAttribute('role','region');bar.setAttribute('aria-label','Nastavení cookies');
  bar.append(el('p','k2c-t','Cookies na webu Koupelní 2'));
  bar.append(el('p','','Technické cookies používáme, aby web a poptávkový formulář fungovaly. Pokud souhlasíte, použijeme i reklamní cookies Seznam.cz. Díky nim zjistíme, kolik zájemců přivedla reklama, a byty Koupelní 2 vám můžeme připomenout v reklamě na Seznamu.'));
  var d=el('details'),sum=el('summary','','Podrobnosti'),dp=el('p');
  dp.append('Poskytovatel: Seznam.cz, a.s. Účel: měření návštěvnosti a poptávek z reklamy Sklik a připomenutí nabídky v reklamě (retargeting). Bez souhlasu se měřicí kód Seznamu vůbec nenačte. Souhlas můžete kdykoli změnit odkazem „Nastavení cookies“ v patičce. Více v ',
   link('Zásadách ochrany osobních údajů','/ochrana-osobnich-udaju/',true),' a v ',link('zásadách Seznam.cz','https://o-seznam.cz/pravni-informace/ochrana-udaju/',true),'.');
  d.append(sum,dp);bar.append(d);
  var b=el('div','k2c-b'),no=el('button','k2c-no','Odmítnout'),yes=el('button','k2c-yes','Přijmout vše');
  no.type=yes.type='button';no.addEventListener('click',function(){choose(false);});yes.addEventListener('click',function(){choose(true);});
  b.append(no,yes);bar.append(b);document.body.appendChild(bar);
 }
 function footerLink(){
  if(document.querySelector('.k2c-set'))return;
  var btn=el('button','k2c-set','Nastavení cookies');btn.type='button';btn.addEventListener('click',showBar);
  if(!document.getElementById('k2c-css')){var st=el('style');st.id='k2c-css';st.textContent=css;document.head.appendChild(st);}
  var p=document.querySelector('footer a[href*="ochrana-osobnich-udaju"]');
  if(p){p.parentNode.append(' · ',btn);return;}
  var f=document.querySelector('footer');if(f){var w=el('p');w.style.cssText='margin:12px auto 0;max-width:1200px;font-size:15px';w.append(btn);f.append(w);}
 }
 function conversions(){
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="mailto:"],a[href^="tel:"]');if(a)track('Contact',{});},true);
  document.addEventListener('submit',function(e){
   var f=e.target;if(!f||f.tagName!=='FORM'||f.dataset.k2Lead)return;
   var status=f.querySelector('[role="status"]');if(!status)return;
   var n=0,t=setInterval(function(){
    n++;
    if(/poptávka byla přijata/i.test(status.textContent||'')){clearInterval(t);if(!f.dataset.k2Lead){f.dataset.k2Lead='1';track('Lead',{});}}
    else if(n>120)clearInterval(t);
   },500);
  },true);
 }
 function init(){footerLink();conversions();var c=read();if(!c)showBar();else if(c.ad)loadSem();}
 window.k2Cookies={open:showBar,state:read};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
