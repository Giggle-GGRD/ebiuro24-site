(function(){
'use strict';
const ID='G-HM5VWD9NEJ', KEY='eurotaxConsentV2';
let current=null, initialized=false, enabled=false;
function read(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&typeof v.analytics==='boolean'?v:null;}catch(e){return null;}}
function clearCookies(){document.cookie.split(';').forEach(function(item){const n=item.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n)){document.cookie=n+'=; Max-Age=0; Path=/; SameSite=Lax';document.cookie=n+'=; Max-Age=0; Path=/; Domain=.ebiuro24.pl; SameSite=Lax';}});}
function apply(pref){
 const allow=!!pref&&pref.analytics===true, wasEnabled=enabled;
 current=pref||null;enabled=allow;window['ga-disable-'+ID]=!allow;
 if(!allow){if(initialized&&typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});clearCookies();return;}
 if(!initialized){
  initialized=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('js',new Date());
  window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,send_page_view:true});
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(tag);
 }else if(!wasEnabled){window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.gtag('event','page_view',{page_location:location.origin+location.pathname});}
}
function track(name,params){
 if(!enabled||!initialized||window['ga-disable-'+ID]||typeof window.gtag!=='function')return;
 window.gtag('event',name,Object.assign({page_location:location.origin+location.pathname},params||{}));
}
function initEvents(){
 const path=location.pathname.replace(/\/$/,'');
 let pricingSeen=false;
 function pricing(){if(pricingSeen||!enabled)return;pricingSeen=true;track('pricing_view');}
 if(path==='/cennik'||path==='/cennik/index.html')pricing();
 const section=document.getElementById('cennik');
 if(section&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(function(entries){if(entries.some(e=>e.isIntersecting))pricing();},{threshold:0.1});
  observer.observe(section);
  document.addEventListener('eurotax-analytics-consent',function(){const r=section.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)pricing();});
 }
 document.addEventListener('eurotax-analytics-consent',function(){if(path==='/cennik'||path==='/cennik/index.html')pricing();});
 document.addEventListener('click',function(e){
  const el=e.target instanceof Element?e.target:null;if(!el)return;
  const a=el.closest('a[href]');const href=a?a.getAttribute('href'):'';
  if(/^tel:/i.test(href))track('contact_phone_click');
  else if(/^mailto:/i.test(href))track('contact_email_click');
  if(el.closest('#calcBtn')&&/^\/kalkulatory\/(wynagrodzenia|zus|forma-opodatkowania)(?:\/|$)/.test(location.pathname)){
   const calculator=location.pathname.split('/')[2];track('calculator_use',{calculator:calculator});
  }
 });
 document.addEventListener('submit',function(e){
  const f=e.target;if(!(f instanceof HTMLFormElement)||!f.matches('.contact__form')||!f.checkValidity())return;
  track('contact_form_attempt',{form_kind:f.closest('#wycenaModal')?'quote':'contact'});
 });
}
function save(allow){const v={necessary:true,analytics:allow===true};try{localStorage.setItem(KEY,JSON.stringify(v));}catch(e){}apply(v);document.dispatchEvent(new Event('eurotax-analytics-consent'));}
apply(read());
window.addEventListener('storage',function(e){if(e.key===KEY||e.key===null)apply(read());});
document.addEventListener('DOMContentLoaded',function(){
 initEvents();
 const footer=document.querySelector('footer')||document.body;
 const settings=document.createElement('button');settings.type='button';settings.textContent='Ustawienia cookies';
 settings.style.cssText='display:block;margin:12px auto;padding:8px 14px;border:1px solid #64748b;border-radius:6px;color:#0f172a;background:#fff;cursor:pointer;font:inherit;';
 footer.appendChild(settings);
 const panel=document.createElement('section');panel.setAttribute('role','region');panel.setAttribute('aria-label','Ustawienia plików cookies');panel.hidden=true;
 panel.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;max-width:680px;margin:auto;padding:16px;background:#fff;color:#17233b;border:1px solid #64748b;border-radius:10px;box-shadow:0 6px 24px #0003;z-index:2147483640;font:15px/1.5 system-ui,sans-serif;';
 const label=document.createElement('p');label.style.margin='0 0 12px';label.textContent='Za Twoją zgodą używamy Google Analytics do pomiaru ruchu. Możesz odmówić lub zmienić decyzję w każdej chwili. ';
 const policy=document.createElement('a');policy.href='/polityka-cookies.html';policy.textContent='Polityka cookies';label.appendChild(policy);panel.appendChild(label);
 const buttons=document.createElement('div');buttons.style.cssText='display:flex;flex-wrap:wrap;gap:8px;';
 function choice(text,analytics){const b=document.createElement('button');b.type='button';b.textContent=text;b.style.cssText='padding:9px 14px;border:1px solid #334155;border-radius:6px;background:#f8fafc;color:#17233b;font:inherit;cursor:pointer;';b.addEventListener('click',function(){save(analytics);panel.hidden=true;settings.focus();});buttons.appendChild(b);}
 choice('Akceptuj analityczne',true);choice('Odrzuć opcjonalne',false);panel.appendChild(buttons);document.body.appendChild(panel);panel.hidden=!!current;
 settings.addEventListener('click',function(){panel.hidden=false;buttons.firstChild.focus();});
});
})();
