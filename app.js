const $=id=>document.getElementById(id), gh='https://github.com/Ahmedosamaa1/';
const work=[
{title:'AdaptiveLearn',type:1,color:'#bddacb',tech:'Python · Q-Learning · SARSA',repo:gh+'AdaptiveLearn',demo:'demo/learn.html',
intro:['Two agents pick the next Python topic and its difficulty.','اتنين من الوكلاء الأذكياء بيختاروا موضوع التمرين ودرجة صعوبته.'],
story:['Our team built a Python tutor that shows why a lesson was recommended. Change one mastery level to see what the policy would choose, or take the eight-question placement test. In 900 simulated sessions per method, Q-Learning reached full mastery in 80.9% of sessions and SARSA in 74.2%.','بنينا كفريق موقع لتعلّم بايثون بيوضح سبب ترشيح كل درس. جرّب تغيّر مستوى واحد أو تحل اختبار تحديد المستوى. في ٩٠٠ جلسة محاكاة لكل خوارزمية، نسبة إتمام كل المواضيع كانت ٨٠٫٩٪ مع Q-Learning و٧٤٫٢٪ مع SARSA.'],
slides:[['workspace.jpg','Learning workspace','مساحة التعلّم'],['tour.mp4','Full walkthrough · 02:48','جولة كاملة · 02:48'],['practice.jpg','Practice question','سؤال تدريبي'],['feedback.jpg','Answer feedback','تقييم الإجابة'],['next.jpg','The next recommendation','الدرس المقترح'],['explanation.jpg','Why this activity?','سبب اختيار التمرين'],['decisions.jpg','Compare decisions','مقارنة القرارات'],['experiments.jpg','Experiment results','نتائج التجارب']]},
{title:'Orange Smart Support',type:1,color:'#f3b474',tech:'React · FastAPI · LangGraph',repo:gh+'Orange-Support-Ai-Agent',
intro:['Follow a support ticket through six AI agents in Arabic or English.','تابع رحلة طلب الدعم بين ستة وكلاء بالعربي أو الإنجليزي.'],
story:['A fictional billing ticket goes through classification, retrieval, risk assessment, drafting, review and routing. The review step catches unsupported refund promises before the ticket reaches a specialist. This is an independent educational demo.','في تجربة تعليمية مستقلة، طلب تجريبي عن الفاتورة بيمر بست مراحل من التصنيف لحد التحويل لموظف مختص. خطوة المراجعة بتكتشف أي وعد باسترجاع فلوس من غير سند في سياسة الدفع.'],
slides:[['orange.png','Ticket console','لوحة الدعم'],['bill.png','Billing review','مراجعة الفاتورة'],['reply.png','Arabic interface','الواجهة العربية']]},
{title:'Outbreak Atlas',type:2,color:'#a8bdd8',tech:'Python · pandas · World Bank API',repo:'https://github.com/AhmedRahim01/Global-Disease-Outbreak-Tracker',
intro:['Explore 129 outbreak reports across 59 countries.','استكشف ١٢٩ تقريرًا عن تفشّي الأمراض في ٥٩ دولة.'],
story:['I collected API data and integrated sources for this team project. Three reports covered two countries each. We retained all 132 country records and counted unique reports for global totals. The screenshots show a web visualization of the archived dataset.','دوري في الفريق كان جمع البيانات من واجهات البرمجة ودمج المصادر. عندنا ٣ تقارير كل واحد بيغطي دولتين، فاحتفظنا بـ١٣٢ سجل للدول وحسبنا كل تقرير مرة واحدة في الإجمالي. الصور من واجهة لعرض البيانات المؤرشفة.'],
slides:[['atlas.png','Geographic overview','خريطة التقارير'],['charts.png','Trends','تحليل الاتجاهات'],['joins.png','Data integration','دمج البيانات']]},
{title:'Pairwise',type:2,color:'#bfd4af',tech:'JavaScript · CSV · Browser APIs',demo:'demo/pairwise.html',
intro:['Preview how many rows a CSV join will produce.','اعرف عدد الصفوف قبل ما تدمج ملفين CSV.'],
story:['Why do eight orders become nine rows? Load the example and check the repeated customer ID. Pairwise compares both key columns, highlights duplicates and exports an audit. Your files stay in the browser.','إزاي ٨ طلبات يتحولوا لـ٩ صفوف؟ افتح المثال وشوف رقم العميل المكرر. الأداة بتقارن المفاتيح في الملفين وبتوضح التكرارات وتصدّر تقرير، وكل ده بيحصل محليًا في المتصفح.'],
slides:[['pair.png','Join forecast','توقّع نتيجة الدمج'],['duplicates.png','Duplicate keys','المفاتيح المكررة']]},
{title:'SilentBridge',type:1,color:'#9ebfcc',tech:'Flutter · Python · MediaPipe',
intro:['A bilingual prototype for exploring sign language.','نموذج أولي لاستكشاف لغة الإشارة بالعربي والإنجليزي.'],
story:['The mobile interface pairs a phrase library with a video recognition prototype. A short clip can return several candidate signs for review. The prototype still needs real-world accuracy testing.','واجهة موبايل بتجمع مكتبة عبارات وتجربة للتعرّف على الإشارات من مقطع قصير. النموذج بيعرض أكتر من احتمال للمراجعة، ودقته لسه محتاجة اختبار في ظروف استخدام حقيقية.'],
slides:[['home.png','Home','الرئيسية'],['phrases.png','Arabic phrase library','مكتبة العبارات'],['features.png','Quick access','الوصول السريع']]},
{title:'Gulf Bank · FiveM',type:3,color:'#c5b7dc',tech:'Lua · FiveM · Game UI',
intro:['Four visual themes for an in-game banking interface.','أربع هويات بصرية لواجهة بنك داخل لعبة.'],
story:['A roleplay server interface for fictional accounts, transactions and activity charts. The same controls stay in place as players switch regional themes.','واجهة بنك لحسابات افتراضية في سيرفر تقمّص أدوار. مكان عناصر التحكّم ثابت مع تغيير شكل الحسابات والمعاملات والرسوم البيانية حسب الثيم.'],
slides:[['saudi.png','Saudi theme','السعودية'],['qatar.png','Qatar theme','قطر'],['uae.png','UAE theme','الإمارات'],['kuwait.png','Kuwait theme','الكويت']]}
];
const texts=[...document.querySelectorAll('[data-ar]')];texts.forEach(e=>e.dataset.en=e.innerHTML);
let ar=navigator.language.startsWith('ar')?1:0,filter=0,project,slide=0;
try{let pref=localStorage.getItem('aoLang');if(pref!==null)ar=Number(pref==='ar')}catch{}
const t=(en,arabic)=>ar?arabic:en, img=src=>'images/'+src;
function gallery(){
 $('grid').replaceChildren();
 work.forEach((p,i)=>{
 if(filter&&filter!==p.type)return;
 const card=document.createElement('button'),mobile=i===4;
 card.className='project';card.style.setProperty('--tone',p.color);
 card.innerHTML='<span class="shot '+(mobile?'phones':'')+'">'+(mobile?p.slides:[p.slides[0]]).map(s=>'<img loading="lazy" alt="" src="'+img(s[0])+'">').join('')+'</span><span class="title"><bdi dir="ltr">'+p.title+'</bdi><b aria-hidden="true">↗</b></span><p>'+p.intro[ar]+'</p><span class="index" dir="ltr">'+p.tech+'</span>';
 card.onclick=()=>openProject(i);$('grid').append(card)
 })
}
function language(){
 document.documentElement.lang=t('en','ar');document.documentElement.dir=t('ltr','rtl');
 texts.forEach(e=>e.innerHTML=ar?e.dataset.ar:e.dataset.en);$('lang').textContent=t('عربي','English');
 $('close').ariaLabel=t('Close','إغلاق');$('toggle').ariaLabel=t('Menu','القائمة');
 $('filters').replaceChildren();
 [t('All','الكل'),t('AI','ذكاء اصطناعي'),t('Data','بيانات'),t('Games','ألعاب')].forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',i===filter);b.onclick=()=>{filter=i;for(let c of $('filters').children)c.setAttribute('aria-pressed',c===b);gallery()};$('filters').append(b)
 });gallery()
}
function changeSlide(n,play=false){
 const list=project.slides;slide=(n+list.length)%list.length;
 const [path,en,arabic]=list[slide],isVideo=path.endsWith('.mp4'),el=document.createElement(isVideo?'video':'img');
 if(isVideo){el.controls=true;el.playsInline=true;el.preload='metadata';el.poster=img('workspace.jpg');el.src='demo/tour.mp4';el.setAttribute('aria-label',t(en,arabic))}
 else{el.alt=project.title+' — '+t(en,arabic);el.src=img(path)}
 $('view').replaceChildren(el);$('caption').textContent=t(en,arabic)+'   ·   '+(slide+1)+t(' / ',' من ')+list.length;
 if(isVideo&&play)el.play().catch(()=>{});
}
function openProject(i,n=0){
 project=work[i];$('title').textContent=project.title;
 $('detail').innerHTML='<div class="viewer" id="view"></div><div class="pager" dir="ltr"><button id="prev" aria-label="'+t('Previous','السابق')+'">←</button><span id="caption" aria-live="polite"></span><button id="next" aria-label="'+t('Next','التالي')+'">→</button></div><p>'+project.story[ar]+'</p><div class="links"></div>';
 const links=$('detail').querySelector('.links');
 const add=(text,url,action)=>{const e=document.createElement(url?'a':'button');e.textContent=text;if(url){e.href=url;e.target='_blank';e.rel='noopener'}else e.onclick=action;if(!links.children.length)e.className='pill lime';links.append(e)};
 if(project.demo)add(t('Try it live ↗','جرّب المشروع ↗'),project.demo);
 if(!i)add(t('Play walkthrough ▶','شاهد الجولة ▶'),null,()=>{changeSlide(1,true);$('modal').scrollTop=0});
 if(project.repo)add('GitHub ↗',project.repo);
 $('prev').onclick=()=>changeSlide(slide-1);$('next').onclick=()=>changeSlide(slide+1);
 $('modal').showModal();$('modal').scrollTop=0;changeSlide(n,n===1)
}
$('watch').onclick=()=>openProject(0,1);$('close').onclick=()=>$('modal').close();
$('modal').onclose=()=>$('detail').replaceChildren();
$('modal').onkeydown=e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowLeft')changeSlide(slide-1);if(e.key==='ArrowRight')changeSlide(slide+1)};
$('modal').onclick=e=>{if(e.target!==$('modal'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()};
$('lang').onclick=()=>{ar=1-ar;language();try{localStorage.setItem('aoLang',t('en','ar'))}catch{}};
$('toggle').onclick=()=>$('toggle').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
document.addEventListener('click',e=>{if(e.target!==$('toggle')){$('nav').classList.remove('open');$('toggle').setAttribute('aria-expanded','false')}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('o77Shaaban5@gmail.com');$('copy').textContent=t('Copied ✓','تم النسخ ✓')}catch{$('copy').textContent=t('Select the email to copy','حدّد البريد لنسخه')}setTimeout(()=>$('copy').textContent=t('Copy email','نسخ البريد'),2200)};
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,15000);language();
const ns='http://www.w3.org/2000/svg';
const back=$('wave').cloneNode(true);
back.id='behind';back.querySelector('defs').remove();const rear=back.querySelector('g');rear.id='rear';$('wave').before(back);
for(let i=0;i<36;i++){
 const path=document.createElementNS(ns,'path');let d='',front='';
 for(let a=0;a<=360;a+=2){
  const v=a*Math.PI/180,u=i/35,x=300+(293-40*u)*Math.cos(v),y=382+(46+48*u)*Math.sin(v)+41*Math.sin(v*2+u*2.3)+12*Math.cos(3*v+u);
  d+=(a?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);if(a===180)front=d
 }
 path.setAttribute('d',d);path.setAttribute('stroke','url(#spectrum)');path.setAttribute('fill','none');path.setAttribute('opacity',.96-i*.015);path.setAttribute('stroke-width',i===0?2:1);
 rear.append(path.cloneNode());path.setAttribute('d',front);$('rings').append(path)
}




let touch;
$('detail').addEventListener('touchstart',event=>{
 touch=event.target.tagName==='IMG'&&event.touches.length===1?event.touches[0]:null;
},{passive:true});
$('detail').addEventListener('touchend',event=>{
 if(!touch)return;
 const dx=event.changedTouches[0].clientX-touch.clientX,dy=event.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)changeSlide(slide+(dx<0?1:-1));
 touch=null;
},{passive:true});
