// Original illustrations of research controls. No inference or external service.
const seal='<span class="seal"><img src="assets/zju.png" alt="浙江大学"></span>'
let researchState={layout:0}
function visual(content){
 return '<svg class="scene" viewBox="0 0 336 192" aria-hidden="true">'+content+'</svg>'
}
function objects(){
 const forms=[
 '<circle r="23" fill="url(#blueball)"/>',
 '<path d="M0-25 26 16 0 25-26 16Z" fill="#e98d52"/><path d="M0-25 0 25 26 16Z" fill="#c26542"/><path d="M0-25 -26 16 0 7Z" fill="#ffbc82"/>',
 '<path d="M-22-12 0-24 22-12 22 13 0 25-22 13Z" fill="#4b9f98"/><path d="M-22-12 0-24 22-12 0 0Z" fill="#99dad0"/><path d="M0 0 22-12 22 13 0 25Z" fill="#2c7977"/>'
 ]
 const colors=['#3974b0','#c07843','#32887f']
 return visual(`<defs><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r=".9" fill="#aec7df"/></pattern><radialGradient id="blueball" cx=".31" cy=".23" r=".83"><stop stop-color="#c5eaff"/><stop offset=".55" stop-color="#6fa7ea"/><stop offset="1" stop-color="#385f9d"/></radialGradient></defs>
 <rect width="336" height="192" fill="url(#dots)"/>
 ${forms.map((form,i)=>`<g class="object" style="color:${colors[i]}">
 <rect x="-36" y="-36" width="72" height="72" rx="5" fill="white" fill-opacity=".44" stroke="currentColor" stroke-dasharray="4 4"/>
 <path d="M-36-24v-12h12M24 36h12V24" fill="none" stroke="currentColor" stroke-width="2"/>
 <ellipse cy="26" rx="23" ry="4" fill="currentColor" opacity=".15"/>
 <g class="form">${form}</g>
 <g class="dust">${Array.from({length:28},(_,n)=>`<circle cx="${Math.cos(n*4)*Math.sqrt(n)*5}" cy="${Math.sin(n*4)*Math.sqrt(n)*5}" r="1.7" fill="currentColor"/>`).join('')}</g></g>`).join('')}`)
}
// The synthesized examples and the graphic use the same six-second score.
const rate=24000,duration=6,clipLength=1.2
const colors=['#326eb1','#bc602b','#247e74']
const orders=[[0,1,2],[1,0,2],[2,0,1]]
const score={times:[.3,2.3,4.5],edit:0}
let audioContext,player=null,resetStory=()=>{},disposeStory=()=>{}
function makeSounds(){
 let seed=4321
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648)-1
 const sine=(f,t)=>Math.sin(2*Math.PI*f*t)
 let filtered=0
 return [0,1,2].map(k=>{
  const samples=new Float32Array(clipLength*rate)
  for(let i=0;i<samples.length;i++){
   const t=i/rate
   let v=0
   if(k===0){
    for(const [start,f] of [[0,740],[.21,988]]){
     const u=t-start
     if(u>=0)v+=(sine(f,u)+.22*sine(f*2.01,u))*Math.exp(-5*u)*Math.min(1,150*u)*.22
    }
   }else if(k===1){
    for(const start of [0,.29,.64]){
     const u=t-start
     if(u>=0)v+=Math.min(1,1200*u)*(.32*sine(161,u)+.17*sine(326,u)+.15*noise())*Math.exp(-24*u)
    }
   }else{
    filtered=.74*filtered+.26*noise()
    v=.30*filtered+.023*noise()
   }
   samples[i]=v*Math.min(1,(clipLength-t)*14)
  }
  if(k===2){
   for(let d=0;d<52;d++){
    const start=Math.floor((.02+.96*noise()**2)*rate),freq=600+Math.abs(noise())*2500
    for(let j=0;j<1700;j++)samples[start+j]+=.036*sine(freq,j/rate)*Math.exp(-j/400)
   }
  }
  return samples
 })
}
const sounds=makeSounds()
function cueNames(){return t(['Message','Knock','Rain'],['消息提示','敲门','雨声'])}
function waveform(id){
 const s=sounds[id],bars=32
 const rms=Array.from({length:bars},(_,n)=>{
  const part=s.subarray(n*s.length/bars,(n+1)*s.length/bars)
  return Math.sqrt(part.reduce((a,x)=>a+x*x,0)/part.length)
 })
 const peak=Math.max(...rms)
 return rms.map((v,n)=>{
  const h=1+18*Math.pow(v/peak,.63)
  return `<path d="M${(n+.5)*1.875} ${21-h}v${h*2}" stroke-width="1.35" stroke-linecap="round"/>`
 }).join('')
}
function tracks(){
 return `<div class="scene score"><div class="timeline">
  <div class="trackLabel">${t('Your cues','声音指令')}<span>${t('Drag to move','拖动标签调整时间')}</span></div>
  <div class="ticks">${Array.from({length:7},(_,n)=>`<span style="left:${100*n/6}%">${n}s</span>`).join('')}</div>
  <div class="guides"></div>
  <div class="readout"></div><div class="trackLabel lower">${t('Output track','生成音轨')}</div>
  <div class="lane"></div>
  <div class="soundOut"></div>
  <div class="soundIn"></div>
  <canvas class="particles" width="600" height="384"></canvas><div class="cursor"></div><svg aria-hidden="true" class="placer" viewBox="0 0 24 24"><path d="M3 2L20 12 13 14 17 21 13 23 9 16 4 21Z" stroke="white" stroke-width="1.4" fill="#2d577b"/></svg>
 </div></div>`
}
function storyboard(){
 return `<div class="scene reel"><div class="cinema">
 <div class="shotView"></div><canvas class="rain" width="672" height="280"></canvas><div class="timecode"></div><div class="credit"></div><div class="shotLabel"></div><div class="plan"></div></div>
 <div class="strip"></div></div>`
}
function wireStory(panels){
 disposeStory()
 const board=document.querySelector('.timeline'),out=board.querySelector('.soundOut'),input=board.querySelector('.soundIn')
 const screen=document.querySelector('.shotView'),strip=document.querySelector('.strip'),cursor=board.querySelector('.cursor')
 const hand=board.querySelector('.placer'),label=document.querySelector('.shotLabel'),names=cueNames()
 const captions=t(['A message','A knock at the door','The reunion'],['收到消息','门外传来敲门声','雨中重逢'])
 const cuts=t(['Chronological','Suspense','Flashback'],['顺叙','悬念开场','倒叙'])
 const listen=$('listen'),cut=$('cut')
 let raf=0,start=performance.now(),last=-1,explicit=false,dragging=false,shown=-1,disposed=false,visible=false
 const visiblePanels=new Set()
 const observe=new IntersectionObserver(entries=>{
  for(const e of entries)e.isIntersecting?visiblePanels.add(e.target):visiblePanels.delete(e.target)
  if(visiblePanels.size&&!visible){visible=true;if(!explicit)restart(true)}
  if(!visiblePanels.size){visible=false;if(!explicit)cancelAnimationFrame(raf)}
 },{threshold:.15})
 observe.observe(panels[1]);observe.observe(panels[2])
 function picture(i){return `<div class="still still${i}"></div>`}
 const reel=panels[2].querySelector('.reel')
 const plan=reel.querySelector('.plan'),clock=reel.querySelector('.timecode')
 const timeRead=board.querySelector('.readout')
 const ctx=board.querySelector('canvas').getContext('2d')
 const rain=reel.querySelector('canvas').getContext('2d')
 ctx.scale(2,2);rain.scale(2,2)
 const clamp=x=>Math.min(1,Math.max(0,x))
 const ease=x=>{const u=clamp(x);return u*u*(3-2*u)}
 const short=t(['Message','Knock','Reunion'],['消息','敲门','重逢'])
 const prompts=t(['Tell it in order','Start with a mystery','Reveal the ending first'],['按时间顺叙','从悬念切入','先揭示结局'])
 function buildPlan(){
  plan.innerHTML=`<div class="brief"><b>✧ Agent</b><span>${prompts[score.edit]}</span></div><div class="rushes">${[0,1,2].map(i=>`<div class="rush">${picture(i)}<span>${short[i]}</span></div>`).join('')}</div><div class="decision"></div>`
 }
 function direct(sec,current){
  const order=orders[score.edit]
  const time=clamp(sec/6)*6, pre=sec<0&&motion&&!explicit
  const elapsed=sec+2.7
  const stamp='00:0'+Math.floor(time)+'.'+String(Math.floor(time*100)%100).padStart(2,'0')
  timeRead.textContent=clock.textContent=stamp
  if(pre!==reel.classList.contains('planning'))reel.classList.toggle('planning',pre)
  if(pre){
   const decision=plan.querySelector('.decision')
   const phase=elapsed<.85?0:elapsed<1.72?1:2
   if(decision.dataset.phase!==String(phase)){
    decision.dataset.phase=phase
    decision.textContent=[t('01   Break down the script','01   拆解剧本'),t('02   Select shots','02   选择镜头'),t('03   Assemble the cut','03   编排镜头')][phase]
   }
   Array.from(plan.querySelectorAll('.rush')).forEach((el,id)=>{
    const slot=order.indexOf(id), enter=ease((elapsed-.12-id*.18)/.43)
    const arrange=ease((elapsed-1.3-slot*.08)/.63)
    el.style.opacity=enter
    el.style.transform='translate('+((slot-id)*115*arrange)+'%,'+((1-enter)*35-10*Math.sin(arrange*Math.PI)*(id===slot?0:id<slot?1:-1))+'%) rotate('+((1-enter)*(id-1)*10)+'deg)'
    el.classList.toggle('chosen',elapsed>.78+slot*.28)
    strip.children[slot].style.opacity=.12+.88*ease((elapsed-1.73-slot*.18)/.38)
   })
  }else{
   for(const el of strip.children)if(el.style.opacity)el.style.opacity=''
  }
  const shot=order[current]
  rain.clearRect(0,0,336,140)
  if(motion&&!pre&&shot!==1){
   rain.strokeStyle='#e6f8ff';rain.lineWidth=.82
   for(let n=0;n<60;n++){
    const x=(n*167.78)%336
    if(shot===0?x<238:x>102&&x<254)continue
    const y=(n*83.8+sec*(138+n%6*24))%160-12
    rain.globalAlpha=.13+n%6*.052
    rain.beginPath();rain.moveTo(x,y);rain.lineTo(x-1.4,y+5+n%7);rain.stroke()
   }
  }
  ctx.clearRect(0,0,300,192)
  if(!motion)return
  // Light packets travel from each instruction to its exact time interval.
  score.times.forEach((s,i)=>{
   const color=colors[order[i]],x=s*50
   ctx.fillStyle=ctx.strokeStyle=color
   if(sec<s-1.04||sec>s+1.5)return
   for(let n=0;n<17;n++){
    const k=(sec-s+.95-(n%5)*.065)/.68
    if(k<0||k>1)continue
    const u=ease(k),end=x+3+(n*13)%54
    const px=x+30+(end-x-30)*u+Math.sin(k*Math.PI)*Math.cos(n*11)*8
    const py=91+52*u
    ctx.globalAlpha=.32+.57*Math.sin(k*Math.PI)
    ctx.beginPath();ctx.arc(px,py,1+n%3*.37,0,Math.PI*2);ctx.fill()
   }
   const live=sec-s
   if(live>=0&&live<1.2){
    const amp=sounds[order[i]][Math.floor(live*rate)]||0
    const px=sec*50
    ctx.globalAlpha=.22
    const glow=ctx.createRadialGradient(px,145,1,px,145,23)
    glow.addColorStop(0,color);glow.addColorStop(1,color+'00')
    ctx.fillStyle=glow;ctx.fillRect(px-23,121,46,48)
    ctx.fillStyle=color;ctx.globalAlpha=.9
    ctx.beginPath();ctx.arc(px,145,1.9+Math.abs(amp)*7,0,Math.PI*2);ctx.fill()
   }
  })
 }
 function describe(){
  buildPlan()
  const order=orders[score.edit]
  input.innerHTML=order.map((id,i)=>`<div class="soundTag" role="slider" tabindex="0" aria-label="${names[id]}" style="--c:${colors[id]}"><span>${names[id]}</span><small></small></div>`).join('')
  out.innerHTML=order.map(id=>`<div class="soundClip" style="--c:${colors[id]}"><svg viewBox="0 0 60 42" preserveAspectRatio="none" stroke="currentColor" aria-hidden="true">${waveform(id)}</svg><span>${names[id]}</span></div>`).join('')
  strip.innerHTML=order.map((id,i)=>`<button class="miniShot" aria-label="${t('View shot','查看镜头')} ${i+1} · ${captions[id]}">${picture(id)}<span>0${i+1}</span></button>`).join('')
  screen.innerHTML=[0,1,2].map(picture).join('')
  document.querySelector('.credit').textContent=t('SHORT DRAMA  /  After the Rain','短剧  /  雨后')
  cut.textContent=cuts[score.edit]+'   ·   '+t('Change edit','切换剪辑')+'  ↻'
  Array.from(strip.children).forEach((b,i)=>b.onclick=()=>{
   stopAudio();cancelAnimationFrame(raf);renderAt(score.times[i]+.45)
   start=performance.now()-(score.times[i]+.45)*1000
   if(motion)raf=requestAnimationFrame(tick)
  })
  Array.from(input.children).forEach((el,i)=>{
   let x0,t0
   el.onpointerdown=e=>{
    if(!e.isPrimary)return
    stopAudio();cancelAnimationFrame(raf);dragging=true
    el.setPointerCapture(e.pointerId);x0=e.clientX;t0=score.times[i];el.classList.add('held');renderAt(6)
   }
   el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(i,t0+6*(e.clientX-x0)/board.clientWidth)}
   el.onlostpointercapture=()=>{if(!dragging)return;dragging=false;el.classList.remove('held');restart(false)}
   el.onkeydown=e=>{
    const steps={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,Home:-100,End:100}
    if(!Object.hasOwn(steps,e.key))return
    e.preventDefault();stopAudio();move(i,score.times[i]+steps[e.key]/10);restart(false)
   }
  })
  shown=-1;position()
 }
 function bounds(i){return [i?score.times[i-1]+1.45:0,i===2?4.8:score.times[i+1]-1.45]}
 function move(i,v){
  const [lo,hi]=bounds(i)
  score.times[i]=Math.max(Math.ceil(lo*10-.00001),Math.min(Math.floor(hi*10+.00001),Math.round(v*10)))/10
  position()
 }
 function position(){
  score.times.forEach((s,i)=>{
   const el=input.children[i],clip=out.children[i],left=(100*s/6)+'%'
   el.style.left=clip.style.left=left
   el.querySelector('small').textContent=s.toFixed(1)+'s'
   const [lo,hi]=bounds(i)
   el.setAttribute('aria-valuemin',lo.toFixed(2));el.setAttribute('aria-valuemax',hi.toFixed(2))
   el.setAttribute('aria-valuenow',s);el.setAttribute('aria-valuetext',s.toFixed(1)+t(' seconds',' 秒'))
  })
 }
 function renderAt(sec){
  const ratio=Math.max(0,Math.min(1,sec/duration))
  hand.style.opacity=sec<-.55&&motion&&!explicit?1:0
  if(sec<0){
   const step=Math.max(0,Math.min(2,(sec+2.7)/.72))
   const n=Math.floor(step),blend=Math.min(1,Math.max(0,(step-n-.42)*2))
   const x=score.times[n]+(score.times[Math.min(n+1,2)]-score.times[n])*blend
   hand.style.left=(100*x/6+16)+'%'
   hand.style.top=(45-Math.sin(blend*Math.PI)*6)+'%'
  }
  out.style.clipPath='inset(0 '+(100-ratio*100)+'% 0 0)'
  cursor.style.left=ratio*100+'%';cursor.style.opacity=sec<0||sec>=6?0:1
  let current=0
  score.times.forEach((s,i)=>{
   const tag=input.children[i]
   tag.classList.toggle('placed',sec>=-2.53+i*.72)
   tag.classList.toggle('sounding',sec>=s&&sec<s+clipLength)
   if(i&&sec>=(s+score.times[i-1]+clipLength)/2)current=i
  })
  direct(sec,current)
  if(current!==shown){
   shown=current
   const id=orders[score.edit][current]
   Array.from(screen.children).forEach((el,i)=>el.classList.toggle('on',i===id))
   Array.from(strip.children).forEach((el,i)=>{el.classList.toggle('on',i===current);el.setAttribute('aria-pressed',i===current)})
   label.textContent='0'+(current+1)+'   '+captions[id]
  }
  strip.style.setProperty('--position',100*ratio+'%')
 }
 function tick(now){
  if(disposed||dragging)return
  if(now-last>30){
   last=now
   const sec=explicit?audioContext.currentTime-player.when:(now-start)/1000
   renderAt(sec)
   if(explicit&&sec>=6){stopAudio();start=now-6000}
   else if(!explicit&&sec>8.5)start=now+2700
  }
  if((motion&&visible)||explicit)raf=requestAnimationFrame(tick)
 }
 function restart(intro){
  cancelAnimationFrame(raf)
  start=performance.now()+(intro?2700:0)
  last=-100
  renderAt(motion?(intro?-2.7:0):6)
  if(motion&&visible)raf=requestAnimationFrame(tick)
 }
 function stopAudio(){
  if(player){player.stop();player.disconnect();player=null}
  explicit=false
  listen.textContent=t('▶ Listen','▶ 试听')
  listen.setAttribute('aria-pressed','false')
 }
 listen.onclick=()=>{
  if(explicit){stopAudio();restart(false);return}
  try{
   audioContext??=new AudioContext()
   audioContext.resume()
   const buffer=audioContext.createBuffer(1,duration*rate,rate)
   orders[score.edit].forEach((id,i)=>buffer.copyToChannel(sounds[id],0,Math.round(score.times[i]*rate)))
   player=audioContext.createBufferSource()
   player.buffer=buffer;player.connect(audioContext.destination)
   player.when=audioContext.currentTime+.04;player.start(player.when)
   explicit=true;listen.textContent=t('■ Stop','■ 停止');listen.setAttribute('aria-pressed','true')
   cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)
  }catch{stopAudio();listen.textContent=t('Audio unavailable','音频不可用')}
 }
 $('replay').onclick=()=>{stopAudio();restart(true)}
 cut.onclick=()=>{stopAudio();score.edit=(score.edit+1)%orders.length;describe();restart(true)}
 function suspend(){if(explicit){stopAudio();restart(false)}}
 document.addEventListener('visibilitychange',suspend)
 resetStory=()=>{stopAudio();restart(true)}
 disposeStory=()=>{disposed=true;cancelAnimationFrame(raf);observe.disconnect();stopAudio();document.removeEventListener('visibilitychange',suspend)}
 describe();stopAudio();restart(true)
}
function research(){
 const copy=[
 [t('Controllable image generation','可控图像生成'),t('How can we move objects without mixing up their attributes? In MIGC, we generate individual objects and then combine their features.','如何移动物体，又不让颜色和形状串到其他物体上？在 MIGC 中，我们分别生成各个物体，再聚合它们的特征。'),objects(),'<button id="layout"></button>',[3,7]],
 [t('Controllable video dubbing','可控视频配音'),t('I study how to generate sound for video from a timed script. Drag the cues above to place a message tone, knocks and rain, then listen to the resulting track.','我研究如何根据时序脚本为视频配音。拖动上方的声音标签，指定消息提示、敲门和雨声出现的时间，再试听下方的音轨。'),tracks(),`<button id="replay">${t('↻ Replay','↻ 重播动效')}</button><button id="listen"></button>`,[1,0]],
 [t('Video creation agents','视频创作 Agent'),t('I study how agents break a short drama into scenes, plan shots and assemble a rough cut. Try opening with the knock instead of the message.','我研究如何让 Agent 为视频和短剧规划场景、设计分镜并完成粗剪。试试让敲门声先于消息出现，看看开场的悬念如何变化。'),storyboard(),'<button id="cut"></button>',[4]]
 ]
 return `<section id="research"><div class="heading"><h2>${t('Research','研究方向')}</h2><span class="demoLabel">${t('Interactive illustrations','交互示意')}</span></div>
 <div class="studies">${copy.map(([title,body,svg,bar,refs],i)=>`<div class="study"><div class="panel">${svg}<div class="panelBar">${bar}</div></div><h3>${title}</h3><p>${body}</p><div class="references">${refs.map(k=>`<a href="${url(k)}">${shortNames[k]} ↗</a>`).join('')}</div></div>`).join('')}</div></section>`
}
function wireResearch(){
 const state=researchState,panels=[...document.querySelectorAll('.panel')]
 const layouts=[[[65,106],[168,69],[271,106]],[[241,58],[168,135],[95,58]],[[168,99],[271,99],[65,99]]]
 function place(){
  document.querySelectorAll('.object').forEach((el,i)=>{
   const [x,y]=layouts[state.layout][i]
   el.style.transform='translate('+x+'px,'+y+'px)'
  })
  $('layout').textContent=t('Change layout','切换布局')+'  ↻'
  $('layout').setAttribute('aria-label',t('Change object layout','切换物体布局')+' '+(state.layout+1)+'/3')
 }
 $('layout').onclick=()=>{state.layout=(state.layout+1)%3;place()}
 place()
 wireStory(panels)
 studyObserver.disconnect()
 panels.forEach(el=>studyObserver.observe(el))
}
const studyObserver=new IntersectionObserver(entries=>{
 for(const e of entries)e.target.classList.toggle('onscreen',e.isIntersecting)
},{threshold:.12})
