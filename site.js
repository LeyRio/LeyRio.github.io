const scholar='https://scholar.google.com/citations?user=2lRNus0AAAAJ&hl=zh-CN&oi=sra'
const papers=[
['VividAudio: Multi-Event Reference-Conditioned Video-to-Audio Generation','You Li, Dewei Zhou, Fan Ma, Dongliang He, Yi Yang','AAAI 2027','2611.32458','Assign a reference sound and a time interval to each event in a video. VividAudio keeps the timbres of overlapping events distinct.','为视频中的每个事件指定参考声音和时间段，分别控制多个事件的音色，减少不同声音之间的干扰。'],
['FoleyDirector: Fine-Grained Temporal Steering for Video-to-Audio Generation via Structured Scripts','You Li, Dewei Zhou, Fan Ma, Fu Li, Dongliang He, Yi Yang','CVPR 2026 · <em>Highlight</em>','2603.19857','A structured script specifies which sounds should play and when, including sounds from sources outside the frame.','通过结构化时序脚本指定声音内容、顺序和起止时间，支持画内事件与画外音效的联合生成。'],
['Imagine and Seek: Improving Composed Image Retrieval with an Imagined Proxy','You Li, Fan Ma, Yi Yang','CVPR 2025','https://openaccess.thecvf.com/content/CVPR2025/html/Li_Imagine_and_Seek_Improving_Composed_Image_Retrieval_with_an_Imagined_CVPR_2025_paper.html','Given a reference image and an edit request, we synthesize an image of the imagined target to guide retrieval without additional training.','根据参考图像和修改文本合成一张想象中的目标图像，用它辅助检索，无需额外训练。'],
['MIGC: Multi-Instance Generation Controller for Text-to-Image Synthesis','Dewei Zhou*, You Li*, Fan Ma, Xiaoting Zhang, Yi Yang','CVPR 2024 · <em>Highlight</em>','https://openaccess.thecvf.com/content/CVPR2024/html/Zhou_MIGC_Multi-Instance_Generation_Controller_for_Text-to-Image_Synthesis_CVPR_2024_paper.html','MIGC generates individual objects separately and combines their features to control object locations, counts and attributes.','将多物体场景拆成单实例分别生成，再聚合特征，控制物体的位置、数量和属性。'],
['RoughCut-Bench: A Benchmark for Automatic Video Rough-Cut with Large Vision-Language Models','Ruisi Zhao, You Li, Sihan Chen, Aosong Cheng, Chixiang Ma, Sen Pei, Zhen Yang, Hehe Fan, Dongliang He, Yi Yang','KDD 2027 · Datasets and Benchmarks · Poster','2611.24098','We evaluate how well multimodal models select highlights, order footage and remove redundant speech in a rough cut.','评测多模态模型在视频粗剪中的高光选择、素材排序与语音内容清理能力。'],
['RefineAnything: Multimodal Region-Specific Refinement for Perfect Local Details','Dewei Zhou, You Li, Zongxin Yang, Yi Yang','arXiv 2026','2604.06870','Refine details such as lettering and logos inside a selected region while preserving the surrounding image.','修复指定区域的文字、标志与细线结构，同时保持周围图像不变。'],
['DreamFoley: Scalable VLMs for High-Fidelity Video-to-Audio Generation','Fu Li*, Weichao Zhao*, You Li*, Zhichao Zhou, Dongliang He','Technical Report 2025','2512.06022','A vision-language model uses video, text and discrete audio tokens to generate continuous sound aligned with the video.','通过视觉语言模型联合建模视频、文本与离散音频序列，生成与画面同步的连续音效。'],
['MIGC++: Advanced Multi-Instance Generation Controller for Image Synthesis','Dewei Zhou, You Li, Fan Ma, Zongxin Yang, Yi Yang','IEEE TPAMI · Vol. 47, No. 3','2407.02329','An extension of MIGC for finer control over the layout and appearance of multiple objects in a generated image.','在 MIGC 基础上进一步控制生成图像中多个物体的布局与外观。'],
['AnySynth: Harnessing the Power of Image Synthetic Data Generation for Generalized Vision-Language Tasks','You Li, Fan Ma, Yi Yang','arXiv 2024','2411.16749','Generate images and corresponding labels together for tasks including few-shot detection and composed image retrieval.','联合生成图像与任务标签，用于少样本检测、组合图像检索等视觉语言任务。']]
const url=i=>papers[i][3].startsWith('https')?papers[i][3]:papers[i][3].includes('.')?'https://arxiv.org/abs/'+papers[i][3]:'https://scholar.google.com/citations?view_op=view_citation&user=2lRNus0AAAAJ&citation_for_view=2lRNus0AAAAJ:'+papers[i][3]
const icons={
 mail:'M2 5H22V19H2ZM2 6L12 13L22 6',
 pin:'M20 10C20 16 12 22 12 22S4 16 4 10A8 8 0 1 1 20 10ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',
 cap:'M1 9L12 3L23 9L12 15ZM5 12V17Q12 22 19 17V12M22 10V17',
 git:'M9 22V18Q9 16 10 16C3 15 3 9 5 7Q4 5 5 3Q7 3 9 5Q12 4 15 5Q17 3 19 3Q20 5 19 7C21 9 21 15 14 16Q15 16 15 18V22M9 19Q6 21 4 18L2 17',
 globe:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M2 12H22M12 2Q3 12 12 22Q21 12 12 2',
 file:'M5 2H14L19 7V22H5ZM14 2V7H19M9 12H15M9 16H15'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'
const $=id=>document.getElementById(id)
let zh=localStorage.getItem('language')==='zh',all=false
const t=(en,cn)=>zh?cn:en
const ids=['about','research','news','publications','experience','honors']
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let motion=localStorage.getItem('motion')!=='off'&&!reduced.matches
const reveal=new IntersectionObserver(entries=>{
 let n=0
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.style.setProperty('--wait',Math.min(n++,4)*65+'ms')
  entry.target.classList.add('arrived')
  reveal.unobserve(entry.target)
 }
},{threshold:0.04})
function observeRows(){
 document.querySelectorAll('article,.news,.row,.project,h2').forEach(el=>{
  el.classList.add('enter')
  if(!el.classList.contains('arrived'))reveal.observe(el)
 })
}
function setMotion(){
 document.documentElement.classList.toggle('moving',motion)
 const b=$('motion')
 b.title=motion?t('Pause animations','暂停动效'):t('Play animations','开启动效')
 b.setAttribute('aria-label',b.title)
 b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+(motion?'<path d="M6 5H10V19H6ZM14 5H18V19H14Z"/>':'<path d="M7 4L20 12L7 20Z"/>')+'</svg>'
 if(!motion){stopPreviews();document.getAnimations().forEach(a=>a.cancel())}
 drawField();resetStory();active()
}
$('motion').onclick=()=>{motion=!motion;localStorage.setItem('motion',motion?'on':'off');setMotion()}
reduced.addEventListener('change',()=>{motion=!reduced.matches&&localStorage.getItem('motion')!=='off';setMotion()})
const portraits=['assets/portrait-red.png','assets/portrait.png','assets/portrait-lake.jpg']
let currentPortrait=0
const nextPortrait=()=>(currentPortrait+1)%portraits.length
function portrait(){
 const photo=document.querySelector('figure')
 photo.querySelector('.frame').onclick=()=>openMedia(-1,false)
 photo.onpointermove=e=>{
  if(!motion||e.pointerType!=='mouse')return
  const r=photo.getBoundingClientRect()
  photo.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*10+'deg')
  photo.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*10+'deg')
 }
 photo.onpointerleave=()=>{photo.style.removeProperty('--x');photo.style.removeProperty('--y')}
}
function list(){
 stopPreviews()
 reveal.disconnect()
 $('list').innerHTML=(all?[4,0,1,5,2,6,7,3,8]:[0,1,2,3]).map(i=>{
 const [name,authors,venue]=papers[i]
 return `<article>${art(i)}<div><div class="venue">${venue}</div><h3><a href="${url(i)}">${name}</a></h3><div class="authors">${authors.replace('You Li','<b><u>You Li</u></b>')}</div>
 <div class="actions"><a href="${url(i)}">${icon('file')}${papers[i][3].includes('.')?t('Paper','论文'):t('Scholar','学术条目')} ↗</a>
 ${project[i]?`<a href="${project[i]}">${t('Project','项目')} ↗</a>`:''}
 <button aria-expanded="false" aria-controls="desc${i}">${t('Summary','简介')} ＋</button>${demos.has(i)?`<button class="film" data-index="${i}">▷ ${t("Demo","演示")}</button>`: ""}</div><p hidden id="desc${i}">${papers[i][zh?5:4]}</p></div></article>`
 }).join('')+t('<small>* Equal contribution</small>','<small>* 共同第一作者</small>')
 observeRows();wireMedia()
 paperDetails()
 document.querySelectorAll('.filters button').forEach((b,j)=>{b.setAttribute('aria-pressed',all===!!j);b.onclick=()=>{
  if(all===!!j)return
  all=!!j;list();active()
  if(motion)$('list').animate([{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
 }})
}
function render(){
 document.documentElement.lang=zh?'zh-CN':'en'
 const labels=t(['About','Research','News','Publications','Experience','Honors'],['关于我','研究','动态','论文','经历','荣誉'])
 $('menu').innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+labels[i]+'</a>').join('')
 $('lang').innerHTML=icon('globe')+t('中文','EN')
 const links=`<a href="mailto:uli2000@zju.edu.cn" title="uli2000@zju.edu.cn">${icon('mail')}${t('Email','邮箱')}</a><a href="${scholar}">${icon('cap')}Google Scholar</a><a href="https://github.com/LeyRio">${icon('git')}GitHub</a>`
 $('back').textContent=t('Back to top ↑','回到顶部 ↑')
 const paper=(i,name)=>'<a href="'+url(i)+'">'+name+'</a>'
 const row=(date,text)=>'<div class="news"><time>'+date+'</time><div>'+text+'</div></div>'
 const exp=(date,title,role,projects)=>`<div class="row"><div class="period"><time>${date}</time></div><div class="work"><h3>${title}</h3><div class="job">${role}</div>${projects.map(([name,detail])=>`<div class="project"><strong>${name}</strong><p>${detail}</p></div>`).join('')}</div></div>`
 $('content').innerHTML=`
 <section id="about"><canvas id="field" aria-hidden="true"></canvas>
 <div class="intro"><h1>You <i>Li</i> <small>李右</small></h1>
 <div class="affiliation">${seal}<div class="role">${t('Ph.D. student in Artificial Intelligence','人工智能博士研究生')} <span>·</span> <a href="${zh?'https://www.zju.edu.cn/':'https://www.zju.edu.cn/english/'}">${t('Zhejiang University','浙江大学')}</a></div></div>
 <p>${t('I started programming in middle school. In high school, I won first prize in the 2016 Shandong Provincial Olympiad in Informatics.','我从初中开始接触编程，高中时获得了 2016 年山东省信息学奥林匹克竞赛一等奖。')}</p>
 <p>${t('In 2018, I joined the College of Computer Science and Technology at Zhejiang University. After earning my bachelor’s degree in Computer Science and Technology in 2022, I began a master’s program in Software Engineering at Zhejiang University. In 2024, I transferred directly into the Ph.D. program in Artificial Intelligence.','2018 年，我进入浙江大学计算机科学与技术学院学习。2022 年，我获得计算机科学与技术学士学位，随后留在浙大攻读软件工程硕士。2024 年，我通过硕转博继续在浙大攻读人工智能博士学位。')}</p>
 <p class="focus">${t('My research focuses on <a href="#research">controllable multimodal generation</a>, its applications, and <a href="#research">AI agent design</a>. I want to give everyone the freedom to bring imagined worlds to life on their own terms, from the arc of a story to the way light falls or a bird sings.','我主要研究<a href="#research">多模态可控生成</a>及其应用，以及 <a href="#research">Agent 设计</a>。我希望每个人都能自由地创造想象中的世界。从一个故事的走向，到一束光的落点、一声鸟鸣的时机，都能由创作者自己决定。')}</p>
 <div id="links">${links}</div></div>
 <figure><button class="frame" aria-label="${t('View full photo','查看完整照片')}"><img src="${portraits[currentPortrait]}" class="${currentPortrait===0?'cutout':''}" alt="You Li 李右" fetchpriority="high"><span class="enlarge" aria-hidden="true">⤢</span></button>
 <figcaption>${icon('pin')}${t('Hangzhou, China','中国 · 杭州')}</figcaption></figure>
 </section>
 ${research()}
 <section id="news"><h2>${t("Latest news","近期动态")}</h2>
 ${row('2026',paper(0,'VividAudio')+t(' was accepted to ',' 获 ')+ '<b>AAAI 2027</b>'+t('.',' 录用。'))}
 ${row('2026',paper(4,'RoughCut-Bench')+t(' was accepted to <b>KDD 2027</b>, Datasets and Benchmarks Track.',' 获 <b>KDD 2027</b> 数据集与基准赛道录用。'))}
 ${row('2026',paper(1,'FoleyDirector')+t(' was selected as a <b>CVPR 2026</b> <em>Highlight</em>.',' 入选 <b>CVPR 2026</b> <em>Highlight</em>。'))}
 </section>
 <section id="publications"><div class="heading"><h2>${labels[3]}</h2><div class="filters"><button>${t('Selected','代表作')}</button><button>${t('All (9)','全部 (9)')}</button></div></div><div id="list"></div></section>
 <section id="experience"><h2>${labels[4]}</h2>
 ${exp('2025.07 – 2026.09',t('ByteDance','字节跳动'),t('Algorithm Research Intern','算法研究实习生'),[
 [t('Controllable video dubbing','可控视频配音'),t(`I designed ${paper(1,'FoleyDirector')} to control sound timing and ${paper(0,'VividAudio')} to give each event its own reference timbre. I also helped train ${paper(6,'DreamFoley')}.`,`我设计了 ${paper(1,'FoleyDirector')} 和 ${paper(0,'VividAudio')}，分别控制声音的起止时间与不同事件的音色，并参与 ${paper(6,'DreamFoley')} 的训练。`)],
 [t('Video creation agents','视频创作智能体'),t(`I worked on scene and shot planning and helped build ${paper(4,'RoughCut-Bench')} to evaluate automated video editing.`,`我参与分场与分镜规划，并与团队搭建 ${paper(4,'RoughCut-Bench')}，评测自动粗剪能力。`)]
 ])}
 ${exp('2023.02 – 2024.07',t('Huawei','华为'),t('Research Intern · Controllable image generation','研究实习生 · 多实例可控图像生成'),[
 [paper(3,'MIGC'),t('I co-developed a controller for object placement and attributes, and built an automated evaluation pipeline. Equal first author, CVPR 2024 Highlight.','我与团队共同设计多实例生成控制器，改善物体位置与属性控制，并搭建自动化评测流程。共同第一作者，CVPR 2024 Highlight。')]
 ])}
 ${exp('2022.03 – 2022.06',t('Zhejiang University','浙江大学'),t('Undergraduate Research · Computer vision','本科科研项目 · 计算机视觉'),[
 [t('Long-tailed multi-label recognition','长尾多标签图像识别'),t('I reproduced baseline methods on VOC-LT and COCO-LT and evaluated how contrastive learning and knowledge distillation improve recognition when classes occur at very different frequencies.','我在 VOC-LT 和 COCO-LT 上复现代表性方法，针对类别分布不均衡的问题，引入对比学习和知识蒸馏，评估类别表示学习与知识迁移对识别性能的影响。')]
 ])}
 <h2 class="edu">${t('Education','教育经历')}</h2>
 <a class="school" href="https://www.zju.edu.cn/xxbs/list.htm">${seal}<span>${t('Zhejiang University','浙江大学')}<small>求是创新</small></span></a>
 ${row(t('2024–now','2024 至今'),t('Ph.D. student in Artificial Intelligence','人工智能博士在读'))}
 ${row('2022–2024',t('Master’s studies in Software Engineering (transferred to the Ph.D. program)','软件工程硕士阶段（硕转博）'))}
 ${row('2018–2022',t('B.E. in Computer Science and Technology','计算机科学与技术学士'))}</section>
 <section id="honors"><h2>${labels[5]}</h2>
 ${row('2024, 2025',t('Outstanding Graduate Student, College of Computer Science and Technology','浙江大学计算机学院优秀研究生（连续两学年）'))}
 ${row('2022',t('Outstanding Undergraduate Thesis, Zhejiang University','浙江大学本科生优秀毕业论文'))}
 ${row('2021',t('Perfect score in the PAT Advanced Level exam','PAT 甲级测试满分'))}
 ${row('2016',t('First Prize, Shandong Provincial Olympiad in Informatics','山东省信息学奥林匹克竞赛一等奖'))}</section>`
 wireResearch();decorate();newsDetails();timeline();setMotion();portrait();list();active();heroMotion()
}
function active(){
 scrollEffects()
 const max=document.documentElement.scrollHeight-innerHeight
 $('progress').style.transform='scaleX('+(max>0?scrollY/max:0)+')'
 const id=window.innerHeight+scrollY>=document.documentElement.scrollHeight-2?'honors':ids.filter(k=>$(k).getBoundingClientRect().top<125).pop()||'about'
 for(const a of $('menu').children)a.classList.toggle('active',a.hash==='#'+id)
}
$('lang').onclick=()=>{const anchor=Array.from(document.querySelectorAll('section,article,.row')).filter(el=>el.getBoundingClientRect().top<120).pop()
 const offset=anchor?.getBoundingClientRect().top
 const index=Array.from(document.querySelectorAll('section,article,.row')).indexOf(anchor)
 zh=!zh;localStorage.setItem('language',zh?'zh':'en');render()
 if(index>=0)scrollBy(0,document.querySelectorAll('section,article,.row')[index].getBoundingClientRect().top-offset)}
const demos=new Set([1,3,4,6])
const project=[
 'https://github.com/LeyRio/VividAudio','https://leyrio.github.io/FoleyDirector_ProjectPage/',
 'https://github.com/LeyRio/Imagine-and-Seek','https://migcproject.github.io/',
 'https://whalesong-zrs.github.io/RoughCut-Bench-Project-Page/','https://limuloo.github.io/RefineAnything/',
 'https://sakura2233565548.github.io/DreamFoley/','https://github.com/limuloo/MIGC',null
]
const shortNames=['VividAudio','FoleyDirector','Imagine and Seek','MIGC','RoughCut-Bench','RefineAnything','DreamFoley','MIGC++','AnySynth']
const demoNotes={
 1:['Scripted sound events','按脚本生成的声音事件'],
 3:['Animation example','动画示例'],
 4:['Bakery sequence · Gemini 2.5 Pro · Silent','面包店粗剪 · Gemini 2.5 Pro · 无声'],
 6:['Animal sounds','动物音效']
}
function art(i){
 const has=demos.has(i)
 return `<button class="teaser" data-index="${i}" aria-label="${shortNames[i]} · ${t('Enlarge figure','放大论文配图')}">
 <img src="assets/papers/${i}.png" loading="lazy" alt="${shortNames[i]}">
 ${has?`<video muted playsinline loop preload="none" src="assets/papers/${i}.mp4"></video><span class="play">▶ ${i===4?t('Silent','无声'):t('Demo','演示')}</span>`:''}
 </button>`
}
function stopPreview(btn){
 const v=btn.querySelector('video')
 if(!v)return
 btn.classList.remove('wanted','playing')
 v.pause()
 if(v.readyState)v.currentTime=0
}
function stopPreviews(){document.querySelectorAll('.teaser.wanted').forEach(stopPreview)}
function wireMedia(){
 document.querySelectorAll('.teaser').forEach(btn=>{
  const i=Number(btn.dataset.index),v=btn.querySelector('video')
  btn.onclick=e=>openMedia(i,e.detail>0&&btn.classList.contains('playing'))
  if(!v)return
  v.ontimeupdate=()=>btn.style.setProperty('--played',v.duration?v.currentTime/v.duration:0)
  btn.onpointerenter=async e=>{
   if(e.pointerType!=='mouse'||!motion||$('viewer').open)return
   stopPreviews()
   btn.classList.add('wanted')
   v.muted=true
   try{await v.play();if(btn.classList.contains('wanted'))btn.classList.add('playing')}
   catch{stopPreview(btn)}
  }
  btn.onpointerleave=()=>stopPreview(btn)
  btn.onpointercancel=btn.onpointerleave
 })
 document.querySelectorAll('.film').forEach(btn=>btn.onclick=()=>openMedia(Number(btn.dataset.index),true))
}
function openMedia(i,video){
 resetStory()
 stopPreviews()
 const dialog=$('viewer'),stage=$('stage'),controls=$('switches')
 dialog.classList.toggle('photoView',i<0)
 $('caption').textContent=i<0?'You Li · 李右':shortNames[i]
 stage.replaceChildren();controls.replaceChildren()
 if(!dialog.open)dialog.showModal()
 if(video){
  const v=document.createElement('video')
  v.controls=true;v.playsInline=true
  v.src='assets/papers/'+i+'.mp4'
  stage.append(v)
  v.play().catch(()=>{})
  const note=document.createElement('span')
  note.textContent=t(...demoNotes[i])
  controls.append(note)
 }else{
  const img=new Image()
  dialog.classList.toggle('cutoutView',i<0&&currentPortrait===0)
  dialog.classList.toggle('lakeView',i<0&&currentPortrait===2)
  img.src=i<0?portraits[currentPortrait]:'assets/papers/'+i+'.png'
  img.alt=$('caption').textContent
  stage.append(img)
  if(i<0){img.onclick=closeViewer;photoMotion()}
 }
 if(demos.has(i)){
  const change=document.createElement('button')
  change.textContent=video?t('View figure','查看配图'):t('▶ Play demo','▶ 播放演示')
  change.onclick=()=>openMedia(i,!video)
  controls.append(change)
 }
}
$('close').onclick=closeViewer
$('viewer').oncancel=e=>{e.preventDefault();closeViewer()}
$('viewer').onclose=()=>{$('stage').replaceChildren();$('viewer').classList.remove('photoView','closing')}
$('viewer').onclick=e=>{if(e.target===$('viewer'))closeViewer()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreviews()})
window.addEventListener('blur',stopPreviews)
// Sound field. Pointer movement bends the strands, tapping sends a pulse.
let frameId=0,mouse=.65,goal=.65,energy=0
const pulses=[]
function drawField(){
 cancelAnimationFrame(frameId)
 const canvas=$('field')
 if(!canvas)return
 const ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(2,devicePixelRatio)
 canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r)
 const palette=['#246aab','#289ca7','#7263c4','#db7343']
 const grad=ctx.createLinearGradient(0,0,w,0)
 palette.forEach((color,n)=>grad.addColorStop(n/3,color))
 const hero=$('about')
 hero.onpointermove=e=>{
  if(!motion)return
  const next=e.clientX/innerWidth
  if(e.pointerType==='mouse'){
   hero.style.setProperty('--tiltX',((next-.5)*12)+'px')
   hero.style.setProperty('--tiltY',((e.clientY/innerHeight-.5)*10)+'px')
  }
  energy=Math.min(1,energy+Math.abs(next-goal)*3)
  goal=next
 }
 hero.onpointerleave=()=>{goal=.65;hero.style.removeProperty('--tiltX');hero.style.removeProperty('--tiltY')}
 hero.onpointerdown=e=>{
  if(!motion||e.target.closest('a,button'))return
  pulses.push({x:e.clientX/w,start:performance.now()})
  if(pulses.length>4)pulses.shift()
 }
 let last=-100
 function animate(ms){
  if(motion)frameId=requestAnimationFrame(animate)
  if(ms-last<30||(motion&&(canvas.getBoundingClientRect().bottom<0||$('viewer').open)))return
  last=ms
  const time=motion?ms/1000:0
  mouse+=(goal-mouse)*.09
  energy*=.94
  ctx.clearRect(0,0,w,h)
  while(pulses.length&&ms-pulses[0].start>1900)pulses.shift()
  function point(u,p){
   const focus=Math.exp(-Math.pow((u-mouse)*7,2))
   const y=.52+.085*Math.sin(8*u+time+3*p)+.13*Math.cos(15*u-1.1*time+4*p)+.17*(p-.5)*Math.sin(21*u+time)
   return h*(y+focus*(.075+.085*energy)*Math.sin(u*35-time*2+p*2.5))
  }
  ctx.strokeStyle=grad;ctx.fillStyle=grad
  for(let j=0;j<24;j++){
   const p=j/23
   ctx.globalAlpha=.18+.31*Math.cos(p*Math.PI)**2
   ctx.lineWidth=.8
   ctx.beginPath()
   for(let x=0;x<=w+4;x+=4){
    const u=x/w,y=point(u,p)
    if(j%5===0){ctx.lineTo(x,y);continue}
    const radius=.8+.5*Math.sin(u*11+time+p*6)**2
    ctx.moveTo(x+radius,y);ctx.arc(x,y,radius,0,Math.PI*2)
   }
   if(j%5===0)ctx.stroke();else ctx.fill()
  }
  if(!motion)return
  function spark(u,p,size){
   if(u<0||u>1)return
   const x=w*u,y=point(u,p)
   ctx.globalAlpha=.13;ctx.beginPath();ctx.arc(x,y,size*2.5,0,7);ctx.fill()
   ctx.globalAlpha=.86;ctx.beginPath();ctx.arc(x,y,size,0,7);ctx.fill()
  }
  for(let i=0;i<8;i++)spark((time*(.047+i*.004)+i*.37)%1,(i%5)*5/23,1.7+i%3*.4)
  for(const pulse of pulses){
   const age=(ms-pulse.start)/1900
   if(age<0)continue
   for(let j=0;j<5;j++)for(const sign of [-1,1]){
    spark(pulse.x+sign*age*(.75+j*.07),j*5/23,4*(1-age))
   }
  }
 }
 animate(performance.now())
}
window.addEventListener('resize',drawField)

let firstVisit=true,portraitTimer
function heroMotion(){
 const hero=$('about'),figure=hero.querySelector('figure')
 const replay=document.createElement('button')
 replay.className='replay'
 replay.title=t('Replay the opening','重播首屏动效')
 replay.setAttribute('aria-label',replay.title)
 replay.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a8 8 0 1 1 1.5 6M4 4v7h7"/></svg>'
 figure.querySelector('figcaption').append(replay)
 const ring=figure.querySelector('.orbit')
 ring.querySelectorAll('ellipse').forEach((el,i)=>{
  for(let n=0;n<3;n++){
   const tail=el.cloneNode()
   tail.setAttribute('pathLength','100')
   tail.setAttribute('stroke',i?'#dc864b':'#247fba')
   tail.setAttribute('stroke-dasharray',[14,6,.1][n]+' '+[86,94,99.9][n])
   tail.setAttribute('stroke-width',[1.8,2.4,6][n])
   tail.setAttribute('stroke-linecap','round')
   tail.setAttribute('opacity',[.21,.46,.95][n])
   tail.style.setProperty('--start',[14,6,0][n]+(i?33:0))
   tail.style.setProperty('--duration',i?'12s':'9s')
   tail.classList.add('trail')
   ring.append(tail)
  }
 })
 const stars=document.createElement('div')
 stars.className='stardust';stars.setAttribute('aria-hidden','true')
 figure.prepend(stars)
 for(let i=0;i<36;i++){
  const a=i*2.4,d=56+17*Math.sin(i*31)**2,star=document.createElement('i')
  star.style.left=50+Math.sin(a)*d+'%'
  star.style.top=46+Math.cos(a)*d*.81+'%'
  star.style.setProperty('--phase',(-i*.67)+'s')
  star.style.setProperty('--speed',3+i%5+'s')
  stars.append(star)
 }
 const picture=figure.querySelector('.frame img')
 const images=portraits.map((src,i)=>{
  const next=new Image()
  next.fetchPriority=i===currentPortrait?'high':'low'
  next.src=src
  return next
 })
 const dots=document.createElement('div')
 dots.className='photoDots'
 dots.setAttribute('role','group')
 dots.setAttribute('aria-label',t('Choose a portrait','切换照片'))
 figure.querySelector('.frame').after(dots)
 const choices=portraits.map((src,i)=>{
  const button=document.createElement('button')
  button.setAttribute('aria-label',t('Photo ','照片 ')+(i+1))
  button.setAttribute('aria-pressed',i===currentPortrait)
  button.onclick=()=>changePhoto(i)
  dots.append(button)
  return button
 })
 function showPortrait(i){
  currentPortrait=i
  picture.src=portraits[i]
  picture.classList.toggle('cutout',i===0)
  choices.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
 }
 // Keep a copy of the outgoing portrait until the new one has been revealed.
 const frame=picture.parentElement
 const find=s=>hero.querySelector(s)
 let effects=[],idleSeconds=0,request=0
 function clearEffects(){
  effects.forEach(a=>a.cancel())
  effects=[]
  frame.querySelectorAll('.transitionLayer').forEach(el=>el.remove())
 }
 function fx(el,keys,duration,delay=0,easing='cubic-bezier(.19,.74,.22,1)'){
  const animation=el.animate(keys,{duration,delay,easing,fill:'backwards'})
  effects.push(animation)
  return animation
 }
 function layer(kind,behind=false){
  const el=document.createElement('span')
  el.className='transitionLayer '+kind
  el.setAttribute('aria-hidden','true')
  if(behind)picture.before(el)
  else picture.after(el)
  return el
 }
 function temporary(el,keys,duration,delay=0,easing='ease-in-out'){
  const animation=fx(el,keys,duration,delay,easing)
  animation.finished.then(()=>el.remove(),()=>el.remove())
 }
 async function changePhoto(index){
  const token=++request
  idleSeconds=0
  try{await images[index].decode()}catch{if(!images[index].naturalWidth)return}
  if(token!==request||!figure.isConnected||$('viewer').open)return
  clearEffects()
  const previous=currentPortrait
  showPortrait(index)
  if(motion)entrance(index,previous)
 }
 function entrance(index,previous){
  const switching=previous!==undefined
  const ease='cubic-bezier(.42,0,.18,1)'
  // Use the same crop as the live image, including the transparent portrait's backing.
  function outgoing(behind){
   const el=layer('outgoing',behind)
   el.style.backgroundImage='url("'+portraits[previous]+'")'+(previous===0?',var(--portrait-paper)':'')
   el.style.backgroundPosition=previous===1?'left center':'center top'
   return el
  }
  const turn=[-360,48,-24][index]
  fx(ring,[{opacity:switching?1:0,transform:'rotate('+turn+'deg) scale('+(switching?1:.45)+')'},
   {opacity:1,transform:'rotate(6deg) scale(1.1)',offset:.72},{opacity:1,transform:'none'}],1660)
  fx(stars,[{opacity:0,transform:'scale(.55) rotate('+turn/2+'deg)'},{opacity:1,transform:'scale(1.2) rotate(4deg)',offset:.6},{opacity:1,transform:'none'}],1660)
  if(!switching)fx(dots,[{opacity:0},{opacity:1}],400,970)
  if(index===0){
   // Open from a line of light, with the subject settling into focus.
   if(switching)temporary(outgoing(true),[{opacity:1},{opacity:.9,offset:.72},{opacity:0}],1090)
   else fx(frame,[{clipPath:'inset(49.6% 50% round 20px)',opacity:0,transform:'rotate(-5deg)'},
    {clipPath:'inset(49.5% 0% round 20px)',opacity:1,transform:'rotate(-3deg)',offset:.22},
    {clipPath:'inset(0% round 18px)',opacity:1,transform:'rotate(1.4deg)',offset:.78},
    {clipPath:'inset(-18% round 18px)',opacity:1,transform:'none'}],1280,180,ease)
   fx(picture,[{clipPath:'inset(50% 0)',transform:'scale(1.16)',filter:'brightness(1.7) blur(5px)'},
    {clipPath:'inset(0% 0)',transform:'scale(1.035)',filter:'brightness(1.03) blur(0)',offset:.76},
    {clipPath:'inset(0% 0)',transform:'none',filter:'none'}],1350,switching?0:210,ease)
   for(const direction of [-1,1])temporary(layer('apertureEdge'),[
    {opacity:0,transform:'scaleX(.15)'},{opacity:1,offset:.24},
    {opacity:0,transform:'translateY('+direction*50+'%) scaleX(1.05)'}],930,switching?0:240,ease)
  }else if(index===1){
   // Five staggered shutters slide up in the colours of the event lights.
   for(let n=0;n<5;n++){
    const left=n*20,right=80-left
    const shutter=switching?outgoing(false):layer('shutter')
    const mask='inset(0 '+right+'% 0 '+left+'%)'
    temporary(shutter,[{clipPath:mask},{clipPath:'inset(0 '+right+'% 100% '+left+'%)'}],760,n*93,ease)
    const edge=layer('shutterEdge')
    edge.style.left=left+'%'
    temporary(edge,[{transform:'translateY(100%)'},{transform:'translateY(-2%)'}],760,n*93,ease)
   }
   fx(picture,[{transform:'scale(1.15) translateX(-4%)',filter:'brightness(1.35)'},{transform:'none',filter:'none'}],1420,0,ease)
  }else{
   // Concentric waves expand from the lake towards the mountain peaks.
   if(switching)temporary(outgoing(true),[{opacity:1},{opacity:1,offset:.8},{opacity:0}],1250)
   fx(picture,[{clipPath:'circle(0% at 53% 61%)'},{clipPath:'circle(86% at 53% 61%)'}],1260,0,ease)
   for(let n=0;n<3;n++)temporary(layer('lakeRipple'),[
    {opacity:0,transform:'scale(.01)'},{opacity:.95,offset:.22},{opacity:0,transform:'scale(1)'}],1240,n*124,ease)
   fx(picture,[{transform:'scale(1.09) translateY(2%)'},{transform:'none'}],1750)
  }
 }
 function play(){
  request++
  idleSeconds=0
  if(!motion)return
  clearEffects()
  fx(find('h1'),[{opacity:0,transform:'translate(-22px,16px) scale(.96)',filter:'blur(9px)'},{opacity:1,transform:'none',filter:'none'}],950)
  fx(find('h1 i'),[{opacity:0,transform:'translateY(40%) rotate(12deg)'},{opacity:1,transform:'none'}],880,160)
  fx(find('.ink path'),[{strokeDashoffset:120},{strokeDashoffset:0}],740,550)
  fx(find('.seal'),[{transform:'rotate(-95deg) scale(.35)'},{transform:'rotate(0) scale(1)'}],1000,280)
  hero.querySelectorAll('.affiliation,.intro p,#links a').forEach((el,i)=>{
   fx(el,[{opacity:0,transform:'translateY(18px)',filter:'blur(4px)'},{opacity:1,transform:'none',filter:'none'}],720,260+115*i)
  })
  fx(find('#field'),[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],1700,220)
  entrance(currentPortrait)
  fx(find('figcaption'),[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],600,1020)
  energy=1
  pulses.splice(0,pulses.length,{x:.82,start:performance.now()+700})
 }
 replay.onclick=()=>play()
 clearInterval(portraitTimer)
 portraitTimer=setInterval(()=>{
  const rect=figure.getBoundingClientRect()
  const blocked=!motion||document.hidden||$('viewer').open||
   rect.top+rect.height*.15<document.querySelector('header').offsetHeight||rect.bottom-rect.height*.15>innerHeight||
   figure.querySelector(':focus-visible')||(matchMedia('(hover:hover)').matches&&figure.matches(':hover'))
  if(blocked||!picture.complete||!picture.naturalWidth)idleSeconds=0
  else if(++idleSeconds>=5&&images[nextPortrait()].naturalWidth)changePhoto(nextPortrait())
 },1000)
 if(firstVisit&&scrollY<innerHeight&&!location.hash)play()
 firstVisit=false
}
function decorate(){
 const photo=document.querySelector('figure')
 photo.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" class="orbit" viewBox="0 0 360 420" fill="none">
 <ellipse cx="180" cy="192" rx="190" ry="113" transform="rotate(-49 180 192)" stroke="#89b4d5"/>
 <ellipse cx="180" cy="192" rx="207" ry="144" transform="rotate(43 180 192)" stroke="#8badc9" stroke-dasharray="2 6"/>
 <g class="satellite"><circle cx="28" cy="52" r="12" fill="#82b4db" opacity=".23"/><circle cx="28" cy="52" r="5" fill="#528cb8"/></g>
 <g class="satellite"><circle cx="332" cy="319" r="11" fill="#efa579" opacity=".26"/><circle cx="332" cy="319" r="5" fill="#dd8657"/></g></svg>`)
 const name=document.querySelector('h1 i')
 name.insertAdjacentHTML('beforeend','<svg class="ink" viewBox="0 0 100 12" aria-hidden="true"><path d="M2 9Q43 0 98 5" fill="none" stroke="#e49664" stroke-width="2.5" stroke-linecap="round"/></svg>')
 document.querySelectorAll('#honors .news').forEach(el=>{
  el.insertAdjacentHTML('beforeend','<svg class="laurel" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>')
 })
}
// A pointer preview is temporary. A deliberate click keeps it open.
const pins=new Set(),historyOpen=new Map()
const rowSize=new ResizeObserver(()=>active())
function fold(box,open,done){
 const from=box.getBoundingClientRect().height
 box.getAnimations().forEach(a=>a.cancel())
 box.hidden=false
 box.inert=!open
 const finish=()=>{box.hidden=!open;done?.()}
 if(!motion||!box.isConnected){finish();return}
 const fx=box.animate([
  {height:Math.max(1,from)+'px',opacity:from?1:0},
  {height:(open?box.scrollHeight:0)+'px',opacity:open?1:0}
 ],{duration:open?390:255,easing:'cubic-bezier(.22,.72,.22,1)'})
 fx.onfinish=finish
 fx.oncancel=()=>{if(!box.getAnimations().length)box.hidden=box.inert}
}
function disclosure(el,button,box,kind){
 const id=box.id
 let preview=false,hold=false,delay
 function paint(animate=true){
  const fixed=pins.has(id),show=preview||fixed
  el.classList.toggle('expanded',show)
  el.classList.toggle('pinned',fixed)
  button.setAttribute('aria-expanded',show)
  button.setAttribute('aria-pressed',fixed)
  button.title=fixed?t('Collapse','收起'):t('Keep open','固定展开')
  button.setAttribute('aria-label',button.title+' · '+(kind==='paper'?t('Summary','论文简介'):el.querySelector('a').textContent))
  button.innerHTML=(kind==='paper'?t('Summary','简介')+' ':'')+'<span aria-hidden="true">'+(fixed?'−':'+')+'</span>'
  if(!animate){box.hidden=!show;box.inert=!show;return}
  if(box.inert===show)fold(box,show,active)
 }
 function toggle(){
  clearTimeout(delay)
  if(pins.has(id)){pins.delete(id);hold=true}else pins.add(id)
  preview=false;paint()
 }
 button.onclick=e=>{e.stopPropagation();toggle()}
 el.addEventListener('pointerenter',e=>{
  if(e.pointerType!=='mouse'||!motion||hold||pins.has(id))return
  clearTimeout(delay)
  delay=setTimeout(()=>{
   if(!el.isConnected||!el.matches(':hover')||$('viewer').open||!motion)return
   preview=true;paint()
  },210)
 })
 el.addEventListener('pointerleave',e=>{
  clearTimeout(delay);hold=false
  const next=e.relatedTarget?.closest?.(kind==='news'?'#news .news':'article')
  const downward=next&&(el.compareDocumentPosition(next)&Node.DOCUMENT_POSITION_FOLLOWING)
  if(preview)delay=setTimeout(()=>{preview=false;paint()},downward?480:140)
 })
 if(kind==='news')el.addEventListener('click',e=>{
  if(!e.target.closest('a,button,.revealBox')&&!getSelection().toString())toggle()
 })
 el.addEventListener('keydown',e=>{
  if(e.key==='Escape'){clearTimeout(delay);preview=false;hold=true;pins.delete(id);paint()}
 })
 paint(false)
}
function paperDetails(){
 for(const el of document.querySelectorAll('article')){
  const b=el.querySelector('button[aria-controls]'),p=$(b.getAttribute('aria-controls'))
  const box=document.createElement('div')
  box.id=p.id;p.removeAttribute('id');box.className='revealBox abstract'
  p.before(box);p.hidden=false;box.append(p)
  disclosure(el,b,box,'paper')
 }
}
function newsDetails(){
 const extra=[
  t('In VividAudio, each sound event has a time window and a reference recording. This lets a creator change one sound without changing the others.','VividAudio 为每个声音事件单独指定时间段和参考音频，让创作者调整一个声音的音色时，尽量不影响其他声音。'),
  t('Our benchmark covers 101 visual editing tasks and 84 speech editing tasks, from selecting highlights to removing repeated phrases. The paper was accepted as a poster.','这项工作包含 101 个视觉剪辑案例和 84 个语音剪辑案例，覆盖高光选择、素材排序和重复语句清理。论文以海报形式录用。'),
  t('FoleyDirector turns a timed script into synchronized sound. In the demo, a cat hisses, people laugh and a tiger roars in sequence.','FoleyDirector 根据时序脚本生成画内和画外音效。演示中，猫的嘶声、人群的笑声和虎啸依次出现。')
 ]
 document.querySelectorAll('#news .news').forEach((el,k)=>{
  const i=[0,4,1][k],id='update'+i
  const body=el.lastElementChild
  body.innerHTML=`<div class="headline"><span>${body.innerHTML}</span><button aria-controls="${id}" class="more"></button></div>
   <div hidden class="revealBox" id="${id}"><div class="newsDetail"><p>${extra[k]}</p><div class="newsLinks"><a href="${url(i)}">${t('Paper','论文')} ↗</a><button class="openDemo">${demos.has(i)?t('Play demo','播放演示'):t('View figure','查看配图')} ↗</button></div></div></div>`
  body.querySelector('.openDemo').onclick=()=>openMedia(i,demos.has(i))
  disclosure(el,body.querySelector('.more'),$(id),'news')
 })
}
function projectNotes(){
 return [
  [
   ['FoleyDirector',t('I combined script attention with interleaved rotary embeddings to align on-screen and off-screen sounds. I built DirectorSound for training and VGGSound-Director and DirectorBench for evaluation.','我将脚本注意力与交错旋转位置编码结合，让画内、画外声音按脚本指定的时间出现。我构建了训练集 DirectorSound 和评测集 VGGSound-Director、DirectorBench。')],
   ['VividAudio',t('I used variations of events within a video to construct training pairs. TACO-Ref combines a global audio representation with time-aligned local features to keep one event’s timbre from spilling into another.','我利用同一视频中声音事件的不同变体构造训练样本。TACO-Ref 将全局音频表示与按时间对齐的局部特征结合，减少多个事件之间的音色串扰。')],
   [t('Shot planning','分镜规划'),t('I built a data pipeline for scene and shot planning and contributed to a camera direction knowledge base that helps the agent plan transitions between shots.','我搭建了分场与分镜规划的数据链路，参与构建镜头调度知识库，帮助智能体组织场景、安排相邻镜头的衔接。')],
   ['RoughCut-Bench',t('The 101 visual editing cases cover 831 source videos and 1,476 highlights. Another 84 speech editing cases test whether a model can remove filler words and repetitions.','101 个视觉剪辑案例涵盖 831 段原始视频和 1,476 个高光片段，用于评估选材与排序。另有 84 个口播案例，考察模型能否删去冗词和重复表达。')]
  ],[
   [t('Separating objects','分离物体属性'),t('We used layout attention to enhance each object separately, then combined the features so that attributes such as color stayed with the intended object.','我们通过布局注意力分别增强每个物体的特征，再将它们聚合到同一画面中，减少颜色等属性被错误分配给其他物体的情况。')],
   [t('COCO-MIG evaluation','COCO-MIG 评测'),t('I designed COCO-MIG to test placement, attributes and counts. I also ran ablations and evaluated layout accuracy, attribute consistency and image quality on COCO-Position and DrawBench.','我设计了 COCO-MIG，分别检查物体的位置、属性与数量。我还开展了消融实验，并在 COCO-Position 和 DrawBench 上评估布局准确性、属性一致性和图像质量。')]
  ],[
   [t('Research question','研究问题'),t('A single image can contain both a frequent label and a rare one. Can a model use what it learns from common classes to recognize rare objects in the same scene?','一张图里可能同时出现常见类别和罕见类别。当模型主要从常见类别中学习时，能否将学到的特征迁移给样本稀少的类别，识别出同一场景中容易被忽略的物体？')]
  ]
 ]
}
function timeline(){
 const notes=projectNotes()
 rowSize.disconnect()
 document.querySelectorAll('#experience .row').forEach((row,i)=>{
  row.insertAdjacentHTML('afterbegin','<span class="reader" aria-hidden="true"></span>')
  const work=row.querySelector('.work'),h=work.querySelector('h3')
  const box=document.createElement('div')
  box.id='work'+i;box.className='revealBox projects'
  box.innerHTML='<dl>'+notes[i].map(([label,copy],j)=>'<div style="--order:'+j+'"><dt>'+label+'</dt><dd>'+copy+'</dd></div>').join('')+'</dl>'
  work.append(box)
  const b=document.createElement('button')
  b.setAttribute('aria-controls',box.id);b.innerHTML='<span>'+h.innerHTML+'</span><span class="noteControl"><span></span><span aria-hidden="true" class="chevron">⌄</span></span>'
  h.replaceChildren(b)
  const set=(show,animate=true)=>{
   row.classList.toggle('opened',show)
   b.querySelector('.noteControl span').textContent=show?t('Less','收起细节'):t('Details','项目细节')
   b.setAttribute('aria-expanded',show)
   if(animate)fold(box,show,active)
   else{box.hidden=!show;box.inert=!show}
  }
  b.onclick=()=>{
   const show=b.getAttribute('aria-expanded')!=='true'
   historyOpen.set(i,show);set(show)
  }
  row.reach=()=>{
   if(historyOpen.has(i))return
   historyOpen.set(i,true);set(true)
  }
  set(historyOpen.get(i)??!motion,false);rowSize.observe(row)
 })
}
function scrollEffects(){
 const line=innerHeight*.48
 let busy=false
 for(const row of document.querySelectorAll('#experience .row')){
  const r=row.getBoundingClientRect()
  const length=Math.max(1,r.height-(row.nextElementSibling.matches('.edu')?51:0))
  const value=Math.max(0,Math.min(1,(line-r.top-15)/length))
  row.style.setProperty('--spot',(value*length+15)+'px')
  row.style.setProperty('--fill',value)
  row.classList.toggle('reading',value>0&&value<1)
  row.classList.toggle('passed',r.top+14<=line)
  if(!busy&&(r.top+14<=line||!motion))row.reach?.()
  if(row.querySelector('.projects')?.getAnimations().length)busy=true
 }
}
function photoMotion(reverse=false){
 const dialog=$('viewer'),img=$('stage').querySelector('img')
 if(!motion||!img||!dialog.classList.contains('photoView'))return
 const thumb=document.querySelector('.frame img').getBoundingClientRect()
 const dest=img.getBoundingClientRect()
 const scale=dialog.matches('.cutoutView,.lakeView')?thumb.width/dest.width:thumb.height/dest.height
 const inset=Math.max(0,100*(1-thumb.width/(dest.width*scale)))
 const bottom=Math.max(0,100*(1-thumb.height/(dest.height*scale)))
 const frames=[{transform:`translate(${thumb.left-dest.left}px,${thumb.top-dest.top}px) scale(${scale})`,clipPath:`inset(0 ${inset}% ${bottom}% 0 round 26px)`},
  {transform:'translate(0px,0px) scale(1)',clipPath:'inset(0 0% 0 0 round 12px)'}]
 return img.animate(reverse?frames.reverse():frames,{duration:reverse?390:650,easing:'cubic-bezier(.22,.78,.21,1)',fill:'both'})
}
function closeViewer(){
 const dialog=$('viewer')
 if(dialog.classList.contains('closing'))return
 const fx=photoMotion(true)
 if(!fx){dialog.close();return}
 dialog.classList.add('closing')
 fx.finished.catch(()=>{}).finally(()=>dialog.close())
}

render();addEventListener('scroll',active,{passive:true});addEventListener('resize',active)