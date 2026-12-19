'use strict'
// Serve either exact Git bytes from the shipped edition or the working files on
// ONE origin, including the original relative paths, cache and storage scope.
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const {chromium,webkit,devices} = require('playwright')
const {oldSHA} = require('./circuit_cases.cjs')
const root = path.resolve(__dirname,'..')
const prefix = '/bitbloom/'
const types = {'.js':'text/javascript','.html':'text/html','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.ttf':'font/ttf','.webmanifest':'application/manifest+json','.epub':'application/epub+zip','.txt':'text/plain'}
const engines = {chromium,webkit}
const options = name => {
  const executablePath=process.env[name.toUpperCase()+'_PATH']
  return executablePath ? {executablePath} : {}
}
const profiles = {
  android:{...devices['Pixel 7'],viewport:{width:360,height:800}},
  compact:{...devices['Pixel 7'],viewport:{width:320,height:568}},
  tablet:{...devices['iPad (gen 7)'],viewport:{width:768,height:1024}},
  desktop:{viewport:{width:1280,height:800}},
  iphone:{...devices['iPhone 13'],viewport:{width:390,height:844}}
}
const legacy = new Map()
function read(file,old){
  if(!old)return fs.readFileSync(path.join(root,file))
  if(!legacy.has(file)){
    legacy.set(file,execFileSync('git',['show',oldSHA+':'+file],{cwd:root,stdio:['ignore','pipe','pipe']}))
  }
  return legacy.get(file)
}
async function serve(old=false){
  const host={old,fail:'',requests:[]}
  const server=http.createServer((req,res)=>{
    const url=new URL(req.url,'http://127.0.0.1')
    const name=url.pathname.slice(prefix.length)||'index.html'
    const mime=types[path.extname(name)]
    host.requests.push([host.old,name])
    if(host.down){req.socket.destroy();return}
    res.setHeader('Cache-Control','no-store')
    try{
      if(!url.pathname.startsWith(prefix)||!mime||!/^(electronics\/)?[\w.-]+$/.test(name))throw Error()
      if(host.fail===name){res.writeHead(503);res.end();return}
      const data=read(name,host.old)
      res.writeHead(200,{'Content-Type':mime})
      res.end(data)
    }catch{res.writeHead(404);res.end()}
  })
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve))
  host.url='http://127.0.0.1:'+server.address().port+prefix
  host.close=()=>{server.close();server.closeAllConnections()}
  return host
}
const act=(p,key)=>p.locator(`[data-do="${key}"]`).first()
const gotoTab=async(p,name)=>{
  // locator.click() auto-scrolls a sticky desktop tab to the document's
  // scroll-padding inset before clicking. A user taps its visible position.
  const tab=p.locator(`#bar nav a[href="#${name}"]`)
  const {x,y}=await tab.evaluate(el=>{
    const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
    if(!el.contains(document.elementFromPoint(x,y)))throw Error('Tab is obscured')
    return {x,y}
  })
  await p.mouse.click(x,y)
  await p.waitForFunction(name=>route===name,name)
}
const frame=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
async function ready(p){
  await p.waitForFunction(()=>typeof offline!=='undefined'&&offline==='Ready for offline reading'&&navigator.serviceWorker.controller,null,{timeout:30000})
}
async function reader(p,id){
  await p.waitForFunction(id=>current===id&&document.querySelector('.reading h1'),id)
  await p.evaluate(()=>document.fonts.ready)
  await frame(p)
}
async function startup(p,url){
  await p.goto(url)
  await p.locator('.hero').waitFor()
  await p.evaluate(()=>document.fonts.ready)
  await ready(p)
}
async function openLesson(p,url,id){
  await p.goto(url+'#lesson/'+id)
  await reader(p,id)
}
async function noOverflow(p,where){
  const over=await p.evaluate(()=>{
    const root=document.documentElement
    const overflow=Array.from(document.querySelectorAll('.eControls,.eReadings,.eArt,.eStatus,.eChoices button,.eTrack,.unit,.dialog,.exercise,.lessonRow,.flip,.lab,.eReadings b,.panel,.setup select,.definition,.heroCopy,.reading section,.reading .end,.dialog,.options,#modal[open]'))
      .filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>e.className||e.tagName)
    if(root.scrollWidth>root.clientWidth+1)overflow.push('Viewport '+root.scrollWidth+' > '+root.clientWidth)
    return overflow
  })
  assert.deepEqual(over,[],where+' '+over.join(', '))
}
async function launch(engine,work){
  const b=await engines[engine].launch(options(engine))
  try{
    console.log(`${engine} ${b.version()}`)
    return await work(b)
  }finally{await b.close()}
}
async function screen(browser,profile,work){
  const ctx=await browser.newContext({...profiles[profile],defaultBrowserType:undefined})
  ctx.setDefaultTimeout(7500)
  const errors=[]
  ctx.on('weberror',e=>errors.push(e.error().message))
  try{
    await work(ctx,await ctx.newPage())
    assert.deepEqual(errors,[],'page errors')
  }finally{await ctx.close()}
}
module.exports={profiles,options,serve,launch,screen,act,gotoTab,ready,reader,openLesson,startup,noOverflow,frame}
