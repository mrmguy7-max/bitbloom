'use strict'
// Usage: node tests/ci.cjs [android|desktop|tablet|webkit]
// Without an argument, run all groups. No production build step is needed.
const assert=require('node:assert/strict')
const {spawnSync}=require('node:child_process')
const path=require('node:path')
const fs=require('node:fs')
process.chdir(path.resolve(__dirname,'..'))
const plans={
  android:[
    'interactions chromium android',
    'course_flow chromium android',
    'study chromium android',
    'restart'
  ],
  desktop:[
    'interactions chromium desktop',
    'interactions chromium desktop keys',
    'course_flow chromium desktop',
    'study chromium desktop',
    'upgrade chromium'
  ],
  tablet:[
    'interactions chromium compact',
    'interactions chromium tablet',
    'course_flow chromium tablet short',
    'offline chromium'
  ],
  webkit:[
    'interactions webkit iphone',
    'course_flow webkit iphone',
    'study webkit iphone',
    'upgrade webkit',
    'offline webkit'
  ]
}
function run(...args){
  const result=spawnSync(process.execPath,args,{stdio:'inherit'})
  if(result.error)throw result.error
  if(result.status!==0)process.exit(result.status||1)
}
const group=process.argv[2]
if(group&&!Object.hasOwn(plans,group))throw Error('Unknown check group')
for(const file of ['app.js','course.js','labs.js','sw.js',...fs.readdirSync('electronics').filter(f=>f.endsWith('.js')).map(f=>'electronics/'+f)]){
  run('--check',file)
}
run('tests/circuits.cjs')
assert.equal(require('playwright/package.json').version,'1.62.1','Use Playwright 1.62.1')
for(const [name,plan] of Object.entries(plans)){
  if(group&&name!==group)continue
  console.time(name)
  for(const action of plan){
    const [test,...args]=action.split(' ')
    console.log('\nRunning',action)
    run('tests/'+test+'.cjs',...args)
  }
  console.timeEnd(name)
}
