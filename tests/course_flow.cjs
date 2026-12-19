'use strict'
const assert=require('node:assert/strict')
const {serve,launch,screen,act,reader,startup,noOverflow}=require('./site.cjs')
const {order}=require('./circuit_cases.cjs')
async function map(p){
  await p.locator('.hero .primary').waitFor()
  assert.equal(await p.locator('.hero .progress strong').innerText(),'0 / 52')
  assert.equal(await p.locator('.unit').count(),10)
  const expand=act(p,'expand')
  await expand.click()
  assert.equal(await p.locator('.unit[open]').count(),10)
  assert.deepEqual(await p.locator('.unit .lessonRow .num').allTextContents(),order.map((_,i)=>String(i+1)))
  await noOverflow(p,'Expanded map')
  await expand.click()
  assert.equal(await p.locator('.unit[open]').count(),0)
  for(const box of await p.locator('.unit').all()){
    const summary=box.locator('summary')
    await summary.click()
    assert.ok(await box.locator('.lessonRow').first().isVisible())
    await summary.click()
  }
  await p.locator('.hero .primary').click()
  await reader(p,1)
}
async function oldControls(p,id){
  const box=p.locator('#lab')
  if(!(await box.count()))return 0
  if(id===1){
    await box.locator('[data-lab="1"]').click()
    assert.match(await box.locator('output').textContent(),/83/)
  }
  const names=await box.locator('[data-lab]').evaluateAll(els=>els.map(el=>el.dataset.lab))
  if(id===9)names.sort(a=>a==='train'?-1:1)
  for(const name of names){
    const button=box.locator(`[data-lab="${name}"]`)
    if(await button.isEnabled())await button.click()
  }
  for(const range of await box.locator('input').all()){
    await range.press('End')
    assert.equal(await range.inputValue(),await range.getAttribute('max'))
    await range.press('Home')
    assert.equal(await range.inputValue(),await range.getAttribute('min'))
  }
  assert.doesNotMatch(await box.innerText(),/NaN|undefined|Infinity/)
  return 1
}
async function quiz(p,id,miss=false){
  const questions=await p.evaluate(id=>course[id-1].quiz,id)
  await act(p,'check').click()
  async function answer(i,wrong){
    const [q,opts,index,why]=questions[i]
    await p.locator('.exercise h2').waitFor()
    assert.equal(await p.locator('.exercise h2').innerText(),q)
    assert.equal((await p.locator('.exercise .eyebrow').innerText()).toLowerCase(),'lesson '+(order.indexOf(id)+1))
    const selected=wrong?(index+1)%3:index
    const choice=act(p,'answer:'+selected)
    assert.ok((await choice.innerText()).includes(opts[selected]))
    await choice.click()
    assert.equal(await p.locator('.feedback p').innerText(),why)
    assert.equal(await p.locator('.feedback.right').count(),wrong?0:1)
    assert.equal(await p.locator('.choice[disabled]').count(),3)
    await noOverflow(p,'quiz '+id)
    await act(p,'advance').click()
  }
  await answer(0,miss)
  await answer(1,false)
  await p.locator('.round h1').waitFor()
  if(miss){
    assert.equal(await p.locator('.explain h3').innerText(),questions[0][0])
    assert.equal(await p.locator('.explain a').getAttribute('href'),'#lesson/'+id)
    await act(p,'retry').click()
    await answer(0,false)
    await p.locator('.round h1').waitFor()
  }
  await act(p,'complete:'+id).click()
}
async function walk(p,url,allQuestions){
  await startup(p,url)
  await map(p)
  let old=0,added=0
  for(let index=0;index<order.length;index++){
    const id=order[index]
    try{
      await reader(p,id)
      const expect=await p.evaluate(id=>course[id-1].title,id)
      assert.equal(await p.locator('.reading h1').innerText(),expect)
      assert.equal(await p.locator('.lessonBadge .eyebrow').innerText().then(t=>t.toLowerCase()),`lesson ${index+1} of 52`)
      if(index>0){
        const previous=p.locator('.reading a').filter({hasText:'Previous lesson'})
        assert.equal(await previous.getAttribute('href'),'#lesson/'+order[index-1])
        if(id===19||id===2||id===4){
          await previous.click()
          await reader(p,order[index-1])
          await act(p,'complete').click()
          await reader(p,id)
        }
      }
      if(id<=18)old+=await oldControls(p,id)
      else{
        assert.equal(await p.locator('.circuit svg[role=img]').count(),1)
        assert.equal(await p.locator('.sources [href="https://forrestmims.org/publications/"]').count(),1)
        assert.equal(await p.locator('.sources a[href^="#lesson/"]').count(),1)
        added++
      }
      await p.locator('.sources summary').click()
      await noOverflow(p,'Reading '+id)
      await p.locator('.sources summary').click()
      if(allQuestions||[1,2,34,46,18].includes(id))await quiz(p,id,id===34)
      else await act(p,'complete').click()
      if((index+1)%15===0)console.log('Reached',index+1)
    }catch(e){console.error('Lesson',id,'at',index+1);throw e}
  }
  await p.locator('.hero .primary').waitFor()
  assert.equal(await p.locator('.hero .progress strong').innerText(),'52 / 52')
  assert.equal(await p.locator('.hero .primary').innerText(),'Start a review')
  assert.equal(old,13)
  assert.equal(added,34)
  if(allQuestions)assert.deepEqual(await p.evaluate(()=>Object.values(state.marks)),Array(104).fill(1))
  await p.locator('.hero .primary').click()
  await p.locator('#scope').waitFor()
  assert.deepEqual(await p.locator('.stats b').allTextContents(),['178','104','0'])
  console.log('Walked all 52 in display order, 13 original and 34 new demos, '+(allQuestions?'104':'10')+' questions, retry and finish')
}
async function main(){
  const engine=process.argv[2]||'chromium'
  const profile=process.argv[3]||'android'
  const host=await serve()
  try{
    await launch(engine,b=>screen(b,profile,async (ctx,p)=>{
      console.log('New reader on',profile)
      await walk(p,host.url,process.argv[4]!=='short')
    }))
  }finally{host.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
