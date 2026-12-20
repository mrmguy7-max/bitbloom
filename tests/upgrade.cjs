'use strict'
const assert = require('node:assert/strict')
const {serve,launch,screen,act,gotoTab,ready,reader,openLesson,startup,frame} = require('./site.cjs')
const {oldSHA} = require('./circuit_cases.cjs')
const title='How attention finds the key'
const heading='Order changes meaning'
const question='You exchange just the two colors in the opening sentences. Why should the answer change?'
const term='Attention'
const definition='A calculation that determines how strongly information from different positions contributes to a new representation.'
const note='The brass key belongs to the blue box. <private test>'
const newerTitle='Which switch owns X?'
const newerHeading='Read the diagram'
const getState=p=>p.evaluate(()=>state)
async function noteAndPin(p,id,value){
  await act(p,'pin').click()
  await act(p,'note').click()
  await p.locator('#noteText').fill(value)
  await act(p,'saveNote:'+id).click()
  await p.locator('#modal').waitFor({state:'hidden'})
}
async function place(p,label){
  await p.getByRole('heading',{name:label,exact:true}).evaluate(el=>window.scrollBy(0,el.getBoundingClientRect().top-190))
  await frame(p)
}
async function visibleMark(p,label){
  const target=p.getByRole('heading',{name:label,exact:true})
  await target.waitFor()
  const y=(await target.boundingBox()).y
  assert.ok(y>135&&y<252,`${label} resumed at y=${y}, expected near 190`)
}
async function attention(p){
  await gotoTab(p,'dict')
  await p.locator('#lookup').fill(term)
  const card=p.locator('.definition').first()
  assert.equal(await card.locator('summary').innerText(),term)
  await card.locator('summary').click()
  assert.equal(await card.locator('p').innerText(),definition)
  await act(p,'reviewTerm:10').click()
  await act(p,'flip').click()
  assert.equal(await p.locator('.definitionText').innerText(),definition)
}
async function seed(p,url,kind){
  await startup(p,url)
  assert.equal(await p.evaluate(()=>course.length),18)
  await p.locator('.hero .primary').click()
  await reader(p,1)
  await act(p,'complete').click()
  await reader(p,2)
  await attention(p)
  await act(p,'rate:0').click()
  await p.locator('.round h1').waitFor()
  await openLesson(p,url,7)
  assert.equal(await p.locator('.reading h1').innerText(),title)
  await noteAndPin(p,7,note)
  await p.locator('.readTop [data-do=settings]').click()
  await act(p,'theme:night').click()
  await act(p,'size:1').click()
  await act(p,'serif:1').click()
  await p.locator('#motion').check()
  await act(p,'close').click()
  await act(p,'check').click()
  assert.equal(await p.locator('.exercise h2').innerText(),question)
  await act(p,'answer:1').click()
  await p.locator('.feedback.right').waitFor()
  if(kind==='deck'){
    await act(p,'advance').click()
    await act(p,'answer:2').click()
    await act(p,'advance').click()
    await p.locator('.round h1').waitFor()
    await attention(p)
  }
  await p.locator('.round a[href="#cards"]').click()
  await openLesson(p,url,7)
  await place(p,heading)
  await gotoTab(p,'learn')
  return getState(p)
}
async function upgrade(p,host,old){
  host.old=old
  await p.evaluate(async()=>{
    const reg=await navigator.serviceWorker.ready
    await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(new Error('No controller change during update')),30000)
      navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(timeout);resolve()},{once:true})
      reg.update().catch(reject)
    })
  })
  await p.reload()
  await ready(p)
  const [n,keys]=await p.evaluate(async()=>[course.length,(await caches.keys()).filter(k=>k.startsWith('bitbloom-'))])
  assert.equal(n,old?18:52)
  assert.equal(keys.length,1)
  assert.equal(keys[0]==='bitbloom-2026-12-17-install-1',old)
}
async function interrupted(p,host){
  // An install that lost a new asset must never replace the working release.
  host.old=false
  host.fail='electronics/figures.js'
  await p.evaluate(async()=>{
    const reg=await navigator.serviceWorker.ready
    await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(new Error('Incomplete installation did not fail')),30000)
      reg.addEventListener('updatefound',()=>{
        const worker=reg.installing
        worker.addEventListener('statechange',()=>{
          if(worker.state==='redundant'){clearTimeout(timeout);resolve()}
          if(worker.state==='activated')reject(new Error('Activated incomplete cache'))
        })
      },{once:true})
      reg.update().catch(reject)
    })
  })
  assert.equal(await p.evaluate(()=>course.length),18)
  host.fail=''
}
async function verify(p,saved,kind,last=7,extended=false){
  const s=await getState(p)
  assert.equal(s.last,last)
  assert.deepEqual(s.prefs,saved.prefs)
  assert.deepEqual(s.completed.filter(i=>i<=18),[1])
  assert.deepEqual(s.pinned.filter(i=>i<=18),[7])
  assert.equal(s.notes[7],note)
  assert.deepEqual(s.review[10],saved.review[10])
  assert.equal(s.marks['7-0'],1)
  assert.deepEqual(s.session,saved.session)
  assert.equal(await p.evaluate(()=>course[6].quiz[0][0]),question)
  assert.deepEqual(await p.evaluate(()=>terms[10]),[term,definition,7])
  if(extended){
    assert.equal(s.notes[34],'Trace X')
    assert.ok(s.pinned.includes(34))
    assert.ok(s.completed.includes(19))
  }
  await gotoTab(p,'learn')
  assert.equal(await p.locator('.hero h1').innerText(),last===7?title:newerTitle)
  await p.locator('.hero .primary').click()
  await reader(p,last)
  assert.equal(await p.locator('.reading h1').innerText(),last===7?title:newerTitle)
  await visibleMark(p,last===7?heading:newerHeading)
  await gotoTab(p,'saved')
  assert.equal(await p.locator('.savedItem').filter({has:p.locator('a[href="#lesson/7"]')}).locator('.note').innerText(),note)
  await gotoTab(p,'cards')
  await p.locator('.resume a').click()
  if(kind==='quiz'){
    assert.equal(await p.locator('.exercise h2').innerText(),question)
    await p.locator('.feedback.right').waitFor()
  }else{
    assert.equal(await p.locator('.flip strong').innerText(),term)
    assert.equal(await p.locator('.definitionText').innerText(),definition)
  }
  await gotoTab(p,'learn')
}
async function backup(p){
  await p.locator('#bar [data-do=settings]').click()
  const [download]=await Promise.all([p.waitForEvent('download'),act(p,'backup').click()])
  const chunks=[]
  for await(const chunk of await download.createReadStream())chunks.push(chunk)
  await act(p,'close').click()
  return Buffer.concat(chunks)
}
async function restore(p,buffer){
  await p.locator('#bar [data-do=settings]').click()
  const [file]=await Promise.all([p.waitForEvent('filechooser'),act(p,'restore').click()])
  await file.setFiles({name:'bitbloom.json',mimeType:'application/json',buffer})
  await act(p,'confirmRestore').click()
  await p.locator('#modal').waitFor({state:'hidden'})
  await frame(p)
}
async function rejectMalformedBackups(p,validBytes){
  const valid=JSON.parse(validBytes);
  const items=[{...valid,notes:['Not a lesson notes object']},{...valid,prefs:'night'}];
  for(const candidate of items){
    await p.locator('#bar [data-do=settings]').click();
    const before=await p.evaluate(()=>[localStorage.getItem(KEY),localStorage.getItem(MORE)]);
    const [file]=await Promise.all([p.waitForEvent('filechooser'),act(p,'restore').click()]);
    await file.setFiles({name:'invalid-bitbloom.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(candidate))});
    await p.getByText('Please choose a valid Bitbloom JSON backup.',{exact:true}).waitFor();
    assert.equal(await act(p,'confirmRestore').count(),0);
    assert.deepEqual(await p.evaluate(()=>[localStorage.getItem(KEY),localStorage.getItem(MORE)]),before);
    await act(p,'close').click();
  }
}
async function newerRoundTrip(p,host){
  // Seed a live new round and a new rating through real controls. The older
  // release cannot interpret their IDs, even after restoring a new backup.
  await gotoTab(p,'dict')
  await p.locator('#lookup').fill('MOSFET')
  await p.locator('.definition summary').first().click()
  await act(p,'reviewTerm:140').click()
  await act(p,'replace').click()
  await act(p,'flip').click()
  await act(p,'rate:1').click()
  await p.locator('.round h1').waitFor()
  await openLesson(p,host.url,34)
  await act(p,'check').click()
  await act(p,'answer:0').click()
  await p.locator('.feedback.right').waitFor()
  const newQuestion=await p.locator('.exercise h2').innerText()
  await gotoTab(p,'learn')
  const expanded=await backup(p)
  await restore(p,expanded)
  await upgrade(p,host,true)
  const older=await getState(p)
  assert.equal(older.last,7)
  assert.equal(older.session,null)
  assert.equal(older.notes[7],note)
  assert.ok(older.review[10]&&!older.review[140])
  assert.equal(older.marks['7-0'],1)
  assert.equal(older.marks['34-0'],undefined)
  await upgrade(p,host,false)
  const again=await getState(p)
  assert.equal(again.notes[34],'Trace X')
  assert.equal(again.last,34)
  assert.equal(again.marks['34-0'],1)
  assert.equal(again.review[140].level,1)
  assert.equal(await p.evaluate(()=>terms[140][0]),'MOSFET')
  await gotoTab(p,'cards')
  await p.locator('.resume a').click()
  assert.equal(await p.locator('.exercise h2').innerText(),newQuestion)
  await p.locator('.feedback.right').waitFor()
}

async function run(browser,engine,kind,profile){
  const host=await serve(true)
  try{
    await screen(browser,profile,async(ctx,p)=>{
      const saved=await seed(p,host.url,kind)
      const original=await p.evaluate(()=>({course,terms}))
      await verify(p,saved,kind)
      const originalBackup=await backup(p)
      if(engine==='chromium'&&kind==='quiz')await interrupted(p,host)
      await upgrade(p,host,false)
      assert.deepEqual(await p.evaluate(()=>terms.slice(0,110)),original.terms)
      assert.deepEqual(await p.evaluate(()=>course.slice(0,18)),original.course)
      await verify(p,saved,kind)
      await openLesson(p,host.url,19)
      await act(p,'toggleDone').click()
      await openLesson(p,host.url,34)
      await noteAndPin(p,34,'Trace X')
      await place(p,newerHeading)
      await gotoTab(p,'learn')
      await verify(p,saved,kind,34,true)
      const newBackup=await backup(p)
      await rejectMalformedBackups(p,newBackup)
      await upgrade(p,host,true)
      await verify(p,saved,kind)
      await upgrade(p,host,false)
      await verify(p,saved,kind,34,true)
      await restore(p,originalBackup)
      await verify(p,saved,kind)
      assert.equal((await getState(p)).notes[34],undefined)
      await restore(p,newBackup)
      await p.reload()
      await ready(p)
      await verify(p,saved,kind,34,true)
      await openLesson(p,host.url,7)
      await visibleMark(p,heading)
      await newerRoundTrip(p,host)
      console.log(`${profile} ${kind}: ${oldSHA.slice(0,8)} → 52 → 18 → 52 → 18 → 52, old and expanded backups, "${heading}", "${term}", "${newerTitle}"`)
    })
  }finally{host.close()}
}
async function main(){
  const engine=process.argv[2]||'chromium'
  await launch(engine,async b=>{
    await run(b,engine,'quiz',engine==='webkit'?'iphone':'android')
    await run(b,engine,'deck','desktop')
  })
}
main().catch(e=>{console.error(e);process.exitCode=1})
