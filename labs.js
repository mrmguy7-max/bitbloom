
const labs={
 1:[2,'Spell with switches'],2:[3,'Build a two-bit answer'],3:[3,'Share the workload'],
 5:[2,'Adjust a weight'],6:[2,'Find the repeating pieces'],7:[2,'Follow the brass key'],
 8:[1,'The cost of a surprise'],9:[3,'Train one weight'],10:[1,'Sample a reply'],
 12:[3,'Check the latest record'],14:[0,'Mix a pixel'],15:[3,'Chain the decisions'],
 16:[2,'How much can fit?']
};
function startLab(n){
 const box=qs('#lab');
 const top=`<div class="eyebrow">${icon('lab')} Try it</div><h3>${labs[n][1]}</h3>`;
 let x=0,y=0,w=0,z=0,count=0,swapped=false;
 const html=t=>box.innerHTML=top+t;
 const button=(id,t,active=false,extra='')=>`<button class="${active?'yes':''}" data-lab="${id}" type="button" ${extra}>${t}</button>`;
 function act(fn){box.onclick=e=>{let b=e.target.closest('[data-lab]');if(!b)return;fn(b.dataset.lab);if(!b.isConnected)qs('[data-lab="'+b.dataset.lab+'"]',box)?.focus({preventScroll:true})}}
 const out=t=>qs('output',box).innerHTML=t;
 const report='<output aria-live="polite"></output>';
 const controls=(help,ranges,fn)=>{
 html('<p>'+help+'</p>'+ranges.map(([label,min,max,v,step=1])=>`<label><span class="flex">${label}<b>${v}</b></span><input type="range" min="${min}" max="${max}" aria-label="${label}" step="${step}" value="${v}"></label>`).join('')+report);
 const update=()=>out(fn(...[...box.querySelectorAll('input')].map(el=>{qs('b',el.parentElement).textContent=el.value;return +el.value})));
 box.oninput=update;update()
 };
 if(n===1){
 x=82;function draw(){html('<p>Tap a bit to switch it. Can you turn R into S (83)? Then try A (65).</p><div class="bits">'+[128,64,32,16,8,4,2,1].map(i=>button(i,'<small>'+i+'</small><b>'+(x&i?1:0)+'</b>',x&i,'aria-pressed="'+!!(x&i)+'" aria-label="Bit worth '+i+'"')).join('')+'</div>'+report+button('reset','Reset to R'));out(`<b>${x}</b> · ${x===32?'Space':x<32||x===127?'ASCII control code':x>=128?'Outside basic ASCII':'Letter or symbol <b>'+esc(String.fromCharCode(x))+'</b>'}`)}
 draw();act(a=>{x=a==='reset'?82:x^(+a);draw()})
 }
 if(n===2){
 x=1;y=1;function draw(){html('<p>Switch either input. Watch the carry and the sum change together.</p><div class="labBtns">'+button('x','A = '+x,x)+button('y','B = '+y,y)+'</div>'+report);out(`<b>${x} + ${y} = ${x+y}</b> · Binary ${x&y}${x^y}<br>Carry (AND) ${x&y} &nbsp; Sum (XOR) ${x^y}`)}
 draw();act(a=>{if(a==='x')x^=1;else y^=1;draw()})
 }
 if(n===3)controls('Split 120 identical one-second tasks among workers. Add the time they need to coordinate at the end.',[['Workers',1,12,3],['Coordination in seconds',0,25,5]],(a,b)=>`<b>${Math.ceil(120/a)+b} seconds</b> · ${Math.ceil(120/a)} for the work + ${b} to coordinate. Everyone waits for the last worker.`);
 if(n===5)controls('Change the first weight. The last step keeps positive results and replaces negative ones with zero.',[['First weight',-4,4,2]],a=>`3 × (${a}) + 4 × 1 = ${3*a+4}<br><b>Output ${Math.max(0,3*a+4)}</b>`);
 if(n===6){
 const pieces=course[5].sections[0][1].match(/ ?[a-zA-Z]+|[.?]/g), vocab=[...new Set(pieces)];x=3;
 function draw(){html('<p>Tap any piece. Every occurrence with the same label lights up. This teaching vocabulary covers all 30 tokens.</p><div class="pieces">'+pieces.map((p,i)=>button(i,p.replace(' ','·'),vocab.indexOf(p)+1===x)).join('')+'</div>'+report);
 out(`<b>${vocab[x-1].replace(' ','·')} · ID ${x}</b> · ${pieces.filter(s=>s===vocab[x-1]).length} of 30 tokens`)}
 draw();act(a=>{x=vocab.indexOf(pieces[a])+1;draw()})
 }
 if(n===7||n===9){
 function draw(){
 let r=swapped?'blue':'red',b=swapped?'red':'blue';
 html(`<div class="boxes"><div class="${r}">Brass key<small>${r} box</small></div><div class="${b}">Iron key<small>${b} box</small></div></div><p>${n===9?'Tiny two-answer model. Train on brass in red, then swap colors to test the same weight.':'Which box holds the brass key? Switch the colors without changing the number of times each word appears.'}</p>`+report+'<div class="labBtns">'+(n===9?button('train','Train one step',true,swapped?'disabled':''):'')+button('swap','Swap colors')+(n===9?button('reset','Reset'):'')+'</div>');
 let pr=1/(1+Math.exp(-.5*w*(swapped?-1:1)));
 out(n===7?`<b>${swapped?'Blue':'Red'}</b> · The first statement still connects brass to its box. This demonstration follows a fixed rule.`:`<b>Red ${(pr*100).toFixed(2)}% · Blue ${((1-pr)*100).toFixed(2)}%</b><br>Updates ${count} · Weight ${w.toFixed(4)}<br>Loss ${(-Math.log(swapped?1-pr:pr)).toFixed(4)}${swapped?'<br>Swap back to continue training.':''}`)
 }draw();act(a=>{if(a==='swap')swapped=!swapped;if(a==='train'&&!swapped){w+=.5*(1-1/(1+Math.exp(-.5*w)));count++}if(a==='reset'){swapped=false;w=0;count=0}draw()})
 }
 if(n===8)controls('The next word was “box”. Assign it a probability and compare the penalty for a confident mistake with a near miss.',[['Probability of “box” (%)',1,100,40]],a=>`<b>Loss ${(-Math.log(a/100)).toFixed(3)}</b><div class="lossline"><i style="width:${-Math.log(a/100)/4.606*100}%"></i></div>Smaller loss means a better prediction here.`);
 if(n===10){
 html('<p>Suppose a model gives Red 80% and Blue 20%. Try drawing one answer or a batch. These are invented probabilities.</p>'+report+'<div class="labBtns">'+button(1,'Draw one',true)+button(50,'Draw 50')+button(0,'Reset')+'</div>');
 const show=()=>out(`<b>Red ${x} · Blue ${y}</b><br>${x+y?'Last answer was '+z:'No draws yet'}`);show();act(a=>{if(+a===0)x=y=0;for(let i=0;i<+a;i++){z=Math.random()<.8?'Red':'Blue';z==='Red'?x++:y++}show()})
 }
 if(n===12){
 const records=['9 am · Brass key in red box','11 am · Moved to green drawer','Noon · Moved to coat pocket'];
 x=1;function draw(){html('<p>Tap records to choose which ones a search finds. What can the assistant report?</p><div class="labBtns">'+records.map((r,i)=>button(i,r,x&(1<<i),'aria-pressed="'+!!(x&(1<<i))+'"')).join('')+'</div>'+report);out(x?'<b>Latest available record</b><br>'+records[Math.floor(Math.log2(x))]+'<br>A later, unrecorded move is still possible.':'No available evidence. The assistant should say so.')}
 draw();act(a=>{x^=1<<a;draw()})
 }
 if(n===14)controls('Choose how much red, green and blue light a single pixel emits in this example.',[['Red',0,255,240],['Green',0,255,137],['Blue',0,255,83]],(a,b,c)=>`<span class="pixel" style="background:rgb(${a},${b},${c})"></span>RGB (${a}, ${b}, ${c})`);
 if(n===15)controls('Assume independent steps with the same chance of success and no corrections. This example is not a measured AI error rate.',[['Success per step (%)',80,100,99],['Steps',1,150,100]],(a,b)=>`<b>${((a/100)**b*100).toFixed(2)}%</b> chance that every step succeeds. Independent checks and recovery can change those odds.`);
 if(n===16)controls('Estimate a dense model’s raw weights and an ideal bandwidth ceiling. Assume one full read per token and no competing work.',[['Billions of parameters',1,100,8],['Bits per weight',4,16,4,4],['Bandwidth in GB/s',20,500,80,10]],(a,b,c)=>`<b>${a*b/8} GB · ${(c*8/(a*b)).toFixed(1)} tokens/s</b><br>Actual memory needs include more than these raw weights. This example does not estimate Astra’s speed.`)
}

