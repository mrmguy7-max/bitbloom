'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const {createHash} = require('node:crypto')
const {cases,order} = require('./circuit_cases.cjs')
const read = path => fs.readFileSync(path,'utf8')
const files = ['course.js','labs.js','electronics/lessons.js','electronics/models.js','electronics/figures.js']
const context = vm.createContext({})
for(const f of files)vm.runInContext(read(f),context,{filename:f})
const {circuits,circuitFigures,course,terms,labs,circuitLessons,labSources} =
  vm.runInContext('({circuits,circuitFigures,course,terms,labs,circuitLessons,labSources})',context)
const {models,defaults} = circuits
const near = (a,b,tolerance=1e-8) => assert.ok(Math.abs(a-b)<=tolerance,`${a} != ${b}`)
const solve = (key,v={},mem=models[key].memory) => models[key].solve({...defaults(key),...v},mem)
const plot = (k,v) => solve(k,v).plot
const readings = (k,v) => Object.values(solve(k,v).meters)
const invalid = /\b(?:undefined|Infinity|NaN|null)\b/
// Lock old content and every old storage slot, independent of visual order.
assert.equal(createHash('sha256').update(read('course.js')).digest('hex'),'cf53a7e4c80192d32525e5e2de79c51f769f43c873a96c8057e72f5f84ba3cd2')
assert.equal(course.length,18)
assert.equal(terms.length,110)
assert.equal(Object.keys(labs).length,13)
assert.equal(circuitLessons.length,34)
assert.deepEqual(Object.keys(models).sort(),Object.keys(cases).sort())
assert.deepEqual(Object.keys(circuitFigures).sort(),Object.keys(cases).sort())
assert.deepEqual([...order].sort((a,b)=>a-b),Array.from({length:52},(_,i)=>i+1))
const vocab=new Set(terms.map(row=>row[0].toLowerCase()))
const titles=new Set(course.map(row=>row.title))
const seen = new Set()
let states=0
function checkValues(key,names,input){
  const m=models[key]
  if(!names.length){
    const result=m.solve(input,m.memory)
    assert.equal(typeof result.goal,'boolean',key)
    assert.doesNotMatch(JSON.stringify([result.meters,result.plot]),invalid,key)
    assert.ok(Object.values(result.meters).every(v=>typeof v==='string'&&v.length),key)
    states++
    return
  }
  const [name,...rest]=names,spec=m.controls[name]
  const values=spec.items?Object.keys(spec.items):Array.from({length:Math.round((spec.max-spec.min)/spec.step)+1},(_,i)=>+(spec.min+i*spec.step).toFixed(6))
  for(const value of values)checkValues(key,rest,{...input,[name]:value})
}
for(const entry of circuitLessons){
  const {key,id,title,quiz,refs,sections,terms,related}=entry
  assert.equal(id,19+seen.size)
  assert.ok(order.includes(related)&&related!==id)
  assert.ok(!seen.has(key)&&models[key]&&cases[key])
  assert.ok(!titles.has(title))
  titles.add(title)
  seen.add(key)
  assert.ok(sections.length>=3&&entry.hint&&entry.recap&&entry.demo&&entry.goal)
  assert.equal(quiz.length,2)
  for(const [q,options,correct,why] of quiz){
    assert.equal(new Set(options).size,3,q)
    assert.ok(options[correct]&&why.length>25,q)
  }
  assert.equal(terms.length,2)
  for(const [word,meaning] of terms){
    assert.ok(!vocab.has(word.toLowerCase())&&meaning.length>25,word)
    vocab.add(word.toLowerCase())
  }
  assert.ok(refs.length>=2)
  for(const ref of [...refs,'mims'])assert.equal(new URL(labSources[ref][1]).protocol,'https:')
  const model=models[key]
  checkValues(key,Object.keys(model.controls),{})
  assert.equal(solve(key).goal,false,`Pre-solved exercise ${key}`)
  const [steps,expected]=cases[key]
  let input=defaults(key),mem={...model.memory}
  for(const step of steps){
    if(step==='tick')mem=model.step(input,mem)
    else Object.assign(input,step)
    const res=solve(key,input,mem)
    assert.doesNotMatch(circuitFigures[key](input,res.plot),invalid,key)
  }
  const result=solve(key,input,mem)
  assert.ok(result.goal,key)
  assert.deepEqual(Object.values(result.meters),expected,key)
}
assert.equal(vocab.size,178)
// Check laws and limits with independent tests, across the UI ranges.
for(let n=0;n<=8;n+=2){
  const p=plot('charge',{n})
  assert.equal(p.a+p.b,0)
  assert.equal(plot('charge',{n,join:'on'}).a,0)
}
for(let r=500;r<=2500;r+=250)for(let v=1;v<=5;v+=.5){
  const {i}=plot('loop',{v,r,sw:'on'})
  near(i*r,v*1000)
  near(plot('loop',{v,r}).i,0)
}
for(let r=1;r<=4;r++){
  const series=plot('paths',{r}),branches=plot('paths',{r,layout:'parallel'})
  near(series.a+series.b,3)
  near(series.a*r,series.b)
  near(branches.total*(r/(1+r)),3)
}
assert.deepEqual(readings('bands',{pair:'brown',mult:'orange',tol:'silver'}),['10000 Ω','9000 Ω','11000 Ω'])
for(let w=10;w<100;w+=10)for(const [load,r] of Object.entries({ideal:Infinity,small:2.5,large:10})){
  const {top,bottom,v}=plot('divider',{w,load})
  near((5-v)/top,v/bottom+v/r)
}
for(const [wave,rms] of [['sine',Math.SQRT2],['pulse',1],['dc',2]]){
  const {sample}=plot('scope',{wave,hz:4})
  const meanSq=Array.from({length:4000},(_,i)=>sample((i+.5)/4000)**2).reduce((a,b)=>a+b)/4000
  near(Math.sqrt(meanSq),rms)
}
for(const ms of [0,25,100,225,900]){
  const a=plot('delay',{ms}),b=plot('delay',{ms,direction:'down'})
  near(a.v+b.v,3)
  near(b.at(100),1.1036383235)
  near(a.at(500),2.979786159)
}
for(const c of ['small','large']){
  const low=plot('filter',{c}),high=plot('filter',{c,tap:'res'})
  near(low.gain(low.fc),Math.SQRT1_2)
  for(const hz of [10,100,1000])near(low.gain(hz)**2+high.gain(hz)**2,1)
}
for(const [drive,ms,pulled] of [['on',9,false],['on',10,true],['off',16,true],['off',17,false]]){
  const p=plot('relay',{drive,ms})
  assert.equal(p.pulled,pulled)
  assert.notEqual(p.lit,plot('relay',{drive,ms,contact:'nc'}).lit)
}
near(plot('turns',{n:80,mode:'dc'}).v,0)
near(plot('turns',{n:10}).v,.5)
for(let v=-5;v<=5;v+=.5){
  near(plot('junction',{kind:'bridge',v}).y,plot('junction',{kind:'bridge',v:-v}).y)
  assert.ok(plot('junction',{v}).y>=0)
  const clamp=plot('junction',{kind:'clamp',v}).y
  assert.ok(clamp>=-.7&&clamp<=3.3)
}
assert.deepEqual(readings('beacon',{pol:'r'}),['0 mA','0 mA','0 mW'])
near(plot('optics',{m:4}).fraction,1/16)
near(plot('optics',{source:'ir',glass:'filter'}).fraction,0)
for(const r of [1,5,10]){
  for(let light=0;light<=100;light+=5){
    const p=plot('sensor',{r,light})
    near(p.v+p.i*r,5)
    assert.ok(p.v>=.2-1e-9&&p.v<=5)
  }
}
assert.equal(plot('drive',{b:0}).mode,'Cutoff')
assert.equal(plot('drive',{b:35,r:'two'}).mode,'Active')
assert.equal(plot('drive',{b:40,r:'two'}).mode,'Saturated')
assert.deepEqual(readings('inverter',{bit:'off',guess:'hi'}),['pMOS','3 V','1'])
assert.equal(solve('inverter',{bit:'on',guess:'hi'}).goal,false)
assert.deepEqual(readings('inverter',{bit:'on',guess:'wait'}),['?','?','?'])
assert.equal(plot('latch',{gate:'brief',load:4}).latched,false)
assert.equal(plot('latch',{gate:'brief',load:5}).latched,true)
assert.equal(plot('latch',{gate:'reset',load:6}).latched,false)
near(plot('gain',{r:9,v:2}).y,5)
for(const [v,low,high] of [[2,false,false],[2.1,false,true],[2.9,false,true],[3,true,true]]){
  assert.equal(plot('threshold',{mode:'band',v}).high,low)
  assert.equal(plot('threshold',{mode:'band',v,prior:'on'}).high,high)
}
for(let k=25;k<=50;k++){
  const v=k/10,{out,heat}=plot('supply',{v,i:100})
  near(out*100+heat,v*100)
  near(out,k>=36?3.3:v-.3)
}
const timer=plot('timer',{r:20,c:5})
near(timer.hi/timer.lo,1.5)
near(Math.exp(-timer.hi/150),.5)
near(Math.exp(-plot('timer',{r:40,c:5,mode:'once'}).hi/200),1/3)
for(const [kind,pattern] of Object.entries({and:'0001',or:'0111',xor:'0110',nand:'1110',nor:'1000',xnor:'1001'})){
  for(let k=0;k<4;k++){
    const a=k>=2?'on':'off',b=k%2?'on':'off'
    assert.equal(plot('gates',{kind,a,b}).z,Number(pattern[k]))
  }
}
assert.equal(readings('bus',{a:'on',b:'on'})[0],'Conflict')
assert.equal(readings('bus',{b:'on',receiver:'mos'})[2],'Uncertain')
let mem=models.clock.memory
for(let i=0;i<8;i++)mem=models.clock.step({d:i%2?'off':'on'},mem)
assert.equal(mem.count,0)
assert.equal(mem.history,'101010')
for(const end of ['same','gap'])assert.equal(plot('board',{end,pol:'right'}).on,false)
for(const [fault,diagnosis,v,i] of [['fern','short',0,3],['iris','open',0,0],['sage','ok',1.5,1.5]]){
  const answer=solve('repair',{fault,diagnosis,probe:'x'})
  assert.ok(answer.goal)
  near(answer.plot.v,v)
  near(answer.plot.i,i)
}
for(const bits of ['two','three','four'])for(let k=0;k<50;k++){
  const v=k/10,{step,code,bin,n}=plot('codes',{bits,v})
  assert.ok(v>=step*code&&v<step*(code+1))
  assert.equal(parseInt(bin,2),code)
  assert.equal(bin.length,n)
}
const harvest=models.harvest
mem=harvest.memory
for(const light of [75,0,50,55,55])mem=harvest.step({cut:2.5,light},mem)
assert.equal(mem.history,'0011')
assert.ok(harvest.solve({cut:2.5,light:50},mem).goal)
near(plot('cell',{r:25,i:0}).v,3)
near(plot('cell',{r:25,i:50}).v,1.75)
for(const link of ['intact','cut'])for(const left of ['up','down'])for(const right of ['up','down']){
  assert.equal(plot('routes',{left,right,link}).lit,left===right&&(link==='intact'||left==='down'))
}
const p=plot('tune',{r:'low'}),q=plot('tune',{r:'low',c:'large'})
near(p.peak,1591.5494309189535)
near(q.peak*2,p.peak)
near(q.current(q.peak),20)
assert.ok(q.current(200)<20&&q.current(3000)<20)
assert.deepEqual(readings('pinout',{gate:'a',pin:3}),['3','AY','AY'])
assert.equal(plot('sound',{bias:1,r:35}).clip,true)
near(plot('sound',{bias:2.5,r:20}).out(.25),.5)
near(plot('sound',{bias:2.5,r:20}).out(.75),4.5)
assert.deepEqual(readings('coupler',{i:4,ratio:'low'}),['1 mA','1 V','Uncertain'])
near(plot('coupler',{i:8,ratio:'high'}).v,.2)
console.log(`52 unique lessons, ${vocab.size} terms, ${seen.size} solved challenges, ${states} input combinations and independent boundary checks passed.`)
