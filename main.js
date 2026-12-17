const $=s=>document.querySelector(s)
let en=!/^zh(?:-|$)/i.test(new URLSearchParams(location.search).get('lang')||''), filter=0, byTopic=false
const tr=(zh,eng)=>en?eng:zh
const ext=(url,title,cls='')=>`<a target="_blank" rel="noopener noreferrer" href="${url}" class="${cls}">${title}</a>`
const fullName=()=>tr('姜尚松','Shangsong Jiang')
const localize=value=>Array.isArray(value)?tr(...value):value
const teamNames=a=>a.team.replace('Shangsong Jiang','<b>'+fullName()+'</b>')
const scholar="https://scholar.google.com/citations?user=JriZg40AAAAJ"

const headings=(zh,eng)=>`<h2>${tr(zh,eng)}</h2>`

const topics=[['全部','All'],['界面与视觉认知','Visual cognition'],['三维交互与增强现实','3D interaction & AR'],['木材加工与建模','Wood machining']]

const figs={1:[null,'p1.png'],2:[9,'p2.jpg'],3:[null,'p3.png'],5:[3,'p5.jpg'],6:[6,'p6.jpg'],7:[3,'p7.jpg'],8:[4,'p8.jpg']}
const preview=p=>`<img src="${figs[p.id][1]}" alt="${tr(p.zh,p.title)}${figs[p.id][0]?' · Fig. '+figs[p.id][0]:''}">`
const blank='<div class="no-figure" aria-hidden="true"></div>'
const paperMedia=p=>figs[p.id]?`<button class="zoom" data-pic="${p.id}" aria-label="${tr('放大查看','Enlarge')} ${p.title}">${preview(p)}</button>`:blank
function paperRow(p){
 return `<article class="paper" id="p${p.id}">
 ${paperMedia(p)}
 <div class="details"><h3>${ext(p.url,p.title)}</h3>
 <p class="authors">${p.authors}</p>
 <div class="meta"><span class="badge">${p.badge} ${p.year}</span><button class="topic" data-key="topic" data-index="${p.group}">${tr(...topics[p.group])}</button></div>
 <div class="paperlinks">${ext(p.url,'<svg viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 1h8l4 4v14H3zM10 1v5h5M6 10h6m-6 4h6"/></svg>'+tr('论文','Paper'))}
 <span>·</span><button class="cite" aria-expanded="false" aria-controls="bib${p.id}">${tr('引用','Cite')}</button></div>
 <div class="bib" hidden id="bib${p.id}">${p.authors} (${p.year}). ${p.title}. <em>${p.venue}</em>. ${ext(p.url,p.url)}${p.id===3?tr(' 2025 年在线发表。',' Online in 2025.'):''}</div>
 </div></article>`
}
function openFigure(id){
 const p=papers.find(item=>item.id===id),fig=figs[id]
 if(!p||!fig)return
 const text=fig[0]?`${ext(p.url,'Fig. '+fig[0])} · © ${p.year} ${p.authors} · ${ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}`
  :`${ext(p.url,tr('论文原文','View paper'))} · ${p.year} · ${p.authors}`
 $('#researchFig figure').innerHTML=preview(p)+`<figcaption>${p.title}<br>${text}</figcaption>`
 $('#researchFig').showModal()
}
function listPapers(){
 const choices=(arr,k,value)=>arr.map((p,i)=>`<button data-key="${k}" data-index="${i}" aria-pressed="${i===value}">${tr(...p)}</button>`).join('')
 $('#filters').innerHTML=choices(topics,'topic',filter)
 $('#views').innerHTML=`<button data-key="view" data-index="${+!byTopic}">${byTopic?tr('返回列表','List view'):tr('按方向分组','Group by topic')}</button>`
 const shown=papers.filter(p=>!filter||p.group===filter)
 let html=shown.map(paperRow).join('')
 if(byTopic){
 html=topics.map((pair,k)=>{
 const rows=shown.filter(p=>p.group===k)
 if(!rows.length)return ''
 return `<div class="branch"><h3>${tr(...pair)}</h3>${rows.map(paperRow).join('')}</div>`
 }).join('')
 }
 $('#paperlist').innerHTML=html
}
function profile(){
 const cap='<svg viewBox="0 0 24 24"><path d="M0 8 12 1l12 7-12 7L4 10.4V17H2V9.2zm6 6 6 3.3L18 14v4l-6 4-6-4z"/></svg>'
 const book='<svg viewBox="0 0 24 24"><path d="M2 3q6-1 9 2v16q-3-3-9-2zm20 0q-6-1-9 2v16q3-3 9-2z"/></svg>'

 $('#profile').innerHTML=`<div class="identity"><img src="portrait.jpg" alt="${tr('姜尚松','Shangsong Jiang')}" class="portrait">
 <div><p>${tr('设计学硕士研究生','Master’s student in Design')}</p>
 <p>${tr('中国矿业大学 · 江苏徐州','China University of Mining and Technology, Xuzhou')}</p>
 <div class="contact">${ext(scholar+'&hl='+tr('zh-CN','en'),cap+'Google Scholar')}<a href="#publications">${book}${tr('论文','Papers')}</a></div></div></div>
 <section class="news" id="news">${headings('近期动态','News')}<div>
 <a href="#anchor"><time>[2026] 🏆</time><span>${tr('ANCHOR 在飞书 AI 大赛中获安克创新赛道第一名，入围全国 40 强。','ANCHOR placed first in the Anker Innovations track of Feishu’s AI competition and reached the national top 40.')}</span></a>
 <a href="#d0"><time>[07/2026] 🏆</time><span>${tr('Vela 获 DNA Paris 设计大奖，Desyn 获荣誉提名。','Vela won a DNA Paris Design Award and Desyn received an honorable mention.')}</span></a>
 <a href="#p1"><time>[04/2026] 📄</time><span>${tr('触屏三维交互论文发表于','Our 3D touch paper appeared in')} <em>IJHCI</em>${tr('。','.')}</span></a>
 <a href="#d1"><time>[03/2026] 🏅</time><span>${tr('RehabFlex、FreshLite、Desyn 和 AU-LOV 获 MUSE 设计奖学生组银奖。','RehabFlex, FreshLite, Desyn and AU-LOV won silver at the MUSE Design Awards.')}</span></a>
 <a href="#rescue"><time>[03/2026] 🏅</time><span>${tr('Limited Speed Post 入围 2026 年 iF 学生设计奖 300 强。','Limited Speed Post made the iF DESIGN STUDENT AWARD 2026 shortlist of 300.')}</span></a>
 </div></section>

 <section class="sidelinks"><h2>${tr('更多经历','More')}</h2>
 <a href="#projects">${tr('研究与实践项目','Research & Applied Projects')}</a><a href="#patents">${tr('授权专利','Patents')}</a><a href="#design">${tr('设计竞赛奖项','Design Awards')}</a><a href="#education">${tr('教育与荣誉','Education & honors')}</a></section>`
}
const dna='DNA Paris Design Awards · '
const muse='MUSE Design Awards · Silver Winner'
const musePage=id=>'https://design.museaward.com/winners-info.php?id='+id
const works=[
 {id:'d0',name:'Vela',image:'velaAward.png',prize:dna+'Winner',
  url:'https://dna.paris/social/zoom.php?eid=71-95188-26',team:'Shangsong Jiang, Junyi Chen',
  subtitle:['酒精使用障碍康复辅助穿戴设备','A wearable for alcohol use disorder recovery'],
  text:['佩戴者跟随设备的振动节奏练习呼吸。','Rhythmic haptic cues guide paced breathing during recovery.']},
 {id:'d3',name:'Desyn',image:'helmetAward.png',
  honors:[
   {prize:dna+'Honorable Mention',url:'https://dna.paris/social/zoom.php?eid=71-95195-26',team:'Shangsong Jiang, Junyi Chen'},
   {prize:muse,url:musePage(37062),team:'Junyi Chen, Shangsong Jiang'}
  ],
  subtitle:['骑行头盔与耳机一体化设计','Helmet and headset for cyclists'],
  text:['分段式外壳可在骑行头盔和头戴式耳机两种形态之间切换。','A segmented shell lets the design switch between a cycling helmet and over-ear headphones.']},
 {id:'d1',name:'RehabFlex',image:'rehabAward.png',prize:muse,url:musePage(36996),
  team:'Shangsong Jiang, Junyi Chen',subtitle:['音乐反馈式手部康复装置','Musical hand rehabilitation'],
  text:['手指弯曲时会触发不同的音符，屏幕同步显示弯曲角度。','Finger movements trigger notes while a display shows the angle of each bend.']},
 {id:'d2',name:'FreshLite',image:'freshAward.png',prize:muse,url:musePage(37067),
  team:'Shangsong Jiang, Zijia Sheng, Junyi Chen',subtitle:['食物新鲜度提示餐盒','Food freshness indicator'],
  text:['盒盖上的传感器检测气体变化，环形灯带提示食物的新鲜程度。','A light strip visualizes readings from gas sensors in the lid of a lunch box.']},
 {id:'d4',name:'AU-LOV',image:'auAward.jpg',prize:muse,url:musePage(37061),
  team:'Junyi Chen, Shangsong Jiang',subtitle:['面向孤独症儿童的充气座椅','Inflatable seating for autistic children'],
  text:['孩子可以调节座椅的包裹程度和靠背角度，伴着音乐休息。','Adjustable cushioning, reclining positions and music create a personal space to rest.']},
 {id:'rescue',name:'Limited Speed Post',image:'limited-speed-post.png',
  prize:'iF DESIGN STUDENT AWARD 2026',team:'Wenjing Cao, Xiyangyang Zhang, Shangsong Jiang',
  subtitle:['限援影行 · 有限空间救援物资运输平台','Rescue supply transport in confined spaces'],
  text:['履带式平台可跟随救援人员运送氧气瓶和急救设备，并沿原路自主返航。','A tracked platform follows rescuers through confined spaces with oxygen and first-aid supplies, then retraces its route autonomously.'],
  shortlisted:true}
]
const awardLabel=a=>a.shortlisted?a.prize+' · '+tr('入围 300 强','Shortlist of 300'):a.prize
const awardCredit=a=>a.url?ext(a.url,awardLabel(a)):awardLabel(a)
const workAlt=work=>work.name+' · '+tr(...work.subtitle)
function designs(){
 return works.map(work=>{
  const honors=work.honors||[work]
  const image=`<button class="work-image" data-award="${work.id}" aria-label="${tr('放大查看','Enlarge')} · ${workAlt(work)}"><img loading="lazy" decoding="async" src="${work.image}" alt="${workAlt(work)}"></button>`
  const credits=honors.map(a=>`<div class="prize">
   ${awardCredit(a)}
   <div class="team">${teamNames(a)}</div></div>`).join('')
  return `<article class="work" id="${work.id}">
   <div class="work-media">${image}</div>
   <div><h3>${work.name} <span>${tr(...work.subtitle)}</span></h3>
   <div class="honors">${credits}</div><p>${tr(...work.text)}</p></div></article>`
 }).join('')
}
function openAward(id){
 const work=works.find(item=>item.id===id)
 if(!work)return
 const credit=(work.honors||[work]).map(a=>{
  const label=awardCredit(a)
  const note=a.shortlisted?tr(
 '<br>中国矿业大学 · 类别 11 可持续城市与社区 · 从约 7,000 件投稿中入围<br>作品图由设计者提供',
 '<br>China University of Mining and Technology · Category 11 Sustainable Cities + Communities · Selected from around 7,000 entries<br>Image courtesy of the designers'):''
  return `${label} · ${teamNames(a)}${note}`
 }).join('<br>')
 $('#product figure').innerHTML=`<img src="${work.image}" alt="${workAlt(work)}"><figcaption><b>${work.name}</b><br>${credit}</figcaption>`
 $('#product').showModal()
 $('#product').scrollTop=0
}
const illustrations={
 anchor:{file:'anchor-en.png',icon:'anchor-icon.svg',alt:['ANCHOR 工作台标识','ANCHOR workspace logo']},
 meituan:{file:['meituan.jpg','meituan-logo.svg'],alt:['美团标识','Meituan logo'],
  source:()=>ext(tr('https://www.meituan.com/media','https://www.meituan.com/en-US/about-us'),tr('美团媒体资源','About Meituan'))},
 nsfc:{file:'dashboard-study.jpg',alt:['从仪表盘界面提取实验材料','Abstracting dashboard layouts into experimental stimuli'],
  source:()=>ext('https://www.mdpi.com/1424-8220/24/18/5966','Sensors 2024 · Fig. 1')+' · © N. Zhang, J. Zhang, S. Jiang, W. Ge · '+ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')},
 CN221578492U:{file:'CN221578492U.png',alt:['担架轮椅立体图','Stretcher wheelchair in perspective'],figure:5},
 CN221330576U:{file:'CN221330576U.png',alt:['智能办公桌整体结构','Smart office desk assembly'],figure:1}
}
const patentURL=id=>'https://patents.google.com/patent/'+id+tr('/zh','/en')
function illustrationImage(item,alt){
 const image=`<img src="${localize(item.file)}" alt="${alt}">`
 return item.icon?`<span class="project-logo"><img src="${item.icon}" alt="">${image}</span>`:image
}
function illustratedEntry(id,date){
 const item=illustrations[id]
 const alt=tr(...item.alt)
 return `<article class="entry illustrated" id="${id}">
 <button class="illustration" data-illustration="${id}" aria-label="${tr('放大查看','Enlarge')} · ${alt}">${illustrationImage(item,alt)}</button>
 <div><time>${date}</time>`
}
function showIllustration(id){
 const item=illustrations[id]
 const alt=tr(...item.alt)
 const credit=item.figure?ext(patentURL(id),id+' · '+tr('说明书附图 ','Fig. ')+item.figure):item.source?.()
 $('#researchFig figure').innerHTML=`${illustrationImage(item,alt)}<figcaption>${alt}${credit?'<br>'+credit:''}</figcaption>`
 $('#researchFig').showModal()
 $('#researchFig').scrollTop=0
}
function render(){
 document.documentElement.lang=tr('zh-CN','en')
 document.title=fullName()
 $('footer span').textContent='© 2026 '+fullName()
 const privacy=$('#privacy')
 if(privacy){
  privacy.href=tr('privacy.html?lang=zh','privacy.html')
  privacy.title=tr('访问统计说明与退出','Analytics privacy and opt-out')
  privacy.setAttribute('aria-label',privacy.textContent+' · '+privacy.title)
 }
 $('meta[name="description"]').content=tr('姜尚松，中国矿业大学设计学硕士研究生，研究方向为人机交互、设计与应用机器学习。','Shangsong Jiang, a master’s student in Design at China University of Mining and Technology. Research in human–computer interaction, design and applied machine learning.')

 $('#up').textContent=tr('回到顶部 ↑','Back to top ↑')
 profile()
 $('main').innerHTML=`
 <section id="about"><div class="title"><h1>${fullName()}</h1><button id="language">${tr('English','中文')}</button></div>
 <p>${tr('你好！我是姜尚松，目前在中国矿业大学建筑与设计学院攻读设计学硕士学位，导师是邵将副教授。我主要研究人机交互，通过眼动追踪和行为实验，观察人们如何在复杂的界面中寻找信息、理解提示并完成操作。','Hi! I’m Shangsong, a master’s student in Design at the School of Architecture and Design, China University of Mining and Technology, advised by Prof. Jiang Shao. I study human–computer interaction, using eye tracking and behavioral experiments to understand how people find information and act on visual cues in complex interfaces.')}</p>
 <p>${tr('我和合作者研究过<a href="#p6">仪表盘的布局如何影响视觉搜索</a>，以及人们在<a href="#p1">触摸屏上操作三维物体</a>时如何判断深度。我也关注以人为中心的人工智能和应用机器学习。','My collaborators and I have studied <a href="#p6">how dashboard layouts affect visual search</a> and how people perceive depth when <a href="#p1">manipulating 3D objects on touchscreens</a>. I’m also interested in human-centered AI and applied machine learning.')}</p>
 <p>${tr('2025 年，我本科毕业于南京林业大学家具设计与工程专业，曾跟随张晶老师和朱兆龙老师开展研究。','I graduated from Nanjing Forestry University in 2025 with a degree in Furniture Design and Engineering. During my undergraduate studies, I worked with Jing Zhang and Zhaolong Zhu.')}</p>
 </section>
 <section id="publications"><div class="title">${headings('学术论文','Publications')}<div id="views"></div></div><div id="filters"></div>
 <div id="paperlist" aria-live="polite"></div>
</section>
 <section id="projects">${headings('研究与实践项目','Research & Applied Projects')}
 ${illustratedEntry('anchor','2026')}<h3>${tr('ANCHOR · AI 辅助产品设计与定义工作台','ANCHOR · An AI workspace for product design and definition')}</h3>
 <p>${tr('ANCHOR 是搭建在飞书上的产品设计工作台。在「择醒」（Sleep Aware）项目中，AI 从用户调研中提炼需求、质疑设计假设，帮助产品经理、设计师和工程师比较方案并记录取舍依据。','Product managers, designers and engineers used ANCHOR, a Feishu workspace, to compare design concepts for Sleep Aware and document their decisions. AI helped identify user needs in research findings and question design assumptions.')}</p>
 <div class="project-award"><span class="result">${tr('安克创新赛道第一名 · 全国 40 强','1st place, Anker Innovations track · Top 40 nationwide')}</span></div></div></article>
 ${illustratedEntry('meituan','2025.10 – 2026.02')}<h3>${tr('美团 · 移动界面动线冗余度研究','Meituan · Redundant steps in mobile user journeys')}</h3>
 <div class="role">${tr('核心成员　/　导师　张晶','Core team member · Advisor: Jing Zhang')}</div>
 <p>${tr('我通过用户访谈和操作观察，研究用户在外卖、到餐和酒店预订中遇到的重复操作与路径回退问题，参与建立移动界面冗余度评价方法。','Through interviews and task observation, I studied repeated actions and backtracking across food delivery, dining and hotel booking. I helped develop a method for evaluating unnecessary steps in mobile interfaces.')}</p></div></article>
 ${illustratedEntry('nsfc','2023.01 – 2025.12')}<h3>${tr('线索整合下的多模态信息界面复杂度设计与评价方法研究','Designing and evaluating multimodal interface complexity through cue integration')}</h3>
 <div class="role">${tr('国家自然科学基金青年科学基金项目　/　主要成员　/　导师　张晶','NSFC Young Scientists Fund · Key team member · Advisor: Jing Zhang')}</div>
 <p>${tr('我使用 Tobii Pro Fusion 250 Hz 眼动仪与 ErgoLAB 采集反应时、注视和扫描路径数据，并编写 Python 程序，量化不同界面布局的视觉组织度。','I collected response times, fixations and scan paths using a Tobii Pro Fusion 250 Hz eye tracker and ErgoLAB. I wrote Python programs to quantify the visual organization of interface layouts.')}</p></div></article></section>
 <section id="patents">${headings('授权专利','Patents')}
 ${[['2024.08.23','CN221578492U','一种瘫痪患者用担架轮椅','Stretcher wheelchair for people with paralysis','<b>姜尚松</b>、陈君怡、龚正、张诺雯、姜丹妮、张晶','<b>S. Jiang</b>, J. Chen, Z. Gong, N. Zhang, D. Jiang, J. Zhang'],['2024.07.16','CN221330576U','一种智能办公桌','Smart office desk','张诺雯、张晶、<b>姜尚松</b>','N. Zhang, J. Zhang, <b>S. Jiang</b>']].map(([date,id,z,e,az,ae])=>`${illustratedEntry(id,date)}<h3>${ext(patentURL(id),tr(z,e))}</h3><p class="authors">${tr(az,ae)}</p><div class="muted">${id} · ${tr('中国实用新型 · 南京林业大学','Chinese utility model · Nanjing Forestry University')}</div></div></article>`).join('')}</section>
 <section id="design"><div class="sectionhead">${headings('设计竞赛奖项','Design Awards')}<time>2026</time></div>${designs()}</section>
 <section id="education">${headings('教育与荣誉','Education & honors')}
 <article class="entry"><time>2025.09 – ${tr('至今','Present')}</time><div><h3>${tr('中国矿业大学','China University of Mining and Technology')}</h3><p>${tr('建筑与设计学院 · 设计学硕士在读　/　导师　邵将','Master’s student in Design, School of Architecture and Design · Advisor: Jiang Shao')}</p></div></article>
 <article class="entry"><time>2021.09 – 2025.06</time><div><h3>${tr('南京林业大学','Nanjing Forestry University')}</h3><p>${tr('家具设计与工程本科　/　导师　张晶、朱兆龙','Bachelor’s studies in Furniture Design and Engineering · Advisors: Jing Zhang and Zhaolong Zhu')}</p><p class="muted">${tr('校优秀毕业生 · 校学科竞赛先进个人 · 校三好学生','University honors: Outstanding Graduate, Excellence in Academic Competitions, Merit Student')}</p></div></article></section>`
 listPapers()
 $('#language').onclick=()=>{
  en=!en
  if(location.protocol==='https:'||location.protocol==='http:'){
   const url=new URL(location.href)
   if(en)url.searchParams.delete('lang')
   else url.searchParams.set('lang','zh')
   history.replaceState(history.state,'',url)
  }
  render()
  $('#language').focus({preventScroll:true})
 }
 $('#publications').onclick=e=>{
  const pic=e.target.closest('[data-pic]')
  if(pic){openFigure(+pic.dataset.pic);return}
  const cite=e.target.closest('.cite')
  if(cite){
   const panel=document.getElementById(cite.getAttribute('aria-controls'))
   panel.hidden=!panel.hidden
   cite.setAttribute('aria-expanded',String(!panel.hidden))
   return
  }
  const btn=e.target.closest('[data-key]')
  if(!btn)return
  const {key,index}=btn.dataset
  if(key==='view')byTopic=!!+index
  else if(key==='topic')filter=+index
  listPapers()
  if(btn.classList.contains('topic'))$('#publications').scrollIntoView()
  $(`[data-key="${key}"][data-index="${index}"]`)?.focus({preventScroll:true})
 }
 $('#design').onclick=e=>{
  const btn=e.target.closest('[data-award]')
  if(btn)openAward(btn.dataset.award)
 }

}
document.addEventListener('click',e=>{
 const image=e.target.closest('[data-illustration]')
 if(image){showIllustration(image.dataset.illustration);return}
 if(e.target.closest('a[href="#p1"],a[href="#p6"]')&&(filter||byTopic)){filter=0;byTopic=false;listPapers()}
 if(e.target.tagName==='DIALOG')e.target.close()
})
render()

