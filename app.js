const paths={
 learn:'M3 4Q7 2 12 6Q17 2 21 4V20Q17 18 12 21Q7 18 3 20ZM12 6V21',
 cards:'M4 7L2 18l3 .7M6 3L19 5M9 8H21V21H9ZM15 11v6M12 14h6',
 dict:'M6 3H20V21H6Q2 21 4 17V6Q4 3 6 3M4 19Q4 16 7 16H20M9 7H15M9 11H12',
 saved:'M5 5Q5 3 7 3H17Q19 3 19 5V21L12 16L5 21Z',
 search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10ZM15 15L21 21',
 settings:'M3 6H8M14 6H21M3 18H12M18 18H21M14 6a3 3 0 1 1-6 0a3 3 0 1 1 6 0M18 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 time:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM12 6V12L16 14',
 branch:'M12 22V13Q12 3 22 3Q22 13 12 13M12 17Q1 17 2 7Q12 7 12 17',
 flash:'M14 2L4 14H11L10 22L20 9H13Z',
 lab:'M8 2H16M9 3V9L3 18Q2 21 6 21H18Q22 21 21 18L15 9V3M6 14H18',
 check:'M4 12L10 18L20 6',close:'M5 5L19 19M19 5L5 19',plus:'M5 12H19M12 5V19',minus:'M5 12H19',
 play:'M6 3L21 12L6 21Z',down:'M6 9L12 15L18 9', edit:'M4 15L16 3Q17 2 19 4L20 5Q22 7 20 9L8 21L3 21ZM14 6L18 10',
 star:'M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2',
 download:'M12 3V15M7 10L12 15L17 10M3 15V21H21V15',note:'M4 2H20V16L15 22H4ZM15 22V16H20M8 7H16M8 11H13',
 sprig:'M12 20C2 21 1 10 7 11C1 5 11 0 12 7C15 0 23 6 17 11C23 10 23 20 12 20M14 13a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
 trophy:'M6 3H18V9Q18 15 12 15Q6 15 6 9ZM6 5H2Q2 12 7 11M18 5H22Q22 12 17 11M12 15V20M7 21H17',
 refresh:'M20 8A9 9 0 1 0 20 16M20 3V9H14',heart:'M12 21L4 13C-3 5 7-1 12 6C17-1 27 5 20 13Z'
};
function icon(key,on=false){return '<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[key]+'"/></svg>'}
const logo='<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><g stroke="#153f37" stroke-width="2.5" stroke-linejoin="round"><path d="M23 23Q25 2 40 5Q42 20 23 19M23 20Q7 20 9 8Q24 8 23 20" fill="#95cc6b"/><rect x="4" y="18" width="40" height="26" rx="12" fill="#ffcb79"/><rect x="10" y="23" width="28" height="16" rx="8" fill="#204342"/><path stroke="#b4f7d9" stroke-linecap="round" d="M18 29v4m12-4v4"/></g></svg>';
function stamp(n){
 const parts=[
 '<path fill="#71ba7e" d="M8 58q18-22 43-6l24-7v24H8"/><rect x="29" y="47" rx="4" width="17" height="12" fill="#407268"/><path d="M22 34a20 20 0 1 1 31 0l-7 13H30Z" fill="#ffcb54"/><path d="M30 31l6 5 7-5m-7 5 2 11M12 20l-5-3m57 3 4-4M14 36l-6 3m54-4 6 3" fill="none"/><path d="M26 23q1-6 8-7" stroke-width="4" stroke="#fff5d6"/>',
 '<rect x="14" y="36" width="49" height="24" rx="5" fill="#ad8ade" transform="rotate(-6 40 40)"/><rect x="19" y="43" width="44" height="12" rx="3" fill="#fff9ef" transform="rotate(-6 40 40)"/><path fill="#ff9c71" d="M16 25l48 6-2 14-48-6q-7-11 2-14Z"/><path d="M24 32l37 5" stroke="#fff4d6" stroke-width="7"/><path d="M38 29Q16 30 20 9Q39 9 38 29Q38 7 59 6Q62 26 38 29Z" fill="#68bd87"/><path fill="#fac24f" d="M30 33v15l5-5 5 5V34Z"/>',
 '<path d="M34 16L22 8m18 8L52 7" fill="none"/><path d="M9 21h52q5 0 5 8v25q0 6-6 6H19L7 68l3-15V27q0-6 6-6Z" fill="#fff4d2"/><rect x="17" y="29" width="42" height="23" rx="10" fill="#204b47"/><path stroke="#b6f9bd" d="M29 37v6m18-6v6"/><path fill="#ffbd4c" d="M56 3q2 10 11 11-9 1-11 11-1-10-10-11 9-1 10-11Z"/>',
 '<circle cx="30" cy="40" r="21" fill="#a491e6"/><ellipse cx="30" cy="40" rx="33" ry="9" transform="rotate(-26 30 40)" stroke-width="5" fill="none"/><ellipse cx="30" cy="40" rx="33" ry="9" transform="rotate(-26 30 40)" stroke="#ffd973" stroke-width="2.6" fill="none"/><path stroke="#ddc2fa" d="M14 36q1-7 8-10" fill="none" stroke-width="4"/><path fill="#ffce55" d="M53 4q3 12 14 14-12 2-14 15-2-12-14-15Q50 16 53 4Z"/>'
 ];
 parts.splice(1,0,
  "<rect x=\"6\" y=\"12\" width=\"64\" height=\"50\" rx=\"10\" fill=\"#84c4af\"/><rect x=\"12\" y=\"18\" width=\"52\" height=\"30\" rx=\"5\" fill=\"#163f3d\"/><path d=\"M14 34h10l6-10 9 20 7-10h15\" stroke=\"#beefbb\" fill=\"none\"/><circle cx=\"23\" cy=\"55\" r=\"3\" fill=\"#ffcd6a\"/><path d=\"M44 55h16\"/>",
  "<path d=\"M25 50v18m25-18v13M17 48h42v8H17Z\" fill=\"#ddad7c\"/><path d=\"M21 47V33a17 17 0 1 1 34 0v14Z\" fill=\"#ff8870\"/><path d=\"M30 32q1-7 6-8M38 3v6M12 14l5 6M65 14l-6 6\" stroke-width=\"4\" fill=\"none\"/><path d=\"M5 36h8m50 0h8\"/>",
  "<path d=\"M10 41h14l16 24h22M38 8l5 6m13-8v7m13 3-6 5\" fill=\"none\"/><circle cx=\"47\" cy=\"32\" r=\"15\" fill=\"#ffc957\"/><path d=\"M15 57l34-20 8 13-34 20Z\" fill=\"#9a8bd9\"/><path d=\"M45 36l3-6 5 11\" fill=\"none\"/>",
  "<path d=\"M20 12L64 38 20 64Z\" fill=\"#a48de3\"/><path d=\"M7 25h13M7 50h13m44-12h8M27 27h8m-4-4v8m-4 17h8M7 50v18h61V38\" fill=\"none\"/><rect x=\"27\" y=\"63\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#ffca68\"/>",
  "<path d=\"M9 22h58M9 37h58M9 52h58M22 9v58M37 9v58M52 9v58\"/><rect x=\"15\" y=\"15\" width=\"45\" height=\"45\" rx=\"9\" fill=\"#51af90\"/><rect x=\"24\" y=\"24\" width=\"27\" height=\"27\" rx=\"5\" fill=\"#254846\"/><path d=\"M30 35v6m14-6v6\" stroke=\"#ffeda8\" stroke-width=\"4\"/>",
  "<path d=\"M38 41V26Q40 7 65 8Q65 29 38 30Q12 35 10 15Q33 11 38 30Z\" fill=\"#7dc675\"/><path d=\"M13 41h50l-9 27H22Z\" fill=\"#ff9365\"/><rect x=\"8\" y=\"35\" width=\"60\" height=\"12\" rx=\"5\" fill=\"#fdc467\"/><path d=\"M31 54v4m14-4v4\" stroke-width=\"4\"/>"
 );
 const tint=[0,2,0,1,1,2,0,1,2,3][n];
 return '<span class="stamp u'+tint+'"><svg viewBox="0 0 76 76" width="58" height="58" stroke="#21443e" stroke-width="2.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+parts[n]+'</svg></span>'
}

const qs=(s,r=document)=>r.querySelector(s), main=qs('#main'), modal=qs('#modal');
// These are public lesson IDs (including in #lesson/<id> links), not ranks.
// IDs 1–18 and term slots 0–109 are from the original edition. Never splice
// the storage arrays to change reading order. Edit only the outline below.
const legacyCount=18, legacyTerms=110
for(const entry of circuitLessons){
  const {id,demo,title,intro,sections,recap,quiz,refs,related}=entry
  if(course[id-1]||id<=legacyCount)throw Error('Duplicate lesson '+id)
  course[id-1]={title,intro,sections,recap,quiz,refs:refs.concat('mims').map(name=>labSources[name]),related,experiment:entry}
  labs[id]=[1,demo]
  entry.terms.forEach(([term,definition],slot)=>{
    terms[legacyTerms+2*(id-legacyCount-1)+slot]=[term,definition,id]
  })
}
const outline=[
  ['Where a bit begins',[1,19,20,21,48,22]],
  ['Reading signals',[47,23,24,25,26]],
  ['Motion and light',[27,28,49,29,30]],
  ['From light to a logic level',[31,32,52,33,34]],
  ['Keeping a circuit in control',[35,36,51,37,38]],
  ['How chips remember',[39,40,2,41,42,3]],
  ['Building a light recorder',[50,43,44,45,46]],
  ['Teaching a machine',[4,5,6,7,8,9]],
  ['Inside the assistant',[10,11,12,13,14]],
  ['Limits & possibilities',[15,16,17,18]]
]
const unit=outline.map(row=>row[0]),nums=k=>outline[k][1]
const all=outline.flatMap(row=>row[1]),which=n=>outline.findIndex(row=>row[1].includes(n))
const numberOf=id=>all.indexOf(id)+1
const nextId=id=>all[numberOf(id)]
const previousId=id=>all[numberOf(id)-2]
const revisit={1:34,2:40,3:42,4:46,5:36,6:45,14:45,15:44,16:38}
function relatedReading(n){
  const id=course[n-1].related||revisit[n]
  return id?jump('lesson/'+id,`Lesson ${numberOf(id)} · ${esc(course[id-1].title)}`):''
}
const minutes=n=>Math.ceil(course[n-1].sections.flat().join(' ').split(/\s+/).length/165);
const clip=(n,a,b)=>Math.min(Math.max(a,n),b);
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const btn=(act,name,cl='soft',more='')=>`<button type="button" class="${cl}" data-do="${act}" ${more}>${name}</button>`;
const tool=(act,ic,name,on=false)=>btn(act,icon(ic,on),'ico '+(on?'on':''),`title="${name}" aria-label="${name}"`);
const jump=(to,name,cl='')=>`<a class="${cl}" href="#${to}">${name}</a>`;
const tabs=[['learn','Learn'],['cards','Practice'],['dict','Glossary'],['saved','Saved']];
const KEY='bitbloom.study.v1', portable=!!window.BITBLOOM_FILE;
const base=()=>({version:1,prefs:{theme:'day',size:1,serif:false,still:false},read:{},completed:[],pinned:[],notes:{},last:0,review:{},marks:{},session:null});
let state=base(), canSave=true, route='', current=0, opened=-1, nextScroll=0, dialogAction='', area='all', fromQuiz=null;
function clean(x){
 if(!x||x.version!==1||!Array.isArray(x.completed)||!Array.isArray(x.pinned)||!x.notes||!x.prefs)throw Error('Wrong file');
 const a=base(), p=x.prefs;
 a.prefs={theme:p.theme==='night'?'night':'day',size:[0,1,2,3].includes(p.size)?p.size:1,serif:!!p.serif,still:!!p.still};
 for(const k of ['completed','pinned'])a[k]=all.filter(n=>x[k].includes(n));
 a.last=all.includes(x.last)?x.last:0;
 for(const n of all){
 if(typeof x.notes[n]==='string')a.notes[n]=x.notes[n].slice(0,5000);
 if(Number.isFinite(x.read?.[n]))a.read[n]=clip(x.read[n],0,1);
 }
 for(const id in x.review||{}){
 const m=x.review[id];if(terms[+id] && Number.isInteger(+id) && String(+id)===id && Number.isFinite(m?.due)&&Number.isInteger(m?.level))a.review[id]={due:m.due,level:clip(m.level,0,6)}
 }
 for(const id in x.marks||{})if(/^\d+-[01]$/.test(id)&&all.includes(+id.split('-')[0])&&[0,1].includes(x.marks[id]))a.marks[id]=x.marks[id];
 const s=x.session;
 if(s&&['quiz','deck'].includes(s.type)&&Array.isArray(s.list)&&s.list.length&&s.list.length<=200&&s.list.every(id=>s.type==='deck'?(Number.isInteger(id)&&!!terms[id]):(typeof id==='string'&&/^\d+-[01]$/.test(id)&&all.includes(+id.split('-')[0])))&&Number.isInteger(s.pos)&&s.pos>=0&&s.pos<s.list.length&&Array.isArray(s.answers)&&s.answers.every(v=>Number.isInteger(v)&&v>=0&&v<=2)&&s.answers.length>=s.pos&&s.answers.length<=s.pos+1){
 a.session={type:s.type,pos:s.pos,list:s.list,answers:s.answers,chapter:all.includes(s.chapter)?s.chapter:0,flip:!!s.flip}
 }
 return a
}
// Keep one record in the reader and in exported backups. On disk, give the
// previous release just the IDs it knows, since it rewrites v1 on every open.
// The extra fields can then survive an offline rollback and a later upgrade.
const MORE='bitbloom.study.additions.v1'
let previousLast=0
function partOf(record,extended,fromCard=false){
  const cut=fromCard?legacyTerms:legacyCount+1
  return Object.fromEntries(Object.entries(record).filter(([id])=>(Number(id.split('-')[0])>=cut)===extended))
}
function splitStudy(s,extra){
  const matches=n=>(n>legacyCount)===extra
  const mixed=s.session&&(s.session.chapter>legacyCount||s.session.list.some(i=>
    s.session.type==='deck'?i>=legacyTerms:Number(i.split('-')[0])>legacyCount))
  return {
    version:1,...(extra?{previousLast}:{prefs:s.prefs}),
    last:extra?(matches(s.last)?s.last:0):previousLast,
    read:partOf(s.read,extra),completed:s.completed.filter(matches),pinned:s.pinned.filter(matches),
    notes:partOf(s.notes,extra),review:partOf(s.review,extra,true),marks:partOf(s.marks,extra),
    session:s.session&&Boolean(mixed)===extra?s.session:null
  }
}
function loadStudy(){
  const original=localStorage.getItem(KEY)
  const s=original?clean(JSON.parse(original)):base()
  previousLast=s.last<=legacyCount?s.last:0
  const added=localStorage.getItem(MORE)
  if(!added)return s
  // Keep the readable original available for export even if a later write
  // was damaged. The outer catch disables saves until an explicit restore.
  state=s
  const x=JSON.parse(added)
  const more=clean({...x,prefs:s.prefs})
  for(const field of ['notes','marks','review','read'])Object.assign(s[field],partOf(more[field],true,field==='review'))
  for(const field of ['completed','pinned'])s[field]=[...new Set([...s[field],...more[field].filter(n=>n>legacyCount)])]
  if(more.last>legacyCount&&(!original||x.previousLast===s.last))s.last=more.last
  if(!s.session)s.session=more.session
  return s
}
let storageReadable=false
function save(){
  if(!storageReadable)return
  if(state.last<=legacyCount)previousLast=state.last
  try{
    const before=localStorage.getItem(MORE)
    const added=JSON.stringify(splitStudy(state,true))
    const original=JSON.stringify(splitStudy(state,false))
    if(added!==before)localStorage.setItem(MORE,added)
    try{
      localStorage.setItem(KEY,original)
    }catch(error){
      // A failed quota check on the second write must leave the previous pair intact.
      if(added!==before){
        if(before===null)localStorage.removeItem(MORE)
        else localStorage.setItem(MORE,before)
      }
      throw error
    }
    canSave=true
    qs('#noSave')?.setAttribute('hidden','')
  }catch{canSave=false;qs('#noSave')?.removeAttribute('hidden')}
}
try{state=loadStudy();storageReadable=true;save()}catch{canSave=false}
function theme(){
 const p=state.prefs,r=document.documentElement;
 r.dataset.theme=p.theme;r.dataset.still=p.still;
 r.style.setProperty('--reader',[1,1.125,1.275,1.45][p.size]+'rem');
 r.style.setProperty('--body',p.serif?'Lora,Georgia,serif':'DM,system-ui,sans-serif');
 qs('meta[name="theme-color"]').content=p.theme==='night'?'#112c2b':'#faf9f2'
}
theme();
let msgTimer;
function say(text){let panel=qs('#notice');panel.textContent=text;panel.classList.add('show');clearTimeout(msgTimer);msgTimer=setTimeout(()=>panel.classList.remove('show'),2400)}
function head(){
 let nav=route==='lesson'?'learn':route==='session'?'cards':route;
 qs('#bar').innerHTML=jump('learn',logo+'Bitbloom','brand')+`<nav aria-label="Study">${tabs.map(([k,v])=>`<a href="#${k}" ${nav===k?'aria-current="page"':''}>${icon(k)}${v}</a>`).join('')}</nav><div class="tools">${tool('search','search','Search lessons and terms')}${tool('settings','settings','Settings and offline access')}</div>`;
}
function pop(title,body,id=''){
 dialogAction=id;modal.innerHTML=`<div class="dlgTop"><h2 id="mt">${title}</h2>${tool('close','close','Close')}</div><div class="dlgBody">${body}</div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;document.body.classList.add('locked')
}
modal.addEventListener('close',()=>{if(!modal.open)document.body.classList.remove('locked')});
modal.onclick=e=>{if(e.target===modal&&!e.target.closest('.dlgBody')&&(e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()};
function done(n){return state.completed.includes(n)}
function lessonRow(n){
 let t=course[n-1],r=state.read[n]||0;
 return jump('lesson/'+n,`<span class="num ${done(n)?'completed':''}">${done(n)?icon('check'):numberOf(n)}</span><span class="rowTxt"><b>${t.title}</b><small>${done(n)?'Read':r>.02?'Reading · '+Math.round(r*100)+'%':minutes(n)+' min'}${n===9?' · Optional math':''}${labs[n]?' · Try it':''}</small></span>${state.pinned.includes(n)?icon('saved',true):''}`,'lessonRow')
}
function unitBox(k){
 let arr=nums(k),count=arr.filter(done).length;return `<details class="unit panel" ${opened===k?'open':''}><summary>${stamp(k)}<span class="rowTxt"><small class="eyebrow">Unit ${k+1} · ${arr.length} lessons</small><b>${unit[k]}</b></span><span class="unitCount">${count}/${arr.length}</span>${icon('down')}</summary><div class="unitBody">${arr.map(lessonRow).join('')}</div></details>`
}
function home(){
 let ct=state.completed.length, next=state.last&&!done(state.last)?state.last:all.find(n=>!done(n))||1;
 let fresh=!state.last&&!ct, finished=ct===all.length;
 let t=course[next-1], daily=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)%terms.length;
 const reviewCount=Object.values(state.review).filter(x=>x.due<=Date.now()).length;
 return `<section class="hero">
 <div class="garden" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 420"><g><circle cx="365" cy="232" r="209" fill="#fff1bd" opacity=".65"/><circle cx="365" cy="232" r="168" fill="#ffd487"/>
<g fill="#fffef2"><path d="M42 174Q39 154 85 151C94 108 153 118 153 145C192 141 195 160 188 174Z"/><path d="M470 127Q462 107 500 107C516 64 565 74 574 102C617 97 616 120 609 127Z"/><path d="M72 114h45a24 9 0 0 0-45 0"/></g>
<path d="M30 337Q121 191 243 248Q375 311 517 217Q628 160 732 258V430H33Z" fill="#b4d690"/>
<path d="M41 338Q158 256 264 301Q462 223 570 270Q644 249 750 326V433H40Z" fill="#85bf8b"/>
<path d="M13 410Q199 283 378 333Q459 281 697 327V430H10Z" fill="#bade88"/>
<g transform="translate(148 372) rotate(-83) scale(0.8727272727272727)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#43906d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(164 387) rotate(-54) scale(1.3545454545454545)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#69b882"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(166 375) rotate(-14) scale(0.9)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#227559"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(102 356) rotate(-32) scale(1.0545454545454545)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#78c08d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(125 373) rotate(-76) scale(0.9363636363636364)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#a6cf76"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(524 361) rotate(38) scale(1.209090909090909)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#43906d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(532 363) rotate(11) scale(1.1454545454545455)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#69b882"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(558 375) rotate(62) scale(1.009090909090909)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#227559"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(579 389) rotate(49) scale(1.309090909090909)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#78c08d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(585 395) rotate(15) scale(1.1)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#a6cf76"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(116 370) rotate(22) scale(0.9272727272727272)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#43906d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(219 400) rotate(-69) scale(1.018181818181818)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#69b882"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(240 398) rotate(-27) scale(0.6)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#227559"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(476 400) rotate(46) scale(0.6545454545454545)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#78c08d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(467 410) rotate(80) scale(0.8)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#a6cf76"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g><g transform="translate(583 396) rotate(75) scale(1.1454545454545455)"><path d="M0 0 Q-55 -46 0 -109 Q52 -65 0 0" fill="#43906d"/><path d="M0 0 Q7 -42 0 -87" stroke="#296f54" stroke-width="2" fill="none" opacity=".6"/></g>
<g transform="translate(130 318) rotate(-12) scale(1)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#fff7db"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(176 350) rotate(6) scale(0.55)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#ff8d78"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#ff8d78"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#ff8d78"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#ff8d78"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#ff8d78"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#ff8d78"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(570 312) rotate(13) scale(1.1)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#fff7db"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(511 359) rotate(9) scale(0.72)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#fff7db"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(470 380) rotate(14) scale(0.52)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#ffe182"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#ffe182"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#ffe182"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#ffe182"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#ffe182"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#ffe182"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(229 386) rotate(-20) scale(0.65)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#fff7db"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#fff7db"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(555 365) rotate(-20) scale(0.9)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#ff9485"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#ff9485"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#ff9485"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#ff9485"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#ff9485"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#ff9485"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(98 349) rotate(-6) scale(0.62)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#f6ce59"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#f6ce59"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#f6ce59"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#f6ce59"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#f6ce59"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#f6ce59"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(150 389) rotate(3) scale(0.7)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#fff6dc"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#fff6dc"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#fff6dc"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#fff6dc"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#fff6dc"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#fff6dc"/><circle r="6.7" fill="#f7b535"/></g><g transform="translate(633 349) rotate(10) scale(0.9)"><path d="M0 0 Q8 29 0 60" stroke="#397f5c" stroke-width="3.2" fill="none"/><path d="M4 40Q-18 36 -15 17Q7 22 4 40" fill="#459469"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(0)" fill="#ffe782"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(60)" fill="#ffe782"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(120)" fill="#ffe782"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(180)" fill="#ffe782"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(240)" fill="#ffe782"/><ellipse rx="6" ry="9" cy="-9" transform="rotate(300)" fill="#ffe782"/><circle r="6.7" fill="#f7b535"/></g>
<g transform="translate(112 12) scale(1.02)"><defs>
<linearGradient id="cer" x1=".18" y1=".02" x2=".72" y2=".9"><stop stop-color="#fffef4"/><stop offset=".65" stop-color="#fff9e9"/><stop offset="1" stop-color="#edd9af"/></linearGradient>
<linearGradient id="lens" x2=".13" y2="1"><stop stop-color="#102f37"/><stop offset="1" stop-color="#245358"/></linearGradient>
<linearGradient id="book" x2=".12" y2="1"><stop stop-color="#ffab6e"/><stop offset="1" stop-color="#e46544"/></linearGradient>
<linearGradient id="leaf"><stop stop-color="#cee66e"/><stop offset="1" stop-color="#70c287"/></linearGradient>
</defs>
<g id="bot" stroke="#173e3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<ellipse fill="#327f64" opacity=".36" stroke="none" cx="230" cy="363" rx="142" ry="17"/>
<rect x="158" y="219" width="145" height="133" rx="56" fill="url(#cer)"/>
<path d="M174 249Q221 281 288 246L288 230H170Z" fill="#b0a78a" opacity=".65" stroke="none"/>
<g fill="url(#cer)">
<path d="M160 253C99 246 98 324 144 327Q171 333 171 316Z"/>
<path d="M290 247C349 228 356 311 314 322Q285 329 285 313Z"/>
<rect x="108" y="293" rx="30" width="70" height="77" transform="rotate(-28 143 330)"/>
<rect x="277" y="292" rx="30" width="70" height="77" transform="rotate(28 312 330)"/></g>
<g fill="#84b5a6" stroke-width="3"><ellipse cx="133" cy="335" rx="17" ry="23" transform="rotate(-30 133 335)"/><ellipse cx="322" cy="334" rx="17" ry="23" transform="rotate(30 322 334)"/></g>
<g transform="rotate(-6 224 170)">
<g class="sprout"><path fill="#3f8b61" d="M216 108Q221 64 200 50Q220 50 222 64Q234 35 252 34Q226 52 228 108Z" stroke-width="3"/>
<path fill="url(#leaf)" d="M218 66Q172 80 159 31Q205 21 218 66Z"/>
<path fill="url(#leaf)" d="M226 58Q219 5 289 7Q278 63 226 58Z"/>
<path d="M218 66L184 46M226 58L261 27" fill="none" stroke="#469568" stroke-width="3"/></g>
<rect x="192" y="78" width="60" height="22" rx="10" fill="#fbc255"/>
<rect x="80" y="140" width="290" height="75" rx="23" fill="#ef9457"/>
<path d="M110 122Q124 88 169 87L284 87Q336 89 345 139L349 192Q349 235 303 247Q222 262 141 244Q101 237 99 195Z" fill="url(#cer)"/>
<path d="M121 130Q136 101 170 102H207" fill="none" stroke="white" stroke-width="9"/>
<rect x="121" y="120" width="204" height="111" rx="50" fill="url(#lens)" stroke-width="4"/>
<path d="M137 167Q138 134 172 133L206 133" fill="none" stroke="#487078" stroke-width="6"/>
<g class="eyes" fill="#c8ffdb" stroke="none"><rect x="172" y="150" width="17" height="36" rx="9"/><rect x="257" y="150" width="17" height="36" rx="9"/></g>
<path stroke="#ceffe6" stroke-width="5" fill="none" d="M211 183q12 15 24 0"/>
<g stroke="none" fill="#ffad92"><ellipse cx="156" cy="190" rx="12" ry="6"/><ellipse cx="290" cy="190" rx="12" ry="6"/></g>
<path d="M315 110l6 9m-13-4 6 9" stroke="#ed9c5c" stroke-width="3"/></g>
<g transform="rotate(4 220 316)">
<path fill="#ffefc5" d="M226 290Q198 256 130 257L144 322L225 357L309 322L321 257Q250 251 226 290Z" stroke-width="4"/>
<path d="M141 264Q197 270 226 296Q257 267 312 264" stroke="#d7bfa0" stroke-width="3" fill="none"/>
<path fill="url(#book)" d="M222 295Q169 276 123 266L137 335L221 365H234L315 332L328 265Q276 275 232 295Z"/>
<path d="M219 296L221 362M232 296L234 362" stroke="#ab4836" stroke-width="3"/>
<path fill="#ffe18a" stroke="none" d="M274 293Q275 309 288 309Q274 311 272 323Q271 310 260 310Q273 307 274 293"/>
<path d="M164 297l30 9m-24 1 17 5" stroke="#ffdb9f" stroke-width="4"/>
<path d="M119 284C94 292 104 337 136 329C155 324 151 287 119 284ZM330 279C357 287 348 333 316 326C298 318 300 283 330 279Z" fill="url(#cer)" stroke-width="4"/>
</g></g></g>
<g class="glint" fill="#ffb549" stroke="#d9873c" stroke-width="1.5" stroke-linejoin="round"><path transform="translate(209 72) scale(1.05)" d="M0-18Q3-3 14 0Q3 3 0 18Q-3 3-14 0Q-3-3 0-18Z"/><path transform="translate(505 166) scale(0.96)" d="M0-18Q3-3 14 0Q3 3 0 18Q-3 3-14 0Q-3-3 0-18Z"/><path transform="translate(158 233) scale(0.7)" d="M0-18Q3-3 14 0Q3 3 0 18Q-3 3-14 0Q-3-3 0-18Z"/><path transform="translate(437 51) scale(0.61)" d="M0-18Q3-3 14 0Q3 3 0 18Q-3 3-14 0Q-3-3 0-18Z"/><path transform="translate(121 80) scale(0.47)" d="M0-18Q3-3 14 0Q3 3 0 18Q-3 3-14 0Q-3-3 0-18Z"/></g>
<g class="bee" stroke="#2e4942" stroke-width="3.4" transform="translate(177 190) rotate(-21)"><g fill="#fffdf2"><ellipse rx="8" ry="13" cx="-10" cy="-16" transform="rotate(-21 -10 -16)"/><ellipse rx="7" ry="12" cx="1" cy="-15"/></g><rect x="-20" y="-11" width="40" height="24" rx="12" fill="#ffc759"/><path d="M-7-9Q-12 1-7 12" stroke-width="7" fill="none"/><circle cx="10" cy="0" r="1" fill="#2e4942"/></g><path d="M62 215Q100 236 105 205T86 192Q73 217 146 203" fill="none" stroke="#497f66" stroke-dasharray="4 8" stroke-linecap="round" stroke-width="2"/></g></svg></div>
 <div class="heroCopy"><div class="eyebrow">${icon('branch')}${finished?'Course complete':fresh?'Pocket course':'Pick up where you left off'}</div>
 <h1>${fresh||finished?'How AI works':t.title}</h1>
 <p>${finished?'All '+all.length+' lessons read. Keep growing with a quick review.':fresh?'From electricity and circuits to a language model.':'Lesson '+numberOf(next)+' · '+minutes(next)+' min read'}</p>
 <div class="progress"><div class="track"><i style="width:${ct/all.length*100}%"></i></div><strong>${ct} / ${all.length}</strong></div>
 ${jump(finished?'cards':'lesson/'+next,icon(finished?'cards':'learn')+(finished?'Start a review':fresh?'Start learning':state.last===next?'Continue reading':'Start next lesson'),'primary')}</div></section>
 <div class="layout"><section><div class="sectionHead"><h2>Course map</h2>${btn('expand','Expand all','link')}</div>
 <div class="stack">${unit.map((_,k)=>unitBox(k)).join('')}</div></section>
 <aside><div class="sectionHead"><h2>Study break</h2></div>
 <div class="stack">
 <section class="panel word"><div class="eyebrow">${icon('star',true)} Term of the day</div><h3>${terms[daily][0]}</h3><p>${terms[daily][1]}</p>${jump('lesson/'+terms[daily][2],'Read lesson '+numberOf(terms[daily][2]),'link')}</section>
 ${jump('cards',`<span class="bubble">${icon('cards')}</span><span><b>${state.session?'Continue practice':reviewCount?reviewCount+' cards due':'Quick practice'}</b><small>${state.session?'Resume your saved round':'Flashcards & quizzes'}</small></span>`,'panel mini')}
 ${btn('settings',`<span class="bubble">${icon('download')}</span><span><b>Study offline</b><small data-offline>Offline options & backups</small></span>`,'panel mini')}</div></aside></div>`
}
function learn(n){
 const t=course[n-1], k=which(n);
 state.last=n;opened=k;save();
 return `<article class="reader"><div class="readTop">${jump('learn',icon('learn')+' Course map','link')}<div class="tools">${tool('note','edit','Lesson notes',false)}${tool('pin','saved',state.pinned.includes(n)?'Remove bookmark':'Bookmark lesson',state.pinned.includes(n))}${btn('settings','Aa','ico','aria-label="Reading settings"')}</div></div>
 <div class="readBar" aria-hidden="true"><i id="readmeter"></i></div>
 <div class="reading"><div class="lessonBadge">${stamp(k)}<div><span class="eyebrow">Lesson ${numberOf(n)} of ${all.length}</span><small>${unit[k]} · ${minutes(n)} min${n===9?' · Optional':''}</small></div></div>
 <h1>${t.title}</h1><p class="intro">${t.intro}</p>
 ${t.sections.map(([header,...paras],i)=>`<section><h2>${header}</h2>${paras.map((p,j)=>`<p class="${(n===6||n===7)&&!i&&!j?'quote':''}">${esc(p)}</p>`).join('')}</section>${labs[n]?.[0]===i?'<div id="lab" class="lab panel"></div>':''}`).join('')}
 <section class="recap"><div class="eyebrow">${icon('branch')} Keep this idea</div><p>${esc(t.recap)}</p></section>
 <details class="sources panel"><summary>Sources & further reading ${icon('down')}</summary>${relatedReading(n)}${t.refs.map(([title,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`).join('')}</details>
 <div class="end"><h2>Ready to check yourself?</h2><p>Two questions with explanations. You can come back anytime.</p>
 <div class="buttons">${btn('check',icon('flash')+'Quick quiz','soft')}${btn('complete',icon('check')+(!nextId(n)?'Finish lesson':'Finish & continue'),'primary')}</div></div>
 <div class="flex">${previousId(n)?jump('lesson/'+previousId(n),'Previous lesson','link'):'<span></span>'}${btn('toggleDone',done(n)?'Mark unread':'Mark as read','link')}</div></div></article>`
}
let timer;
function meter(remember=true){
 if(!current||!qs('#readmeter'))return;
 let p=clip(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),0,1);qs('#readmeter').style.width=p*100+'%';
 if(remember){state.read[current]=p;clearTimeout(timer);timer=setTimeout(save,300)}
}
let suppress=false;
window.addEventListener('scroll',()=>{if(!suppress&&!modal.open)meter()},{passive:true});
window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function render(keep=false){
 let y=keep?scrollY:0;
 if(modal.open)modal.close();suppress=true;if(current)save();clearTimeout(timer);
 let [r,num]=location.hash.slice(1).split('/');route=['learn','lesson','cards','dict','saved','session'].includes(r)?r:'learn';
 current=route==='lesson'&&all.includes(+num)?+num:0;if(route==='lesson'&&!current)route='learn';
 if(route==='session'&&!state.session)route='cards';
 let p=state.read[current]||0;head();
 const f={learn:home,lesson:()=>learn(current),dict:dictionary,saved:savedPage,cards:practice,session:sessionPage};
 document.title=(current?course[current-1].title:'How AI works')+' · Bitbloom';
 main.innerHTML='<p class="alert" id="noSave" '+(canSave?'hidden':'')+'>Bitbloom couldn’t save locally. Back up progress in Settings before leaving.</p>'+f[route]();
 if(qs('#lab')){const demo=course[current-1].experiment;if(demo)startCircuit(qs('#lab'),demo);else startLab(current)}
 if(route==='dict')buildTerms('');
 if(route==='learn')statusLabels();
 if(!keep)main.focus({preventScroll:true});
 const restore=()=>{window.scrollTo(0,keep?y:current&&!(p>.98&&done(current))?p*(document.documentElement.scrollHeight-innerHeight):0);meter(false)};
 restore();requestAnimationFrame(()=>{restore();suppress=false})
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.onhashchange=()=>render();
function go(r){if(location.hash==='#'+r)render();else location.hash=r}

function titlePage(h,s){return `<div class="pageTitle"><h1>${h}</h1><p>${s}</p></div>`}
function dictionary(){return `<div class="narrow">${titlePage('Glossary',terms.length+' terms, each paired with its lesson.')}<label class="searchBox">${icon('search')}<input type="search" id="lookup" placeholder="Find a term or meaning" aria-label="Search glossary"></label><div id="defs"></div></div>`}
const fold=x=>String(x).toLowerCase().replace(/[‑–—]/g,'-').trim();
function termRows(q,limit=200){
 return terms.map(([key,text,n],i)=>({key,text,n,i,score:fold(key).startsWith(q)?0:fold(key).includes(q)?1:fold(text).includes(q)?2:3})).filter(t=>t.score<3).sort((a,b)=>a.score-b.score||a.key.localeCompare(b.key,'en')).slice(0,limit).map(({key,text,n,i})=>`<details class="panel definition"><summary>${key}${icon('down')}</summary><p>${text}</p><div class="flex">${jump('lesson/'+n,'Lesson '+numberOf(n),'link')}${btn('reviewTerm:'+i,'Study this card','link')}</div></details>`).join('')
}
function buildTerms(q){qs('#defs').innerHTML=termRows(fold(q))||'<p>No matches. Try a shorter word.</p>'}
function search(){
 pop('Search Bitbloom',`<label class="searchBox">${icon('search')}<input type="search" id="query" placeholder="Try “attention” or “memory”" aria-label="Search course"></label><div id="results"></div>`);
 results('');qs('#query').focus()
}
function results(str){
 let q=fold(str);let matches=all.filter(n=>fold(course[n-1].title).includes(q)||fold([course[n-1].intro,...course[n-1].sections.flat(),course[n-1].experiment?.goal||''].join(' ')).includes(q)||fold(state.notes[n]||'').includes(q));
 let defs=q?termRows(q,15):'';
 qs('#results').innerHTML=(matches.length?'<h3>Lessons</h3>'+matches.map(lessonRow).join(''):'')+(defs?'<h3>Terms</h3>'+defs:'')||'<p>No lessons or terms found.</p>'
}
function savedPage(){
 let saved=all.filter(n=>state.pinned.includes(n)||state.notes[n]?.trim());
 return `<div class="narrow">${titlePage('Saved','Your bookmarked lessons and private notes.')}${saved.length?saved.map(n=>`<section class="panel savedItem">${lessonRow(n)}${state.notes[n]?.trim()?'<p class="note">'+esc(state.notes[n])+'</p>':''}${btn('note:'+n,state.notes[n]?'Edit note':'Add note','link')}</section>`).join(''):`<div class="panel empty"><img src="robot.svg" alt="" width="136"><h2>Keep a good idea</h2><p>Use the bookmark or pencil at the top of any lesson to save it here.</p>${jump('lesson/'+(state.last||1),'Open a lesson','primary')}</div>`}</div>`
}
function note(n){pop('Lesson '+numberOf(n)+' notes',`<p>${course[n-1].title}</p><textarea id="noteText" maxlength="5000" placeholder="What would you like to remember?" aria-label="Your note">${esc(state.notes[n]||'')}</textarea><small>Clear the text and save to remove a note.</small><div class="buttons">${btn('saveNote:'+n,'Save note','primary')}</div>`);qs('#noteText').focus()}
function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const quizOf=id=>{let [n,k]=id.split('-');return course[n-1].quiz[k]};
function pool(whichType){
 const valid=n=>area==='all'||(area==='read'?done(n):area==='pinned'?state.pinned.includes(n):which(n)===Number(area));
 const ids=terms.map((_,i)=>i).filter(i=>valid(terms[i][2]));
 if(whichType==='deck')return ids;
 if(whichType==='due')return ids.filter(i=>state.review[i]?.due<=Date.now());
 return all.filter(valid).flatMap(n=>[n+'-0',n+'-1']).filter(id=>whichType!=='miss'||state.marks[id]===0)
}
const prettyType=s=>s.type==='quiz'?'Quiz':'Flashcards';
function practice(){
 const s=state.session,d=pool('deck').length,due=pool('due').length,q=pool('quiz').length,m=pool('miss').length;
 return `<div class="narrow">${titlePage('Practice','One short round at a time.')}
 ${s?`<div class="panel resume"><div><b>${prettyType(s)} in progress</b><small>${s.pos+1} of ${s.list.length}</small></div>${jump('session','Resume','primary')}</div>`:''}
 <div class="panel setup">
 <label for="scope">Choose what to study</label><select id="scope">${[['all','Entire course'],['read','Completed lessons'],['pinned','Bookmarks'],...unit.map((u,i)=>[String(i),'Unit '+(i+1)+' · '+u])].map(([k,t])=>`<option value="${k}" ${area===k?'selected':''}>${t}</option>`).join('')}</select>
 <div class="stats"><span><b>${d}</b> cards</span><span><b>${q}</b> questions</span><span><b>${due}</b> cards due</span></div>
 ${d||q?`<div class="mode"><div class="bubble">${icon('cards')}</div><div><h2>Flashcards</h2><p>Recall the idea, then flip for the definition. Rate it to plan your next review.</p><div class="buttons">${d?btn('start:deck','Study '+Math.min(10,d)+' cards','primary'):''}${due?btn('start:due','Review due ('+due+')'):''}</div></div></div>
 <div class="mode"><div class="bubble">${icon('flash')}</div><div><h2>Quick quiz</h2><p>Try a scenario and see the reason behind each answer.</p><div class="buttons">${q?btn('start:quiz',Math.min(5,q)+' questions','primary'):''}${m?btn('start:miss','Retry missed ('+m+')'):''}</div></div></div>`:'<p>This set is empty. Choose a unit or the entire course.</p>'}</div>
 <h2 class="gap">Your review plan</h2><p>“Again” makes a card due now. “Got it” brings it back tomorrow, then after 3, 7, 14, 30 and 60 days. A new round prioritizes due and unseen cards.</p></div>`
}
let queued=null;
function begin(type,ids,chapter=0){
 if(!ids.length)return;
 let next={type,list:ids,chapter,pos:0,answers:[],flip:false};
 if(state.session){queued=next;pop('Start a new round?','<p>Your unfinished '+prettyType(state.session).toLowerCase()+' round will close. Ratings and answers already recorded will stay in your history.</p><div class="buttons">'+btn('replace','Start new round','primary')+btn('close','Cancel')+'</div>');return}
 state.session=next;save();go('session')
}
function sessionPage(){
 let s=state.session,id=s.list[s.pos],n=s.type==='quiz'?+id.split('-')[0]:terms[id][2];
 let title=s.type==='quiz'?'Quick quiz':'Flashcards';
 let body='';
 if(s.type==='quiz'){
 let [q,opts,correct,why]=quizOf(id),chosen=s.answers[s.pos];
 body=`<div class="panel exercise"><div class="eyebrow">Lesson ${numberOf(n)}</div><h2>${esc(q)}</h2><div class="answers">${opts.map((opt,i)=>btn('answer:'+i,`<span>${String.fromCharCode(65+i)}</span>${esc(opt)}`,'choice '+(chosen===undefined?'':i===correct?'good':i===chosen?'bad':''),chosen===undefined?'':'disabled')).join('')}</div>
 ${chosen===undefined?'':`<div class="feedback ${chosen===correct?'right':''}" role="status"><b>${chosen===correct?'That’s right!':'Answer '+String.fromCharCode(65+correct)+' · '+esc(opts[correct])}</b><p>${esc(why)}</p></div>${btn('advance',s.pos===s.list.length-1?'See results':'Next question','primary wide')}`}</div>`
 }else{
 let [term,def]=terms[id];
 body=`${btn('flip',`<span class="eyebrow">${icon('branch')} Lesson ${numberOf(n)}</span><strong>${esc(term)}</strong>${s.flip?'<span class="definitionText">'+esc(def)+'</span>':''}<span class="tap">${icon('refresh')}${s.flip?'Show term only':'Tap to reveal'}</span>`,'panel flip '+(s.flip?'revealed':''))}
 ${s.flip?'<div class="buttons ratings">'+btn('rate:0','Again')+btn('rate:1','Got it','primary')+'</div>':'<p class="muted center">Try explaining the term in your own words.</p>'}`
 }
 return `<div class="round narrow"><div class="flex"><h2>${title}</h2>${jump('cards','Save & exit','link')}</div><div class="progress"><div class="track"><i style="width:${100*(s.pos+1)/s.list.length}%"></i></div><strong>${s.pos+1} / ${s.list.length}</strong></div>${body}</div>`
}
let lastRound=null;
function step(){
 let s=state.session;
 if(s.pos+1<s.list.length){s.pos++;s.flip=false;save();render();return}
 const isQ=s.type==='quiz';
 let misses=s.list.filter((id,i)=>isQ?s.answers[i]!==quizOf(id)[2]:s.answers[i]===0);
 lastRound={type:s.type,list:misses,chapter:s.chapter};
 state.session=null;save();
 main.innerHTML=`<div class="narrow round"><div class="panel empty"><img src="robot.svg" alt="" width="159"><h1>Round complete!</h1><p>${s.list.length-misses.length} of ${s.list.length} ${isQ?'correct':'recalled'}${misses.length?' · '+misses.length+' to revisit':''}</p>
 <div class="buttons">${misses.length?btn('retry','Try these again','primary'):''}
 ${s.chapter?btn('complete:'+s.chapter,!nextId(s.chapter)?'Finish lesson':'Finish & continue','primary'):jump('cards','More practice','soft')}
 ${jump(s.chapter?'lesson/'+s.chapter:'learn',s.chapter?'Return to lesson':'Course map','link')}</div></div>
 ${misses.map(id=>`<div class="panel explain"><h3>${esc(isQ?quizOf(id)[0]:terms[id][0])}</h3><p>${esc(isQ?quizOf(id)[3]:terms[id][1])}</p>${jump('lesson/'+(isQ?id.split('-')[0]:terms[id][2]),'Read lesson','link')}</div>`).join('')}</div>`;
 window.scrollTo(0,0);main.focus({preventScroll:true})
}

let offline=portable?'Offline file · ready to read':'Checking offline access…',pending=null;
const standaloneMode = matchMedia('(display-mode: standalone)');
const isStandalone = () => standaloneMode.matches || navigator.standalone === true;
  // The browser can consume the prompt or signal acceptance before the Android install completes.
  // Only a standalone launch proves this window is running as the app.
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installInstructions = appleMobile
    ? 'Open in Safari, tap Share, then Add to Home Screen. If shown, leave Open as Web App enabled.'
    : 'In Chrome, open ⋮ and choose Install app or Add to Home screen if available. On desktop, also check for an install icon in the address bar.';
  let installPrompt = null, installMessage = '';
  let installAttempt = 0;
  const paintInstall = () => {
    const button = qs('[data-do=install]', modal), note = qs('#bitbloom-install-note', modal);
    if (!button || !note) return;
    const standalone = isStandalone();
    button.hidden = standalone;
    button.textContent = installPrompt ? 'Install Bitbloom' : 'How to install';
    note.textContent = standalone ? 'Running as the Bitbloom app.' : installMessage;
    note.hidden = !note.textContent;
  };
  function installAccepted() {
    installMessage = 'Install requested. Check for Bitbloom on your home screen or in your apps. If it isn’t there, you can try again. ' + installInstructions;
    paintInstall();
  }
  async function install() {
    if (isStandalone()) return;
    const event = installPrompt;
    if (!event) {
      installMessage = installInstructions;
      paintInstall();
      return;
    }
    installPrompt = null;
    const attempt = ++installAttempt;
    installMessage = installInstructions;
    // Keep the help available even if the browser never reports a choice.
    paintInstall();
    try {
      const result = await event.prompt();
      const choice = result?.outcome ? result : await event.userChoice;
      if (attempt !== installAttempt) return;
      if (choice?.outcome === 'accepted') installAccepted();
      else {
        installMessage = 'Install not confirmed. ' + installInstructions;
        paintInstall();
      }
    } catch {
      if (attempt !== installAttempt) return;
      installMessage = 'Install prompt unavailable. ' + installInstructions;
      paintInstall();
    }
  }
  if (!portable) {
    window.addEventListener('beforeinstallprompt', event => {
    if (isStandalone()) return;
    event.preventDefault();
    installPrompt = event;
    paintInstall();
  });
    window.addEventListener('appinstalled', () => {
    // On Android WebAPK, this can mean the user accepted the dialog, not that the app exists yet.
    ++installAttempt;
    installPrompt = null;
    installAccepted();
  });
    standaloneMode.addEventListener?.('change', paintInstall);
  }

function statusLabels(){document.querySelectorAll('[data-offline]').forEach(el=>el.textContent=offline)}
function offlineText(t){offline=t;statusLabels()}
function settings(){
 let p=state.prefs;
 pop('Settings',`<section class="options"><h3>Appearance</h3>
 <div class="toggle">${['day','night'].map(x=>btn('theme:'+x,x==='day'?'Daylight':'Moonlight',p.theme===x?'pick':'','aria-pressed="'+(p.theme===x)+'"')).join('')}</div>
 <div class="flex"><b>Text size</b><div class="tools">${btn('size:-1',icon('minus'),'ico','aria-label="Smaller text" '+(!p.size?'disabled':''))}<span>${[16,18,20,23][p.size]}</span>${btn('size:1',icon('plus'),'ico','aria-label="Larger text" '+(p.size===3?'disabled':''))}</div></div>
 <div class="toggle">${btn('serif:0','Sans serif',p.serif?'':'pick','aria-pressed="'+!p.serif+'"')}${btn('serif:1','Serif',p.serif?'pick':'','style="font-family:Lora,Georgia" aria-pressed="'+p.serif+'"')}</div>
 <p class="sample">A bit can be a flag across a river.</p>
 <label class="flex">Reduce motion<input type="checkbox" id="motion" ${p.still?'checked':''}></label></section>
 <section class="options"><h3>Study offline</h3><strong data-offline>${offline}</strong>
 ${portable?'<p>This file contains the course. Open it in a browser that allows scripts and storage. Book links and external sources need internet access.</p>':`<p>Install Bitbloom to add it to your device. The full course works offline in this browser after the first download, even without installing.</p>
 <p>Open the installed app once online. Check this panel, then try airplane mode before relying on it. External sources require internet access.</p>
 ${btn('install','How to install','primary','aria-describedby="bitbloom-install-note"')}
 <p id="bitbloom-install-note" role="status" hidden></p>
 <p>The downloads below are the original 18-lesson edition. Use this installed site for all ${all.length} lessons and the new interactive circuits.</p><div class="buttons"><a class="soft" download="Bitbloom.epub" href="Bitbloom.epub">${icon('download')}Ebook</a><a class="soft" download="Bitbloom.html" href="Bitbloom.html">${icon('download')}Offline HTML</a></div>`}</section>
 <section class="options"><h3>Progress & notes</h3><p>${canSave?'Saved in this browser only. Changing browsers, installing a separate copy or clearing site data can leave your progress behind.':'Storage is unavailable. Make a backup before leaving.'} A backup carries your notes and study records. Restore it in this web edition to keep all ${all.length} lessons.</p>
 <div class="buttons">${btn('backup','Save backup') }${btn('restore','Restore backup')}</div><input hidden id="file" type="file" accept=".json,application/json"><p id="fileError" role="alert"></p></section>
 <details class="options"><summary>About Bitbloom ${icon('down')}</summary><p>A pocket edition of How AI works, prepared in December 2026. Each lesson includes source links. The electronics topics draw on Forrest M. Mims III’s <cite>Getting Started in Electronics</cite>. All explanations, activities and diagrams here are original. Experiments use small teaching examples, never measurements of Astra. All study features run on your device.</p><p>Typeset in Fraunces, DM Sans and Lora. Open Font License notices are included with the app.</p></details>`,'settings');
 paintInstall()
}
function backup(){
 let b=URL.createObjectURL(new Blob([JSON.stringify({...state,previousLast},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=b;a.download='Bitbloom-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(b),30000)
}
document.addEventListener('input',e=>{let t=e.target;if(t.id==='lookup')buildTerms(t.value);if(t.id==='query')results(t.value)});
document.addEventListener('change',async e=>{
 let t=e.target;if(t.id==='scope'){area=t.value;render(true);qs('#scope').focus({preventScroll:true})}
 if(t.id==='motion'){state.prefs.still=t.checked;save();theme()}
 if(t.id==='file'&&t.files[0]){
 try{if(t.files[0].size>2000000)throw Error();
 const backupData=JSON.parse(await t.files[0].text());
 const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
 if(!isRecord(backupData)||!isRecord(backupData.notes)||!isRecord(backupData.prefs))throw Error('Invalid backup fields');
 pending=clean(backupData);
 pending.previousLast=Number.isInteger(backupData.previousLast)&&backupData.previousLast>0&&backupData.previousLast<=legacyCount?backupData.previousLast:0;
 pop('Replace progress?',`<p>This backup contains <b>${pending.completed.length} completed lessons</b>, ${Object.values(pending.notes).filter(Boolean).length} notes and ${Object.keys(pending.review).length} rated cards.</p><p>Restoring replaces your current progress, round, notes, bookmarks and settings on this device.</p><div class="buttons">${btn('confirmRestore','Restore this backup','primary')}${btn('close','Cancel')}</div>`)
 }catch{pending=null;qs('#fileError').textContent='Please choose a valid Bitbloom JSON backup.';t.value=''}
 }
});
document.addEventListener('click',e=>{
 let a=e.target.closest('a');
 if(a?.hash&&a.getAttribute('href')?.startsWith('#')){
 if(modal.open)modal.close();
 if(a.hash===location.hash){e.preventDefault();if(route==='lesson'){window.scrollTo(0,0)}else render()}
 }
 let el=e.target.closest('[data-do]');if(!el||el.disabled)return;
 let [key,arg]=el.dataset.do.split(':'),i=+arg,p=state.prefs,s=state.session;
 switch(key){
 case 'search':search();break;
 case 'settings':settings();break;
 case 'close':modal.close();break;
 case 'expand':{let expand=el.textContent==='Expand all';document.querySelectorAll('.unit').forEach(d=>d.open=expand);el.textContent=expand?'Collapse all':'Expand all';break}
 case 'pin':{
 let n=current;state.pinned=state.pinned.includes(n)?state.pinned.filter(x=>x!==n):[...state.pinned,n];let has=state.pinned.includes(n);
 el.classList.toggle('on',has);el.innerHTML=icon('saved',has);el.setAttribute('aria-label',el.title=has?'Remove bookmark':'Bookmark lesson');say(has?'Lesson saved':'Bookmark removed');save();break}
 case 'note':note(i||current);break;
 case 'saveNote':{
 let v=qs('#noteText').value.trim();if(v)state.notes[i]=v;else delete state.notes[i];save();modal.close();if(route==='saved')render(true);say(v?'Note saved':'Note cleared');break}
 case 'complete':{
 let n=i||current;if(!done(n))state.completed.push(n);state.read[n]=0;state.last=n;save();
 let finish=state.completed.length===all.length;go(finish||!nextId(n)?'learn':'lesson/'+nextId(n));say(finish?'All '+all.length+' lessons complete!':'Lesson '+numberOf(n)+' complete');break}
 case 'toggleDone':{
 if(done(current))state.completed=state.completed.filter(v=>current!==v);else state.completed.push(current);
 el.textContent=done(current)?'Mark unread':'Mark as read';save();say(done(current)?'Lesson complete':'Marked unread');break}
 case 'check':begin('quiz',[current+'-0',current+'-1'],current);break;
 case 'start':{
 let ids=shuffle(pool(arg));
 if(arg==='deck')ids.sort((a,b)=>(state.review[a]?.due||Date.now())-(state.review[b]?.due||Date.now()));
 begin(['miss','quiz'].includes(arg)?'quiz':'deck',ids.slice(0,arg==='deck'?10:arg==='quiz'?5:ids.length));break}
 case 'reviewTerm':modal.close();begin('deck',[i]);break;
 case 'replace':state.session=queued;queued=null;save();go('session');break;
 case 'retry':if(lastRound)begin(lastRound.type,lastRound.list,lastRound.chapter);break;
 case 'answer':{
 if(!s||s.answers.length>s.pos)return;
 let id=s.list[s.pos];s.answers.push(i);state.marks[id]=Number(quizOf(id)[2]===i);save();render(true);
 requestAnimationFrame(()=>{qs('.feedback')?.scrollIntoView({block:'nearest'});qs('[data-do=advance]')?.focus()});break}
 case 'advance':if(s&&s.answers.length>s.pos)step();break;
 case 'flip':s.flip=!s.flip;save();render(true);qs('.flip').focus({preventScroll:true});break;
 case 'rate':{
 let id=s.list[s.pos],level=i?Math.min(6,(state.review[id]?.level||0)+1):0;
 state.review[id]={level,due:Date.now()+[0,1,3,7,14,30,60][level]*86400000};
 s.answers.push(i);step();break}
 case 'theme':case 'size':case 'serif':{
 let y=modal.scrollTop;
 if(key==='theme')p.theme=arg;if(key==='size')p.size=clip(p.size+i,0,3);if(key==='serif')p.serif=!!i;
 theme();save();settings();modal.scrollTop=y;qs('[data-do="'+el.dataset.do+'"]',modal)?.focus({preventScroll:true});break}
 case 'backup':backup();break;
 case 'restore':qs('#file').click();break;
 case 'confirmRestore':if(pending){previousLast=pending.previousLast;delete pending.previousLast;storageReadable=true;state=pending;pending=null;save();theme();area='all';modal.close();go('learn');say('Backup restored')}break;
 case 'install':install();break;
 }
});
render();
async function offlineSetup(){
 if(portable)return;
 if(!('serviceWorker' in navigator)||location.protocol==='file:'){offlineText('Use the ebook or offline HTML');return}
 try{
 let reg=await navigator.serviceWorker.register('./sw.js',{scope:'./'});
 let ready=await Promise.race([navigator.serviceWorker.ready,new Promise(resolve=>setTimeout(()=>resolve(null),20000))]);
 if(!ready||!ready.active||!reg.scope.endsWith(new URL('./',location.href).pathname))throw Error();
 const response=await new Promise(resolve=>{let c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);ready.active.postMessage('check',[c.port2]);setTimeout(()=>resolve(false),3200)});
 if(!response)throw Error();offlineText('Ready for offline reading')
 }catch{offlineText('Use the ebook or offline HTML')}
}
offlineSetup();
