/* Qidiruv oynasi: belgilab so‘rash, rasm, 360°, xarita, YouTube va mavzu materiallari. Hammasi sahifaning o‘zida ochiladi. */
(()=>{
const X=window.AIX,$=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const ic=(p,f)=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={qid:ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),rasm:ic('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/>'),d360:ic('<ellipse cx="12" cy="12" rx="10" ry="4.5"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/>'),xar:ic('<path d="M12 21s7-6.3 7-11.500A7 7 0 0 0 5 9.500C5 14.700 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.400"/>'),yt:ic('<rect x="2.500" y="5" width="19" height="14" rx="4"/><path d="m10 9.200 5 2.800-5 2.800z" fill="currentColor"/>'),mat:ic('<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 11v5M9.500 13.500h5"/>'),bel:ic('<path d="m14 4 6 6-9 9H5v-6z"/><path d="M4 21h16"/>'),ai:ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.500h.01M12 10.500h.01M15 10.500h.01"/>')};
document.head.append(Object.assign(el('style'),{textContent:`
#qs{display:flex;gap:8px;margin:0 0 14px;flex-wrap:wrap}#qs button{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 15px 6px 11px;border-radius:99px;background:#fff;border:2px solid var(--ln);color:var(--ink);font-weight:700;font-size:16px}#qs button:hover{border-color:var(--v)}#qs svg{color:var(--v);flex:none}#qs .n{background:var(--r);color:#fff;border-radius:99px;min-width:24px;padding:1px 7px;font-size:14px;text-align:center}
#sm{position:fixed;z-index:30;display:flex;gap:2px;background:#101a2e;border-radius:14px;padding:5px;box-shadow:0 8px 28px #0006;max-width:calc(100vw - 16px);overflow-x:auto}#sm[hidden]{display:none}#sm button{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;background:none;color:#fff;font-size:13px;font-weight:700;padding:6px 11px;min-height:52px;border-radius:10px}#sm button:hover{background:#ffffff24}
::highlight(belgi){background-color:#ffe066;color:#1a1a1a}
#qd{border:0;padding:0;border-radius:20px;width:min(1180px,96vw);height:min(860px,92vh);max-width:none;max-height:none;background:#fff;color:var(--ink);overflow:hidden}#qd[open]{display:flex;flex-direction:column}#qd::backdrop{background:#0a1220cc}
#qd form{display:flex;gap:8px;margin:0}#qd .hd{display:flex;gap:8px;padding:12px 12px 8px;background:var(--p)}#qd .hd form{flex:1;min-width:0}#qd input,#qd textarea{font:inherit;font-size:18px;color:var(--ink);background:#fff;border:2px solid var(--v);border-radius:12px;padding:9px 14px;width:100%;min-width:0;box-sizing:border-box}#qd .hd button{flex:none;font-weight:700}#qd .x{background:#fff;font-size:24px;line-height:1;width:48px;padding:0}
#qd .tb{display:flex;gap:6px;padding:0 12px 10px;background:var(--p);overflow-x:auto}#qd .tb button{flex:none;display:flex;align-items:center;gap:7px;min-height:44px;padding:5px 15px 5px 11px;border-radius:99px;background:#fff;font-weight:700;font-size:16px}#qd .tb .on{background:var(--v);color:#fff}
#qd .bd{flex:1;min-height:0;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px}#qd .bd>*{flex:none}#qd .fw{flex:1!important;min-height:300px;position:relative;border-radius:14px;overflow:hidden;background:#101a2e}#qd iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#qd .ln{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#qd .ln button,#qd .ln a{display:inline-flex;align-items:center;min-height:44px;padding:5px 14px;border-radius:99px;background:var(--p);color:var(--ink);font-size:16px;font-weight:700;text-decoration:none}#qd .ln b{font-size:19px}
#qd .gr{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr))}#qd .gr>button,#qd .gr>div{padding:0;overflow:hidden;border-radius:14px;background:var(--p);text-align:left;display:flex;flex-direction:column}#qd .gr img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;background:#dde4ee}#qd .gr span{padding:9px 12px 11px;font-size:16px;font-weight:500;line-height:1.3;overflow-wrap:anywhere}#qd .gr small{display:block;opacity:.75;font-size:14px;margin-top:2px}
#qd .big0{flex:1!important;min-height:0;display:flex;align-items:center;justify-content:center;background:#101a2e;border-radius:14px;overflow:hidden}#qd .big0 img,#qd .big0 video{max-width:100%;max-height:100%;object-fit:contain}#qd .m{font-size:18px;padding:16px}#qd .tx{white-space:pre-wrap;font-size:20px;line-height:1.5;background:var(--p);border-radius:14px;padding:20px 24px}
#qd .mt{display:flex;gap:10px;align-items:stretch}#qd .mt>button:first-child{flex:1;min-width:0;display:flex;align-items:center;gap:14px;text-align:left;background:var(--p);font-weight:700;font-size:18px;overflow-wrap:anywhere}#qd .mt small{display:block;font-weight:500;font-size:15px;opacity:.75}#qd .mt svg{flex:none;color:var(--v)}#qd .mt .d{background:#fde4e6;color:#a30d1e;font-weight:700}
#qd .ad{border:2px solid var(--ln);border-radius:16px;padding:16px;display:grid;gap:11px;max-width:720px}#qd .ad h3{margin:0;font-size:21px;color:var(--r)}#qd .ad label{font-weight:700;font-size:16px}#qd .ad label input,#qd .ad label textarea{display:block;margin-top:5px;font-weight:400}#qd .ad .er{color:#a30d1e;font-weight:700}
@media(max-width:760px){#qs{flex-wrap:nowrap;overflow-x:auto;margin-right:-18px;padding-bottom:3px}#qs button{flex:none}#qd{width:100vw;height:100dvh;border-radius:0;margin:0}#qd .hd .pri{padding:8px 12px}#qd .gr{grid-template-columns:1fr 1fr}#qd .gr span{font-size:15px}}`}));

/* ---------- oyna ---------- */
const d=el('dialog');d.id='qd';d.setAttribute('aria-label','Qidiruv');
const TB=[['rasm','Rasm'],['d360','360°'],['xar','Xarita'],['yt','YouTube'],['mat','Materiallar']];
d.innerHTML=`<div class="hd"><form><input type="search" maxlength="120" aria-label="Nimani qidiramiz" placeholder="Joy, shaxs yoki voqea: Ayo Sofiya" enterkeyhint="search"><button class="pri">Topamiz</button></form><button class="x" aria-label="Yopamiz">×</button></div><div class="tb">${TB.map(([k,t])=>`<button data-t="${k}">${IC[k]}${t}</button>`).join('')}</div><div class="bd" aria-live="polite"></div>`;
document.body.append(d);
const inp=d.querySelector('.hd input'),bd=d.querySelector('.bd');let tab='rasm',no=0;
const q=()=>inp.value.trim(),ttl=()=>X.cur?.t||'',mid=()=>X.cur?X.id(X.cur):'';
const msg=t=>{bd.innerHTML='';bd.append(el('p','m',t))};
const api=async(u,o)=>{const r=await fetch(u,o),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.xato||'Internet bilan aloqa bo‘lmadi');return j};
function show(t,s){tab=t;if(s!=null)inp.value=s;if(!d.open)d.showModal();inp.parentNode.parentNode.querySelector('form').style.visibility=t==='mat'?'hidden':'';run()}
function shut(){no++;bd.innerHTML='';d.close()}
d.addEventListener('close',()=>{no++;bd.innerHTML=''});
async function run(){const k=++no,live=()=>k===no;d.querySelectorAll('.tb button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 if(tab==='mat')return mats(live);if(!q()){msg('Yuqoriga joy, shaxs yoki voqea nomini yozamiz.');return}
 msg('Qidiryapmiz...');try{await({rasm,d360,xar,yt}[tab])(live)}catch(e){if(live())msg(e.name==='TypeError'?'Internet bilan aloqa bo‘lmadi. Yana bir marta urinib ko‘ramiz.':e.message)}}
d.querySelector('.tb').onclick=e=>{const b=e.target.closest('[data-t]');if(b)show(b.dataset.t)};
d.querySelector('.hd form').onsubmit=e=>{e.preventDefault();inp.blur();run()};d.querySelector('.x').onclick=shut;d.onclick=e=>{if(e.target===d)shut()};

/* ---------- joy ---------- */
const memo={};const joy=s=>{const m=ttl(),k=s+'|'+m;return memo[k]||=api('/api/joy?'+new URLSearchParams({q:s,m})).catch(e=>{delete memo[k];throw e})};
const wiki=async(h,p)=>(await fetch(`https://${h}/w/api.php?`+new URLSearchParams({format:'json',formatversion:'2',origin:'*',action:'query',...p}))).json();
async function nuqta(o){if(o.ll)return o.ll;let c=null;if(o.wiki)try{const p=(await wiki('en.wikipedia.org',{prop:'coordinates',redirects:'1',titles:o.wiki})).query?.pages?.[0];if(p?.coordinates)c=[p.coordinates[0].lat,p.coordinates[0].lon]}catch{}
 if(!c&&Number.isFinite(o.lat)&&Number.isFinite(o.lon)&&(o.lat||o.lon))c=[o.lat,o.lon];return o.ll=c}
const chips=o=>(o.boshqa||[]).filter(x=>typeof x==='string').slice(0,5);
function row(items){const r=el('div','ln');items.forEach(x=>x&&r.append(x));return r}
const bt=(t,f)=>{const b=el('button','',t);b.onclick=f;return b},lk=(t,u)=>{const a=el('a','',t+' ↗');a.href=u;a.target='_blank';a.rel='noopener';return a};
const frame=(u,a='fullscreen; accelerometer; gyroscope')=>{const w=el('div','fw'),f=el('iframe');f.src=u;f.allow=a;f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title='Ko‘rinish';w.append(f);return w};
const strip=h=>{const t=document.createElement('template');t.innerHTML=h||'';return t.content.textContent.trim()};

async function rasm(live){const s=q(),o=await joy(s);if(!live())return;if(o.ok===false)return msg('Bu so‘zni qidirmaymiz. Darsga oid boshqa nom yozamiz.');
 const j=await wiki('commons.wikimedia.org',{generator:'search',gsrnamespace:'6',gsrlimit:'24',gsrsearch:(o.rasm||s)+' filetype:bitmap',prop:'imageinfo',iiprop:'url|extmetadata|mime',iiurlwidth:'640',iiextmetadatafilter:'Artist|LicenseShortName|ImageDescription'});if(!live())return;
 const P=(j.query?.pages||[]).sort((a,b)=>a.index-b.index).filter(p=>p.imageinfo?.[0]?.thumburl&&/jpe?g|png|webp/.test(p.imageinfo[0].mime)).slice(0,18);
 const G=lk('Google rasmlari','https://www.google.com/search?'+new URLSearchParams({udm:'2',safe:'active',q:s}));
 const grid=()=>{bd.innerHTML='';bd.append(row([el('b','',P.length?s:'Rasm topilmadi'),G,...chips(o).map(c=>bt(c,()=>show('rasm',c)))]));const g=el('div','gr');P.forEach((p,i)=>{const b=el('button');b.innerHTML=`<img src="${esc(p.imageinfo[0].thumburl)}" alt="" loading="lazy"><span>${esc(p.title.replace(/^File:|\.\w+$/g,'').replace(/_/g,' ').slice(0,70))}</span>`;b.onclick=()=>one(i);g.append(b)});bd.append(g)};
 const one=i=>{const p=P[i],f=p.imageinfo[0],m=f.extmetadata||{};bd.innerHTML='';const w=el('div','big0'),im=el('img');im.src=f.thumburl.replace(/\/640px-/,'/1280px-');im.onerror=()=>{im.onerror=null;im.src=f.url};im.alt=p.title;w.append(im);
  bd.append(row([bt('← Hamma rasm',grid),i?bt('Oldingi',()=>one(i-1)):null,i<P.length-1?bt('Keyingi',()=>one(i+1)):null,X.cur?bt('Mavzuga saqlaymiz',()=>save({nom:s,url:f.url.split('?')[0],ct:'image/*'})):null]),w,el('p','',`${strip(m.Artist?.value).slice(0,90)||'Muallif ko‘rsatilmagan'}, ${m.LicenseShortName?.value||''}. Wikimedia Commons`))};
 grid()}

async function d360(live){const s=q(),o=await joy(s);if(!live())return;const c=o.ok===false?null:await nuqta(o);if(!live())return;
 if(!c){msg('Bu so‘z bo‘yicha aniq joy topilmadi. Shahar yoki obida nomini yozamiz.');if(chips(o).length)bd.append(row(chips(o).map(x=>bt(x,()=>show('d360',x)))));return}
 const R=[[0,0],[70,0],[0,70],[-70,0],[0,-70],[160,160],[-160,160],[-160,-160],[160,-160]];let i=0;
 const draw=()=>{const la=c[0]+R[i][0]/111320,lo=c[1]+R[i][1]/(111320*Math.cos(c[0]*Math.PI/180)),p=la.toFixed(6)+','+lo.toFixed(6);bd.innerHTML='';
  bd.append(row([el('b','',o.joy||s),bt('Boshqa nuqtadan ko‘ramiz',()=>{i=(i+1)%R.length;draw()}),bt('Yuqoridan ko‘ramiz',()=>show('xar')),lk('Google Maps’da','https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+p),...chips(o).map(x=>bt(x,()=>show('d360',x)))]),frame('https://maps.google.com/maps?'+new URLSearchParams({layer:'c',cbll:p,cbp:'12,0,,0,0',output:'svembed',hl:'uz'})),el('p','','Barmoq yoki sichqoncha bilan suramiz. Ekran qora chiqsa, bu nuqtada 360° surat yo‘q: boshqa nuqtani bosamiz.'))};draw()}

async function xar(live){const s=q(),o=await joy(s).catch(()=>({}));if(!live())return;const c=await nuqta(o);if(!live())return;let sat=true;
 const draw=()=>{bd.innerHTML='';bd.append(row([el('b','',o.joy||s),bt(sat?'Oddiy xarita':'Sun’iy yo‘ldosh',()=>{sat=!sat;draw()}),bt('360° ko‘ramiz',()=>show('d360')),...chips(o).map(x=>bt(x,()=>show('xar',x)))]),frame('https://maps.google.com/maps?'+new URLSearchParams({q:c?c.join(','):(o.joy||s),z:c?'16':'6',t:sat?'k':'m',hl:'uz',output:'embed'})))};draw()}

/* ---------- YouTube ---------- */
const ytId=u=>/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(u||'')?.[1];
const play=(id,nom,back)=>{bd.innerHTML='';bd.append(row([back?bt('← Hamma video',back):null,el('b','',nom||''),X.cur&&back?bt('Mavzuga saqlaymiz',()=>save({nom:nom||'Video',url:'https://www.youtube.com/watch?v='+id})):null,lk('YouTube’da','https://www.youtube.com/watch?v='+id)]),frame('https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&hl=uz','autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; gyroscope'))};
async function yt(live){const s=q(),i=ytId(s);if(i)return play(i,'',()=>{inp.value=ttl();run()});const j=await api('/api/yt?'+new URLSearchParams({q:s}));if(!live())return;
 const grid=()=>{bd.innerHTML='';const V=j.v||[];bd.append(row([el('b','',V.length?s:'Video topilmadi. Boshqacha yozib ko‘ramiz.')]));const g=el('div','gr');V.forEach(v=>{const b=el('button');b.innerHTML=`<img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><span>${esc(v.nom)}<small>${esc(v.kanal)}</small></span>`;b.onclick=()=>play(v.id,v.nom,grid);g.append(b)});bd.append(g,el('p','','YouTube havolasini yuqoriga tashlasak ham, video shu yerda ochiladi.'))};grid()}

/* ---------- materiallar ---------- */
let L=[],LM='';const kod=()=>get('ustoz-kodi')||'';
const load=async(m,v)=>{const j=await api('/api/material?m='+m+(v?'&v='+Date.now():''));if(m===mid()){L=j.L||[];LM=m;badge()}return j.L||[]};
const J=(method,b)=>api('/api/material',{method,headers:{'content-type':'application/json'},body:JSON.stringify(b)});
function badge(){const b=$('#qs .n');if(b){b.hidden=!L.length;b.textContent=L.length}}
const kind=o=>!o.url?'matn':ytId(o.url)?'yt':/^image\//.test(o.ct)||/\.(jpe?g|png|webp|gif)$/i.test(o.url)?'rasm':/pdf/.test(o.ct)||/\.pdf$/i.test(o.url)?'pdf':/^video\//.test(o.ct)?'video':/^audio\//.test(o.ct)?'audio':o.fayl?'office':'link';
const KN={matn:'Matn',yt:'YouTube video',rasm:'Rasm',pdf:'PDF',video:'Video',audio:'Audio',office:'Taqdimot yoki hujjat',link:'Sayt'};
function view(o){const k=kind(o),b=[bt('← Materiallar',()=>show('mat')),el('b','',o.nom||KN[k])];if(k==='link')return window.open(o.url,'_blank','noopener');no++;
 if(k==='yt'){play(ytId(o.url),o.nom);bd.firstChild.prepend(b[0]);return}bd.innerHTML='';if(o.url)b.push(lk('Alohida ochamiz',o.url));bd.append(row(b));
 if(k==='matn')bd.append(el('div','tx',o.matn));else if(k==='rasm'||k==='video'){const w=el('div','big0'),m=el(k==='rasm'?'img':'video');m.src=o.url;if(k==='video'){m.controls=true;m.playsInline=true}w.append(m);bd.append(w)}else if(k==='audio'){const a=el('audio');a.controls=true;a.src=o.url;a.style.width='100%';bd.append(a)}else bd.append(frame(k==='pdf'?o.url:'https://view.officeapps.live.com/op/embed.aspx?src='+encodeURIComponent(o.url)));
 if(o.matn&&k!=='matn')bd.append(el('p','',o.matn))}
async function mats(live){const m=mid();if(!m)return msg('Avval mavzuni ochamiz.');if(LM!==m)msg('Ochyapmiz...');else list0();try{await load(m,!!kod());if(live())list0()}catch(e){if(live()){LM===m?list0():msg(e.message)}}}
function list0(){bd.innerHTML='';bd.append(row([el('b','',X.cur.t+': materiallar'),bt(kod()?'+ Material qo‘shamiz':'Ustoz uchun: material qo‘shish',()=>form({}))]));if(!L.length)bd.append(el('p','m','Bu mavzuga hali material qo‘shilmagan.'));
 L.forEach(o=>{const k=kind(o),r=el('div','mt'),b=el('button');b.innerHTML=`${k==='yt'||k==='video'?IC.yt:k==='rasm'?IC.rasm:k==='link'?IC.xar:IC.mat}<span>${esc(o.nom||o.matn?.slice(0,60)||o.url)}<small>${KN[k]}</small></span>`;b.onclick=()=>view(o);r.append(b);
  if(kod()){const x=el('button','d','O‘chiramiz');x.onclick=async()=>{if(!x.dataset.s){x.dataset.s=1;x.textContent='Rostdanmi?';setTimeout(()=>{delete x.dataset.s;x.textContent='O‘chiramiz'},4000);return}x.disabled=true;try{await J('DELETE',{kod:kod(),m:LM,id:o.id});L=L.filter(y=>y!==o);badge();list0()}catch(e){x.textContent=e.message}};r.append(x)}bd.append(r)})}
function save(o){show('mat');no++;form(o)}
const js=u=>new Promise((r,j)=>{const s=el('script');s.src=u;s.onload=r;s.onerror=()=>j(Error('Yuklagich ochilmadi'));document.body.append(s)});
function form(o){const m=mid();bd.innerHTML='';const f=el('form','ad');f.style.display='grid';f.innerHTML=`<h3>${esc(X.cur.t)}: yangi material</h3><label>Nomi<input name="nom" maxlength="120" required placeholder="Masalan: Karl haqida video" value="${esc(o.nom||'')}"></label><label>Havola (YouTube, sayt, rasm)<input name="url" inputmode="url" placeholder="https://..." value="${esc(o.url||'')}"></label><label>Yoki fayl (rasm, PDF, taqdimot, video, audio; 50 MB gacha)<input name="f" type="file" accept="image/*,.pdf,.pptx,.ppt,.docx,.doc,.xlsx,.xls,video/mp4,video/webm,audio/*"></label><label>Yoki matn<textarea name="matn" rows="4" maxlength="4000" placeholder="Qo‘shimcha ma’lumot, topshiriq"></textarea></label>${kod()?'':'<label>Ustoz kodi<input name="kod" type="password" required autocomplete="off"></label>'}<p class="er" role="alert"></p><div class="ln"><button class="pri" style="background:var(--v);color:#fff">Saqlaymiz</button><button type="button" class="c">Bekor qilamiz</button></div>`;
 f.querySelector('.c').onclick=()=>show('mat');f.onsubmit=async e=>{e.preventDefault();const E=f.querySelector('.er'),B=f.querySelector('.pri'),v=n=>(f.elements[n]?.value||'').trim(),K=(v('kod')||kod()).toLowerCase(),fl=f.elements.f.files[0];E.textContent='';B.disabled=true;
  try{let b={kod:K,m,nom:v('nom'),url:v('url'),matn:v('matn'),ct:v('url')===o.url?o.ct:''};if(!b.url&&!b.matn&&!fl)throw Error('Havola, fayl yoki matndan bittasini qo‘shamiz.');
   if(fl){if(fl.size>50*1024*1024)throw Error('Fayl 50 MB dan katta. Kichikroq fayl tanlaymiz.');if(!window.VB)await js('blob.js');B.textContent='Yuklanyapti...';let r;try{r=await VB.upload('f/'+m+'/'+fl.name.replace(/[^\w.-]+/g,'_').slice(-80),fl,{access:'public',handleUploadUrl:'/api/material?yukla=1',clientPayload:JSON.stringify({kod:K,m}),contentType:fl.type||undefined,multipart:fl.size>8e6,onUploadProgress:p=>B.textContent='Yuklanyapti '+Math.round(p.percentage)+'%'})}catch{throw Error('Fayl yuklanmadi. Ustoz kodini va fayl turini tekshiramiz.')}b.url=r.url;b.ct=r.contentType;b.fayl=true}
   const n=await J('POST',b);set('ustoz-kodi',K);if(LM!==m)await load(m,1).catch(()=>{});if(!L.some(x=>x.id===n.id))L.push(n);LM=m;badge();d.querySelectorAll('.tb button').forEach(b=>b.classList.toggle('on',b.dataset.t==='mat'));tab='mat';list0()}
  catch(x){E.textContent=x.message;if(/kodi/.test(x.message)&&kod()){set('ustoz-kodi',null);form({nom:v('nom'),url:v('url')});bd.querySelector('.er').textContent=x.message}B.disabled=false;B.textContent='Saqlaymiz'}};bd.append(f);f.elements.nom.focus()}

/* ---------- mavzu ustidagi tugmalar ---------- */
const bar=el('div');bar.id='qs';bar.innerHTML=`<button data-t="ai">${IC.ai}AI’dan so‘raymiz</button><button data-t="d360">${IC.d360}360° va xarita</button><button data-t="rasm">${IC.rasm}Rasm</button><button data-t="yt">${IC.yt}YouTube</button><button data-t="mat">${IC.mat}Materiallar<span class="n" hidden></span></button>`;$('#main').prepend(bar);
bar.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;b.dataset.t==='ai'?window.__ai.open():show(b.dataset.t,ttl())};
const on0=X.on;let was=null;X.on=()=>{on0?.();const m=mid();if(m!==was){was=m;L=[];LM='';badge();hide();if(d.open)shut();if(m)load(m).catch(()=>{})}};

/* ---------- belgilash ---------- */
const sm=el('div');sm.id='sm';sm.hidden=true;const HL=window.CSS?.highlights&&window.Highlight;
sm.innerHTML=(HL?[['bel','Belgilaymiz']]:[]).concat([['ai','AI’dan'],['rasm','Rasm'],['d360','360°'],['xar','Xarita'],['yt','YouTube']]).map(([k,t])=>`<button data-k="${k}">${IC[k]}${t}</button>`).join('');document.body.append(sm);
let sel='';const hide=()=>{sm.hidden=true};
const pick=()=>{const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return hide();const r=s.getRangeAt(0),n=r.commonAncestorContainer,e=n.nodeType===1?n:n.parentElement;const t=s.toString().replace(/\s+/g,' ').trim();if(!e?.closest('#st,#ai .lg')||e.closest('input,textarea')||t.length<2||t.length>600||document.querySelector('dialog[open]'))return hide();
 sel=t;sm.hidden=false;const b=r.getBoundingClientRect(),w=sm.offsetWidth,h=sm.offsetHeight,tch=matchMedia('(pointer:coarse)').matches;let y=tch||b.top<h+74?b.bottom+(tch?16:10):b.top-h-10;y=Math.max(70,Math.min(y,innerHeight-h-90));sm.style.top=y+'px';sm.style.left=Math.max(8,Math.min(b.left+b.width/2-w/2,innerWidth-w-8))+'px';const bl=sm.querySelector('[data-k=bel]');if(bl)bl.hidden=!e.closest('#st')||X.step>3};
let tm;document.addEventListener('selectionchange',()=>{clearTimeout(tm);tm=setTimeout(pick,260)});addEventListener('scroll',()=>{if(!sm.hidden)pick()},{passive:true});
sm.onpointerdown=e=>e.preventDefault();sm.onmousedown=e=>e.preventDefault();
sm.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,t=sel;hide();if(k==='bel')mark(t);getSelection().removeAllRanges();if(k==='ai'){window.__ai.open();const gap=t.split(' ').length>6;window.__ai.answer(gap?`Shu gapni oddiyroq tushuntirib ber: “${t.slice(0,420)}”`:`“${t}” haqida tushuntirib ber`)}else if(k!=='bel')show(k,t.slice(0,120))};
const mk=()=>'belgi-'+mid(),marks=()=>{try{return JSON.parse(get(mk())||'[]')}catch{return[]}};
function mark(t){const M=marks(),i=M.findIndex(x=>x===t||x.includes(t));i>=0?M.splice(i,1):M.push(t);set(mk(),JSON.stringify(M.slice(-80)));paint()}
function paint(){if(!HL)return;const M=mid()&&X.step<=3?marks():[];if(!M.length){CSS.highlights.delete('belgi');return}
 const w=document.createTreeWalker($('#st'),NodeFilter.SHOW_TEXT),P=[];let s='',n;while(n=w.nextNode()){for(let i=0;i<n.length;i++){const c=n.data[i];if(/\s/.test(c)){if(s&&!s.endsWith(' ')){s+=' ';P.push([n,i])}}else{s+=c;P.push([n,i])}}if(n.parentElement.closest('p,h3')&&n===n.parentElement.closest('p,h3').lastChild&&!s.endsWith(' ')){s+=' ';P.push([n,n.length-1])}}
 const H=new Highlight();for(const t of M){let i=-1;while((i=s.indexOf(t,i+1))>=0){const a=P[i],b=P[i+t.length-1],r=new Range();r.setStart(a[0],a[1]);r.setEnd(b[0],b[1]+1);H.add(r)}}CSS.highlights.set('belgi',H)}
let pt;new MutationObserver(()=>{clearTimeout(pt);pt=setTimeout(paint,60)}).observe($('#st'),{childList:true,subtree:true});
window.__qd={show,paint};X.on();
})();
