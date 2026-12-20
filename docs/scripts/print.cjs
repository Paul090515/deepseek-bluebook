const {chromium}=require("playwright"),fs=require("node:fs"),p=require("node:path"),{pathToFileURL}=require("node:url");
const root=p.resolve(__dirname,'..');
const get=n=>fs.readFileSync(p.resolve(root,n),'utf8').trim();
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run']});
 try {
 const page=await browser.newPage({viewport:{width:1120,height:1200},offline:true});
 await page.goto(pathToFileURL(p.join(root,'index.html')).href);
 const book=JSON.parse(get('book.json')),manifest=JSON.parse(get('manifest.json'));
 const materials=['06-筹备便笺.txt','07-报名变更.csv','08-座位图.png'].map(f=>f.endsWith('.png')?get('assets/seats.svg'):get('practice/'+f));
 const report=await page.evaluate(async({book,manifest,materials,style})=>{
  const $=s=>document.querySelector(s),el=(name,c,html='')=>{let t=document.createElement(name);t.className=c;t.innerHTML=html;return t};
  const icon=$('.cover-icon').src,chapters=[...document.querySelectorAll('article.chapter')],answers=[...document.querySelectorAll('details')].map(t=>t.innerHTML.replaceAll('summary>','h3>'));
  const intro=$('.front > p:nth-of-type(2)').outerHTML;
  document.head.querySelector('style').textContent=style;document.body.replaceChildren();
  const pn=n=>String(n).padStart(2,'0');
  let num=0;
  function sheet(kind,tag){
   num++;const s=el('section','paper '+kind);
   if(num!==1)s.innerHTML=`<div class="running"><b>DeepSeek　使用说明蓝皮书</b><span>${tag}</span></div><footer><a href="#toc">返回目录</a><span>DEEPSEEK　 /　 实用手册　　1.0</span><b>${pn(num)}</b></footer>`;
   document.body.append(s);return s;
  }
  const cv=sheet('cover');
  cv.innerHTML=`<div class="cap"><span>实用手册　/　FIELD GUIDE</span><b>01</b></div><img alt="" src="${icon}"><h1>DeepSeek<br><strong>使用说明蓝皮书</strong></h1><p>从第一次提问到办好一场夜读会</p>
  <svg width="660" height="270" viewBox="0 0 660 270" role="img" aria-label="夜色中的灯塔和翻开的书"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0c2658"/><stop offset="1" stop-color="#3569ca"/></linearGradient><linearGradient id="light"><stop stop-color="#ffe495" stop-opacity="0"/><stop offset="1" stop-color="#ffe495" stop-opacity=".89"/></linearGradient><clipPath id="night"><rect width="660" height="270" rx="21"/></clipPath></defs><g clip-path="url(#night)"><path fill="url(#sky)" d="M0 0h660v270H0z"/>
<path d="M105 30a48 48 0 1 0 44 67q-38 12-54-27-8-22 10-40" fill="#ffda86"/>
<path fill="#fff3bb" transform="translate(47 67) scale(1.1)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(179 40) scale(1.1)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(152 73) scale(0.44)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(385 44) scale(0.88)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(271 34) scale(0.44)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(610 40) scale(1.1)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(360 97) scale(0.66)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(233 116) scale(1.1)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(80 137) scale(0.66)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(50 99) scale(0.44)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(305 87) scale(0.88)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(581 122) scale(1.1)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(465 52) scale(0.66)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(222 55) scale(0.44)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(622 85) scale(0.44)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(402 125) scale(0.66)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/><path fill="#fff3bb" transform="translate(329 53) scale(0.66)" d="M0-8 1.8-2 7 0 1.8 2 0 8-1.8 2-7 0-1.8-2Z"/>
<path d="M526 83 202 66v68L526 99Z" fill="url(#light)"/>
<path d="M0 151q54-11 118 0t128 0t140 0t120 0t160 0v121H0Z" fill="#1162b2"/><path d="M0 170q56-12 140 4t141-3t137 0t130 6t126-3v103H0z" fill="#57aedd"/><path fill="#0c2d60" d="M421 191l39-18 17-23 57-8 70 15 60-21v96H438z"/><path fill="#fff0cc" d="m520 105-8 59h45l-9-59z"/><path fill="#ef794c" d="m517 126 34-12 3 17-39 14z"/><path d="M510 102h48v7h-48zM514 80l20-17 20 17z" fill="#ff8e54"/><path d="M519 81h30v21h-30z" fill="#ffdf87" stroke="#102a54" stroke-width="4"/><path stroke="#132b62" stroke-width="3" d="M535 81v21m0-36v-9"/><path fill="#0e3b7e" d="M0 190q79 26 134 9t147 0t158-3t116-3t117 1v85H0Z"/>
<g fill="none" stroke-width="3" stroke-linecap="round" stroke="#98d9ff"><path d="M63 162h87m-67 16h35m-94 42q42 18 103-1m371 18q48-19 97-3M463 205h58m-329-49h20m-43 91 52-6"/></g>
<g transform="translate(310 202)"><path d="M0-18q-52-34-154-19l3 46q95-12 151 30q64-40 150-30l5-45q-89-17-155 18Z" fill="#ffa459" stroke="#0a2655" stroke-width="5"/><path fill="#fffcdf" stroke="#102e65" stroke-width="3" d="M0-20q-56-52-144-35l8 50q68-8 136 32 57-38 136-32l9-50Q60-70 0-20Z"/><path d="M0-20v47" stroke="#183f7c" stroke-width="4"/><path stroke="#a5b8d7" stroke-width="3" fill="none" d="M-117-35Q-60-39-18-13M-114-23q57-2 96 22M117-35Q60-39 18-13M114-23Q57-25 18-1"/><path d="M59-48v58l9-11 10 2v-55Z" fill="#fa7450"/></g></g></svg>
  <div class="cstat"><span>20 篇图文指南</span><span>${manifest.prompts} 段指令示例</span><span>3 组实操练习与答案</span></div><div class="cbot"><span>网页版　/　App　/　API</span><span>${book.checkedAt}　 /　 1.0 版</span></div>`;
  const toc=sheet('toc','阅读导航　／　CONTENTS');toc.id='toc';
  toc.insertAdjacentHTML('beforeend','<h2>今天想完成哪件事？</h2><p>第一次使用，从第 1 篇开始。想动手试一试，直接翻到第 6 篇写一则夜读会预告。<br>第 6 至 8 篇的材料和答案见书末，也可在配套离线网页里下载练习文件。</p>');
  const grid=el('div','tocgrid');toc.append(grid);
  for(let g=0;g<4;g++){
   const d=el('div','part',`<h3>${'一二三四'[g]}　${book.chapters[g*5].group}</h3>`);
   for(let a=g*5;a<g*5+5;a++)d.insertAdjacentHTML('beforeend',`<a href="#task-${a+1}"><span>${pn(a+1)}</span>${book.chapters[a].title}<b>${pn(a*2+3)}</b></a>`);
   grid.append(d);
  }
  toc.insertAdjacentHTML('beforeend','<div class="apps"><a href="#exercises">练习原件　43</a><a href="#answers">核对答案　44</a></div><aside>'+intro+'</aside>');
  let stats=[];
  for (let i=0;i<chapters.length;i++){
    const article=chapters[i],c=book.chapters[i],n=pn(i+1);
    article.querySelectorAll('.chapter-kicker,h2,.dek,.copy,.extra,.next,figcaption').forEach(a=>a.remove());
    for(const f of article.querySelectorAll('figure')){
     let img=f.querySelector('img');img.loading='eager';f.replaceChildren(img);
    }
    article.querySelectorAll('.prompt-label span').forEach(t=>t.textContent=t.closest('.example')?t.textContent:'练习指令');
    const blocks=[...article.children],first=sheet('inside',c.group),second=sheet('inside',n+'　/　'+c.title);
    first.id='task-'+(i+1);
    const head1=`<div class="head"><b>${n}</b><div><h2>${c.title}</h2><span>${c.subtitle}</span></div></div>`;
    const head2=`<div class="continued">${c.title}　/　续</div>`;
    let a=el('div','copyarea',head1),b=el('div','copyarea',head2);first.append(a);second.append(b);
    let best;
    for(const pts of [18,17.5,17,16.5,16,15.5,15,14.5,14]){
     a.style.fontSize=b.style.fontSize=pts+'px';
     for(let j=2;j<=blocks.length-3;j++){
      if(blocks[j-1].tagName==='H3'||blocks[j].tagName==='UL'||blocks[j].textContent==='官方参考') continue;
      a.replaceChildren(a.firstElementChild,...blocks.slice(0,j));b.replaceChildren(b.firstElementChild,...blocks.slice(j));
      const h1=a.offsetHeight,h2=b.offsetHeight,max=Math.max(h1,h2);
      if(max>897)continue;
      const score=Math.abs(h1-h2)+(blocks[j].tagName==='H3'?0:104)+(blocks[j].classList.contains('prompt')?45:0)+(897-max)*.08;
      if(!best||best.score>score)best={j,pts,score,h1,h2};
     }
     if(best)break;
    }
    if(!best)throw Error('No printable layout for '+n);
    a.style.fontSize=b.style.fontSize=best.pts+'px';
    a.replaceChildren(a.firstElementChild,...blocks.slice(0,best.j));b.replaceChildren(b.firstElementChild,...blocks.slice(best.j));
    stats.push([n,best.pts,a.offsetHeight,b.offsetHeight]);
  }
  const ex=sheet('extraP','附录　／　练习原件');ex.id='exercises';
  ex.insertAdjacentHTML('beforeend','<h2>三份可以直接用的材料</h2><p>请从<a href="https://paul090515.github.io/deepseek-bluebook/#practice">配套网页</a>下载练习文件。也可以复制记录与表格，截取下方座位图。<br>三组练习可以分别完成，原始数据和活动均为虚构。先独立完成，再翻页核对答案。</p>');
  for(const [k,name] of ['06-筹备便笺.txt','07-报名变更.csv','08-座位图.png'].entries()){
   if(k===2){ex.append(el('h3','',name),el('div','proof',materials[k]));continue}
   const pre=el('pre','raw');pre.textContent=materials[k];ex.append(el('h3','',name),pre);
  }
  const sol=sheet('extraP solution','附录　／　核对答案');sol.id='answers';
  sol.insertAdjacentHTML('beforeend','<h2>做完后，拿这页对一遍</h2>'+answers.join('')+'<aside><b>关于本书</b><p>本书为独立编写的教学资料。图解为原创示意，产品名称用于说明操作。章节末尾可点击查阅官方说明。示例均为模拟数据，使用真实账号时请先核对权限和费用。</p></aside>');
  await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));
  const bad=[];
  for(const [i,s] of [...document.querySelectorAll('.paper')].entries()){
    const outside=[...s.children].filter(el=>!['FOOTER'].includes(el.tagName)&&el.getBoundingClientRect().bottom-s.getBoundingClientRect().top>(i===0?1044:1014));
    if(s.scrollWidth>s.clientWidth+1||outside.length)bad.push([i+1,...outside.map(el=>el.className+' '+el.offsetHeight)]);
  }
  return {stats,bad,pages:num,images:document.images.length};
 },{book,manifest,materials,style:get('scripts/print.css')});
 console.log(JSON.stringify(report));if(report.bad.length)throw Error('Print overflow');
 await page.pdf({path:p.join(root,'DeepSeek使用说明蓝皮书.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,margin:{top:'0',left:'0',right:'0',bottom:'0'}});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
