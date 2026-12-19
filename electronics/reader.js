// Embedded experiments use the same #lab region and lifetime as the original
// Try it blocks. Reading, notes, review and completion use the course store.
function startCircuit(box,lesson){
  const {key,demo,goal,hint}=lesson,model=circuits.models[key]
  let values=circuits.defaults(key),memory={...model.memory}
  const controls=Object.entries(model.controls).map(([id,c])=>{
    if(c.items){
      const buttons=Object.entries(c.items).map(([value,label])=>
        `<button type="button" data-set="${id}" data-value="${value}">${esc(label)}</button>`).join('')
      return `<fieldset><legend>${esc(c.title)}</legend><div class="eChoices">${buttons}</div></fieldset>`
    }
    const stepButton=(inc,name,glyph)=>`<button type="button" data-by="${inc}" data-field="${id}" aria-label="${name} ${esc(c.title)}">${glyph}</button>`
    return `<div class="eRange"><div class="flex"><label for="range-${id}">${esc(c.title)}</label><b id="val-${id}"></b></div>
      <div class="eTrack">${stepButton(-1,'Decrease','−')}<input type="range" id="range-${id}" min="${c.min}" max="${c.max}" step="${c.step}" data-slider="${id}">${stepButton(1,'Increase','+')}</div></div>`
  }).join('')
  box.classList.add('circuit')
  box.innerHTML=`<div class="eyebrow">${icon('lab')} Try it</div>
    <h3>${esc(demo)}</h3><p>${esc(goal)}</p>
    <div class="eBench"><div class="eMonitor">
      <div class="eArt"></div><div class="eReadings"></div></div>
      <div class="eControls">${controls}${model.actions?`<button type="button" class="eEdge" data-edge>${esc(model.actions.tick)}</button>`:''}</div>
    </div>
    <div role="status" aria-atomic="true" class="eStatus"></div>
    <div class="eFoot"><details><summary>Hint ${icon('down')}</summary><p>${esc(hint)}</p></details>
    <button type="button" class="eReset" data-reset>${icon('refresh')} Reset</button></div>
    <small>Simulated values · No hardware needed</small>`
  const find=s=>box.querySelector(s)
  function redraw(){
    const {meters,caption,goal:met,plot}=model.solve(values,memory)
    for(const b of box.querySelectorAll('[data-set]')){
      const selected=values[b.dataset.set]===b.dataset.value
      b.classList.toggle('yes',selected)
      b.setAttribute('aria-pressed',String(selected))
    }
    for(const slider of box.querySelectorAll('[data-slider]')){
      const id=slider.dataset.slider,c=model.controls[id],v=values[id],s=v+(c.unit?' '+c.unit:'')
      slider.value=v
      slider.setAttribute('aria-valuetext',s)
      find('#val-'+id).textContent=s
      // Allow focus to stay on step buttons even at the end of travel.
      for(const b of box.querySelectorAll(`[data-field="${id}"]`)){
        b.setAttribute('aria-disabled',String(+b.dataset.by<0?v<=c.min:v>=c.max))
      }
    }
    const measurements=Object.entries(meters)
    const description=measurements.map(([name,val])=>name+' '+val).join('. ')
    find('.eArt').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" role="img" aria-label="${esc(demo+'. '+description+'. '+caption)}">${circuitFigures[key](values,plot)}</svg>`
    find('.eReadings').innerHTML=measurements.map(([name,val])=>`<div><small>${esc(name)}</small><b>${esc(val)}</b></div>`).join('')
    const panel=find('.eStatus')
    panel.classList.toggle('met',!!met)
    panel.innerHTML=`<span class="eSpeak">${esc(description)}. </span>${met?'<b>'+icon('check')+' Target met</b>':''}${esc(caption)}`
  }
  box.addEventListener('input',e=>{
    const id=e.target.dataset.slider
    if(id){values[id]=Number(e.target.value);redraw()}
  })
  box.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button||button.getAttribute('aria-disabled')==='true')return
    const d=button.dataset
    if(d.set){
      if(key==='inverter'&&d.set==='bit'&&values.bit!==d.value)values.guess='wait'
      if(key==='repair'&&d.set==='fault'&&values.fault!==d.value)values.diagnosis='wait'
      values[d.set]=d.value
    }else if(d.field){
      const c=model.controls[d.field]
      values[d.field]=clip(+(values[d.field]+Number(d.by)*c.step).toFixed(6),c.min,c.max)
    }else if('edge' in d){
      memory=model.step(values,memory)
    }else if('reset' in d){
      values=circuits.defaults(key);memory={...model.memory}
      find('details').open=false
    }else return
    redraw()
  })
  redraw()
}
