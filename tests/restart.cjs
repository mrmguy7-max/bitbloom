'use strict'
// Use a throwaway disk profile. A browser process and the HTTP origin both
// go away between launches. No personal profile or physical device is used.
const {chromium,devices}=require('playwright')
const {mkdtemp,rm}=require('node:fs/promises')
const {tmpdir}=require('node:os')
const {join}=require('node:path')
const assert=require('node:assert/strict')
const {serve,options,startup,reader,act,ready}=require('./site.cjs')
async function main(){
  const host=await serve()
  const directory=await mkdtemp(join(tmpdir(),'bitbloom-test-'))
  let ctx
  async function boot(){
    ctx=await chromium.launchPersistentContext(directory,{...options('chromium'),...devices['Pixel 7'],defaultBrowserType:undefined})
    ctx.setDefaultTimeout(15000)
    return ctx.pages()[0]||await ctx.newPage()
  }
  try{
    let p=await boot()
    await startup(p,host.url)
    await p.locator('.hero .primary').click()
    await reader(p,1)
    await act(p,'complete').click()
    await reader(p,19)
    await act(p,'pin').click()
    await ctx.close()
    host.down=true
    p=await boot()
    await ctx.setOffline(true)
    await startup(p,host.url)
    assert.equal(await p.locator('.hero h1').innerText(),'Where the charge went')
    await p.locator('.hero .primary').click()
    await reader(p,19)
    assert.equal(await act(p,'pin').getAttribute('aria-label'),'Remove bookmark')
    await p.locator('[data-slider=n]').fill('6')
    await p.locator('[data-value=on]').click()
    await p.locator('.eStatus.met').waitFor()
    await p.reload()
    await ready(p)
    await reader(p,19)
    assert.deepEqual(await p.evaluate(()=>state.completed),[1])
    console.log('Fresh Chromium process resumed the intended lesson offline using the same disk profile.')
  }finally{
    if(ctx)await ctx.close()
    host.close()
    await rm(directory,{recursive:true,force:true})
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
