/* Pure models. Inputs in the units printed by the controls. Keep unrounded
   quantities here so the graph, challenge and numerical checks agree. */
const circuits = (() => {
  const range = (title,min,max,start,step=1,unit='') => ({title,min,max,start,step,unit})
  const choice = (title,items,start=Object.keys(items)[0]) => ({title,items,start})
  const toggle = (title,a,b) => choice(title,{off:a,on:b})
  const V = x => nice(x)+' V', ma = x => nice(x)+' mA', mw = x => nice(x)+' mW'
  const nice = (x,n=2) => String(+Number(x).toFixed(n))
  const show = (goal,meters,caption,plot={}) => ({goal,meters,caption,plot})
  const pi=Math.PI
  const models={
    charge:{
      controls:{n:range('Electrons moved from A to B',0,8,2,2),join:toggle('Wire between spheres','Apart','Connect')},
      solve({n,join}){
        const a=join==='on'?0:n, b=-a
        return show(n>=4&&join==='on',{'A in units of e':a?'+'+a:'0','B in units of e':String(b),'Net charge':'0'},
          a?'A has lost electrons. B has gained the same number. Their opposite charges attract.':n?'The wire lets electrons return until these identical spheres are neutral. The original transfer has been undone.':'No charge has been separated.',{a,b})
      }
    },
    loop:{
      controls:{v:range('Cell voltage',1,5,3,.5,'V'),r:range('Resistance',500,2500,1000,250,'Ω'),sw:toggle('Switch','Open','Closed')},
      solve({v,r,sw}){
        const on=sw==='on', i=on?v/r*1000:0
        return show(i===2&&v===4,{'Loop current':ma(i),'Resistor drop':V(on?v:0),'Heat rate':mw(i*v)},
          on?`${v} V ÷ ${r} Ω gives ${ma(i)}. Each second the resistor turns ${nice(i*v)} millijoules into heat.`:`The full ${V(v)} appears across the open gap. No steady current flows through the resistor.`,{on,i})
      }
    },
    paths:{
      controls:{layout:choice('Wire the two loads',{series:'Series',parallel:'Parallel'}),r:range('Second load B',1,4,2,1,'kΩ'),probe:choice('Meter connection',{a:'Across A',b:'Across B',s:'In supply lead'})},
      solve({layout,r,probe}){
        const series=layout==='series', a=series?3/(1+r):3, b=series?3-a:3
        const total=series?a:a+b/r
        return show(!series&&r===3&&probe==='s',{'Meter':probe==='s'?ma(total):V(probe==='a'?a:b),'Current A':ma(a),'Current B':ma(b/r)},
          (series?'Both loads carry the same current. Their drops add to 3 V.':'Both branches span 3 V. Their currents add at the supply.')+
          (probe==='s'?' The ideal ammeter is part of the supply path.':' The ideal voltmeter spans two points and draws no current.'),{series,a,b,total})
      }
    },
    bands:{
      controls:{pair:choice('First two stripes',{red:'Red · red',brown:'Brown · black',yellow:'Yellow · violet'}),mult:choice('Third stripe',{black:'Black ×1',brown:'Brown ×10',red:'Red ×100',orange:'Orange ×1k'},'brown'),tol:choice('Tolerance stripe',{gold:'Gold ±5%',silver:'Silver ±10%'})},
      solve({pair,mult,tol}){
        const digits={red:22,brown:10,yellow:47}[pair], scale={black:1,brown:10,red:100,orange:1000}[mult]
        const r=digits*scale, q=tol==='gold'?5:10
        return show(r===4700&&q===5,{'Nominal':r+' Ω','Minimum':nice(r*(1-q/100))+' Ω','Maximum':nice(r*(1+q/100))+' Ω'},
          `Read ${digits} × ${scale}. A ${q}% tolerance allows a difference of ${nice(r*q/100)} Ω in either direction.`,{r,q,digits,scale})
      }
    },
    divider:{
      controls:{w:range('Wiper above return',10,90,50,10,'%'),load:choice('What touches the wiper?',{ideal:'Ideal meter',small:'2.5 kΩ load',large:'10 kΩ load'})},
      solve({w,load}){
        const bottom=w/10,top=10-bottom, rl={ideal:Infinity,small:2.5,large:10}[load]
        const req=1/(1/bottom+1/rl), v=5*req/(top+req)
        return show(w===50&&load==='small',{'Unloaded':V(.05*w),'Node X':V(v),'Supply':ma(5/(top+req))},
          `The top is ${top} kΩ. The path from X to return is effectively ${nice(req)} kΩ. ${load==='ideal'?'No extra path bends the dial’s scale.':'The load takes current too, pulling X down.'}`,{v,top,bottom,req})
      }
    },
    scope:{
      controls:{wave:choice('Shape',{sine:'Sine',pulse:'Pulses',dc:'Steady DC'}),hz:range('Generator rate',1,10,2,1,'Hz'),noise:toggle('Interference','Quiet','Add noise')},
      solve({wave,hz,noise}){
        const pulse=wave==='pulse', dc=wave==='dc',f=1/hz
        const sample=t=>(dc?2:pulse?(t*hz%1<.25?2:0):2*Math.sin(2*pi*hz*t))+(noise==='on'?.16*Math.sin(2*pi*37*t):0)
        return show(pulse&&hz===4&&noise==='off',{'Signal period':dc?'Steady':nice(1000*f,1)+' ms','Signal RMS':V(dc?2:pulse?1:Math.SQRT2),'High time':pulse?nice(250*f,1)+' ms':'—'},
          (dc?'There is no cycle to count. Changing the rate does nothing to DC.':pulse?'The pulse is high for a quarter of each cycle. It never goes negative.':'The voltage swings from −2 to +2 V. Its average is zero, but it can still heat a resistor.')+
          (noise==='on'?' The thin ripple is interference. The readings describe the clean signal.':''),{sample})
      }
    },
    delay:{
      controls:{r:range('Resistance',1,10,2,1,'kΩ'),c:range('Capacitance',10,100,50,10,'µF'),ms:range('Time since switch',0,1000,0,25,'ms'),direction:choice('Starting state',{up:'Charge from 0 V',down:'Discharge from 3 V'})},
      solve({r,c,ms,direction}){
        const tau=r*c, up=direction==='up'
        const at=t=>3*(up?1-Math.exp(-t/tau):Math.exp(-t/tau)),v=at(ms)
        return show(up&&tau===200&&ms===200,{'One time constant':tau+' ms','Capacitor':V(v),'Charge':nice(v*c,1)+' µC'},
          `After ${nice(ms/tau)} time constants, ${nice(100*v/3,1)}% of the full voltage is on the plates. ${up?'Current shrinks as the capacitor approaches the supply.':'The charged capacitor now drives the resistor.'}`,{tau,at,v,up})
      }
    },
    filter:{
      controls:{tap:choice('Measure across',{cap:'Capacitor',res:'Resistor'}),c:choice('Capacitance',{small:'0.1 µF',large:'1 µF'}),hz:range('Sine frequency',10,1000,100,10,'Hz')},
      solve({tap,c,hz}){
        const tau=.01*(c==='large'?1:.1),fc=1/(2*pi*tau),low=tap==='cap'
        const gain=f=>(low?1:f/fc)/Math.hypot(1,f/fc)
        return show(!low&&hz===100&&c==='large',{'Corner':nice(fc,1)+' Hz','Output peak':nice(gain(hz),3)+' V','Passed':nice(100*gain(hz),1)+'%'},
          `${low?'Slow changes survive across the capacitor.':'Fast changes survive across the resistor.'} At the corner either output is about 71% of the input amplitude.`,{gain,low,fc})
      }
    },
    relay:{
      controls:{drive:toggle('Coil supply','Off','On'),ms:range('Time since switch',0,50,0,1,'ms'),contact:choice('Indicator wired to',{no:'Normally open',nc:'Normally closed'})},
      solve({drive,ms,contact}){
        const on=drive==='on',i=30*(on?1-Math.exp(-ms/10):Math.exp(-ms/10))
        const pulled=on?i>=18:i>6,lit=pulled===(contact==='no')
        return show(!on&&!pulled&&lit&&ms>0,{'Coil':ma(i),'Armature':pulled?'Pulled':'Resting','Lamp':lit?'Lit':'Dark'},
          (on?'Start at zero. The coil takes time to build its magnetic field.':'Start fully pulled in. A protective path lets stored energy decay.')+
          ' This relay pulls in at 18 mA and releases at 6 mA.',{i,pulled,lit})
      }
    },
    turns:{
      controls:{n:range('Secondary turns',10,80,20,10),mode:choice('Primary drive',{sine:'1 V RMS sine',dc:'Settled DC'})},
      solve({n,mode}){
        const ac=mode==='sine',v=ac?n/20:0,i=v/1
        return show(ac&&n===60,{'Secondary RMS':V(v),'1 kΩ load':ma(i),'Load power':mw(i*v)},
          ac?`The secondary has ${nice(n/20)} times the turns. Voltage scales by this factor. Under load, the primary supplies the power.`:'With no changing flux there is no sustained secondary voltage. A real primary can overheat on DC. This is a thought experiment.',{v,ac})
      }
    },
    junction:{
      controls:{kind:choice('Device network',{single:'One diode',bridge:'Four-diode bridge',clamp:'Zener limiter'}),v:range('Instantaneous input',-5,5,-4,.5,'V')},
      solve({kind,v}){
        const out=u=>kind==='single'?Math.max(0,u-.7):kind==='bridge'?Math.max(0,Math.abs(u)-1.4):Math.max(-.7,Math.min(3.3,u))
        const y=out(v),i=kind==='clamp'?(v-y):y
        return show(kind==='bridge'&&v===-5,{'Node X':V(y),'Resistor current':ma(i)},
          kind==='clamp'?'A 1 kΩ feed limits current. The unloaded shunt model clamps at +3.3 V in breakdown and −0.7 V forward.':kind==='bridge'?'Either polarity selects two diodes in series. The 1 kΩ load sees one polarity and loses two forward drops.':'One diode blocks the negative half. The 1 kΩ load gets only the portion above 0.7 V.',{out,y})
      }
    },
    beacon:{
      controls:{pol:choice('LED direction',{f:'Forward',r:'Reversed'}),r:range('Series resistor',200,1000,600,100,'Ω'),duty:range('Time powered',10,100,100,10,'%')},
      solve({pol,r,duty}){
        const i=pol==='f'?1000/r:0,avg=i*duty/100
        return show(i===5&&avg===2.5,{'Peak current':ma(i),'Average':ma(avg),'Resistor average':mw(avg)},
          i?`During each on interval, the red LED takes 2 V, leaving 1 V across the resistor. Pulsing changes the average, not the on current.`:'The reversed LED blocks in this model. Real LEDs can be damaged by reverse voltage.',{i,avg})
      }
    },
    optics:{
      controls:{m:range('Distance',1,5,1,1,'m'),source:choice('Emitter',{red:'Red',ir:'Infrared'}),glass:choice('Window',{open:'Clear',filter:'Pass red',dark:'Covered'})},
      solve({m,source,glass}){
        const pass=glass==='open'||(glass==='filter'&&source==='red')
        const fraction=pass?1/(m*m):0
        return show(m===2&&source==='red'&&glass==='filter',{'Received':nice(fraction*100,1)+'%','Photocurrent':nice(fraction*80,1)+' µA'},
          pass?`The beam covers ${m*m} times its area at one metre. The small detector catches ${nice(fraction*100,1)}% of its original share.`:'The window stops this light. No photocurrent remains in the ideal detector.',{pass,fraction})
      }
    },
    sensor:{
      controls:{light:range('Light level',0,100,20,5,'%'),r:range('Pull-up resistor',1,10,5,1,'kΩ')},
      solve({light,r}){
        const i=Math.min(light/100,4.8/r),v=5-i*r
        return show(light===60&&r===5,{'Sensor current':ma(i),'Resistor drop':V(i*r),'Node X':V(v)},
          light===0?'Without sensor current there is no resistor drop. The pull-up takes X to 5 V.':v<.201?'The transistor has saturated. The resistor now limits the current and X stays near 0.2 V.':`From the 5 V rail subtract ${V(i*r)} across the resistor. More light pulls X lower.`,{i,v})
      }
    },
    drive:{
      controls:{b:range('Base current',0,120,10,5,'µA'),r:choice('Collector resistor',{one:'1 kΩ',two:'2 kΩ'})},
      solve({b,r}){
        const k=r==='one'?1:2,want=b*60/1000,i=Math.min(want,4.8/k),v=5-i*k
        const mode=!b?'Cutoff':want>=4.8/k?'Saturated':'Active'
        return show(k===1&&b===80,{'Region':mode,'Collector':ma(i),'Node X':V(v)},
          mode==='Active'?'More base current draws more collector current and pulls the output down.':mode==='Cutoff'?'No base drive. The resistor pulls X to 5 V.':'The load sets a ceiling. More drive cannot reduce X below the 0.2 V floor.',{i,v,mode})
      }
    },
    inverter:{
      controls:{bit:toggle('Input voltage','0 V','3 V'),guess:choice('Predict X before probing',{wait:'Choose',lo:'0 V',hi:'3 V'})},
      solve({bit,guess}){
        const n=bit==='on',v=n?0:3,open=guess!=='wait',correct=guess===(n?'lo':'hi')
        return show(correct,{'Conducting':open?(n?'nMOS':'pMOS'):'?','Node X':open?V(v):'?','Output bit':open?String(+!n):'?'},
          !open?'Follow each switch to its supply rail. Which one closes for this input?':(correct?'Yes. ':'Trace the solid path. ')+(n?'High input closes nMOS to return. X is low, so a receiver reads 0.':'Low input closes pMOS to the upper rail. X is high, so a receiver reads 1.'),{n,v,open})
      }
    },
    latch:{
      controls:{gate:choice('Trigger history',{none:'No trigger',brief:'Pulse ended',reset:'Pulse, then break'}),load:range('Available load current',0,20,12,1,'mA')},
      solve({gate,load}){
        const latched=gate==='brief'&&load>=5
        return show(latched&&load===6,{'Gate now':'Off','Load now':ma(latched?load:0),'SCR':latched?'Latched':'Off'},
          gate==='none'?'No trigger has started conduction.':gate==='reset'?'Breaking the path let the current fall to zero. Reconnecting alone does not restart this SCR.':latched?'A suitable gate pulse started conduction. The current stays at or above the holding level after the pulse ends.':'The current fell below the holding level, so the SCR released.',{latched})
      }
    },
    gain:{
      controls:{v:range('Signal voltage',0,2,1,.1,'V'),r:range('Feedback resistor',1,9,1,1,'kΩ')},
      solve({v,r}){
        const g=1+r, ideal=v*g,y=Math.min(5,ideal)
        return show(g===4&&Math.abs(y-3.2)<1e-6,{'Closed-loop gain':'×'+g,'Requested':V(ideal),'Actual X':V(y)},
          ideal>5?'The output clips at the 5 V supply in this idealized amplifier. The inputs no longer balance.':`The feedback path returns ${V(y/g)} to the minus input. In the linear range this tracks the plus input.`,{g,y,ideal})
      }
    },
    threshold:{
      controls:{v:range('Sensor X',0,5,2.5,.1,'V'),mode:choice('Decision rule',{plain:'One threshold',band:'Hysteresis'}),prior:toggle('Previous output','Low','High')},
      solve({v,mode,prior}){
        const band=mode==='band',prev=prior==='on',threshold=band?(prev?2:3):2.5
        const high=band?(prev?v>2:v>=3):v>=2.5
        return show(band&&prev&&v===2.5,{'Switch level':V(threshold),'Output':V(high?5:0),'Bit':String(+high)},
          band?(v>2&&v<3?'X is between the two thresholds, so the previous state decides.':'X has reached or crossed a boundary. The earlier state no longer matters.'):'This ideal rule chooses high at equality. A real comparator near equality can respond to tiny offsets or noise.',{band,high,threshold})
      }
    },
    supply:{
      controls:{v:range('Input voltage',2.5,5,5,.1,'V'),i:range('Load current',10,100,50,10,'mA')},
      solve({v,i}){
        const out=Math.min(3.3,v-.3),heat=(v-out)*i
        return show(i===100&&v===3.6,{'Rail':V(out),'Loss as heat':mw(heat),'Load power':mw(out*i)},
          v<3.6?'The regulator has run out of room. In this simplified model the rail trails the input by 0.3 V.':'The rail holds at 3.3 V. Raising the input adds heat without raising the output.',{out,heat})
      }
    },
    timer:{
      controls:{mode:choice('Timer mode',{repeat:'Free-running',once:'One pulse'}),r:range('Timing resistor R',10,100,20,10,'kΩ'),c:range('Timing capacitor',1,10,5,1,'µF')},
      solve({mode,r,c}){
        const astable=mode==='repeat'
        const hi=astable?Math.LN2*(10+r)*c:Math.log(3)*r*c,lo=astable?Math.LN2*r*c:0
        return show(!astable&&r*c===200,{'High time':nice(hi,1)+' ms','Low time':astable?nice(lo,1)+' ms':'Wait','Rate':astable?nice(1000/(hi+lo))+' Hz':'Triggered'},
          astable?'Charge through 10 kΩ plus R. Discharge through R only. The unequal paths make the high part longer.':'The trigger starts one charge from zero. At two thirds of the rail the pulse ends. Another trigger is needed.',{hi,lo,astable})
      }
    },
    gates:{
      controls:{kind:choice('Combine the inputs',{and:'AND',or:'OR',xor:'XOR',nand:'NAND',nor:'NOR',xnor:'XNOR'}),a:toggle('Input A','0','1'),b:toggle('Input B','0','1')},
      solve({kind,a,b}){
        const f=(x,y)=>({and:x&y,or:x|y,xor:x^y,nand:1-(x&y),nor:1-(x|y),xnor:1-(x^y)})[kind]
        const p=+(a==='on'),q=+(b==='on'),z=f(p,q)
        return show(kind==='nand'&&p===1&&q===1,{'Inputs':`${p} ${q}`,'Output':String(z)},
          `For A = ${p} and B = ${q}, ${kind.toUpperCase()} gives ${z}. The highlighted row is one of four possible cases.`,{f,p,q,z})
      }
    },
    bus:{
      controls:{a:toggle('Enable A · drives 0 V','No','Yes'),b:toggle('Enable B · drives 3 V','No','Yes'),receiver:choice('Idealized 5 V receiver',{ttl:'TTL-like',mos:'CMOS-like'})},
      solve({a,b,receiver}){
        const left=a==='on',right=b==='on',min=receiver==='ttl'?2:3.5
        const label=left&&right?'Conflict':left?'0 V':right?'3 V':'Floating'
        const bit=left===right?'Unknown':left?'0':3>=min?'1':'Uncertain'
        return show(right&&!left&&min===2,{'Shared line':label,'High needs':V(min),'Bit':bit},
          left&&right?'Two outputs disagree. This can damage real parts. Turn off one driver.':!left&&!right?'Both outputs are disconnected. A floating line has no guaranteed value.':left?'A alone drives low. Both illustrated receivers can read it.':min===2?'3 V clears this high threshold by 1 V.':'3 V is in the undefined band. A high at the source can fail to register as high.',{left,right,bit})
      }
    },
    clock:{
      controls:{d:toggle('Data D now','0','1')},
      memory:{q:0,count:0,history:''},
      actions:{tick:'Send rising edge'},
      step({d},mem){
        const q=+(d==='on')
        return {q,count:(mem.count+1)%4,history:(mem.history+q).slice(-6)}
      },
      solve({d},{q,count,history}){
        return show(history.endsWith('01')&&d==='off',{'D now':String(+(d==='on')),'Stored Q':String(q),'Counter':count.toString(2).padStart(2,'0')},
          `Last samples in order · ${history||'none yet'}. The separate two-bit counter advances on every rising edge, even when D stays still.`,{q,count,history})
      }
    },
    board:{
      controls:{end:choice('Loose resistor leg',{same:'A2',next:'B3',gap:'F3'}),pol:choice('LED direction',{wrong:'Bar at row 3',right:'Bar at row 5'})},
      solve({end,pol}){
        const connected=end==='next',on=connected&&pol==='right'
        return show(on,{'Path to row 3':connected?'Joined':'Open','LED':on?'Lit':'Dark','Current':ma(on?2:0)},
          end==='same'?'A2 and C2 share metal. Both ends of the resistor sit at the same potential and the LED has no feed.':end==='gap'?'F3 is across the centre gap. It does not touch D3.':on?'The path runs from 3 V through 500 Ω, then the LED, then return.':'The strips are right, but the LED is facing against the intended current.',{on})
      }
    },
    repair:{
      controls:{fault:choice('Sealed board',{fern:'Fern',iris:'Iris',sage:'Sage'}),probe:choice('Red voltage probe',{feed:'Feed',x:'Node X',ret:'Return'}),diagnosis:choice('Your diagnosis',{wait:'Choose fault',open:'Upper open',short:'Lower bypassed',ok:'No fault'})},
      solve({fault,probe,diagnosis}){
        const problem={fern:'short',iris:'open',sage:'ok'}[fault]
        const v=problem==='ok'?1.5:0,i=problem==='open'?0:problem==='short'?3:1.5
        const correct=diagnosis===problem
        return show(correct&&probe==='x',{'Probe to return':V({feed:3,x:v,ret:0}[probe]),'Supply current':ma(i)},
          probe!=='x'?'The black probe stays at return. Check the middle node as well as the current.':diagnosis==='wait'?'Two faults can both give zero volts here. Look for a current path.':!correct?'Trace from the feed through both resistors. Would that fault allow this current?':problem==='open'?'Yes. No current enters, and the lower resistor ties X to return.':problem==='short'?'Yes. The lower resistor is bypassed, leaving only the upper 1 kΩ.':'Yes. Equal resistors share 3 V equally.',{correct,v,i})
      }
    },
    codes:{
      controls:{v:range('Sample voltage',0,4.9,1.3,.1,'V'),bits:choice('Converter width',{two:'2 bits',three:'3 bits',four:'4 bits'},'three')},
      solve({v,bits}){
        const n={two:2,three:3,four:4}[bits],levels=2**n,step=5/levels
        const code=Math.min(levels-1,Math.floor(v/step)),bin=code.toString(2).padStart(n,'0')
        return show(bin==='101'&&v===3.4,{'Step':nice(step,4)+' V','Code':bin,'Decimal':String(code)},
          `Inputs from ${nice(code*step,4)} V up to but excluding ${nice((code+1)*step,4)} V share this code. The original voltage is no longer recoverable exactly.`,{n,levels,step,code,bin})
      }
    },
    harvest:{
      controls:{light:range('Light at the sensor',0,100,25,5,'%'),cut:range('Comparator reference',1,4,2.5,.5,'V')},
      memory:{history:''},actions:{tick:'Record a sample'},
      step({light,cut},{history}){
        return {history:(history+Number(Math.max(.2,5-light*.05)<cut)).slice(-4)}
      },
      solve({light,cut},{history}){
        const v=Math.max(.2,5-light*.05),bit=Number(v<cut),count=[...history].filter(x=>x==='1').length
        return show(history==='0011'&&bit===0,{'Sensor X':V(v),'Live bit':String(bit),'Stored':history.padStart(4,'·')},
          (history.length?`Bright readings so far · ${count} of ${history.length}. `:'No samples recorded yet. ')+(history.length===4?`A rule asking for at least three votes would say “${count>=3?'bright':'dim'}”.`:'Fill the register to run a four-sample rule.'),{v,bit,count,history})
      }
    },
    cell:{
      controls:{i:range('Recorder current',0,50,10,5,'mA'),r:range('Internal resistance',5,25,10,5,'Ω')},
      solve({i,r}){
        const loss=i*r/1000,v=3-loss
        return show(i===20&&r===15,{'Terminal X':V(v),'Internal drop':V(loss),'Inside heat':mw(loss*i)},
          i===0?'Nothing draws current. X reads the full 3 V for every resistance.':(v>=2.7?'The recorder has enough voltage to start.':'The recorder would fail its startup check.')+
          ` At the instant of this test, ${ma(i)} through ${r} Ω takes ${V(loss)} from the 3 V source.`,{v})
      }
    },
    routes:{
      controls:{left:choice('Left selector',{up:'Upper',down:'Lower'}),right:choice('Right selector',{up:'Upper',down:'Lower'},'down'),link:choice('Upper link',{intact:'Intact',cut:'Broken'})},
      solve({left,right,link}){
        const joined=left===right,lit=joined&&(left==='down'||link==='intact')
        return show(lit&&link==='cut',{'Route':lit?(left==='up'?'Upper':'Lower'):'Open','Lamp':lit?'Lit':'Dark'},
          lit?'Trace from the long plate through each selector, the lamp and back to the short plate.':joined?'Both selectors agree, but the break in the upper link interrupts the path.':'The two selectors reach different wires. No complete path exists.',{lit})
      }
    },
    tune:{
      controls:{c:choice('Capacitance',{small:'1 µF',large:'4 µF'}),r:choice('Total loss',{low:'50 Ω',high:'150 Ω'},'high'),hz:range('Generator frequency',200,3000,1600,50,'Hz')},
      solve({c,r,hz}){
        const cap=c==='small'?1e-6:4e-6,loss=r==='low'?50:150,peak=1/(2*pi*Math.sqrt(.01*cap))
        const current=f=>1000/Math.hypot(loss,2*pi*f*.01-1/(2*pi*f*cap))
        const i=current(hz)
        return show(hz===800&&i>19,{'Peak near':nice(peak,1)+' Hz','Current RMS':ma(i),'At peak':ma(1000/loss)},
          Math.abs(peak-hz)<10?'Very near the peak. The resistor sets the current limit.':hz<peak?'Below the peak, the capacitor dominates. Raise the frequency to draw more current.':'Above the peak, the coil dominates. Lower the frequency to draw more current.',{current,i,peak})
      }
    },
    pinout:{
      controls:{gate:choice('Which gate?',{a:'Gate A',b:'Gate B'}),pin:range('Test pin',1,8,1)},
      solve({gate,pin}){
        const names=['A1','A2','AY','0 V','BY','B2','B1','V+']
        const name=names[pin-1],wanted=gate.toUpperCase()+'Y',ok=name===wanted
        return show(ok&&gate==='b',{'Pin number':String(pin),'Signal':name,'Looking for':wanted},
          ok?'Found the output. The little circle at the end of the gate tells you that the AND result is inverted.':pin===8||pin===4?'This is a supply pin shared by both gates. Find a name ending in Y.':name.endsWith('Y')?'That is the output of the other gate. Match the first letter too.':'This is an input. Look for the letter Y on the output side of the gate.',{names})
      }
    },
    sound:{
      controls:{bias:range('Reference voltage',.5,4.5,1,.5,'V'),r:range('Feedback resistance',5,35,10,5,'kΩ')},
      solve({bias,r}){
        const amp=.1*r,lo=Math.max(0,bias-amp),hi=Math.min(5,bias+amp),clip=bias<amp||5-bias<amp
        const out=t=>Math.max(0,Math.min(5,bias-amp*Math.sin(2*pi*t)))
        return show(bias===2.5&&r===20,{'Lowest':V(lo),'Highest':V(hi),'Peak to peak':V(hi-lo)},
          (clip?'Clipping cuts off part of the wave. Move the reference or reduce the gain.':'The full swing fits between the rails.')+
          ` A gain of −${r} requests ${V(amp)} on either side of ${V(bias)}.`,{lo,hi,clip,out})
      }
    },
    coupler:{
      controls:{i:range('LED current',0,8,2,1,'mA'),ratio:choice('Current transfer ratio',{low:'25%',high:'50%'},'high')},
      solve({i,ratio}){
        const want=i*(ratio==='low'?.25:.5),ic=Math.min(want,1.4),v=3-ic*2
        const bit=v<=.8?'0':v>=2?'1':'Uncertain'
        return show(ratio==='low'&&i===5,{'Collector':ma(ic),'Node X':V(v),'Bit':bit},
          i===0?'No light reaches the transistor. The pull-up holds X high.':ic<want?'The pull-up limits the current. Driving the LED harder cannot lower X past 0.2 V.':`Light requests ${ma(want)} in the collector. `+(bit==='Uncertain'?'X falls between the guaranteed logic ranges.':bit==='0'?'X is at or below 0.8 V.':'X is at or above 2 V.'),{v,bit})
      }
    }
  }
  function defaults(id){
    return Object.fromEntries(Object.entries(models[id].controls).map(([k,s])=>[k,s.start]))
  }
  return {models,defaults,nice}
})()
