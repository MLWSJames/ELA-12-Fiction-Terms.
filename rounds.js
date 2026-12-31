const chinese=(r,k)=>r[k===0?5:k===1?2:k+3]
const paths=['M3 3l5 1 12 15-2 2L4 7zM15 17l5-5M4 19l5-6M14 8l3-4 4-1-1 5-4 3M4 12l6 7','M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21a8 7 0 0 1 16 0M17 4q6 4 1 8M19 15q3 1 3 5','M2 19l8-14 7 12h5M6 12h8M10 5V2h5','M3 4h18v5H3zM3 13h7v7H3zM14 13h7v7h-7z','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14','M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8','M2 5h13M8 2v3M12 5Q10 14 3 17M5 9l6 6M12 21l5-13 5 13M14 17h6','M3 5h3c6 0 6 14 12 14h3M3 19h3c6 0 6-14 12-14h3M18 2l3 3-3 3M18 16l3 3-3 3']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'

let lesson=null,returnY=0,cn=true,stats={},queue=null,pos,miss,choice,opts,current
try{stats=JSON.parse(localStorage.fiction12||'{}')}catch{}
const zh=s=>cn?'<small lang=zh-CN>'+s+'</small>':'',shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const bank=data.map((t,i)=>t.slice(1).flatMap((r,j)=>[1,3,0].map(k=>({i,j,k,id:[i,j,k].join('-'),r})))),all=bank.flat(),wrong=()=>all.filter(x=>stats[x.id]===false),done=a=>a.filter(x=>stats[x.id]).length,bar=(n,m)=>'<div class=track><div style="width:'+100*n/m+'%"></div></div>'
function home(){lesson=null;queue=null;render();scrollTo(0,0)}
function dashboard(){
app.innerHTML=`<section class=hero>${scene.innerHTML}<div class=tag>ENGLISH 12 &nbsp; / &nbsp; STUDY HUB<small class="han" lang="zh-CN">学习中心</small></div><h1>Fiction terms test<small class="han" lang="zh-CN">小说术语测验复习</small></h1><p>Choose a topic or try 12 questions from across the course.</p>${zh('选择一个主题，或完成涵盖全部主题的 12 道混合练习题。')}<button class=primary onclick="start(-1)">${icon(7)}Mixed practice<small class="han" lang="zh-CN">混合练习</small></button></section>
<section class=work><div><h2>Practice workbook<small class="han" lang="zh-CN">练习册</small></h2><p>32-mark mock test · 72 terms<small class="han" lang="zh-CN">32分模拟测验 · 72个术语</small></p></div><a class=primary href="workbook.html">Open workbook<small class="han" lang="zh-CN">打开练习册</small></a><div class=links><a href="workbook.html#p1">Matching<small class="han" lang="zh-CN">配对</small></a><a href="workbook.html#p2">Word forms<small class="han" lang="zh-CN">词形改错</small></a><a href="workbook.html#p3">Sentences<small class="han" lang="zh-CN">造句</small></a><a href="workbook.html#p4">Techniques<small class="han" lang="zh-CN">文学手法</small></a><a href="workbook.html#p5">Grammar<small class="han" lang="zh-CN">语法</small></a><a href="fiction.pdf" download>Original chart ↓<small class="han" lang="zh-CN">原版术语表</small></a></div></section><div class="row heading"><h2>Practice by topic<small class="han" lang="zh-CN">分主题练习</small></h2><span class=meta>${done(all)} / ${all.length} correct ${zh("已答对 "+done(all)+" 题")}${wrong().length?'<button class=review onclick="start(-2)">Review mistakes ('+wrong().length+') '+(cn?'错题重练':'')+'</button>':''}</span></div>
<div class=grid>${bank.map((b,i)=>{let col=['a41d26','104b2a','996910','104b2a','996910','a41d26'][i];return `<article class=card><div class=row><i class=icon style="color:#${col};background:#${col}16">${icon(i)}</i><span>${b.length} questions${zh(b.length+" 道题")}</span></div><h3>${data[i][0][0]}</h3>${zh(data[i][0][1])}${bar(done(b),b.length)}<span>${done(b)} / ${b.length} correct${zh("已答对 "+done(b)+" 题")}</span><div class=actions><button class=study onclick="study(${i})">Study${zh('学习概念')}</button><button class=primary onclick="start(${i})">Practice${zh('开始练习')}</button></div><a class=packet href="workbook.html#p${[20,21,22,23,24,25][i]}">Workbook ${zh('练习册')}</a></article>`}).join('')}</div><p class=note>Progress is saved in this browser. ${zh('学习进度保存在此浏览器中。')}</p>`}
function pick(b,n){return shuffle(b.filter(x=>!stats[x.id])).concat(shuffle(b.filter(x=>stats[x.id]))).slice(0,n)}
function start(i,retry){lesson=null;current=i;queue=retry|| (i===-2?shuffle(wrong()).slice(0,12):i===-1?shuffle(bank.flatMap(b=>pick(b,2))):pick(bank[i],10));pos=0;miss=[];newRound10(!!retry);next()}
function next(){choice=null;let q=queue[pos];if(q)opts=shuffle([q.r,...shuffle(data[q.i].slice(1).filter(r=>r!==q.r&&!(q.k!==1&&q.i===3&&/person|perspective|voice/i.test(q.r[0])&&/person|perspective|voice/i.test(r[0])&&r[0].split(' ')[0]!==q.r[0].split(' ')[0]&&!(r[0].includes('voice')&&q.r[0].includes('voice'))))).slice(0,3)]);render();scrollTo(0,0)}
function answer(j){if(choice!==null)return;choice=j;let q=queue[pos],ok=opts[j]===q.r;record10(q,j,ok);stats[q.id]=ok;if(!ok)miss.push(q);try{localStorage.fiction12=JSON.stringify(stats)}catch{}render();document.getElementById('result').scrollIntoView({block:'nearest'})}
function render(){document.body.classList.toggle("enOnly",!cn);lang.innerHTML=(cn?'Chinese on<br>中文开启':'Chinese off<br>中文关闭');lang.setAttribute('aria-pressed',cn);if(lesson!==null)return showLesson(lesson);if(!queue)return dashboard()
let q=queue[pos],n=queue.length,a=choice!==null
let head=`<div class=row><button onclick="home()">All topics ${zh('全部主题')}</button><span class=meta>${current===-1?'Mixed practice':current===-2?'Review mistakes':data[current][0][0]}${zh(current===-1?"混合练习":current===-2?"错题重练":data[current][0][1])}</span></div>`
if(!q){app.innerHTML=`<section class=panel>${head}<h1>${n-miss.length} / ${n} correct${zh("本轮答对 "+(n-miss.length)+" 题，共 "+n+" 题")}</h1><p>Round complete. ${miss.length?'Review the questions you missed.':'You got every question right!'}${zh(miss.length?'本轮完成，请重做错题。':'本轮全部答对了！')}</p>${miss.length?'<button class=primary onclick="start(current,miss.slice())">Retry missed '+(cn?'重做错题':'')+'</button>':''} ${current!==-2||wrong().length?'<button onclick="start(current)">Next round '+(cn?'下一轮':'')+'</button>':''}<button class=txt10 onclick="openExport10()">Download TXT · 下载作业</button><button onclick="home()">Finish ${zh('完成')}</button></section>`;return}
let t=data[q.i][0],rev=!q.k
app.innerHTML=`<section class=panel>${head}${bar(pos+Number(a),n)}<div class=row><button class=study onclick="study(${q.i})">${t[0]} · Study notes ${zh(t[1]+" · 查看讲义")}</button><span class=meta>${pos+1} / ${n}</span></div><p>${rev?'Choose the example that best illustrates this term.':q.k===1?'Choose the term that matches this definition.':t[2]}${zh(rev?'选择最符合这个术语的例子。':q.k===1?'选择与定义相符的术语。':t[3])}</p><h2 class=question>${q.r[q.k]}${zh(chinese(q.r,q.k))}</h2>
<div id=result aria-live=polite>${a?(opts[choice]===q.r?'✓ Correct '+(cn?'回答正确':''):'Correct answer '+String.fromCharCode(65+opts.indexOf(q.r))+' · '+q.r[0]+zh('正确答案 '+String.fromCharCode(65+opts.indexOf(q.r))+' · '+q.r[5]+'。请比较各选项的理由。')):''}</div>
${opts.map((r,j)=>{let ok=r===q.r;return `<button class="option ${a?ok?'right':choice===j?'wrong':'':''}" ${a?'disabled':''} onclick="answer(${j})"><b>${'ABCD'[j]}</b>${r[rev?4:0]}${zh(chinese(r,rev?4:0))}${a?`<small>${ok?'✓ Correct':choice===j?'✕ Your choice':'Other choice'} · ${rev?r[0]+' — ':''}${r[1]}</small>${zh((ok?'正确。':choice===j?'你的选择不符合。':'其他选项。')+(rev?'此例属于'+r[5]+'。':'')+r[2])}`:''}</button>`}).join('')}
${a?`<button class=primary onclick="pos++;next()">${pos===n-1?'See results '+(cn?'查看成绩':''):'Next question '+(cn?'下一题':'')}</button>`:''}</section>`}
home()
function study(i){
 returnY=window.scrollY
 lesson=i
 render()
 scrollTo(0,0)
}
function resumeReview(){
 lesson=null
 render()
 scrollTo(0,returnY)
}
function showLesson(i){
 const back=queue?'Resume practice':'All topics'
 app.innerHTML=`<article class=reader><div class=row>
 <button onclick="resumeReview()">${back} ${zh(queue?'继续答题':'全部主题')}</button>
 ${false?'':'<button class=study onclick="expandNotes(this)">Expand all '+zh('全部展开')+'</button>'}
 ${queue?'':'<button class=primary onclick="start('+i+')">Practice '+zh('开始练习')+'</button>'}
 </div><section class=notes><div class=meta>${false?'The original chart is below the bilingual notes.':'Select a term for its definition and example.'}${zh(false?'双语讲义下方附有原图，点击即可放大。':'点击标题，展开或收起复习内容。')}</div></section></article>`
 app.querySelector('.notes').append(document.getElementById('lesson'+i).content.cloneNode(true))
}
function expandNotes(b){
 const open=!!app.querySelector('details:not([open])')
 app.querySelectorAll('details').forEach(d=>d.open=open)
 b.innerHTML=open?'Collapse all '+zh('全部收起'):'Expand all '+zh('全部展开')
}
