// Original figures. Coordinate system 320 × 190. Text alternatives live in the reader.
const circuitFigures = (() => {
  const t=(x,y,s,cl='',anchor='middle')=>`<text x="${x}" y="${y}" class="${cl}" text-anchor="${anchor}">${s}</text>`
  const p=(d,cl='')=>`<path d="${d}" class="${cl}"/>`
  const dot=(x,y,r=3,cl='node')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${cl}"/>`
  const box=(x,y,w,h,cl='part',r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${cl}"/>`
  const label=(x,y,s,w=62,cl='badge')=>box(x-w/2,y-13,w,26,cl,9)+t(x,y+5,s,'bold')
  const arr=(x,y,x2,y2,cl='accent')=>{
    const a=Math.atan2(y2-y,x2-x)
    const pt=d=>`${x2-7*Math.cos(a+d)},${y2-7*Math.sin(a+d)}`
    return p(`M${x} ${y}L${x2} ${y2}M${pt(.52)}L${x2} ${y2} ${pt(-.52)}`,cl)
  }
  const ground=(x,y)=>p(`M${x} ${y}v6m-12 0h24m-20 5h16m-11 5h6`)
  const hor=(x,y,w=46)=>box(x,y-7,w,14,'part',1)
  const vert=(x,y,h=32)=>box(x-7,y,14,h,'part',1)
  const cell=(x,y)=>p(`M${x-15} ${y-4}h30m-23 9h16`)+t(x-18,y-10,'+','bold')
  const segment=(x,y,width,on,cl='')=>dot(x,y)+dot(x+width,y)+p(`M${x} ${y}l${width} ${on?0:-18}`,cl)
  const seq=(count,f)=>Array.from({length:count},(_,k)=>f(k)).join('')
  const line=(n,f,cl='trace')=>p('M'+seq(n+1,i=>{let [x,y]=f(i/n);return `${x.toFixed(2)} ${y.toFixed(2)} `}),cl)
  const led=(x,y,reverse,lit)=>`<g transform="translate(${x},${y}) rotate(${reverse?180:0})">`+
    (lit?dot(0,0,23,'glow'):'')+p('M-12 -11H12L0 10ZM-12 10H12','part')+arr(13,-5,23,-15)+arr(17,1,27,-9)+'</g>'
  const transistor=(x,y,photo=false)=>`<g transform="translate(${x},${y})">`+
    dot(0,0,24,'part')+p('M-9 -14v28M-9 -6L9 -18V-28M-9 6L9 18V28')+arr(-9,6,8,17,'')+
    (photo?arr(-50,-20,-28,-10)+arr(-50,-5,-28,5):p('M-9 0H-38'))+'</g>'
  const tri=(x,y)=>p(`M${x} ${y-38}l78 38 -78 38Z`,'part')+t(x+13,y-10,'+','bold')+t(x+13,y+21,'−','bold')
  const waveGrid=()=>seq(5,i=>p(`M40 ${24+30*i}H300`,'grid'))+seq(6,i=>p(`M${40+52*i} 24V144`,'grid'))
  const fmt=circuits.nice
  return {
    charge({n,join},{a,b}){
      const sphere=(x,c,name)=>dot(x,84,45,'part')+t(x,29,name,'bold')+
        (c?seq(Math.abs(c),i=>t(x+((i%4)-(Math.min(4,Math.abs(c)-4*Math.floor(i/4))-1)/2)*16,81+Math.floor(i/4)*21,c>0?'+':'−','bold')):t(x,89,'neutral'))+
        p(`M${x} 129v26m-22 0h44`)
      return p('M119 84h22m38 0h22')+segment(141,84,38,join==='on')+sphere(74,a,'A')+sphere(246,b,'B')+
        t(160,180,n+' electrons moved at first','note')
    },
    loop({v,r},{on}){
      return p('M53 85V51H125M177 51H249V76M249 114V145H53V94',on?'trace':'')+
        cell(53,89)+segment(125,51,52,on,on?'trace':'')+vert(249,76,38)+t(151,23,on?'Closed':'Open','bold')+
        t(83,100,v+' V','bold')+t(227,100,r+' Ω','bold','end')+t(151,173,on?'Current returns to −':'The path is broken','note')+
        (on?arr(206,145,164,145):'')
    },
    paths({r,probe},{series}){
      const volt=probe!=='s',selA=probe==='a',my=series?(selA?57:130):94
      let s=cell(37,93)+t(55,99,'3 V','','start')+p('M37 89V24H86M37 98V165H146M116 24H146')
      s+=volt?p('M86 24h30'):dot(101,24,15,'part')+t(101,29,'A','bold')
      if(series){
        s+=p('M146 24V41M146 73V114M146 146V165')+vert(146,41)+vert(146,114)+
          t(133,61,'A · 1k','','end')+t(133,135,'B · '+r+'k','','end')
        if(volt)s+=p(`M146 ${my-27}H242v12m0 30v12H146`)+dot(146,my-27)+dot(146,my+27)+dot(242,my,15,'part')+t(242,my+5,'V','bold')
      }else{
        s+=p('M146 24H247V78M247 110V165H146M146 24V78M146 110V165')+dot(146,24)+dot(146,165)+
          vert(146,78)+vert(247,78)+t(136,53,'A · 1k','','end')+t(257,53,'B · '+r+'k','','start')
        const x=selA?146:247
        if(volt)s+=p(`M${x} 65H196v14m0 30v15H${x}`)+dot(x,65)+dot(x,124)+dot(196,94,15,'part')+t(196,99,'V','bold')
      }
      return s+t(160,184,'k = kΩ','note')
    },
    bands({pair,mult,tol},{r}){
      const colors={black:'#1d2427',red:'#c02d35',brown:'#7d3f26',orange:'#f78925',violet:'#8047b1',yellow:'#ffdc35',gold:'#c69a33',silver:'#a6b1b9'}
      return p('M18 62H302','muted')+box(52,37,216,50,'ceramic',20)+
        [pair,({brown:'black',yellow:'violet',red:'red'})[pair],mult,tol].map((c,i)=>{
          const x=[73,120,167,222][i]
          return `<rect x="${x}" y="37" width="14" height="50" stroke="none" fill="${colors[c]}"/>`+
            t(x+7,29,i<2?'D'+(i+1):i===2?'×':'±','bold')+t(x+7,108,c,'tiny')
        }).join('')+p('M64 144H126M194 144H256')+hor(126,144,68)+t(160,177,'R1 · '+r+' Ω','bold')
    },
    divider({w,load},{v}){
      const y=142-1.04*w
      return p('M89 20V38M89 142V158')+vert(89,38,104)+t(73,95,'10 kΩ','','end')+t(89,15,'5 V','bold')+ground(89,158)+
        arr(169,y,99,y)+dot(169,y,4)+p(`M169 ${y}H244`)+t(170,y-10,'X · '+fmt(v)+' V','bold')+
        (load==='ideal'?dot(246,y,4,'part')+t(230,179,'No load','note'):
          p(`M244 ${y}V${y+7}M244 ${y+25}V158`)+vert(244,y+7,18)+ground(244,158)+box(225,y+2,38,28,'dash')+t(218,y+22,load==='small'?'2.5 kΩ':'10 kΩ','','end'))
    },
    scope(s,{sample}){
      return waveGrid()+p('M40 24V144M40 84H300')+line(800,f=>[40+260*f,84-26*sample(f)])+
        t(20,36,'+2')+t(20,89,'0')+t(20,141,'−2')+t(20,15,'V','bold')+t(40,169,'0 s')+t(170,169,'0.5 s')+t(294,169,'1 s')
    },
    delay({ms,r,c},{at,v}){
      return t(54,19,'Step in','bold')+p('M54 24V34M54 64V101M38 101H70M38 109H70M54 109V144')+
        vert(54,34,30)+ground(54,144)+dot(54,82)+t(70,54,r+' kΩ','','start')+t(54,183,c+' µF')+
        p('M130 26H295','grid')+p('M130 23V146H295')+
        line(250,f=>[130+165*f,146-at(f*1000)*40])+dot(130+ms*.165,146-v*40,5,'point')+
        t(127,16,'3 V')+t(130,167,'0')+t(286,167,'1 s')
    },
    filter({hz},{low,gain}){
      return p('M46 28V44M46 78V112M31 112H61M31 120H61M46 120V146')+vert(46,44,34)+ground(46,146)+
        t(46,20,'1 V in','bold')+box(22,low?100:37,48,low?32:48,'dash')+t(84,67,'R')+t(84,121,'C')+
        p('M112 34H294M112 84H294M203 34V134','grid')+p('M112 34V134H294')+
        line(140,f=>[112+182*f,134-100*gain(10**(1+f*2))])+dot(112+91*(Math.log10(hz)-1),134-100*gain(hz),5,'point')+
        t(121,24,'100%')+t(112,156,'10')+t(203,156,'100')+t(289,156,'1k')+t(203,180,'Frequency (Hz)','note')
    },
    relay({drive,contact},{pulled,lit}){
      const y=pulled?49:85
      return t(60,21,'Coil','bold')+t(220,21,'Contacts','bold')+
        box(29,39,61,96,'part')+p('M58 45'+('c34 0 34 18 0 18').repeat(4)+'v11')+
        p(`M90 79L154 ${y}`,'dash')+p('M141 134V68M203 49H227M203 85H227')+
        dot(141,68)+dot(203,49)+dot(203,85)+p(`M141 68L203 ${y}`,'trace')+
        t(239,41,'NO','','start')+t(239,77,'NC','','start')+
        p(`M227 ${contact==='no'?49:85}H285V134H181M173 134H141`)+dot(241,134,16,lit?'glow':'part')+
        p('M231 124l20 20m-20 0l20 -20')+p('M173 121v26M181 127v14')+t(160,122,'+')+
        t(61,163,drive==='on'?'Drive on':'Drive off')+t(229,173,lit?'Indicator lit':'Indicator dark','bold')
    },
    turns({n},{v,ac}){
      return p('M55 77V39H144M144 39'+('c-22 0 -22 18 0 18').repeat(6)+'H55V109M176 39H268V77M268 109V147H176')+
        p('M176 39'+('c22 0 22 18 0 18').repeat(6),ac?'trace':'')+p('M155 34V153M165 34V153')+
        vert(268,77)+dot(55,93,16,'part')+(ac?p('M43 93q6-15 12 0t12 0'):p('M47 91h16m-14 5h4m5 0h4'))+
        t(97,24,'20 turns','bold')+t(225,24,n+' turns','bold')+t(250,99,'1 kΩ','','end')+
        t(98,174,ac?'1 V AC':'Steady DC')+t(235,174,fmt(v)+' V')
    },
    junction({kind,v},{out,y}){
      let symbols=''
      if(kind==='single')symbols=p('M16 94H43M65 94H106M43 82V106L65 94ZM65 82V106','part')+t(55,135,'Forward')
      if(kind==='bridge'){
        symbols=p('M18 93L61 50 104 93 61 136Z')+seq(4,i=>{
          const x=[39.5,82.5,82.5,39.5][i],a=[-45,-135,-45,-135][i]
          return `<g transform="translate(${x},${i<2?71.5:114.5}) rotate(${a})">`+p('M-8 -7V7L7 0ZM7 -8V8','part')+'</g>'
        })+t(61,38,'+')+t(61,155,'−')+t(11,98,'~')+t(112,98,'~')
      }
      if(kind==='clamp')symbols=p('M17 45H40M74 45H94V83M94 105V144')+hor(40,45,34)+p('M82 105H106L94 83ZM78 79L82 83H106L110 87','part')+ground(94,144)+t(54,30,'1 kΩ')+t(63,99,'Z')
      return symbols+p('M133 97H300M216 35V159')+t(216,22,'X (V)','bold')+t(137,118,'−5')+t(297,118,'+5')+
        line(200,f=>[133+166*f,97-out(10*f-5)*13])+dot(216+v*16.6,97-y*13,5,'point')+t(215,180,'Input (V)','note')
    },
    beacon({pol,r,duty},{i}){
      return p('M50 64V28H127M183 28H251V60M251 82V112H50V73')+cell(50,68)+hor(127,28,56)+t(155,55,r+' Ω')+
        t(85,76,'3 V')+led(251,71,pol==='r',i>0)+t(202,79,i?'Lit':'Off','bold')+p('M30 159H290','grid')+
        p(`M30 159V134H${30+duty*2.6}V159H290`,'trace')+t(160,181,`${duty}% on · one cycle`)
    },
    optics({m,source,glass},{pass}){
      const x=100+m*38,h=12+m*10
      return dot(36,90,13,source==='red'?'glow':'part')+
        p(`M49 90L${x} ${90-h}V${90+h}Z`,'beam')+
        seq(3,i=>arr(49,90,pass?x-7:80,90+(i-1)*(pass?h-5:7),source==='ir'?'dash':'accent'))+
        box(82,39,9,102,glass==='dark'?'node':glass==='filter'?'glow':'part',3)+
        box(x-5,78,10,24,pass?'badge':'part',3)+t(47,22,source==='red'?'Red':'Infrared')+
        t(x,22,'Sensor','bold')+t(61,159,'Window','note')+t(194,179,m+' m from source','bold')
    },
    sensor({r},{v}){
      return t(169,18,'5 V','bold')+p('M169 23V32M169 64V91M169 147V158M169 78H225')+
        vert(169,32)+t(150,53,r+' kΩ','','end')+dot(169,78)+label(258,78,'X '+fmt(v)+' V',82)+
        transistor(160,119,true)+t(74,118,'Light')+t(195,108,'C')+t(190,148,'E')+ground(169,158)+t(215,175,'0 V')
    },
    drive({b,r},{v}){
      return t(169,18,'5 V','bold')+p('M169 23V32M169 64V91M169 147V158M169 78H225')+
        vert(169,32)+t(150,53,r==='one'?'1 kΩ':'2 kΩ','','end')+dot(169,78)+label(258,78,'X '+fmt(v)+' V',82)+
        transistor(160,119)+t(80,104,b+' µA','bold')+arr(32,119,122,119)+t(127,101,'B')+
        t(195,107,'C')+t(191,147,'E')+ground(169,158)+t(215,174,'0 V')
    },
    inverter({bit},{n,v,open}){
      const sw=(y,on,name)=>p(`M102 ${y}H143`,'dash')+t(125,y-12,name,'bold')+
        (open?(p(`M173 ${y-18}l${on?0:23} 36`,on?'trace':'')+dot(173,y-18)+dot(173,y+18)):
          box(154,y-18,38,36,'part')+t(173,y+6,'?','bold'))+
        t(218,y+5,open?(on?'on':'off'):'')
      return t(173,16,'3 V','bold')+p('M173 22V36M173 72V118M173 154V168M173 95H235M74 95H102V54M102 95V136')+
        sw(54,!n,'pMOS')+sw(136,n,'nMOS')+dot(102,95)+dot(173,95,4)+ground(173,168)+
        t(47,74,'Input')+label(47,95,bit==='on'?'3 V':'0 V',54)+
        label(264,95,'X · '+(open?v+' V':'?'),72)+t(212,180,'0 V')+
        (open?p(n?'M173 95V118M173 154V168M173 95H228':'M173 22V36M173 72V95H228','trace'):'')
    },
    latch({gate},{latched}){
      return t(56,19,'Supply','bold')+p('M56 24V37M56 69V93M56 117V157')+vert(56,37)+t(74,57,'Load','','start')+
        p('M43 93H69L56 117ZM41 117H71M61 108L84 132H103','part')+ground(56,157)+t(91,154,'Gate')+
        t(222,24,'Gate pulse','bold')+t(222,109,'Load current','bold')+p('M145 73H300M145 154H300','grid')+
        p(gate==='none'?'M145 73H300':'M145 73H166V43H192V73H300','trace')+
        p(gate==='none'?'M145 154H300':`M145 154H166V125H${latched?300:gate==='reset'?250:192}${latched?'':'V154H300'}`,'accent')+
        t(222,179,'Time →','note')
    },
    gain({v,r},{y}){
      return tri(108,58)+p('M56 43H108M108 74H76V119H141M187 119H220V58H186M220 58H252M76 119V134M76 162V168')+
        dot(76,119)+dot(220,58)+hor(141,119)+vert(76,134,28)+ground(76,168)+t(96,154,'1 kΩ','','start')+
        t(164,143,r+' kΩ')+t(33,48,v+' V','bold')+label(271,58,'X '+fmt(y)+' V',82)+
        t(211,174,'Negative feedback','note')
    },
    threshold({v},{threshold,high,band}){
      const x=u=>32+u*51
      return tri(118,57)+p('M82 42H118M82 72H118M196 57H239')+label(50,42,'X '+v+' V',78)+
        label(50,75,threshold+' V',78,'part')+label(261,57,high?'High':'Low',64)+
        p('M32 143H287')+(band?box(x(2),130,51,26,'badge'):'')+
        (band?[2,3]:[2.5]).map(z=>p(`M${x(z)} 122v40`,'dash')+t(x(z),181,z+' V')).join('')+
        dot(x(v),143,5,'point')+t(x(v),114,'X','bold')+t(33,166,'0 V')+t(286,166,'5 V')
    },
    supply({v,i},{out}){
      const w=260*out/v
      return label(43,58,v+' V',58,'part')+p('M72 58H102M218 58H247M160 85V98')+ground(160,98)+
        box(102,31,116,54,'badge',12)+t(160,53,'Regulator','bold')+t(160,73,'3.3 V target','tiny')+
        label(273,58,fmt(out)+' V',68,'part')+t(267,93,i+' mA')+
        box(30,136,260,16,'glow',4)+box(30,136,w,16,'badge',4)+t(30,174,'To load','bold','start')+t(290,174,'Heat','bold','end')
    },
    timer(s,{hi,lo,astable}){
      const total=astable?2*(hi+lo):1.5*hi
      const at=f=>{
        const ms=total*f,now=astable?ms%(hi+lo):ms
        if(now<hi)return astable?1-2/3*2**(-now/hi):1-3**(-now/hi)
        return astable?2/3*2**(-(now-hi)/lo):0
      }
      const level=f=>(astable?total*f%(hi+lo):total*f)<hi
      return p('M61 16V95H298M61 108V151H298')+p('M61 45H298M61 70H298','grid')+
        t(31,50,'⅔ Vcc','tiny')+t(31,75,'⅓ Vcc','tiny')+t(31,132,'Out','bold')+
        line(500,f=>[61+237*f,95-75*at(f)])+line(500,f=>[61+237*f,level(f)?112:151],'accent')+
        t(57,174,'0')+t(298,174,fmt(total,1)+' ms','','end')
    },
    gates({kind},{p:a,q:b,z,f}){
      const and=kind.endsWith('and'),xor=kind==='xor'||kind==='xnor',neg=kind.startsWith('n')||kind==='xnor'
      return t(87,33,kind.toUpperCase(),'bold')+p('M34 76H73M34 110H73M134 93H175')+t(23,68,'A '+a,'bold')+t(23,130,'B '+b,'bold')+
        (and?p('M61 59H100A34 34 0 0 1 100 127H61Z','part'):p('M60 59Q88 93 60 127Q119 129 145 93Q119 57 60 59Z','part'))+
        (xor?p('M51 59Q79 93 51 127'):'')+(neg?dot(and?140:151,93,6,'part'):'')+t(170,78,'Y '+z,'bold')+
        t(218,30,'A')+t(251,30,'B')+t(286,30,'Y','bold')+
        seq(4,i=>(i===a*2+b?box(201,42+i*34,103,28,'badge')+t(192,62+i*34,'›','bold'):'')+
          [i>>1,i%2,f(i>>1,i%2)].map((v,j)=>t(218+j*34,62+i*34,v,j===2?'bold':'')).join(''))
    },
    bus(s,{left,right,bit}){
      const driver=(y,v,on,k)=>p(`M48 ${y}H75M75 ${y-23}l46 23 -46 23ZM121 ${y}h13M166 ${y}H190`,'part')+
        t(27,y+5,v+' V','bold')+segment(134,y,32,on,on?'trace':'')+
        t(93,y-35,k+' · '+(on?'on':'Z'),'bold')+p(`M91 ${y-15}v-12`)
      return driver(63,0,left,'A')+driver(148,3,right,'B')+p('M190 63V148M190 104H221')+dot(190,104)+
        box(221,74,91,61,'badge',10)+t(266,97,'Receiver','tiny')+t(266,118,bit,'bold')+t(190,40,'Bus')
    },
    clock({d},{q,count,history}){
      return box(100,18,109,83,'part',7)+p('M39 43H100M209 43H279M41 82H100M100 74l11 8-11 8')+
        t(119,48,'D','bold')+t(190,48,'Q','bold')+label(29,43,+(d==='on'),34)+label(291,43,q,34)+
        p('M20 89h12V74H46V82','trace')+t(155,50,'FF')+t(155,83,'Clock')+
        label(264,91,count.toString(2).padStart(2,'0'),50,'part')+t(264,116,'Count','tiny')+
        t(49,153,'History')+seq(6,i=>label(105+i*36,149,history.padStart(6,'·')[i],29,i>=6-history.length?'badge':'part'))+
        t(200,182,'Oldest to newest →','note')
    },
    board({end,pol},{on}){
      const X=i=>40+i*24+(i>4?26:0),Y=i=>32+i*29
      const x=X({same:0,next:1,gap:5}[end]),y=Y(end==='same'?1:2)
      const dx=x-88,dy=y-61,length=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI
      const resistor=end==='same'?p('M88 61V78H40V61','trace')+hor(51,78,26):
        `<g transform="translate(88 61) rotate(${angle})">`+p(`M0 0H${length}`,'trace')+hor(length/2-13,0,26)+'</g>'
      return seq(10,i=>t(X(i),18,'ABCDEFGHIJ'[i],'bold'))+
        seq(5,r=>t(14,Y(r)+5,r+1)+box(30,Y(r)-9,116,18,'strip')+box(176,Y(r)-9,116,18,'strip')+
          seq(10,i=>dot(X(i),Y(r),2.6)))+
        p('M161 25V159','grid')+p('M64 61V46H21M64 148V170H32','accent')+
        t(13,50,'+','bold')+t(27,182,'0 V','bold')+t(78,182,'3 V feed at B2','tiny','start')+
        resistor+dot(88,61,4,'point')+dot(x,y,4,'point')+
        p('M112 90V108M112 130V148')+led(112,119,pol==='wrong',on)+dot(112,90,4,'point')+dot(112,148,4,'point')+
        t(250,182,'R · 500 Ω','bold')
    },
    repair({probe,fault}){
      const y={feed:23,x:93,ret:161}[probe]
      return p('M109 23V42M109 74V111M109 143V161M109 161H260V115')+ground(109,161)+
        vert(109,42)+vert(109,111)+t(87,63,'1 kΩ','','end')+t(87,132,'1 kΩ','','end')+
        [23,93,161].map((a,i)=>dot(109,a,4)+t(84,a+5,['3 V','X','0 V'][i],'bold','end')).join('')+
        arr(238,93,117,y)+dot(260,93,22,'part')+t(260,98,'V','bold')+t(239,32,fault.toUpperCase(),'bold')
    },
    codes({v},{levels,code,bin}){
      const h=126/levels,w=246/levels
      return p('M42 22V153H288')+box(42+code*w,27,w,126,'strip',0)+
        p('M42 153'+seq(levels,i=>`h${w}${i<levels-1?'v-'+h:''}`),'trace')+
        dot(42+246*v/5,153-code*h,5,'point')+t(42,177,'0 V')+t(288,177,'5 V')+t(166,177,'Sample')+
        t(22,45,levels-1)+t(22,153,0)+t(165,17,'Code · '+bin,'bold')
    },
    harvest({cut},{v,bit,history}){
      return t(55,22,'Sensor','bold')+t(190,16,'Compare','bold')+label(54,73,'X '+fmt(v)+' V',88)+
        label(54,43,cut+' V',64,'part')+p('M86 43H141M98 73H141')+tri(141,58)+arr(219,58,256,58)+label(278,58,bit,39)+
        t(276,95,'Live','bold')+p('M274 107V136H239','dash')+
        t(45,142,'Stored','bold')+seq(4,i=>label(99+39*i,136,history.padStart(4,'·')[i],33,i>=4-history.length?'badge':'part'))+
        t(155,177,'Oldest to newest →','note')
    },
    cell({i,r},{v}){
      return box(15,27,133,138,'dash',10)+t(82,18,'3 V pack','bold')+
        p('M49 96V56H78M116 56H222V86M222 126V144H49V105')+cell(49,100)+hor(78,56,38)+
        t(97,84,r+' Ω')+t(103,108,'Inside','tiny')+dot(174,56)+t(205,41,'X · '+fmt(v)+' V','bold')+
        box(168,86,108,40,'part',8)+t(222,111,'Recorder')+arr(294,66,294,125)+t(237,171,i+' mA','bold')+
        dot(174,144)+ground(174,144)
    },
    routes({left,right,link},{lit}){
      const a=left==='up'?49:103,b=right==='up'?49:103,on=lit?'trace':''
      return t(74,22,'Left','bold')+t(244,22,'Right','bold')+
        p('M28 108V76H60M260 76H292V142H182M138 142H28V117',on)+cell(28,112)+t(58,126,'3 V')+
        p(`M60 76L105 ${a}M260 76L215 ${b}`,on)+p('M105 103H215',a===103?on:'')+
        p(link==='intact'?'M105 49H215':'M105 49H149M171 49H215',a===49?on:'')+
        (link==='cut'?dot(149,49,3,'part')+dot(171,49,3,'part')+t(160,36,'Gap','tiny'):'')+
        [105,215].map(x=>dot(x,49)+dot(x,103)).join('')+dot(60,76)+dot(260,76)+
        dot(160,142,22,lit?'glow':'part')+p('M145 127l30 30m-30 0l30 -30')+t(160,184,lit?'Lit':'Dark','bold')
    },
    tune({hz},{current,i,peak}){
      const x=f=>108+184*(f-200)/2800,y=a=>145-5.3*a
      return p('M30 74V33H54M54 65V79M54 79'+('c22 0 22 12 0 12').repeat(3)+'V129M41 129H67M41 137H67M54 137V149H30V104')+
        dot(30,89,15,'part')+p('M20 89q5-14 10 0t10 0')+vert(54,33)+t(77,54,'R')+t(82,102,'L')+t(80,138,'C')+
        t(37,176,'1 V')+p('M108 39H292M108 92H292','grid')+p('M108 33V145H292')+
        p(`M${x(peak)} 33V145`,'dash')+line(240,f=>[108+184*f,y(current(200+2800*f))])+dot(x(hz),y(i),5,'point')+
        t(140,23,'20 mA')+t(110,167,'200')+t(205,176,'Hz')+t(284,167,'3000')
    },
    pinout({gate,pin},{names}){
      const g=gate.toUpperCase()
      const pins=seq(8,i=>{
        const x=i<4?53:130,y=48+33*(i<4?i:7-i)
        return box(x-13,y-8,26,16,i===pin-1?'badge':'part',3)+
          (i===pin-1?dot(x,y,4,'point'):'')+t(i<4?23:160,y+5,names[i],i===pin-1?'bold':'')
      })
      return pins+box(63,24,57,149,'part',8)+p('M81 24a10 10 0 0 0 20 0','part')+
        dot(75,46,4)+t(91,92,'U1','bold')+t(91,112,'Top','tiny')+
        t(248,22,'Gate '+g,'bold')+p('M199 75H224M199 107H224M285 91H305')+
        p('M224 62H251A29 29 0 0 1 251 120H224Z','part')+dot(286,91,6,'part')+
        t(202,62,g+'1')+t(202,128,g+'2')+t(299,73,g+'Y','bold')+t(247,160,'Find '+g+'Y','note')
    },
    sound({bias},{out}){
      return t(40,25,'+0.1 V')+t(40,65,'−0.1 V')+t(40,105,'5 V')+t(40,157,'0 V')+
        p('M77 17V70M77 95V153H298M77 95H298','grid')+p(`M77 43H298M77 ${153-11.6*bias}H298`,'dash')+
        line(180,f=>[77+221*f,43-21*Math.sin(2*Math.PI*f)])+line(180,f=>[77+221*f,153-11.6*out(f)])+
        t(188,87,'Output','bold')+t(189,177,'One cycle →','note')
    },
    coupler({i},{v}){
      return t(59,22,'Emitter','bold')+t(239,22,'3 V','bold')+p('M144 18V171','dash')+
        p('M61 63V87M61 109V148M239 28V37M239 69V86M239 142V148')+
        label(61,49,i+' mA',70,'part')+led(61,98,false,i>0)+vert(239,37)+t(268,58,'2 kΩ')+
        dot(239,77)+p('M239 77H270')+t(283,82,'X','bold')+
        (i>0?arr(100,83,179,83)+arr(100,98,179,98):'')+
        transistor(230,114,true)+t(168,55,'Gap','tiny')+p('M46 148H76M224 148H254')+t(62,173,'Return A')+t(237,173,'Return B')
    }
  }
})()
