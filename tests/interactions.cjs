'use strict'
const assert = require('node:assert/strict')
const {serve,launch,screen,act,startup,noOverflow,openLesson} = require('./site.cjs')
const {cases,order} = require('./circuit_cases.cjs')
const buttons = (page,name,value)=>page.locator(`[data-set="${name}"][data-value="${value}"]`)
const slider = (page,name)=>page.locator(`[data-slider="${name}"]`)
const dirButton=(page,name,by)=>page.locator(`[data-field="${name}"][data-by="${by}"]`)
const labels=p=>p.locator('.eReadings b').allTextContents()
async function diagram(p,where){
  const issue=await p.evaluate(()=>{
    const svg=document.querySelector('.eArt svg')
    const out=[]
    if(!svg.getAttribute('aria-label')||!svg.getAttribute('aria-label').includes(document.querySelector('.eStatus').lastChild.textContent))out.push('description')
    for(const n of svg.querySelectorAll('text')){
      const {x,y,width,height}=n.getBBox()
      if(x< -1||y< -1||x+width>321||y+height>191)out.push(n.textContent)
    }
    for(const el of document.querySelectorAll('.circuit :is(button,summary,input)')){
      // Measure the layout target independent of Bitbloom’s temporary pressed transform.
      const r={height:el.offsetHeight,width:el.offsetWidth}
      if(r.height<43.9||r.width<43.9)out.push(`${el.textContent} ${r.width}×${r.height}`)
    }
    return out
  })
  assert.deepEqual(issue,[],`${where} outside diagram or small targets ${issue}`)
  await noOverflow(p,where)
}

async function exercise(p,entry,mode){
  const {id,key,modelspec,hint}=entry
  const use=async el=>{
    if(mode==='keys')await el.press('Enter')
    else if(mode==='touch')await el.tap()
    else await el.click()
  }
  const cycle=async()=>{
    await use(p.locator('[data-reset]'))
    assert.equal(await p.locator('.eFoot details').getAttribute('open'),null)
    assert.equal(await p.locator('.eStatus.met').count(),0)
  }
  const defaultMeters=await labels(p)
  await diagram(p,key+' default')
  assert.equal(await p.locator('.eStatus.met').count(),0)
  await use(p.locator('.eFoot summary'))
  assert.equal(await p.locator('.eFoot details p').innerText(),hint)
  await use(p.locator('.eFoot summary'))
  let interactions=2
  for(const [name,spec] of Object.entries(modelspec.controls)){
    if(spec.items){
      const field=p.locator('fieldset').filter({has:p.locator(`[data-set="${name}"]`)})
      const initial=await field.boundingBox()
      for(const value of Object.keys(spec.items)){
        const choice=buttons(p,name,value)
        await use(choice)
        assert.equal(await choice.getAttribute('aria-pressed'),'true')
        assert.equal(await field.locator('[aria-pressed=true]').count(),1)
        assert.equal((await field.boundingBox()).height,initial.height,`${key} ${name} changed control height`)
        await diagram(p,`${key} ${name}=${value}`)
        interactions++
      }
    }else{
      const control=slider(p,name)
      const down=dirButton(p,name,-1),up=dirButton(p,name,1)
      const read=async value=>{
        assert.equal(+(await control.inputValue()),value,`${key} ${name}`)
        assert.equal(await control.getAttribute('aria-valuetext'),await p.locator('#val-'+name).innerText())
      }
      if(mode==='touch')await control.tap()
      await control.press('Home')
      await read(spec.min)
      assert.equal(await down.getAttribute('aria-disabled'),'true')
      await down.press('Enter')
      await read(spec.min)
      await use(up)
      await read(+(spec.min+spec.step).toFixed(6))
      await control.press('End')
      await read(spec.max)
      await diagram(p,`${key} ${name}=max`)
      assert.equal(await up.getAttribute('aria-disabled'),'true')
      await up.press('Enter')
      await read(spec.max)
      await use(down)
      await read(+(spec.max-spec.step).toFixed(6))
      await control.press('ArrowRight')
      await read(spec.max)
      interactions+=7
    }
  }
  if(modelspec.actions){
    await use(p.locator('[data-edge]'))
    interactions++
  }
  await use(p.locator('.eFoot summary'))
  await cycle()
  assert.deepEqual(await labels(p),defaultMeters)
  const [actions,expected]=cases[key]
  for(const step of actions){
    if(step==='tick'){await use(p.locator('[data-edge]'));interactions++;continue}
    for(const [name,value] of Object.entries(step)){
      if(modelspec.controls[name].items)await use(buttons(p,name,value))
      else await slider(p,name).fill(String(value))
      interactions++
      if(key==='inverter'&&name==='bit')assert.deepEqual(await labels(p),['?','?','?'])
    }
  }
  await p.locator('.eStatus.met').waitFor()
  assert.deepEqual(await labels(p),expected,`Lesson ${id}: ${key}`)
  await diagram(p,key+' solved')
  if(key==='repair'){
    for(const [fault,answer] of [['iris','open'],['sage','ok']]){
      await use(buttons(p,'fault',fault))
      assert.equal(await buttons(p,'diagnosis','wait').getAttribute('aria-pressed'),'true')
      await use(buttons(p,'diagnosis',answer))
      await p.locator('.eStatus.met').waitFor()
    }
  }
  await cycle()
  assert.deepEqual(await labels(p),defaultMeters)
  return interactions+3
}

async function walk(p,host,profile,mode){
  await startup(p,host.url)
  const entries=await p.evaluate(()=>circuitLessons.map(({id,key,hint,title})=>({id,key,hint,title,modelspec:{controls:circuits.models[key].controls,actions:circuits.models[key].actions}})))
  const orderShown=await p.locator('.unit .lessonRow').evaluateAll(rows=>rows.map(e=>Number(e.hash.split('/')[1])))
  assert.deepEqual(orderShown,order)
  await noOverflow(p,'map')
  if(profile==='desktop'||profile==='iphone'||profile==='compact'){
    await p.locator('#bar [data-do=settings]').click()
    await act(p,'theme:night').click()
    await act(p,'size:1').click()
    await act(p,'size:1').click()
    await act(p,'serif:1').click()
    await p.locator('#motion').check()
    await act(p,'close').click()
    assert.equal(await p.locator('html').getAttribute('data-theme'),'night')
  }
  let total=0
  for(const entry of entries){
    try{
      await openLesson(p,host.url,entry.id)
      assert.equal(await p.locator('.reading h1').innerText(),entry.title)
      assert.equal(await p.locator('.lessonBadge .eyebrow').innerText().then(t=>t.toLowerCase()),`lesson ${order.indexOf(entry.id)+1} of 52`)
      total+=await exercise(p,entry,mode)
      if(entry.id%8===0)console.log(profile,'through ID',entry.id)
    }catch(e){console.error('Failure in',profile,entry.id,entry.key,await p.locator('.eStatus').textContent({timeout:1000}).catch(()=>''));throw e}
  }
  console.log(`${profile} ${mode}: ${entries.length} interactive chapters, ${total} control actions`)
}
async function main(){
  const engine=process.argv[2]||'chromium'
  const profile=process.argv[3]||'android'
  const mode=process.argv[4]||(profile==='desktop'?'mouse':'touch')
  const host=await serve()
  try{
    await launch(engine,b=>screen(b,profile,async (ctx,p)=>walk(p,host,profile,mode)))
  }finally{host.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
