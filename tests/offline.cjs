'use strict'
const assert=require('node:assert/strict')
const {serve,launch,screen,act,reader,startup,gotoTab,ready,options}=require('./site.cjs')
const {run:install}=require('./install_flow.cjs')
const {order}=require('./circuit_cases.cjs')
async function checkCache(p,url){
  const info=await p.evaluate(async()=>{
    const reg=await navigator.serviceWorker.ready
    const list=(await caches.keys()).filter(n=>n.startsWith('bitbloom-'))
    const c=await caches.open(list[0])
    const files=(await c.keys()).map(req=>req.url)
    const manifest=await (await fetch('./manifest.webmanifest')).json()
    const icons=[]
    for(const {src,sizes} of manifest.icons){
      const img=new Image()
      img.src=src
      await img.decode()
      icons.push([sizes,`${img.naturalWidth}x${img.naturalHeight}`])
    }
    return {scope:reg.scope,files,list,manifest,icons,count:course.length}
  })
  assert.equal(info.scope,url)
  assert.equal(info.count,52)
  assert.equal(info.list.length,1)
  assert.equal(info.files.length,25)
  assert.ok(info.files.every(u=>u.startsWith(url)))
  for(const f of ['index.html','course.js','app.js','manifest.webmanifest','electronics/lessons.js','electronics/models.js','electronics/figures.js','electronics/reader.js','electronics/reader.css','Bitbloom.epub','Bitbloom.html']){
    assert.ok(info.files.includes(url+f),'Missing '+f)
  }
  for(const prop of ['id','start_url','scope'])assert.equal(new URL(info.manifest[prop],url).href,url)
  assert.equal(info.manifest.display,'standalone')
  assert.match(info.manifest.description,/52 lessons/)
  assert.ok(info.manifest.icons.some(x=>x.purpose==='maskable'))
  for(const [size,actual] of info.icons)assert.equal(actual,size)
  return info.list[0]
}
async function cold(browser,engine,profile,host){
  await screen(browser,profile,async(ctx,p)=>{
    const start=Date.now()
    await startup(p,host.url)
    const startupMs=Date.now()-start
    const version=await checkCache(p,host.url)
    await p.locator('#bar [data-do=settings]').click()
    assert.match(await p.locator('#modal').innerText(),/original 18-lesson edition.*52 lessons/)
    await act(p,'close').click()
    await act(p,'search').click()
    await p.locator('#query').fill('Which switch owns X?')
    await p.locator('#results .lessonRow').first().click()
    await reader(p,34)
    await act(p,'pin').click()
    await act(p,'note').click()
    await p.locator('#noteText').fill('Offline test note')
    await act(p,'saveNote:34').click()
    await act(p,'check').click()
    await act(p,'answer:0').click()
    const q=await p.locator('.exercise h2').innerText()
    await p.locator('.feedback.right').waitFor()
    await p.close()
    host.down=true // WebKit's network emulation can abort navigation before its worker runs.
    if(engine==='chromium')await ctx.setOffline(true)
    try{
      p=await ctx.newPage()
      await startup(p,host.url)
      assert.equal(await checkCache(p,host.url),version)
      assert.equal(await p.locator('.hero h1').innerText(),'Which switch owns X?')
      await p.locator('a.mini[href="#cards"]').click()
      await p.locator('.resume a').click()
      assert.equal(await p.locator('.exercise h2').innerText(),q)
      await p.locator('.feedback.right').waitFor()
      await act(p,'advance').click()
      await act(p,'answer:2').click()
      await act(p,'advance').click()
      await act(p,'complete:34').click()
      await reader(p,35)
      await gotoTab(p,'saved')
      assert.equal(await p.locator('.note').innerText(),'Offline test note')
      await p.locator('.savedItem .lessonRow').click()
      await reader(p,34)
      assert.equal(await p.locator('.lessonBadge .eyebrow').innerText().then(x=>x.toLowerCase()),'lesson '+(order.indexOf(34)+1)+' of 52')
      await p.locator('[data-value=hi]').click()
      assert.deepEqual(await p.locator('.eReadings b').allTextContents(),['pMOS','3 V','1'])
      await gotoTab(p,'dict')
      await p.locator('#lookup').fill('MOSFET')
      await p.locator('.definition summary').first().click()
      await act(p,'reviewTerm:140').click()
      await act(p,'flip').click()
      assert.match(await p.locator('.definitionText').innerText(),/insulated gate/)
      await act(p,'rate:1').click()
      await p.locator('.round h1').waitFor()
      await p.close()
      p=await ctx.newPage()
      await p.goto(host.url+'#lesson/46')
      await reader(p,46)
      await ready(p)
      await p.locator('[data-edge]').click()
      assert.equal((await p.locator('.eReadings b').allTextContents())[2],'···0')
      const s=await p.evaluate(()=>state)
      assert.ok(s.completed.includes(34)&&s.pinned.includes(34))
      assert.equal(s.review[140].level,1)
      assert.equal(s.marks['34-1'],1)
      assert.equal(s.notes[34],'Offline test note')
      for(const file of ['Bitbloom.epub','Bitbloom.html']){
        const {ok,bytes}=await p.evaluate(async f=>{const r=await fetch(f);return {ok:r.ok,bytes:(await r.arrayBuffer()).byteLength}},file)
        assert.ok(ok&&bytes>300000)
      }
      console.log(`${profile}: ${version}, first local cache ready in ${startupMs} ms. Closed-page root and deep-link launches with origin down, study state, icons and snapshots passed.`)
    }finally{
      host.down=false
      if(engine==='chromium')await ctx.setOffline(false)
    }
  })
}
async function main(){
  const engine=process.argv[2]||'chromium'
  const host=await serve()
  try{
    if(engine==='chromium'){
      const outcomes=await install(host.url,'Bitbloom',{browserOptions:options(engine)})
      assert.equal(outcomes.length,4)
      console.log('Synthetic install recovery:',outcomes.join(', '))
    }
    await launch(engine,async b=>{
      for(const name of engine==='chromium'?['android','desktop']:['iphone','tablet'])await cold(b,engine,name,host)
    })
  }finally{host.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
