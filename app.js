'use strict';
const $=(s,e=document)=>e.querySelector(s),main=$('#main'),nav=$('#nav');
const SH='https://shamela.ws/book/384/';
const SCH={H:['Hanafi','الحنفية'],M:['Maliki','المالكية'],S:["Shafi'i",'الشافعية'],N:['Hanbali','الحنابلة']};
const T={
 en:{search:'Search the issues',langs:['English','العربية','Both'],menu:'Chapters',conts:'All the issues',book:'The book',about:'About',subs:'Sub-issues',openall:'Open all chapters',closeall:'Close all chapters',fcont:'Find an issue',under:'Part of',subn:'sub-issues',issues:'issues',cmp:'Compared rulings',all:"The book's headings",filter:'Filter headings',dl:'Daleel',dshow:'Show the daleel',dhide:'Hide the daleel',pref:"Al-Zuhayli's preference",onlypref:"Only where he gives a preference",vol:'Vol.',page:'p.',none:'No issue matches those words. Try one word.',pick:'Turn on at least one school at the top to see its view.',nov:'Not listed: no clear statement was found in the passage read.',fail:'This could not be loaded. Check your internet connection and try again.',prev:'Previous chapter',next:'Next chapter',hn:'Each heading opens its page on Shamela.',view:"Al-Zuhayli's view"},
 ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],menu:'الأبواب',conts:'فهرس المسائل',book:'الكتاب',about:'عن الموسوعة',subs:'مسائل فرعية',openall:'فتح جميع الأبواب',closeall:'إغلاق الجميع',fcont:'ابحث عن مسألة',under:'من مسألة',subn:'مسألة فرعية',issues:'مسألة',cmp:'المسائل المقارنة',all:'عناوين الكتاب',filter:'تصفية العناوين',dl:'الدليل',dshow:'إظهار الأدلة',dhide:'إخفاء الأدلة',pref:'ترجيح الزحيلي',onlypref:'المسائل التي رجّح فيها',vol:'ج',page:'ص',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة.',pick:'اختر مذهبًا واحدًا على الأقل من الأعلى.',nov:'لم يُذكر: لم يوقف على نص صريح في الموضع المقروء.',fail:'تعذر التحميل. تحقق من الاتصال ثم حاول مرة أخرى.',prev:'الباب السابق',next:'الباب التالي',hn:'كل عنوان يفتح صفحته في المكتبة الشاملة.',view:'رأي الزحيلي'}};
const IC={tah:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 14a3 3 0 0 0 3 3',sal:'M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10zM9 21v-7a3 3 0 0 1 6 0v7',jan:'M4 21h16M7 21v-9a5 5 0 0 1 10 0v9M10 12h4M10 15h4',zak:'M4 8c0-4 11-4 11 0s-11 4-11 0zM4 8v5c0 4 11 4 11 0V8M9 16v2c0 4 11 4 11 0v-5c0-2-2-3-5-3',saw:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11zM17 4l.8 2.2L20 7l-2.2.8L17 10l-.8-2.2L14 7l2.2-.8z',haj:'M4 7l8-4 8 4v11l-8 3-8-3zM4 7l8 3 8-3M12 10v11M4 11l8 3 8-3',udh:'M7 9a3 3 0 0 1 5-2 3 3 0 0 1 5 2 3 3 0 0 1 0 6H8a3 3 0 0 1-1-6zM9 15v5M16 15v5M17 10l4-1-1 4-2 1',dha:'M3 12c4-6 10-6 14-1l4-4v10l-4-4c-4 5-10 5-14-1zM8 11h.01',aym:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v8-4a1.5 1.5 0 0 1 3 0v5c0 5-3 7-6 7-4 0-5-2-8-7-1-2 1-3 2-2z',buy:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM2 14c1 3 5 3 6 0M16 14c1 3 5 3 6 0',rah:'M8 11a4 4 0 1 1 0 .1zM15 12h7M19 12v4M22 12v3',shk:'M9 11a3 3 0 1 0 0-.1zM3 20c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6',ija:'M12 3a9 9 0 1 0 .1 0zM12 7v5l4 2',gha:'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',waq:'M12 21c0-5 0-8-1-11M11 10C8 6 5 6 3 8c3-1 5 0 8 2M11 10C9 5 11 3 14 3c-2 2-3 4-3 7M11 10c4-3 8-2 9 1-3-2-6-2-9-1M6 21h12',far:'M12 3v6M5 15v-3h14v3M12 9v6M9 3h6M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4z',nik:'M9 9a6 6 0 1 0 .1 0zM15 9a6 6 0 1 1-1 11M12 4l3-2 3 2-3 4z',tal:'M12 21v-7M12 14C12 9 6 10 5 4M12 14c0-5 6-4 7-10M3 6l2-3 3 2M16 5l3-2 2 3',rad:'M12 20C5 15 3 12 3 9a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 3-2 6-9 11z',jin:'M8 20L4 16a3 3 0 0 1 0-4l8-8a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4l-8 8a3 3 0 0 1-4 0zM9 12h.01M12 9h.01M12 15h.01M15 12h.01M12 12h.01',hud:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12h6',jih:'M6 21V3M6 4c5-2 7 3 13 1v9c-6 2-8-3-13-1',qad:'M13 4l6 6M10 7l6 6M11 6l6 6M13 10L4 19M12 21h9',itq:'M9 12a4 4 0 0 1-4 4 4 4 0 0 1 0-8M15 12a4 4 0 0 0 4 4 4 4 0 0 0 0-8M12 4V2M8 5L7 3M16 5l1-2',now:'M12 3a9 9 0 1 0 .1 0zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18'};
const svg=(d,k='ic')=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,icon=i=>svg(IC[i]);
const BK='M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',LS='M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',OUT='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',INF='M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01',DN='M12 3v12M7 10l5 5 5-5M4 20h16';
const IMAM={H:['Abu Hanifah','أبو حنيفة'],M:['Malik','مالك'],S:["al-Shafi'i",'الشافعي'],N:['Ahmad','أحمد']};
const PART=[['Worship','العبادات','tah sal jan saw zak haj aym dha udh'],['Trade and property','المعاملات','buy rah shk ija gha waq'],['Marriage and family','الأحوال الشخصية','nik tal rad far'],['Justice and state','الجنايات والقضاء','jin hud jih qad'],['Today','المعاصرة','now']];
const VOL=[[1,1,'Introduction; purification; prayer times and conditions','المقدمات والطهارة وشروط الصلاة'],[2,764,'Prayer and funerals; fasting begins','الصلاة والجنائز وأول الصيام'],[3,1549,'Fasting, zakah and Hajj','الصيام والزكاة والحج'],[4,2346,'Oaths, food, sacrifice; legal theories','الأيمان والأطعمة والأضحية والنظريات'],[5,3191,'Contracts: sale, hire, partnership','العقود: البيع والإجارة والشركة'],[6,4011,'Guarantee, pledge, ownership','الكفالة والرهن والملكية'],[7,4811,'Economy today; penalties; crimes','الاقتصاد المعاصر والحدود والجنايات'],[8,5659,'Jihad, courts and the state','الجهاد والقضاء ونظام الحكم'],[9,6267,'Marriage and divorce','الزواج والطلاق'],[10,6992,'Children, bequests, waqf, inheritance','الأولاد والوصايا والوقف والميراث']];
let CH=[],M={},HD=null,st={lang:'both',on:'HMSN',d:false};
try{Object.assign(st,JSON.parse(localStorage.getItem('zfiqh')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('zfiqh',JSON.stringify(st))}catch(e){}};
const ar=()=>st.lang==='ar',t=k=>T[ar()?'ar':'en'][k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tw=(en,a)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(a)}</span>`:'');
const one=(en,a)=>ar()?`<span lang="ar">${esc(a)}</span>`:`<span>${esc(en)}</span>`;
const both=k=>tw(T.en[k],T.ar[k]),lab=k=>one(T.en[k],T.ar[k]);
const norm=s=>s.toLowerCase().replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/['’‘`-]/g,'');
const schools=()=>Object.keys(SCH).filter(s=>st.on.includes(s));
const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
const count=c=>c.babs.reduce((a,b)=>a+b.m.length,0);
const refA=r=>`<a class="ref"${ar()?' lang="ar"':''} target="_blank" rel="noopener" href="${SH}${+r[0]}#p${+r[1]}">${svg(OUT,'bk')}<span>${t('vol')} <bdi>${esc(r[2])}</bdi>, ${t('page')} <bdi>${esc(r[3])}</bdi></span><span class="pdf"> · PDF <bdi>${esc(r[4])}</bdi></span></a>`;
const uniq=L=>L.filter((r,i)=>L.findIndex(x=>x[0]===r[0])===i);
const refs=L=>`<div class="refs">${uniq(L).map(refA).join('')}</div>`;

function chrome(){
 const h=document.documentElement;h.lang=ar()?'ar':'en';h.dir=ar()?'rtl':'ltr';document.body.className=st.lang==='both'?'lang2':'lang1';
 $('.brand').innerHTML=ar()?'<span lang="ar">الموسوعة الفقهية</span><small lang="ar">من كتاب الزحيلي</small>':"<span>Fiqh Compendium</span><small>from al-Zuhayli's book</small>";
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(SCH).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar()?v[1]:v[0]}</button>`).join('');
}
function drawNav(cur){
 const C=i=>CH.find(c=>c.id===i),at=x=>x===cur?' aria-current="page"':'';document.body.dataset.page=cur||'home';
 nav.innerHTML=`<a class="ct" href="#contents"${at('contents')}>${svg(LS)}${lab('conts')}</a>`+PART.map(p=>`<h2>${one(p[0],p[1])}</h2>`+p[2].split(' ').map(C).map(c=>`<a href="#c-${c.id}"${at(c.id)}>${icon(c.id)}${one(c.en,c.ar)}<small>${count(c)}</small></a>`).join('')).join('')+
 `<h2>${one('More','المزيد')}</h2><a href="#book"${at('book')}>${svg(BK)}${lab('book')}</a><a href="#about"${at('about')}>${svg(INF)}${lab('about')}</a>`;
 const on=$('[aria-current]',nav);if(on&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,on.offsetTop-nav.clientHeight/2);
}
const banner=(i,en,a,sub)=>`<div class="ban"><span class="med">${i}</span><div><h1>${tw(en,a)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
const duo=o=>st.lang==='both'?`<div class="duo"><p>${esc(o.en)}</p><p lang="ar">${esc(o.ar)}</p></div>`:ar()?`<p lang="ar">${esc(o.ar)}</p>`:`<p>${esc(o.en)}</p>`;
const KIND={H:['Hadith','حديث'],A:['The Companions and early scholars','أثر'],R:['Reasoning','تعليل']};
function kind(k){if(k[0]!=='Q')return `<span class="kd">${one(...KIND[k])}</span>`;const [a,b]=k.slice(1).split(':');return `<a class="kd q" target="_blank" rel="noopener" href="https://quran.com/${+a}/${+b}">${one("Qur'an",'القرآن')} <bdi>${+a}:${+b}</bdi></a>`}
const daleel=(m,s)=>{return m.ev[s].map(e=>`<div class="ev">${kind(e[0])}${st.lang!=='ar'?`<p>${esc(e[1])}</p>`:''}${st.lang!=='en'?`<blockquote lang="ar">${e[0][0]==='Q'?'﴿'+esc(e[2])+'﴾':esc(e[2])}</blockquote>`:''}<div class="src">${refA(e[3])}</div></div>`).join('')};
const opened=new Set();
function cells(m){
 if(m.ops.Z)return `<div class="cells" style="--n:1;--n2:1"><section class="cell Z"><h4>${both('view')}</h4>${duo(m.ops.Z)}${refs(m.ops.Z.refs)}</section></div>`;
 const on=schools();if(!on.length)return `<p class="note" style="padding:12px 16px">${t('pick')}</p>`;
 return `<div class="cells" style="--n:${on.length};--n2:${Math.min(2,on.length)}">`+on.map(s=>{const o=m.ops[s],h=`<h4>${tw(...SCH[s])}</h4>`;
  if(!o)return `<section class="cell ${s}">${h}<p class="none"${ar()?' lang="ar"':''}>${t('nov')}</p></section>`;
  const k=m.id+'-'+s;return `<section class="cell ${s}">${h}${duo(o)}${refs(o.refs)}${m.ev[s]?`<details class="dl" data-k="${k}"${st.d||opened.has(k)?' open':''}><summary>${lab('dl')}</summary><div>${daleel(m,s)}</div></details>`:''}</section>`}).join('')+`</div>`;
}
const pref=m=>m.pref?`<div class="pref"><h4>${both('pref')}</h4>${st.lang!=='ar'?`<p>${esc(m.pref.en)}</p>`:''}${st.lang!=='en'?`<p lang="ar">${esc(m.pref.ar)}</p>`:''}${refs(m.pref.refs)}</div>`:'';
function masala(m){
 const P=m.p&&M[m.p],h='#m-'+m.id;
 return `<article class="mas" id="i-${m.id}">${P?`<p class="und">${t('under')} <a href="#m-${P.id}">${one(P.en,P.ar)}</a></p>`:''}<h3>${st.lang!=='ar'?`<a href="${h}">${esc(m.en)}</a>`:''}${st.lang!=='en'?`<a lang="ar" href="${h}">${esc(m.ar)}</a>`:''}</h3>${cells(m)}${pref(m)}`+
 (m.s?`<div class="subs"><h4>${lab('subs')}</h4>${m.s.map(i=>M[i]).map(x=>`<details data-k="${x.id}"${opened.has(x.id)?' open':''}><summary>${tw(x.en,x.ar)}</summary>${cells(x)}${pref(x)}</details>`).join('')}</div>`:'')+`</article>`;
}
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k&&!(st.d&&e.target.classList.contains('dl')))e.target.open?opened.add(k):opened.delete(k)},true);
const dbtn=()=>`<button class="btn" data-a="daleel" aria-pressed="${st.d}">${st.d?t('dhide'):t('dshow')}</button>`;
function home(){
 drawNav('');const n=Object.keys(M).length;
 main.innerHTML=`<div class="hero"><h1><span lang="ar">الفقه المقارن من كتاب الزحيلي</span>${ar()?'':"<span>The four schools as set out in Wahbah al-Zuhayli's al-Fiqh al-Islami wa Adillatuhu</span>"}</h1>
 <div class="arches">${Object.entries(SCH).map(([k,v])=>`<button class="arch ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}"><i></i><span>${ar()?'':`<strong>${v[0]}</strong>`}${st.lang==='en'?'':`<strong lang="ar">${v[1]}</strong>`}<small${ar()?' lang="ar"':''}>${IMAM[k][ar()?1:0]}</small></span></button>`).join('')}</div>
 <p>${one(`${n} issues, each view linked to its paragraph in the book. Tap an arch to show or hide that school.`,`${n} مسألة، وكل قول محال إلى فقرته في الكتاب. اضغط على المحراب لإظهار المذهب أو إخفائه.`)}</p><div class="ctas"><a class="cta" href="#contents">${svg(LS)}${lab('conts')}</a>${insBtn()}</div><p class="ins" id="ins" role="status"></p></div>
 <div class="lanetip"><span class="med">${svg(BK)}</span><div>${ar()?'':"<p><b>Press and hold any Arabic word</b> to see its meaning in Lane's Lexicon, on any page of this site.</p>"}${st.lang==='en'?'':'<p lang="ar"><b>اضغط مطولًا على أي كلمة عربية</b> لترى معناها في معجم لين، في أي صفحة من الموسوعة.</p>'}</div></div>`+
 PART.map(p=>`<h2>${tw(p[0],p[1])}</h2><div class="home">${p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>`<a href="#c-${c.id}"><span class="med">${icon(c.id)}</span><span class="nm">${tw(c.en,c.ar)}</span></a>`).join('')}</div>`).join('');
 insSay();
}
// Install, and keep everything on the device for use without internet
const SITE='https://zax1972-rgb.github.io/Al-Fiqh-Al-Islamiy/',PWA='serviceWorker' in navigator&&/(^localhost$|\.github\.io$)/.test(location.hostname);
const app=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let ask=null,dl={s:'',n:0,t:1},put=false;
const insBtn=()=>app()&&dl.s==='done'?'':`<button class="cta alt" data-a="install">${svg(DN)}${one('Install to use offline','ثبّت للاستخدام دون إنترنت')}</button>`;
function insSay(){
 const e=$('#ins');if(!e)return;const pc=Math.round(dl.n/dl.t*100);
 const how=app()||put?'':ios?one('To put it on your Home Screen, tap the Share button in Safari, then "Add to Home Screen".','لإضافته إلى الشاشة الرئيسية: اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».'):ask?'':one('If no install box appeared, open your browser menu and choose "Install app" or "Add to Home screen".','إن لم تظهر نافذة التثبيت فافتح قائمة المتصفح واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».');
 e.innerHTML=dl.s==='run'?`<progress max="100" value="${pc}"></progress>${one(`Saving for offline use: ${pc}%. Keep this page open.`,`يجري الحفظ للاستخدام دون إنترنت: ${pc}٪. أبقِ الصفحة مفتوحة.`)} ${how}`:
  dl.s==='fail'?one('Saving stopped before it finished. Check your internet connection, then tap the button again to carry on.','توقف الحفظ قبل أن يكتمل. تحقق من الاتصال ثم اضغط الزر مرة أخرى للمتابعة.'):
  dl.s==='done'?one("Saved on this device. The whole compendium and Lane's Lexicon now work without internet. Links to Shamela still need it.",'حُفظ على هذا الجهاز، فالموسوعة ومعجم لين يعملان دون إنترنت. أما روابط الشاملة فتحتاج إليه.')+(dl.tap?' '+how:''):'';
}
const lexC=async()=>{const n=(await (await fetch('offline.json')).json());return [n,await caches.open(n.cache)]};
async function saved(){try{const [n,c]=await lexC();return (await c.keys()).length>=n.files.length}catch(e){return false}}
async function saveAll(){
 if(dl.s==='run')return;dl.s='run';dl.n=0;insSay();
 try{await navigator.serviceWorker.ready;navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>0);
  const [n,c]=await lexC(),q=n.files.slice();dl.t=q.length;
  await Promise.all([1,2,3,4,5,6].map(async()=>{let f;while(f=q.shift()){if(!await c.match(f)){const r=await fetch(f+'?v='+n.v,{cache:'no-cache'});if(!r.ok)throw Error(f);await c.put(f,r)}dl.n++;insSay()}}));
  dl.s='done';
 }catch(e){dl.s='fail'}
 insSay();
}
async function install(){
 if(!PWA){open(SITE,'_blank','noopener');return}
 dl.tap=true;const a=ask;ask=null;if(a){a.prompt();a.userChoice.then(r=>{put=r.outcome==='accepted';insSay()})}
 if(dl.s!=='done')saveAll();else insSay();
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
addEventListener('appinstalled',()=>{put=true;insSay()});
if(PWA)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(()=>saved()).then(ok=>{if(ok){dl.s='done';if(location.hash.length<2||location.hash==='#home')route(true)}else if(app()&&navigator.onLine)saveAll()}).catch(()=>0));
let cOpen=null,onlyP=false;
function contents(){
 drawNav('contents');if(!cOpen)cOpen=new Set(innerWidth>900?CH.map(c=>c.id):['tah']);
 const n=Object.values(M).filter(m=>!m.p).length;
 main.innerHTML=banner(svg(LS),T.en.conts,T.ar.conts,`${n} ${t('issues')}, ${Object.keys(M).length-n} ${t('subn')}`)+`<div class="bar"><input class="fld" id="cf" type="search" style="flex:1 1 220px;width:auto;min-width:0" placeholder="${t('fcont')}" aria-label="${t('fcont')}"><button class="btn" id="op"></button><button class="btn" id="pf" aria-pressed="${onlyP}">${t('onlypref')}</button></div><div id="cl"></div>`;
 const lb=()=>{$('#op').textContent=cOpen.size===CH.length?t('closeall'):t('openall')};
 const draw=()=>{const w=norm($('#cf').value).split(/\s+/).filter(Boolean),flt=w.length||onlyP,hit=(m,c)=>(!onlyP||m.pref)&&w.every(x=>norm([m.en,m.ar,c.en,c.ar].join(' ')).includes(x)),li=(m,no)=>`<li><a href="#m-${m.id}"><b>${no}</b>${tw(m.en,m.ar)}</a></li>`;
  $('#cl').innerHTML=PART.map(p=>{const h=p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>{let k=0;
   const body=c.babs.map(b=>{const L=b.m.map(i=>M[i]).map(m=>{const no=++k,ss=(m.s||[]).map((i,j)=>[M[i],no+'.'+(j+1)]).filter(x=>hit(x[0],c)||(!onlyP&&hit(m,c)));return hit(m,c)||ss.length?li(m,no)+(ss.length?`<li class="sb"><ul>${ss.map(x=>li(...x)).join('')}</ul></li>`:''):''}).join('');return L?`<h4>${tw(b.en,b.ar)}</h4><ul>${L}</ul>`:''}).join('');
   return body&&`<details class="ch" data-c="${c.id}"${flt||cOpen.has(c.id)?' open':''}><summary>${icon(c.id)}${tw(c.en,c.ar)}</summary>${body}<a class="go" href="#c-${c.id}">${one('Open this chapter','فتح هذا الباب')}</a></details>`}).join('');return h&&`<h2>${tw(p[0],p[1])}</h2><div class="chs">${h}</div>`}).join('')||`<p class="note">${t('none')}</p>`};
 draw();lb();$('#cf').oninput=draw;
 $('#op').onclick=()=>{cOpen=new Set(cOpen.size===CH.length?[]:CH.map(c=>c.id));draw();lb()};
 $('#pf').onclick=e=>{onlyP=!onlyP;e.currentTarget.setAttribute('aria-pressed',onlyP);draw()};
 $('#cl').addEventListener('toggle',e=>{const c=e.target.dataset.c;if(!c||$('#cf').value||onlyP)return;e.target.open?cOpen.add(c):cOpen.delete(c);lb()},true);
}
let tab='cmp';
function chapter(id){
 const c=CH.find(x=>x.id===id);if(!c)return home();drawNav(id);
 const O=PART.flatMap(p=>p[2].split(' ')),ix=O.indexOf(id),go=(i,l,k)=>{const x=CH.find(c=>c.id===O[i]);return x?`<a class="${k}" href="#c-${x.id}"><small>${t(l)}</small>${one(x.en,x.ar)}</a>`:'<span></span>'};
 main.innerHTML=banner(icon(id),c.en,c.ar,`${count(c)} ${t('issues')}`)+`<div class="bar"><div class="seg tabs"><button data-tab="cmp" aria-pressed="${tab==='cmp'}">${t('cmp')}</button><button data-tab="all" aria-pressed="${tab==='all'}">${t('all')}</button></div>${tab==='cmp'?dbtn():''}</div>${tab==='cmp'&&c.babs.length>1?`<div class="chips">${c.babs.map((x,i)=>`<button data-bab="${i}">${one(x.en,x.ar)}</button>`).join('')}</div>`:''}<div id="body"></div><div class="pn">${go(ix-1,'prev','pv')}${go(ix+1,'next','nx')}</div>`;
 const b=$('#body');
 if(tab==='cmp')b.innerHTML=c.babs.map((x,i)=>`<h2 id="bab${i}">${tw(x.en,x.ar)}</h2>`+x.m.map(i=>masala(M[i])).join('')).join('');else headings(c,b);
}
async function headings(c,b){
 b.innerHTML=`<p class="note">${t('hn')}</p><input class="fld" id="hf" lang="ar" type="search" aria-label="${t('filter')}" placeholder="${t('filter')}" style="margin:0 0 16px"><div class="toc wide"></div>`;const bx=$('.toc',b);
 try{HD=HD||await get('headings.json')}catch(e){bx.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 const L=HD.filter(h=>c.rg.some(([a,z])=>h[0]>=a&&h[0]<z));
 const draw=f=>{f=norm(f.trim());const g=L.filter(x=>norm(x[3]).includes(f));bx.innerHTML=`<section><ol>${g.map(x=>`<li><a lang="ar" target="_blank" rel="noopener" class="${/^(الباب|الفصل|المبحث|القسم)/.test(x[3])?'l1':''}" href="${SH}${+x[0]}"><span>${esc(x[3])}</span><small>${esc(x[1])}/${esc(x[2])}</small></a></li>`).join('')}</ol></section>`};
 draw('');$('#hf').oninput=e=>draw(e.target.value);
}
function results(q){
 const w=norm(q).split(/\s+/).filter(Boolean);drawNav('');
 const h=Object.values(M).filter(m=>{const c=CH.find(x=>x.id===m.ch),s=norm([m.en,m.ar,c.en,c.ar,...Object.values(m.ops).flatMap(o=>[o.en,o.ar])].join(' '));return w.every(x=>s.includes(x))});
 const sc=m=>w.filter(x=>norm(m.en+' '+m.ar).includes(x)).length;h.sort((a,b)=>sc(b)-sc(a));
 document.body.dataset.page='search';main.innerHTML=`<h1 class="plain">${h.length} ${t('issues')}</h1><div class="bar">${dbtn()}</div>`+(h.length?h.slice(0,60).map(m=>masala(m)).join(''):`<p class="note">${t('none')}</p>`);
}
function book(){
 drawNav('book');
 main.innerHTML=banner(svg(BK),'Al-Fiqh al-Islami wa Adillatuhu','الفقه الإسلامي وأدلته')+`<div class="note" style="margin-top:18px">${st.lang!=='ar'?"<p>By Dr Wahbah ibn Mustafa al-Zuhayli (d. 1436 AH / 2015), professor at the University of Damascus. Dar al-Fikr, Damascus, 4th revised edition: ten volumes and an index. Tap a volume to open it on al-Maktabah al-Shamilah.</p>":''}${st.lang!=='en'?'<p lang="ar">تأليف أ. د. وهبة بن مصطفى الزحيلي (ت 1436هـ)، أستاذ الفقه الإسلامي وأصوله بجامعة دمشق. دار الفكر، دمشق، الطبعة الرابعة المنقحة، عشرة أجزاء وجزء للفهارس. اضغط على الجزء لفتحه في المكتبة الشاملة.</p>':''}</div><ul class="vols">${VOL.map(v=>`<li><a target="_blank" rel="noopener" href="${SH}${v[1]}"><b>${ar()?'الجزء':'Volume'} ${v[0]}</b>${one(v[2],v[3])}</a></li>`).join('')}</ul>`;
}
function about(){
 drawNav('about');const V=Object.values(M),n=V.length,r=V.reduce((a,m)=>a+Object.values(m.ops).reduce((x,o)=>x+o.refs.length,0),0),p=V.filter(m=>m.pref).length;
 main.innerHTML=banner(svg(INF),'About this compendium','عن هذه الموسوعة')+(st.lang!=='ar'?`<div class="note"><p>It compares ${n} issues and sub-issues, all taken from one book: al-Fiqh al-Islami wa Adillatuhu by Dr Wahbah al-Zuhayli. There are ${r} references, and each opens the paragraph on al-Maktabah al-Shamilah.</p><p>The short summaries in Arabic and English are not al-Zuhayli's words. They were written by an AI, Claude, from the linked paragraphs, and no scholar has checked them. They are study notes, not fatwas. A summary gives the main view and may leave out conditions, so read the page before teaching it, and ask a qualified scholar before acting on it.</p><p>The daleel is what he cites beside a ruling. Being quoted there does not make a hadith strong: his footnotes give its source and often its grade. Where no Daleel button shows, open the page: he often gives the evidence there. His own preference is shown for ${p} issues; he may state it in others too.</p><p>The chapters on penalties and jihad describe classical law as the book records it. "Issues of today" gives his own view, and some of it dates from before later developments.</p><p>Press and hold an Arabic word to open Edward Lane's Arabic-English Lexicon (1863 to 1893). A program matched the words to his entries, so some may open the wrong one, and a short note stands in for names and modern terms. Lane gives every old meaning, so the fiqh sense may come late in an entry or be missing.</p><p>The book itself is under copyright, so only its headings and the verses and narrations he cites appear here. Volume and page numbers follow the Dar al-Fikr edition. The number after "PDF" is the page in the 3,751-page Shamela PDF of the book, the same number printed at the foot of that page. That PDF is not included here.</p></div>`:'')+
 (st.lang!=='en'?`<div class="note" lang="ar"><p>تقارن هذه الموسوعة ${n} مسألة أصلية وفرعية، كلها من كتاب واحد هو «الفقه الإسلامي وأدلته» للدكتور وهبة الزحيلي، وفيها ${r} إحالة تفتح كل منها الفقرة في المكتبة الشاملة.</p><p>الخلاصات العربية والإنجليزية ليست من كلام الزحيلي، بل كتبها الذكاء الاصطناعي (Claude) من الفقرات المحال إليها، ولم يراجعها أحد من أهل العلم. وهي للدراسة لا للفتوى، وقد لا تذكر بعض القيود، فارجع إلى الصفحة قبل التدريس، واسأل أهل العلم قبل العمل.</p><p>والدليل هو ما استشهد به المؤلف بجوار الحكم، وذكره لا يعني صحة الحديث؛ ففي حواشيه تخريجه وكثيرًا ما يذكر درجته. وحيث لا يظهر زر «الدليل» فافتح الصفحة، فكثيرًا ما يذكره هناك. وذُكر ترجيحه في ${p} مسألة، وقد يرجح في غيرها.</p><p>اضغط مطولًا على أي كلمة عربية لفتح معجم إدوارد لين العربي الإنجليزي. وقد طابق برنامجٌ الكلمات بمداخله، فقد يفتح بعضها مدخلًا غير صحيح، وللأسماء والمصطلحات الحديثة شرح قصير من غير المعجم.</p><p>الكتاب محفوظ الحقوق، ولذلك لم يُنقل منه هنا إلا العناوين وما استشهد به من آيات وآثار. وأرقام الأجزاء والصفحات موافقة لطبعة دار الفكر. والرقم بعد «PDF» هو رقم الصفحة في نسخة الشاملة بصيغة PDF (٣٧٥١ صفحة)، وهو المطبوع أسفل الصفحة فيها، وليست تلك النسخة مرفقة هنا.</p></div>`:'');
}
// Visitors: GoatCounter, no cookies and nothing personal. Each browser is counted once, on its first visit to the website
const GC='https://zax1972.goatcounter.com/',VP='/Al-Fiqh-Al-Islamiy/visitor';
let seen=0;
function footer(){const f=$('#foot');if(!f)return;f.hidden=!seen;if(seen)f.innerHTML=`👁️ ${one(`${seen.toLocaleString('en-GB')} unique visitor${seen===1?'':'s'}`,`عدد الزوار: ${seen.toLocaleString('en-GB')}`)}`}
if(/\.github\.io$/.test(location.hostname)){
 const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const first=!get('zfiqh-visited');seen=+get('zfiqh-visitors')||0;footer();
 fetch(GC+'counter/'+encodeURIComponent(VP)+'.json').then(r=>r.json()).then(j=>{
  seen=Math.max(seen,(+String(j.count).replace(/\D/g,'')||0)+(first?1:0),1);set('zfiqh-visitors',seen);footer();
 }).catch(()=>0);
 window.goatcounter={no_onload:true};const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter=GC+'count';
 g.onload=()=>{window.goatcounter.count({path:'/Al-Fiqh-Al-Islamiy/',title:'Fiqh Compendium from al-Zuhayli'});if(first){window.goatcounter.count({path:VP,title:'Al-Fiqh Al-Islamiy: new visitor'});set('zfiqh-visited','1')}};
 document.head.appendChild(g);
}
function route(keep){
 const h=location.hash.slice(1),y=scrollY;nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false');
 if($('#q').value.trim().length>1&&keep)results($('#q').value);
 else if(h.startsWith('m-')&&M[h.slice(2)]){const m=M[h.slice(2)];drawNav(m.ch);const c=CH.find(x=>x.id===m.ch);main.innerHTML=`<div class="bar"><a class="btn" href="#c-${c.id}">${one('All of '+c.en,'جميع '+c.ar)}</a>${dbtn()}</div>`+masala(m)}
 else if(h.startsWith('c-'))chapter(h.slice(2));
 else ({contents,book,about}[h]||home)();
 scrollTo(0,keep?y:0);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){st.lang=d.l;save();chrome();footer();route(true)}
 else if(d.s){st.on=Object.keys(SCH).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');save();chrome();route(true)}
 else if(d.a==='install')install();
 else if(d.a==='daleel'){st.d=!st.d;save();route(true)}
 else if(d.tab){tab=d.tab;route(true)}
 else if(d.bab)$('#bab'+d.bab).scrollIntoView({block:'start'});
 else if(b.id==='menu'){const o=nav.classList.toggle('open');$('#shade').hidden=!o;b.setAttribute('aria-expanded',o)}
});
$('#shade').onclick=()=>{nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#shade').onclick()});
let tm;$('#q').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>route(true),180)};
nav.addEventListener('click',e=>{if(e.target.closest('a')){$('#q').value='';if(e.target.closest('a').getAttribute('href')===location.hash)route()}});
main.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)$('#q').value=''});
addEventListener('hashchange',()=>route());
chrome();
Promise.all([get('chapters.json'),get('issues.json')]).then(([c,m])=>{CH=c;M=Object.fromEntries(m.map(x=>[x.id,x]));route()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});
