const bookMode=!!document.querySelector('article #p0')
const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}}
const history10=readStore('fic12attempts',[])
let round10=null
function newRound10(retry){
 const title=current===-1?'Mixed practice':current===-2?'Review mistakes':data[current][0][0]
 round10={title:title+(retry?' (retry)':''),time:new Date().toISOString(),size:queue.length,items:[]}
}
function record10(q,j,ok){
 round10.items.push({topic:data[q.i][0][0],prompt:q.r[q.k],answer:'ABCD'[j]+'. '+opts[j][q.k===0?4:0],ok})
 if(!history10.includes(round10))history10.unshift(round10)
 history10.splice(100)
 try{localStorage.fic12attempts=JSON.stringify(history10)}catch{}
}
function practiceText(r){
 const n=r.items.length,c=r.items.filter(x=>x.ok).length
 return ['Practice • '+r.title,'Started '+stamp(r.time),'Answered '+n+' of '+r.size,'Correct '+c+' of '+n+' answered',n===r.size?'Round complete':'Partial round — '+(r.size-n)+' unanswered','',...r.items.flatMap((x,i)=>[(i+1)+'. '+x.topic+' | '+x.prompt,'Selected: '+x.answer,x.ok?'Correct':'Incorrect',''])].join('\n')
}
function stamp(t){return new Date(t).toLocaleString('sv-SE',{timeZone:'Asia/Shanghai',hour12:false})+' CST (China)'}
function english(el){
 const c=el.cloneNode(true)
 c.querySelectorAll('small,.reply,div[hidden],input,select,output').forEach(x=>x.remove())
 return c.textContent.trim()
}
function workbookGroups(){
 let groups=[],group,question='',sub='',counter=0
 const heads=new Set([...document.querySelectorAll('aside a')].map(a=>a.hash.slice(1)))
 for(const el of document.querySelector('article').children){
  if(heads.has(el.id)){
   group={id:el.id,title:english(el),zh:el.querySelector('small')?.textContent||'',rows:[],marks:[]}
   groups.push(group);question=sub='';counter=0;continue
  }
  if(!group||el.matches('details, .match, .tools, small'))continue
  if(el.matches('h3')){sub=english(el);question='';counter=0}
  if(el.matches('p')){
   question=english(el)
   if(el.matches('.passage')){
    counter++
    for(const mark of el.querySelectorAll('mark'))group.marks.push('Paragraph '+counter+': '+mark.textContent)
    question='Paragraph '+counter
   }
  }
  for(const f of el.matches('textarea')?[el]:el.querySelectorAll('textarea,select,fieldset').length?[...el.querySelectorAll('textarea,select,fieldset')]:el.matches('fieldset')?[el]:[]){
   let label=f.getAttribute('aria-label'),value=f.value?.trim(),ok=null
   if(f.matches('fieldset')){
    const checked=f.querySelector(':checked')
    label=english(f.querySelector('legend'))
    value=checked?english(checked.closest('label')):''
    if(checked&&checked.dataset.key)ok=checked.value===checked.dataset.key
   }else if(f.matches('select')){
    if(value){
     const definition=f.closest('table').rows[value.charCodeAt(0)-64].cells[1]
     value=english(definition);ok=f.value===f.dataset.key
    }
   }else if(group.id==='p59')label='Stage '+label
   else if(group.id==='p126')label=question
   else if(label==='Reading notes')label=group.title+' — '+label
   else label=question+' — '+label
   group.rows.push({label,value,ok})
  }
 }
 return groups
}
function workbookText(groups){
 const rows=groups.flatMap(g=>g.rows),auto=rows.filter(r=>r.ok!==null)
 return ['Workbook','Response fields completed: '+rows.filter(r=>r.value).length+' / '+rows.length,
 ...(auto.length?['Matching and multiple choice: '+auto.filter(r=>r.ok).length+' correct out of '+auto.length+' answered']:[]),
 'Written responses are for teacher review.','',...groups.flatMap(g=>[g.title,'—'.repeat(32),...g.marks.map(x=>'Highlighted • '+x),...g.rows.flatMap(r=>[r.label,'Student: '+(r.value||'[Unanswered]')+(r.ok===null?'':r.ok?' [Correct]':' [Incorrect]'),''])])].join('\n')
}
function download10(name,block,title,body){
 const now=stamp(Date.now())
 const report=['English 12 | Maple Leaf World School Program','Student: '+name,'Block: '+block,'Downloaded: '+now,'',body].join('\n')
 const file=['English12',block,name,title,now.slice(0,19)].map(v=>v.replace(/[^\p{L}\p{N}.-]+/gu,'_').replace(/_+$/, '').slice(0,35)).join('_')+'.txt'
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\uFEFF',report.replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}))
 link.download=file;document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 return file
}
function openExport10(id){
 const box=document.getElementById('submission10')
 box.hidden=false
 const choices=box.querySelector('select'),message=box.querySelector('output')
 message.textContent=''
 choices.replaceChildren()
 const groups=bookMode?workbookGroups():[]
 if(bookMode){
  choices.add(new Option('Full workbook · 整本练习册','all'))
  for(const g of groups)choices.add(new Option(g.title+' · '+g.zh,g.id))
  choices.value=id||'all'
 }else{
  history10.forEach((r,i)=>choices.add(new Option(r.title+' • '+r.items.length+'/'+r.size+' • '+stamp(r.time),i)))
  if(!history10.length)message.textContent='Answer a question first. 请先完成一道题。'
 }
 const form=box.querySelector('form')
 const identity=readStore('fic12work',{})
 const names=bookMode?[...document.querySelectorAll('article textarea')].slice(0,2):[]
 const [student,block]=form.querySelectorAll('input')
 student.value=names[0]?.value??identity.w0??''
 block.value=names[1]?.value??identity.w1??''
 form.onsubmit=event=>{
  event.preventDefault()
  const n=student.value.trim(),b=block.value.trim()
  if(!n||!b){message.textContent='Enter name and block. 请填写姓名和班级。';return}
  let title,body
  if(bookMode){
   const chosen=choices.value==='all'?groups:groups.filter(g=>g.id===choices.value)
   if(!chosen.some(g=>g.marks.length||g.rows.some(r=>r.value))){message.textContent='No work in this selection yet. 所选部分还没有作答。';return}
   title=chosen.length===1?chosen[0].title:'Full workbook';body=workbookText(chosen)
   names.forEach((f,i)=>{f.value=i?b:n;f.dispatchEvent(new Event('input'))})
  }else{
   const r=history10[choices.value]
   if(!r)return
   title=r.title;body=practiceText(r)
   try{localStorage.fic12work=JSON.stringify({...readStore('fic12work',{}),w0:n,w1:b})}catch{}
  }
  message.textContent='Download requested · 已请求下载本地文件\n'+download10(n,b,title,body)
 }
 box.scrollIntoView({block:'start'});choices.focus({preventScroll:true})
}
document.body.insertAdjacentHTML('beforeend',`<section id="submission10" hidden><form>
<button type="button" class="close10" onclick="document.getElementById('submission10').hidden=true">Close · 关闭</button>
<h3>Download my work<small>下载我的作业</small></h3>
<label>${bookMode?'Workbook section · 练习部分':'Practice attempt · 练习记录'}<select></select></label>
<label>Name · 姓名<input required maxlength="80"></label><label>Block · 班级<input required maxlength="40"></label>
<p>Download the file, then submit it to your teacher.<small>请先下载文件，再将文件提交给老师。系统不会自动提交。</small></p>
<button class="txt10" type="submit">Download TXT · 下载文本文件</button><output aria-live="polite"></output></form></section>`)
const launch=document.createElement('button')
launch.className='txt10'
launch.textContent='Download work · 下载作业'
launch.onclick=()=>openExport10()
document.querySelector(bookMode?'header':'nav').append(launch)
if(bookMode){
 for(const a of document.querySelectorAll('aside a')){
  const h=document.getElementById(a.hash.slice(1))
  const button=launch.cloneNode()
  button.textContent='Download this section · 下载本节作业'
  button.onclick=()=>openExport10(h.id)
  h.after(button)
 }
}