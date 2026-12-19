'use strict'
// Independent examples. Each row contains actions, followed by expected displays.
// A string performs a clock edge. An object sets the named controls.
const cases = {
  charge:[[{n:4,join:'on'}],['0','0','0']],
  loop:[[{v:4,r:2000,sw:'on'}],['2 mA','4 V','8 mW']],
  paths:[[{layout:'parallel',r:3,probe:'s'}],['4 mA','3 mA','1 mA']],
  bands:[[{pair:'yellow',mult:'red',tol:'gold'}],['4700 Ω','4465 Ω','4935 Ω']],
  divider:[[{load:'small',w:50}],['2.5 V','1.25 V','0.75 mA']],
  scope:[[{wave:'pulse',hz:4,noise:'off'}],['250 ms','1 V','62.5 ms']],
  delay:[[{r:4,c:50,ms:200,direction:'up'}],['200 ms','1.9 V','94.8 µC']],
  filter:[[{tap:'res',c:'large',hz:100}],['15.9 Hz','0.988 V','98.8%']],
  relay:[[{drive:'off',ms:17,contact:'nc'}],['5.48 mA','Resting','Lit']],
  turns:[[{mode:'sine',n:60}],['3 V','3 mA','9 mW']],
  junction:[[{kind:'bridge',v:-5}],['3.6 V','3.6 mA']],
  beacon:[[{pol:'f',r:200,duty:50}],['5 mA','2.5 mA','2.5 mW']],
  optics:[[{m:2,source:'red',glass:'filter'}],['25%','20 µA']],
  sensor:[[{light:60,r:5}],['0.6 mA','3 V','2 V']],
  drive:[[{r:'one',b:80}],['Saturated','4.8 mA','0.2 V']],
  inverter:[[{bit:'off',guess:'hi'},{bit:'on',guess:'lo'}],['nMOS','0 V','0']],
  latch:[[{gate:'brief',load:6}],['Off','6 mA','Latched']],
  gain:[[{v:.8,r:3}],['×4','3.2 V','3.2 V']],
  threshold:[[{v:2.5,mode:'band',prior:'on'}],['2 V','5 V','1']],
  supply:[[{v:3.6,i:100}],['3.3 V','30 mW','330 mW']],
  timer:[[{mode:'once',r:40,c:5}],['219.7 ms','Wait','Triggered']],
  gates:[[{kind:'nand',a:'on',b:'on'}],['1 1','0']],
  bus:[[{a:'off',b:'on',receiver:'ttl'}],['3 V','2 V','1']],
  clock:[[{d:'off'},'tick',{d:'on'},'tick',{d:'off'}],['0','1','10']],
  board:[[{end:'next',pol:'right'}],['Joined','Lit','2 mA']],
  repair:[[{fault:'fern',probe:'x',diagnosis:'short'}],['0 V','3 mA']],
  codes:[[{bits:'three',v:3.4}],['0.625 V','101','5']],
  harvest:[[{cut:2.5,light:25},'tick','tick',{light:75},'tick','tick',{light:25}],['3.75 V','0','0011']],
  cell:[[{i:20,r:15}],['2.7 V','0.3 V','6 mW']],
  routes:[[{left:'down',right:'down',link:'cut'}],['Lower','Lit']],
  tune:[[{c:'large',r:'low',hz:800}],['795.8 Hz','20 mA','20 mA']],
  pinout:[[{gate:'b',pin:5}],['5','BY','BY']],
  sound:[[{bias:2.5,r:20}],['0.5 V','4.5 V','4 V']],
  coupler:[[{ratio:'low',i:5}],['1.25 mA','0.5 V','0']]
}
const oldSHA = '86e2b1ef9c4457add82d114fe7814f7c28a90537'
const order = [1,19,20,21,48,22,47,23,24,25,26,27,28,49,29,30,31,32,52,33,34,35,36,51,37,38,39,40,2,41,42,3,50,43,44,45,46,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]
module.exports = {cases,oldSHA,order}
