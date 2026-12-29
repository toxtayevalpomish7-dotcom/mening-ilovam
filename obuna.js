/* Telegram mini app: kanalga obuna oynasi. Faqat Telegram ichida chiqadi, brauzerda chiqmaydi.
   Obunani tekshirmaydi, faqat taklif qiladi. Kanalni almashtirish uchun KANAL ni o‘zgartiring. */
(()=>{
const KANAL='Alpomish_tukhtayev1',KEY='obuna_'+KANAL,URL_='https://t.me/'+KANAL;
const get=(s,k)=>{try{return s().getItem(k)}catch{return null}},set=(s,k,v)=>{try{s().setItem(k,v)}catch{}};
const L=()=>localStorage,S=()=>sessionStorage;
if(!/tgWebApp(Data|Version|Platform)=/.test(location.hash+location.search)&&!get(S,'tg'))return;
set(S,'tg','1');
const sc=document.createElement('script');sc.src='https://telegram.org/js/telegram-web-app.js';
sc.onload=()=>{const w=window.Telegram?.WebApp;w?.ready();w?.expand()};document.head.append(sc);
if(get(L,KEY)==='ok')return;
const st=document.createElement('style');
st.textContent=`#ob{border:0;border-radius:24px;padding:26px 22px;width:min(420px,92vw);text-align:center;color:#0c2416;background:#fff}
#ob::backdrop{background:#0d2416e6}#ob img{width:84px;height:84px;object-fit:contain;display:block;margin:0 auto 12px}
#ob h2{font-size:27px;color:#00702f;margin:0 0 8px}#ob p{font-size:17px;line-height:1.45;margin:0 0 18px}
#ob button{display:block;width:100%;font-weight:700;font-size:18px;min-height:54px;margin-top:10px}
#ob .a{background:#1c7fc4;color:#fff}#ob .b{background:#00843d;color:#fff}#ob .b:disabled{background:#e4ebe6;color:#5c6b62;cursor:default}`;
document.head.append(st);
const d=document.createElement('dialog');d.id='ob';d.setAttribute('aria-labelledby','obh');
d.innerHTML=`<img src="belgi.png" alt=""><h2 id="obh">Avval kanalga obuna bo‘lamiz</h2>
<p>Yangi darslar va o‘yinlar <b>@${KANAL}</b> kanalida chiqadi. Obuna bo‘lib, shu yerga qaytamiz va darsni boshlaymiz.</p>
<button class="a">Obuna bo‘lish</button><button class="b" disabled>Davom etish</button>`;
document.body.append(d);
const a=d.querySelector('.a'),b=d.querySelector('.b'),ready=()=>{b.disabled=false};
if(get(L,KEY)==='bosildi')ready();
a.onclick=()=>{set(L,KEY,'bosildi');ready();const w=window.Telegram?.WebApp;w?.openTelegramLink?w.openTelegramLink(URL_):window.open(URL_,'_blank')};
b.onclick=()=>{set(L,KEY,'ok');d.close()};
d.addEventListener('cancel',e=>e.preventDefault());
d.addEventListener('close',()=>{if(get(L,KEY)!=='ok'&&b.disabled)d.showModal()});
d.showModal();
})();
