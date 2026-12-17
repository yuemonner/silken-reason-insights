const $=id=>document.getElementById(id)
$('labEmail').href='mailto:hello@silkenreason.com'
$('labEmail').textContent='hello@silkenreason.com ↗'
function changeArea(){
 if($('gap').value==='We want to test how a robot detects and recovers from misalignment during assembly.')$('gap').value=''
 const partner=$('area').value==='Research partnership'
 $('gaplabel').textContent=partner?'Facility or expertise':'Capability gap'
 $('gap').placeholder=partner?'What could we test together at your facility?':'What did the model do, and what should it have done?'
 $('goal').value=partner?'Joint research':'Controlled experiment'
 $('draft').hidden=true
}
$('area').onchange=changeArea
$('partner').onclick=()=>{$('area').value='Research partnership';changeArea()}
$('inquiry').oninput=()=>{$('draft').hidden=true;$('gap').setCustomValidity('')}
$('inquiry').onsubmit=e=>{
 e.preventDefault()
 const gap=$('gap').value.trim()
 if(!gap){$('gap').setCustomValidity('Please describe your project.');$('gap').reportValidity();return}
 const subject='Akiln research inquiry · '+$('area').value
 const body=['Hello Akiln,','','Research area: '+$('area').value,'Platform: '+($('platform').value.trim()||'Open'),$('gaplabel').textContent+': '+gap,'Current success criteria: '+($('measure').value.trim()||'To discuss'),'Expected outcome: '+$('goal').value,'','Could we discuss the scope of this project?'].join('\n')
 $('bodycopy').textContent=body
 $('status').textContent='Send the draft from your email app to complete your inquiry.'
 $('send').href='mailto:hello@silkenreason.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 $('draft').hidden=false
 $('draft').scrollIntoView({block:'nearest'})
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('bodycopy').textContent);$('status').textContent='Copied. Send your draft to hello@silkenreason.com.'}catch{const r=document.createRange();r.selectNodeContents($('bodycopy'));getSelection().removeAllRanges();getSelection().addRange(r);$('status').textContent='Draft selected. Copy it to your email app.'}}

$('assemblyLink').onclick=()=>{$('area').value='Robotics';changeArea();if(!$('gap').value.trim())$('gap').value='We want to test how a robot detects and recovers from misalignment during assembly.'}

const frames=[
[[0,300,150,70,0],[1,300,20,70,0],[1.6,300,20,40,1],[2.8,300,80,40,1],[5,300,80,40,1]],
[[0,370,150,70,0],[1,370,20,70,0],[1.6,370,20,0,0],[2.8,370,80,0,0],[5,370,80,0,0]],
[[0,370,150,70,0],[1,370,20,70,0],[1.6,370,20,0,0],[2.8,370,80,0,0],[3.4,370,150,70,0],[4.2,300,150,70,0],[5,300,20,70,0],[5.6,300,20,40,1],[6.8,300,80,40,1],[9,300,80,40,1]],
[[0,300,150,70,0],[1,300,20,70,0],[1.6,300,20,40,1],[2.8,300,80,40,1],[5,300,80,40,1]]
];
const tabs=[...document.querySelectorAll('.modes button')]
const move=(id,x,y)=>$(id).setAttribute('transform','translate('+x+' '+y+')')
for(let i=0;i<=20;i++){
 const y=316-12*i
 $('ticks').insertAdjacentHTML('beforeend','<path stroke="#92958d" d="M'+(i%4?69:56)+' '+y+'H78"/>'+(i%4?'':'<text x="46" y="'+(y+6)+'" text-anchor="end" fill="#cccfc6">'+(i*5)+'</text>'))
}
function sample(id,t){
 const f=frames[id]
 let i=1
 while(i<f.length-1 && t>f[i][0])i++
 const a=f[i-1],b=f[i],u=(t-a[0])/(b[0]-a[0]),mix=k=>a[k]+(b[k]-a[k])*u
 const gy=mix(2),away=id===3&&t>=1.4
 return {x:mix(1),y:gy,width:mix(3),height:away?null:(a[4]&&b[4]?Math.round((gy-20)*100)/100:0)}
}
function evaluate(id){
 const duration=frames[id].at(-1)[0], samples=[], attempts=[]
 let start=null,maxHold=0,peak=0,missing=false
 for(let i=0;i<=duration*50;i++){
  const t=i/50,s=sample(id,t)
  if(s.height===null) missing=true
  if(s.height>=40) start??=i
  else start=null
  const hold=start===null?0:(i-start)/50
  maxHold=Math.max(maxHold,hold)
  peak=Math.max(peak,s.height??0)
  samples.push({attempt:attempts.length+1,time_s:t,camera_mm:s.height,encoder_mm:+s.width.toFixed(2),hold_s:hold})
  if(i===duration*50 || (id===2 && i===145)){
   const first=attempts.length ? Math.round(attempts.at(-1).end_s*50)+1 : 0
   const slice=samples.slice(first)
   // A retry begins while the jaws are reopening. Measure at the end of closure.
   const closedAt=frames[id].find(([time,,y,gap])=>time>=slice[0].time_s && time<=t && y===20 && gap<70)[0]
   const closure=samples[Math.round(closedAt*50)]
   const loss=slice.find(v=>v.camera_mm===null)
   const lifted=slice.find(v=>v.hold_s===maxHold && v.camera_mm===peak)
   attempts.push({start_s:slice[0].time_s,end_s:t,grip_mm:closure.encoder_mm,grip_s:closure.time_s,
    lost_s:loss?.time_s??null,check_s:loss?.time_s??(maxHold?lifted?.time_s:t)??t,log:'Success',verdict:maxHold>=2?'Verified':missing?'Unknown':'Failed',peak_observed_mm:peak,longest_hold_s:missing?null:maxHold})
   start=null;maxHold=0;peak=0;missing=false
  }
 }
 return {source:'Illustrative synthetic data',episode:tabs[id].textContent,rule:{min_height_mm:40,min_hold_s:2},duration,attempts,samples}
}
function renderEvidence(r){
 $('axisEnd').textContent=r.duration+' s'
 $('checks').replaceChildren()
 r.attempts.forEach((v,i)=>{
  const missing=v.lost_s!==null
  const table=document.createElement('table')
  const caption=table.createCaption()
  caption.textContent=r.episode+' / Attempt '+(i+1)+' · '+v.verdict
  caption.dataset.result=v.verdict
  const head=table.createTHead().insertRow()
  for(const name of ['Source','Reading','Assessment','Time']){
   const cell=document.createElement('th')
   cell.scope='col'
   cell.textContent=name
   head.append(cell)
  }
  const body=table.createTBody()
  function row(source,value,note,time){
   const tr=body.insertRow()
   for(const text of [source,value,note])tr.insertCell().textContent=text
   const jump=document.createElement('button')
   jump.textContent=time.toFixed(2)+' s'
   jump.setAttribute('aria-label','View '+source+' at '+jump.textContent)
   jump.onclick=()=>{
    pause()
    draw(time)
    $('seek').focus({preventScroll:true})
    $('stage').scrollIntoView({block:'center'})
   }
   tr.insertCell().append(jump)
  }
  row('Controller',v.log,'Reported',v.end_s)
  row('Jaw gap',v.grip_mm+' mm',v.grip_mm===0?'Empty closure':v.grip_mm===40?'Part width matched':'Check width',v.grip_s)
  row('Camera lift',missing?'View lost':v.peak_observed_mm+' mm',missing?'Unknown':v.peak_observed_mm>=40?'≥ 40 mm met':'Below 40 mm',v.check_s)
  row('Hold time',missing?'Unmeasured':v.longest_hold_s.toFixed(2)+' s',missing?'Unknown':v.longest_hold_s>=2?'≥ 2 s met':'Under 2 s',v.check_s)
  $('checks').append(table)
 })
}
const records=frames.map((_,i)=>evaluate(i))
let current=0,t=0,raf=0,origin=0
function draw(tNow){
 const r=records[current],s=sample(current,tNow),a=r.samples[Math.floor(tNow*50+1e-8)]
 t=tNow
 const finished=t>=r.duration,blocked=s.height===null
 const x=320+2.4*(s.x-300),y=316-2.4*Math.min(80,s.y)
 move('tool',x,y)
 move('left',-1.2*s.width,0)
 $('right').setAttribute('transform','translate('+1.2*s.width+' 0) scale(-1 1)')
 move('work',320,316-2.4*s.height)
 move('datum',0,316-2.4*s.height)
 $('blocked').style.display=blocked?'':'none'
 $('shadow').setAttribute('opacity',blocked?0:.65-s.height/120)
 $('seek').value=t
 $('timecode').textContent=t.toFixed(2)+' s'
 $('height').textContent=blocked?'Unknown':s.height.toFixed(1)+' mm'
 $('hold').textContent=blocked?'Unknown':a.hold_s.toFixed(2)+' s'
 const pos=320*t/r.duration
 $('cursor').setAttribute('d','M'+pos+' 0v66')
 $('trace').setAttribute('d',r.samples.slice(0,1+Math.floor(t*50+1e-8)).filter(v=>v.camera_mm!==null).map((v,i)=>(i?'L':'M')+(320*v.time_s/r.duration).toFixed(2)+' '+(62-v.camera_mm*.9)).join(''))
 const done=r.attempts.filter(v=>t>=v.end_s)
 const state=finished?(done.length===2&&done[0].verdict==='Failed'&&done[1].verdict==='Verified'?'Recovered':done.at(-1).verdict):done.length?'Retrying':'Observing'
 $('claim').textContent=finished?(done.length===2?'2 × Success':'Success'):done.length?'1 × Success':'Running'
 if($('verdict').textContent!==state){
  $('verdict').textContent=state
  $('verdict').dataset.result=state
  $('reason').textContent={
    Verified:'The part rose 60 mm and stayed above the target for more than two seconds.',
    Recovered:'The first grasp missed. The robot repositioned and completed the lift without help.',
    Failed:'The jaws closed 70 mm off target. The part stayed on the table.',
    Unknown:'The view was blocked at 1.4 s. A second camera could confirm the lift and hold.',
    Retrying:'The part stayed on the table. Watch the gripper realign.',
    Observing:'Watch the part cross the dashed line and hold for two seconds.'
  }[state]
 }
 $('play').textContent=finished?'Replay':raf?'Pause':'Play'
}
function pause(){cancelAnimationFrame(raf);raf=0;$('play').textContent=t===records[current].duration?'Replay':'Play'}
function run(){
 const end=records[current].duration
 if(t>=end)t=0
 origin=performance.now()-1000*t
 function tick(now){
  const next=Math.min(end,Math.max(0,(now-origin)/1000))
  raf=next<end?requestAnimationFrame(tick):0
  draw(next)
 }
 raf=requestAnimationFrame(tick)
}
function selectEpisode(i,animate=true){
 pause();current=i
 const r=records[i]
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('seek').max=r.duration
 $('duration').textContent=r.duration+'.0 s'
 renderEvidence(r)
 $('record').textContent=JSON.stringify({...r,samples:undefined},null,2)
 const play=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 draw(play?0:r.duration)
 if(play)run()
}
tabs.forEach((b,i)=>b.onclick=()=>selectEpisode(i))
$('seek').oninput=e=>{pause();draw(+e.target.value)}
$('play').onclick=()=>raf?pause():run()
$('export').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(records[current],null,2)],{type:'application/json'}))
 link.download='akiln-episode-0'+(current+1)+'.json'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
selectEpisode(1,false)
