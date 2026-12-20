'use strict'
const $=x=>document.getElementById(x),main=$('main'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),unique=x=>[...new Set(x)],subs=['Anatomy','Physiology','Biochemistry'],colors=['a','b','c'],levels=['Not started','Studied','First revision','Second revision','Exam ready','Difficult'],priority=['Must study','Very important','High priority','Additional','Reference only']
const norm=x=>x.toLowerCase().replace(/mammary glands?/g,'breast').replace(/haem/g,'hem').replace(/glycaem/g,'glycem').replace(/[^a-z0-9]+/g,' ').trim(),chapter=x=>({'cardiovascular system':'Cardiovascular','respiratory system':'Respiratory','gastrointestinal system':'Gastrointestinal','endocrine system':'Endocrine','endocrinology':'Endocrine','renal physiology':'Renal','nervous system':'Central nervous system','general applied':'General physiology','blood':'Blood & immunity','nerve and muscle':'Nerve & muscle','enzymes markers':'Enzymes','cell extracellular matrix':'Cell & membrane','bioenergetics oxidation':'Biological oxidation','aetcom':'AETCOM','professionalism':'AETCOM','lipid metabolism':'Lipids','vitamins and minerals':'Vitamins & minerals','nucleic acids':'Nucleotides','hem metabolism':'Haem & bilirubin'}[norm(x)]||x[0]+x.slice(1).toLowerCase())
const rows=[],byId={},topics=new Map(),dupes=new Map(),initial=['Upper limb','Lower limb','General anatomy','General histology','General embryology','Histology','Embryology','General physiology','Nerve & muscle','Cardiovascular','Respiratory','Cell & membrane','Vitamins','Vitamins & minerals','Enzymes','Carbohydrates','Proteins & peptides','Proteins & amino acids','Biological oxidation']
function add(r){
 r.ch=chapter(r.ch);r.desc=norm(r.t);r.search=norm([r.t,r.sub,r.ch,r.src,r.fmt,r.refs.map(x=>x[0]).join(' '),r.parts.join(' '),({Cardiovascular:'cvs','Central nervous system':'cns',Gastrointestinal:'git'})[r.ch]||''].join(' '))
 r.related=new Set([r]);byId[r.id]=r;rows.push(r)
}
U.forEach(([sub,ch,m,a,d,t,refs,p,key],i)=>{
 let parts=[];refs.forEach(([label])=>{let list=label.includes('Sep 2025')?p:outlines[i+label];if(list?.length)parts.push(label+' · Essay outline\n'+list.join('\n'))})
 add({id:'u'+i,src:'PYQ',sub,ch,m:[m],fmt:m==1?'MCQ':m>=10?'LAQ':m>=4?'SAQ':'VSAQ',a,d,t,refs,parts,key,count:key?refs.length:0,ref:!key,stars:0})
})
B.forEach(([src,sub,ch,fmt,m,stars,t,page,n],i)=>{
 if(t.endsWith(' of')&&t.includes(' — '))t+=' '+t.split(' — ')[0].replace(/\s+(?:\d\d|TS|AP).*/,'')+'.'
 let k=[src,sub,ch,fmt,t].join('|'),ref=['PDF p. '+page+' · Q'+n]
 if(dupes.has(k)){let r=dupes.get(k);r.refs.push(ref);r.old.push(i);return}
 let est=!m.length&&({LAQ:15,SAQ:6,VSAQ:3})[fmt]
 let r={src,sub,ch,fmt,m:est?[est]:m,est,stars,t,refs:[ref],old:[i],id:'b'+i,parts:[],count:0}
 dupes.set(k,r);add(r)
})
function connect(a,b){a.related.add(b);b.related.add(a)}
for(let r of rows.filter(x=>!x.ref)){
 let name=norm(r.t.split(/ — | \[|\s*\(/)[0].replace(/^(?:write (?:a )?(?:short )?(?:note on |about )?|describe |enumerate |define |explain |discuss |add a short note on )(?:the )?/i,''))
 if(name.length>=5&&name.split(' ').length<=6){
 let key=r.sub+'|'+name;if(!topics.has(key))topics.set(key,[]);topics.get(key).push(r)}
}
for(let group of topics.values())for(let a of group)for(let b of group)connect(a,b)
const synonyms={'Uterus / prolapse':['uterus'],'Foot arches':['arches of foot','arches of the foot'],'Scalp / black eye':['scalp'],'Anorectal anatomy / bleeding':['anal canal','rectum'],'Growth hormone excess':['growth hormone','acromegaly'],'Respiratory regulation':['regulation of respiration','regulation of breathing'],'Gout / hyperuricaemia':['gout'],'Glycine metabolism':['metabolism of glycine'],'Lipoprotein transport':['lipoproteins'],'PCR':['polymerase chain reaction','pcr'],'Diaphragm openings':['openings of diaphragm'],'Face development':['development of face'],'ETC and inhibitors':['electron transport chain'],'GFR regulation':['glomerular filtration rate','regulation of gfr'],'Anaemia classification':['classification of anemia'],'Urine concentration':['concentration of urine'],'Iron metabolism':['metabolism of iron'],'Brachial plexus':['brachial plexus'],'Blood pressure regulation':['regulation of blood pressure'],'Glucose regulation / insulin':['blood glucose'],'Coagulation / haemophilia':['blood coagulation'],'Myasthenia / NMJ':['neuromuscular junction','myasthenia gravis'],'Cholesterol synthesis':['synthesis of cholesterol'],'Glycogen breakdown':['glycogenolysis'],'Cord hemisection':['brown sequard'],'Gluteal muscles / Trendelenburg':['gluteal region'],'Cardiac markers':['cardiac biomarkers']}
for(let a of rows.filter(x=>x.key)){
 let terms=a.t.split(' / ').map(norm).filter(x=>x.length>=6&&!/^(types|functions|structure|formation|regulation|metabolism|classification|transport|features|deficiency|relations|branches|excess|bleeding|diagnosis|physician|treatment|clinical features)$/.test(x))
 terms.push(...(synonyms[a.t]||[]))
 for(let b of rows)if(!b.a&&b.sub===a.sub&&(a.ch==b.ch||b.ch=='Abdomen & pelvis'&&['Pelvis & perineum','Abdomen'].includes(a.ch)||b.ch.endsWith(' '+a.ch.toLowerCase())||a.sub=='Biochemistry'&&a.ch!='AETCOM')&&terms.some(x=>(' '+b.desc+' ').includes(' '+x+' ')))connect(a,b)
 let books=[...a.related].filter(x=>!x.a)
 for(let b of books)for(let c of books)if(b.src!=c.src)connect(b,c)
}
for(let r of rows){
 let list=[...r.related];r.sources=unique(list.map(x=>x.src));r.freq=Math.max(...list.map(x=>x.count));r.rank=r.ref?4:r.sources.length==3?0:r.sources.length==2?(r.freq>=2?1:2):3
}
Q.forEach(([sub,ch,keys,q],i)=>{
 let tags=keys.map(norm);if(i==37)tags.push('interossei muscles of hand')
 let matches=rows.filter(r=>r.sub==sub&&!r.ref&&tags.some(x=>x==r.desc||x.length>5&&(' '+r.desc+' ').includes(' '+x+' ')))
 Q[i]={id:'q'+i,sub,ch:chapter(ch),keys,q,matches}
})
let toastTimer
function toast(t){$('toast').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3700)}
function get(k,v){try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}}
function save(){try{localStorage.setItem('medpriority1',JSON.stringify(state))}catch{toast('Storage unavailable. Export a backup before closing.')}}
const day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
let state=get('medpriority1',null)
if(!state){
 state={v:1,st:{},stars:{},exam:'',practice:get('knruhs.practice.v1',{goal:10,days:{},total:0,correct:0})}
 let uni=get('knruhs.review.v1',[]),books=get('knruhs.bank3',[])
 rows.forEach(r=>{if(uni.includes(r.key)||r.old?.some(i=>books.includes(i)))state.st[r.id]=2});save()
}
const stage=r=>state.st[r.id]||0,revised=r=>stage(r)>=2&&stage(r)<=4,pr=()=>state.practice,today=()=>pr().days[day()]??={target:pr().goal,ids:[]}
function hit(id){if(!today().ids.includes(id))today().ids.push(id);save()}
const meter=(n,t)=>'<div class="meter"><i style="width:'+Math.min(100,n*100/(t||1))+'%"></i></div>',option=(v,t,s)=>'<option value="'+esc(v)+'" '+(v===s?'selected':'')+'>'+esc(t)+'</option>',tag=(t,c='')=>'<span class="tag '+c+'">'+esc(t)+'</span>',btn=(t,a,c='')=>'<button class="'+c+'" onclick="'+a+'">'+t+'</button>'
let page,filters={},result=[],limit,clock
const pages={home:'Overview',papers:'University',bank:'HAQs & TM',all:'Priorities',practice:'Practice',settings:'My study'}
function go(p){if(location.hash=='#'+p)render();else location.hash=p}
function render(){
 clearInterval(clock);page=location.hash.slice(1)||(location.pathname.includes('bank')?'bank':location.pathname.includes('Firstyr')?'papers':'home')
 $('nav').innerHTML=Object.entries(pages).map(([k,t])=>'<a href="#'+k+'" class="'+(page==k?'on':'')+'">'+t+'</a>').join('')
 scrollTo(0,0)
 if(page==='widget')return location.replace('https://firstyrquestionpapers.jarupulavishalnayak.chatgpt.site/#widget')
 if(page.startsWith('study-')&&subs.includes(page.slice(6)))return openList(page.slice(6))
 if(/^focus-u[0-9]+$/.test(page)&&byId[page.slice(6)]){
 let r=byId[page.slice(6)];f={};result=[r];main.innerHTML='<div class="eyebrow">Daily focus</div><h1>Priority essay</h1><div id="stats"><b>1 topic</b> · '+Number(revised(r))+' revised</div>'+card(r)+'<p class="spaced"><a href="#all">All priorities →</a></p>';return}
 if(['papers','bank','all'].includes(page))library();else if(page=='practice')practice();else if(page=='settings')settings();else if(page=='about')about();else home()
}
function openList(s='',q='',view=''){filters={sub:s,q,view};go('all')}
function home(){
 let p=pr(),d=today(),streak=0,k=day()-(d.ids.length<d.target?1:0)
 while(p.days[k]&&p.days[k].ids.length>=p.days[k].target){streak++;k--}
 let left=state.exam?Date.parse(state.exam)/86400000-day():null
 main.innerHTML='<section class="hero"><svg viewBox="0 0 500 260" aria-hidden="true"><defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="#9bfbe5" opacity=".22"/></pattern></defs><rect width="500" height="260" fill="url(#dots)"/>'+Array.from({length:18},(_,i)=>'<path fill="none" stroke="#70f7d5" opacity="'+(.75-i*.036)+'" stroke-width="1.5" transform="translate(0,'+i*3+')" d="M0 125H115 Q140 85 160 125H207L222 148L251 30L275 201L297 125H325Q350 68 390 125H500"/>').join('')+'</svg><div class="eyebrow">KNRUHS &nbsp; / &nbsp; First MBBS</div><h1>What will you revise today?</h1><p>Search university papers, HAQs and Times Medico together.</p><form onsubmit="event.preventDefault();openList(\'\',this.elements.term.value)"><input name="term" aria-label="Search all questions" type="search" placeholder="Topic, chapter or year"><button class="primary">Search ↗</button></form></section>'+
 '<div class="grid"><a class="card" href="#settings"><div class="row between"><strong>Daily goal</strong>'+tag(streak+' day streak','accent')+'</div><div class="num">'+d.ids.length+' <small>/ '+d.target+' activities</small></div>'+meter(d.ids.length,d.target)+'</a><a class="card" href="#settings"><strong>Exam countdown</strong><div class="num">'+(left===null?'Set a date ↗':left<0?'Exam passed':left===0?'Today':left+' days')+'</div><small>'+esc(state.exam||'Plan your next internal or final')+'</small></a><a class="card" href="#practice"><strong>MCQ accuracy</strong><div class="num">'+(p.total?Math.round(100*p.correct/p.total)+'%':'Start quiz ↗')+'</div><small>'+p.correct+' correct out of '+p.total+' attempts</small></a></div>'+
 '<div class="row between"><h2>Subjects</h2><a href="#all">View all priorities →</a></div><div class="grid">'+subs.map((s,i)=>{let list=rows.filter(r=>r.sub==s&&!r.ref),n=list.filter(revised).length;return '<a class="card" style="--tone:var(--'+colors[i]+')" onclick="filters={sub:subs['+i+']}" href="#all"><div class="row between tone"><b>0'+(i+1)+'</b>↗</div><h2 class="spaced">'+s+'</h2>'+meter(n,list.length)+'<small>'+n+' / '+list.length+' revised · '+list.filter(r=>!r.rank).length+' must study</small></a>'}).join('')+'</div><div class="row">'+btn('★ Bookmarks',"openList('','','saved')")+btn('Difficult topics',"openList('','','Difficult')")+btn('First internal',"filters={internal:true};go('all')",'primary')+'<a class="btn" href="#practice">Mock exam & viva →</a></div>'
 main.insertAdjacentHTML('beforeend',"<section class=\"spaced\"><h2>KNRUHS first-year MBBS question papers</h2><p>Browse past papers by subject and chapter, 2018\u20132025.</p><div class=\"row spaced\"><a class=\"btn\" href=\"knruhs-anatomy-question-papers.html\">Anatomy papers \u2192</a><a class=\"btn\" href=\"knruhs-physiology-question-papers.html\">Physiology papers \u2192</a><a class=\"btn\" href=\"knruhs-biochemistry-question-papers.html\">Biochemistry papers \u2192</a></div></section>")
}
let f={},chapters=[],pool=[]
function select(k,title,opts){return '<select id="'+k+'" aria-label="'+title+'" onchange="choose(this)">'+option('',title,f[k])+opts.map(x=>option(x,x,f[k])).join('')+'</select>'}
function choose(el){f[el.id]=el.value;if(el.id=='sub'){f.ch=[];filters=f;library()}else draw()}
function checkboxes(list,selected,action){return '<div class="choices">'+list.map((x,i)=>'<label><input type="checkbox" '+(selected.includes(x)?'checked':'')+' onchange="'+action+'('+i+',this.checked)"> '+esc(x)+'</label>').join('')+'</div>'}
function check(i,b){f.ch=b?[...f.ch,chapters[i]]:f.ch.filter(x=>x!==chapters[i]);draw()}
function library(){
 pool=rows.filter(r=>page=='bank'?!r.a:page=='papers'?r.a:true)
 f={q:'',sub:'',ch:[],...filters};filters={}
 chapters=unique(pool.filter(r=>!f.sub||r.sub==f.sub).map(r=>r.ch)).sort()
 if(f.internal){f.ch=chapters.filter(c=>initial.includes(c));delete f.internal}
 main.innerHTML='<div class="eyebrow">Question library &nbsp; / &nbsp; First MBBS</div><h1>'+({papers:'University papers',bank:'HAQs & Times Medico',all:'Combined priorities'})[page]+'</h1><p>'+(page=='papers'?'917 appearances · 46 main papers · 2018–2025. Ranks compare topics worth the same marks.':page=='bank'?'1,811 PDF entries · 1,810 cards. Estimated marks are practice targets. Stars come from the books.':'Priority uses related topics across sources. Matches are approximate and can span mark categories.')+' <a href="#about">How it works ↗</a></p><section class="card filters"><div class="row"><input type="search" id="search" aria-label="Search by topic or year" placeholder="Search a topic, chapter or year…" value="'+esc(f.q)+'" oninput="f.q=this.value;draw()">'+select('sub','All subjects',subs)+(page=='papers'?'':select('src','All sources',page=='bank'?['TM','HAQs']:['PYQ','TM','HAQs']))+select('mark','All marks',unique(pool.flatMap(x=>x.m)).sort((a,b)=>b-a).map(x=>x+' marks').concat(page=='papers'?[]:['Unassigned']))+select('fmt','All types',unique(pool.map(r=>r.fmt)))+select('view','All progress',['saved','Revised','Unrevised',...levels]).replace('>saved<','>Bookmarks<')+select('sort','Default order',['Most repeated','Highest marks','Book stars','Priority','Chapter rank'])+'</div><details '+(f.ch.length?'open':'')+'><summary id="summary">Chapters</summary><div class="row">'+btn('First internal','filters={...f,internal:true};library()')+btn('Clear chapters','filters={...f,ch:[]};library()')+'</div>'+checkboxes(chapters,f.ch,'check')+'</details><div class="row">'+(page=='bank'?'':select('year','All years',['2025','2024','2023','2022','2021','2020','2019','2018']))+select('tier','All priorities',priority)+(page=='papers'?'':select('type','Mark source',['Printed','Estimated','Unassigned']))+btn('Reset','filters={};library()')+btn('Print / PDF','printList()','primary')+'</div></section><div id="stats" role="status"></div><div id="list"></div>'
 draw()
}
function near(a,b){
 if(Math.abs(a.length-b.length)>1)return false
 let i=0,j=0,edits=0
 while(i<a.length&&j<b.length){
 if(a[i]==b[j]){i++;j++;continue}
 if(++edits>1)return false
 if(a.length==b.length){if(a[i]==b[j+1]&&b[j]==a[i+1]){i++;j++}i++;j++}
 else if(a.length>b.length)i++;else j++
 }
 return edits+a.length-i+b.length-j<=1
}
function draw(){
 let words=norm(f.q).split(' '),fuzzy=0
 result=pool.filter(r=>(!f.sub||r.sub==f.sub)&&(!f.src||r.src==f.src)&&(!f.ch.length||f.ch.includes(r.ch))&&(!f.mark||(f.mark=='Unassigned'?!r.m.length:r.m.includes(parseInt(f.mark))))&&(!f.type||f.type==(r.est?'Estimated':r.m.length?'Printed':'Unassigned'))&&(!f.fmt||r.fmt==f.fmt||r.fmt.split('/').includes(f.fmt))&&(!f.year||r.refs.some(x=>x[0].includes(f.year)))&&(!f.tier||priority[r.rank]==f.tier)&&(!f.view||(f.view=='saved'?state.stars[r.id]:f.view=='Revised'?revised(r):f.view=='Unrevised'?!r.ref&&!revised(r):levels[stage(r)]==f.view&&!r.ref))&&words.every(w=>r.search.includes(w)||w.length>=5&&r.search.split(' ').some(t=>near(t,w)))).map(r=>{r.fuzzy=!words.every(w=>r.search.includes(w));if(r.fuzzy)fuzzy++;return r})
 let sort=f.sort||(page=='all'?'Priority':page=='bank'?'Book stars':'Highest marks')
 const marks=r=>Math.max(0,...r.m)
 result.sort((a,b)=>a.fuzzy-b.fuzzy||Number(!!a.ref)-Number(!!b.ref)||(sort=='Priority'?a.rank-b.rank||b.freq-a.freq:sort=='Chapter rank'?+a.d-b.d:sort=='Most repeated'?b.count-a.count:sort=='Book stars'?b.stars-a.stars:0)||marks(b)-marks(a)||b.count-a.count||b.stars-a.stars)
 $('summary').textContent=f.ch.length?f.ch.length+' chapters selected':'All chapters · select multiple'
 $('stats').innerHTML='<b>'+result.length+' results</b> · '+result.filter(revised).length+' revised'+(fuzzy?' · '+fuzzy+' approximate matches':'')+(f.ch.length?'<p>'+esc(f.ch.join(' · '))+'</p>':'')
 limit=20;paint()
}
function card(r){
 let id=r.id,match=[...r.related].filter(x=>x!=r&&x.src!=r.src),scope=r.a&&!r.ref?tag('Subject #'+r.a)+tag('Chapter #'+r.d)+tag(r.count+' × '+r.m[0]+' = '+r.count*r.m[0]+' marks','gold'):''
 return '<article class="card question" id="'+id+'"><div class="tags">'+tag(r.src,'accent')+tag(r.sub)+tag(r.ch)+tag(r.fmt)+tag(r.m.length?r.m.join(' / ')+' mark'+(r.m[0]==1?'':'s')+(r.est?' · estimated':''):'Marks unspecified','purple')+(r.stars?tag('★ × '+r.stars,'gold'):'')+tag(priority[r.rank],r.rank===0?'gold':'accent')+(r.fuzzy?tag('Approximate'):'')+'</div><div class="prompt">'+esc(r.a?r.t.replace(/^(.+?)(?: \/ | and )(.+)$/,'A) $1\nB) $2'):questionLines(r.t))+'</div><div class="tags">'+scope+r.refs.map(([label,url])=>url?'<a class="tag" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>':tag(label)).join('')+'</div>'+r.parts.map(t=>'<div class="prompt">'+esc(t)+'</div>').join('')+(match.length?'<details class="noprint"><summary>Related topics · '+r.sources.join(' + ')+'</summary>'+match.map(x=>'<p>'+x.src+' · '+esc(x.t)+' · '+esc(x.refs.map(y=>y[0]).join(', '))+'</p>').join('')+'</details>':'')+'<div class="foot"><div class="row">'+(r.ref?'':('<select aria-label="Study stage" onchange="stageSet(\''+id+'\',+this.value)">'+levels.map((x,i)=>option(i,x,stage(r))).join('')+'</select>'))+btn(state.stars[id]?'★ Saved':'☆ Save',"bookmark('"+id+"')",state.stars[id]?'gold':'link')+btn('Report',"report('"+id+"')",'link')+'</div>'+(r.ref?'':'<label class="rev">Revised<input type="checkbox" '+(revised(r)?'checked':'')+' onchange="stageSet(\''+id+'\',this.checked?2:0)"></label>')+'</div></article>'
}
function paint(){ $('list').innerHTML=result.length?result.slice(0,limit).map(card).join('')+(limit<result.length?'<div class="spaced">'+btn('Show more ↓','limit+=30;paint()')+'</div>':''):'<p class="spaced">No results. Clear a filter or try fewer words.</p>'}
function printList(){if(!result.length)return toast('No questions to print');let old=limit;limit=result.length;paint();window.print();limit=old;paint()}
function updateCard(id){if(f.view){let n=limit;draw();limit=n;paint()}else{$(id).outerHTML=card(byId[id]);$('stats').querySelector('b').nextSibling.textContent=' · '+result.filter(revised).length+' revised'}}
function stageSet(id,n){state.st[id]=n;if(n)hit(id);save();updateCard(id)}
function bookmark(id){state.stars[id]=!state.stars[id];save();updateCard(id)}
function popup(title,body){$('modal').innerHTML='<div class="row between"><h2>'+title+'</h2>'+btn('Close',"$('modal').close()")+'</div>'+body;$('modal').showModal()}
function report(id){let r=byId[id];popup('Report a question','<p>'+esc(r.src+' · '+r.refs.map(x=>x[0]).join(', ')+' · '+r.t.slice(0,90))+'</p><p>Download a report to share with the site owner. No study history is included.</p><select id="reason"><option>Wrong chapter</option><option>Marks or rank</option><option>Question wording</option><option>Duplicate</option><option>Source link</option><option>Topic match</option></select> '+btn('Download',"sendReport('"+id+"')",'primary'))}
function sendReport(id){download('report.json',{id,issue:$('reason').value,question:byId[id].t});$('modal').close();toast('Report downloaded for sharing.')}
let subject=subs[0],cs=[],choices=[],mode='',deck=[],at,score,wrong,locked,paper,end
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function allowed(x){return x.sub==subject&&(!cs.length||cs.includes(x.ch))}
function subset(r){return !r.ref&&allowed(r)&&(!mode||(mode=='Revised'?revised(r):mode=='Difficult'?stage(r)==5:state.stars[r.id]))}
function available(){return Q.filter(x=>allowed(x)&&(!mode||x.matches.some(subset)))}
function practice(){
 choices=unique([...rows,...Q].filter(x=>x.sub==subject).map(x=>x.ch)).sort()
 main.innerHTML='<div class="eyebrow">Active recall</div><h1>Practice studio</h1><p>129 original MCQs with explanations. University MCQ labels are revision topics.</p><div class="card"><div class="row"><select aria-label="Subject" onchange="subject=this.value;cs=[];practice()">'+subs.map(x=>option(x,x,subject)).join('')+'</select><select aria-label="Study status" onchange="mode=this.value;counts()">'+option('','All questions',mode)+['Revised','Difficult','Bookmarks'].map(x=>option(x,x,mode)).join('')+'</select>'+btn('First internal','cs=choices.filter(x=>initial.includes(x));practice()')+btn('All chapters','cs=[];practice()')+'</div><details '+(cs.length?'open':'')+'><summary>Choose chapters</summary>'+checkboxes(choices,cs,'pick')+'</details><small id="pool"></small></div><div class="grid">'+[['MCQ quiz','Answer up to ten questions and retry mistakes.','Start quiz','quiz()'],['Viva & recall','Explain a topic aloud, then rate your recall.','Start viva','viva()'],['Mock exam','3 hours · 100 marks. Write answers on paper.','Generate paper','mock()']].map(([h,p,b,a])=>'<div class="card"><h2>'+h+'</h2><p>'+p+'</p>'+btn(b,a,'primary')+'</div>').join('')+'</div><p>Mock format · 10 × 1, 2 × 15, 7 × 6 and 6 × 3. If a selection is too small, you’ll see a shorter practice set with its actual total.</p><div id="resume"></div>'
 counts()
 if(get('medmock',null))$('resume').innerHTML=btn('Resume last paper','resume()')
}
function pick(i,b){cs=b?[...cs,choices[i]]:cs.filter(x=>x!==choices[i]);counts()}
function counts(){$('pool').textContent=available().length+' MCQs · '+rows.filter(subset).length+' recall cards'}
function quiz(retry=false){
 deck=retry?wrong.slice():shuffle(available()).slice(0,10)
 if(!deck.length)return toast('No matching MCQs. Try viva or select more chapters.')
 at=score=0;wrong=[];ask()
}
const back=()=>btn('← Practice studio','clearInterval(clock);practice()','link')
function ask(){
 locked=false
 let x=deck[at]
 if(!x){main.innerHTML='<section class="card narrow"><h1>'+score+' / '+deck.length+' correct</h1><div class="row">'+back()+(wrong.length?btn('Retry mistakes','quiz(true)','primary'):'')+'</div></section>';return}
 main.innerHTML='<section class="narrow">'+back()+'<div class="card spaced"><div class="row between">'+tag(x.ch,'accent')+'<b>'+(at+1)+' / '+deck.length+'</b></div>'+meter(at,deck.length)+'<h2>'+esc(x.q[0])+'</h2>'+shuffle([1,2,3,4]).map((n,i)=>btn('ABCD'[i]+') '+esc(x.q[n]),'answer('+n+',this)','answer ans'+n)).join('')+'<div id="why"></div></div></section>'
}
function answer(n,b){
 if(locked)return;locked=true;let x=deck[at]
 pr().total++;if(n==1){pr().correct++;score++}else{wrong.push(x);b.classList.add('incorrect')}
 hit(x.id);document.querySelector('.ans1').classList.add('correct');document.querySelectorAll('.answer').forEach(el=>el.disabled=true)
 $('why').innerHTML='<strong>'+(n==1?'Correct':'Correct answer · '+esc(x.q[1]))+'</strong><p>'+esc(x.q[5])+'</p>'+btn('Next →','at++;ask()','primary')
}
function viva(){
 let r=shuffle(rows.filter(subset))[0];if(!r)return toast('No matching topics')
 main.innerHTML='<section class="narrow">'+back()+'<div class="card spaced">'+tag(r.ch,'accent')+tag(r.src)+'<div class="prompt">'+(r.a?'Explain from memory\n':'')+esc(questionLines(r.t))+'</div><p>Check your notes, then rate your recall.</p><div class="row">'+[5,2,4].map(i=>btn(levels[i],"rate('"+r.id+"',"+i+")")).join('')+btn('Skip','viva()')+'</div></div></section>'
}
function rate(id,n){state.st[id]=n;hit(id);viva()}
function mock(){
 let used=new Set()
 paper=[...shuffle(available()).slice(0,10).map(x=>[x.id,1,shuffle([1,2,3,4])])]
 for(let [m,n] of [[15,2],[6,7],[3,6]]){
 let count=0
 for(let r of shuffle(rows.filter(r=>subset(r)&&!r.a&&r.m.includes(m)))){
 if(used.has(r.desc))continue
 used.add(r.desc);paper.push([r.id,m]);if(++count==n)break
 }}
 if(!paper.length)return toast('Select more chapters to generate a paper')
 end=Date.now()+10800000
 try{localStorage.setItem('medmock',JSON.stringify({paper,end,subject}))}catch{}
 showPaper()
}
function resume(){let old=get('medmock',null);if(!old)return;({paper,end,subject}=old);cs=[];showPaper()}
function showPaper(){
 clearInterval(clock)
 let total=paper.reduce((a,x)=>a+x[1],0),answers=[]
 main.innerHTML='<div class="timer row between">'+back()+'<span class="clock" id="clock"></span>'+btn('Print / PDF','window.print()')+'</div><h1>'+subject+' · '+(total==100?'Mock exam':'Short practice set')+'</h1><p>'+total+' marks · 3 hours · Practice allocations include estimates. Write your answers on paper.</p>'+paper.map(([id,m,o],i)=>{
 let x=m==1?Q[+id.slice(1)]:byId[id]
 if(o)answers.push((i+1)+') '+'ABCD'[o.indexOf(1)]+' — '+x.q[1])
 return '<article class="card question">'+tag('Question '+(i+1),'accent')+tag(m==1?'1 mark':m+' marks')+'<div class="prompt">'+esc(o?x.q[0]+'\n'+o.map((n,j)=>'ABCD'[j]+') '+x.q[n]).join('\n'):questionLines(x.t))+'</div></article>'
 }).join('')+'<div class="spaced noprint">'+btn('Finish & check MCQs','finish()','primary')+'<div id="key" hidden class="prompt">'+esc(answers.join('\n'))+'<p>Self-mark the written sections using your notes.</p></div></div>'
 function tick(){let n=Math.ceil((end-Date.now())/1000);if(n<=0)return finish();$('clock').textContent=[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join(':')}
 clock=setInterval(tick,1000);tick();scrollTo(0,0)
}
function finish(){clearInterval(clock);$('clock').textContent='Finished';$('key').hidden=false;try{localStorage.removeItem('medmock')}catch{}}
function about(){
 main.innerHTML='<article class="card narrow"><div class="eyebrow">Study guide</div><h1>How to read the ranks</h1><h2>University papers</h2><p>46 main papers, 917 appearances and 828 ranked topic rows. Each numbered question counts once under its main focus. Related variants share a label. Subject and chapter ranks compare equal mark values and stay fixed when filtered. Open session links for original wording. Essay outlines summarise all 70 ranked 15-mark appearances, with part marks where clear.</p><p>2018 and 2019 used 10/4/2. March–April 2021, March 2022 and February 2023 used 15/5/3. November 2023 onward used 15/6/3/1. Both 2023 sittings count. The 170 university MCQ appearances are topic labels. Practice questions are original.</p><p>Archive gaps include 2017, July 2019 Biochemistry II and 2026. November 2020 Anatomy and Physiology and August 2024 supplementary Biochemistry I appear as references only. A disputed 2020 Biochemistry copy appears to duplicate 2021. Archive labels may be inaccurate.</p><h2>HAQs and Times Medico</h2><p>Six third-edition PDFs. Printed marks take precedence. Where absent, practice estimates are LAQ 15, SAQ 6 and VSAQ 3. Mixed and unspecified types without marks stay unassigned. Book stars do not count as university appearances. One repeated entry retains both references.</p><h2>Combined priorities</h2><p>Must study covers all three sources. Very important means at least two appearances in a ranked university row plus one book. High priority covers other two-source matches. Additional means one source. Reference rows do not contribute. Matches use subject, topic phrases and chapter labels, and can miss synonyms or include related material. Inspect the related topics before relying on a match.</p><p>These ranks describe past papers, not predictions. First internal includes broad shared chapters such as histology, vitamins and minerals. Adjust the chapter list for your syllabus.</p><a href="#all">Open priorities →</a></article>'
}
function download(name,obj){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function settings(){
 main.innerHTML='<div class="row between"><h1>My study</h1><a class="btn" href="#widget">iPhone widget ↗</a></div><div class="grid two"><section class="card"><h2>Daily routine</h2><p>Each distinct card or MCQ counts once a day. A first revision or higher counts as revised.</p><label>Exam date <input type="date" value="'+esc(state.exam)+'" onchange="state.exam=this.value;save()"></label><div class="spaced"><label>Daily target <input type="number" min="1" max="500" value="'+pr().goal+'" onchange="if(this.checkValidity()&&this.value){today().target=pr().goal=+this.value;save()}else this.value=pr().goal"></label></div>'+levels.map((x,i)=>'<div class="row between">'+x+'<b>'+rows.filter(r=>!r.ref&&stage(r)==i).length+'</b></div>').join('')+'</section><section class="card"><h2>Progress backups</h2><p>Your progress stays in this browser. Export before clearing browser data or switching devices.</p><div class="row">'+btn('Export JSON',"download('MedPriority.json',state)")+'<label class="btn">Import JSON<input type="file" hidden accept=".json" onchange="importFile(this)"></label></div><h3 class="spaced">Moving between sites</h3><p>Progress stays on this device. To transfer it, export on one site and import here. The iPhone widget and account backups use the <a href="https://firstyrquestionpapers.jarupulavishalnayak.chatgpt.site/#settings">original edition</a> and its separate progress.</p></section><section class="card"><h2>Offline study</h2><p id="offline">Checking offline storage…</p><p>Use Install app or Add to Home Screen in a supported browser. Source links, sync and reports need a connection.</p><div id="install"></div></section><section class="card"><h2>Review lists</h2><div class="row">'+btn('★ Bookmarks',"openList('','','saved')")+btn('Difficult',"openList('','','Difficult')")+btn('Unrevised',"openList('','','Unrevised')")+'</div></section></div>'
 offlineStatus()

}
async function importFile(el){try{applyState(JSON.parse(await el.files[0].text()))}catch{toast('Invalid backup file')}el.value=''}
function applyState(s){
 let p=s.practice
 if(s.v!==1||typeof s.exam!='string'||s.exam&&!/^\d{4}-\d\d-\d\d$/.test(s.exam)||!Number.isInteger(p.goal)||p.goal<1||p.goal>500||![p.total,p.correct].every(Number.isSafeInteger)||!Object.values(p.days).every(x=>Array.isArray(x.ids)&&Number.isInteger(x.target)&&x.target>0)||!Object.entries(s.st).every(([k,v])=>/^[ub]\d+$/.test(k)&&Number.isInteger(v)&&v>=0&&v<=5)||!Object.keys(s.stars).every(k=>/^[ub]\d+$/.test(k)))throw Error()
 if(confirm('Replace this browser’s study progress with the backup?')){state=s;save();settings();toast('Progress restored')}
}
let installer
async function offlineStatus(){
 let ready=false
 try{ready=!!(await caches.match('./data.js'))&&!!(await caches.match('./app.js'))}catch{}
 if($('offline'))$('offline').textContent=ready?'Study files stored for offline use.':'Offline files not confirmed. Reopen online to finish setup.'
 if($('install')&&installer)$('install').innerHTML=btn('Install app','installer.prompt()')
}
function startApp(){
 window.onhashchange=render
 $('theme').onclick=()=>{let d=document.documentElement.dataset;d.theme=d.theme=='light'?'dark':'light';try{localStorage.setItem('knruhs.theme',d.theme)}catch{}}
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;offlineStatus()})
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(offlineStatus).catch(()=>{})
 render()
}
startApp()
