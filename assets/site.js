(function(){
'use strict';
var doc=document.documentElement;doc.classList.add('js');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var saveData=navigator.connection&&navigator.connection.saveData;
var STATIC=/[?&]static=1/.test(location.search);
var P='assets/img/',S='assets/img/sm/',M='assets/motion/';
var PHOTOS=[
['01-aerial-view-hills-and-lake','Over the hills toward the lake'],
['02-aerial-house-and-neighborhood','The house and lot from the air'],
['03-aerial-house-levels-and-garden','The house levels and the garden slope'],
['04-aerial-overhead-parking-area','The turf parking area from above'],
['05-parking-area-and-gate','Gated turf parking inside the fence'],
['06-front-gate-from-inside','The front gate and fence from inside'],
['07-exterior-facade-from-terrace','Red-and-white facade with balconies'],
['08-view-from-roof-deck','Hills and lake from the roof deck'],
['09-roof-deck-terrace','Roof deck terrace with a white frame canopy'],
['10-living-room','Living room with glass doors to the balcony'],
['11-living-dining-kitchen','Open living, dining and kitchen'],
['12-dining-and-kitchen','The dining set, with the kitchen beyond'],
['13-kitchen-l-counter','Main kitchen: L-shaped counter, oven and sink'],
['14-dining-area-and-hall-doors','Dining area, hall doors and refrigerator'],
['15-master-bedroom','Master bedroom with sliding doors to its balcony'],
['16-master-bedroom-alt','The master bedroom, wider view'],
['17-bedroom-and-ensuite-bath','Bedroom with a view into its tiled bath'],
['18-bedroom-2','Second bedroom'],
['19-view-from-balcony','Hills and lake from the balcony'],
['20-exterior-balcony-side','Side balcony along the red facade'],
['21-family-area-lower-level','Lower-level family area with glass doors'],
['22-family-area-sitting-and-tv','Family area sitting set and TV'],
['23-bedroom-lower-level','Lower-level bedroom'],
['24-bathroom-shower-lower-level','Tiled bath with glass shower, lower level'],
['25-additional-bedroom','Additional bedroom'],
['26-covered-terrace-with-plants','Covered terrace with palms'],
['27-garden-terrace-view','Garden plants, with the house behind'],
['28-garden-farm-fruit-trees','The garden and farm slope with fruit trees'],
['29-aerial-property-and-surroundings','The property and its green surroundings'],
['30-aerial-closing-overhead','The lot from overhead'],
['31-aerial-lake-view','Toward the lake']
];
/* Motion clips made from the real stills (slow push-ins). To swap in other clips, keep the same file names in assets/motion/ or edit this map: photo number -> file name. */
var MOTION={1:'01-aerial-view-hills-and-lake',4:'04-aerial-overhead-parking-area',8:'08-view-from-roof-deck',10:'10-living-room',15:'15-master-bedroom',21:'21-family-area-lower-level',26:'26-covered-terrace-with-plants',29:'29-aerial-property-and-surroundings'};
var motionOK=!reduce&&!saveData;
function ph(n){return PHOTOS[n-1]}
var CH=[
{t:'Arrival',d:'Above the trees, with the lake on the horizon.',f:[1,2]},
{t:'Gate and parking',d:'A fully fenced lot with gated turf parking inside.',f:[4,5,6,7,20]},
{t:'Roof deck and views',d:'Hills in front, the lake beyond.',f:[8,9,19]},
{t:'Living, dining, kitchen',d:'Glass doors to a long balcony, a six-seat dining area and an L-shaped kitchen.',f:[10,11,12,14,13]},
{t:'Bedrooms',d:'Five bedrooms, five baths and a powder room.',f:[15,16,17,18,25]},
{t:'The family level',d:'A lower floor with its own family area and kitchen.',f:[21,22,23,24]},
{t:'Terrace and garden',d:'A covered terrace, and banana and mango trees on the slope.',f:[26,27,28,3]},
{t:'From above',d:'1,171 sqm in Tagaytay City.',f:[29,30,31]}
];
var seq=[];CH.forEach(function(c,ci){c.f.forEach(function(n,fi){seq.push({c:ci,i:fi,n:n})})});
function $(id){return document.getElementById(id)}
function pad(n){return String(n).padStart(2,'0')}

/* entrance */
function ready(){doc.classList.add('ready')}
if(reduce||STATIC)ready();else{requestAnimationFrame(function(){setTimeout(ready,120)})}

/* split headings into words */
[].slice.call(document.querySelectorAll('.split')).forEach(function(h){
 var words=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());
 h.innerHTML=words.map(function(w,i){return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
});

/* nav, progress, mobile cta */
var nav=$('nav'),mcta=$('mcta'),hero=document.querySelector('.hero'),contact=$('contact'),prog=$('progress');
var contactVisible=false,lbOpen=false,tourImm=false,inView=false,lastY=0;
function onScroll(){var y=window.scrollY,h=hero.offsetHeight;nav.classList.toggle('solid',y>h-90);
 nav.classList.toggle('hide',y>h&&y>lastY+4&&!lbOpen);if(y<lastY-4||y<h)nav.classList.remove('hide');lastY=y;
 var max=doc.scrollHeight-innerHeight;prog.style.setProperty('--p',max>0?Math.min(1,y/max):0);
 mcta.classList.toggle('show',y>h*0.6&&!contactVisible&&!lbOpen&&!tourImm&&!inView)}
window.addEventListener('scroll',onScroll,{passive:true});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){contactVisible=e[0].isIntersecting;onScroll()},{threshold:0.15}).observe(contact)}

/* hero motion */
var hv=$('heroVideo');
if(motionOK&&hv&&!STATIC){
 hv.src=hv.dataset.land;
 hv.addEventListener('playing',function(){hv.classList.add('on');hero.classList.add('vid')},{once:true});
 var tryPlay=function(){var p=hv.play();if(p&&p.catch)p.catch(function(){})};
 if(document.readyState==='complete')tryPlay();else window.addEventListener('load',tryPlay);
 if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)tryPlay();else hv.pause()},{threshold:0}).observe(hero)}
}

/* reveals */
var rv=[].slice.call(document.querySelectorAll('.reveal,.wipe,.split'));
if('IntersectionObserver' in window&&!reduce&&!STATIC){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.06});rv.forEach(function(el){io.observe(el)})}else{rv.forEach(function(el){el.classList.add('in')})}
if(STATIC){setTimeout(function(){[].slice.call(document.querySelectorAll('img[loading=lazy]')).forEach(function(i){i.loading='eager'})},50)}

/* looping room clips: start only when on screen */
var clips=[].slice.call(document.querySelectorAll('video.clip'));
if(motionOK&&!STATIC&&'IntersectionObserver' in window){
 var cio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
  if(e.isIntersecting){if(!v.getAttribute('src'))v.src=v.dataset.src;var p=v.play();if(p&&p.catch)p.catch(function(){})}else if(v.getAttribute('src'))v.pause()})},{rootMargin:'150px 0px',threshold:0.01});
 clips.forEach(function(v){cio.observe(v)});
}

/* count-up */
var counts=[].slice.call(document.querySelectorAll('.count'));
if(!reduce&&!STATIC&&'IntersectionObserver' in window){
 counts.forEach(function(c){c.textContent='0'});
 var kio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;kio.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=0;
  function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString('en-US');if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)})},{threshold:0.4});
 counts.forEach(function(c){kio.observe(c)});
}

/* parallax + pinned views */
var px=[].slice.call(document.querySelectorAll('[data-speed]')),vpin=$('viewsPin'),vstage=vpin&&vpin.querySelector('.views-stage');
var narrow=matchMedia('(max-width: 759px)');
function ease(x){return 1-Math.pow(1-x,3)}
var tick=false;
function frame(){tick=false;var H=innerHeight;
 if(!narrow.matches){px.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)return;var k=(r.top+r.height/2-H/2);el.style.translate='0 '+(k*+el.dataset.speed).toFixed(1)+'px'})}
 else px.forEach(function(el){if(el.style.translate)el.style.translate=''});
 if(vpin){var r=vpin.getBoundingClientRect(),span=r.height-H;var p=span>0?Math.min(1,Math.max(0,-r.top/span)):1;
  vstage.style.setProperty('--vi',(1-ease(Math.min(1,p/0.55))).toFixed(4));vstage.style.setProperty('--vp',p.toFixed(4))}
}
if(!reduce&&!STATIC){window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});window.addEventListener('resize',frame);frame()}

/* magnetic buttons (desktop pointer only) */
if(!reduce&&matchMedia('(hover: hover) and (pointer: fine)').matches){
 [].slice.call(document.querySelectorAll('.mag')).forEach(function(b){
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)'});
  b.addEventListener('pointerleave',function(){b.style.transform=''});
 });
}

/* walkthrough */
var tour=$('tour'),A=$('tourA'),B=$('tourB'),V=$('tourV'),rail=$('tourRail'),chBox=$('tourChapters'),strip=$('tourStrip'),big=$('tourBig');
var tCount=$('tourCount'),tTitle=$('tourTitle'),tText=$('tourText'),cap=document.querySelector('.tour-cap');
var playBtn=$('tourPlay');
var pos=-1,front=A,playing=!reduce&&!STATIC,DUR=5600,raf=0;
CH.forEach(function(c,ci){var i=document.createElement('i');i.style.setProperty('--n',c.f.length);i.appendChild(document.createElement('b'));rail.appendChild(i);
 var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<small>'+pad(ci+1)+'</small>'+c.t;b.addEventListener('click',function(){go(firstOf(ci));});chBox.appendChild(b)});
seq.forEach(function(s,k){var b=document.createElement('button');b.type='button';var p=ph(s.n);b.setAttribute('aria-label','Frame '+(k+1)+' of 31: '+p[1]);b.innerHTML='<img loading="lazy" src="'+S+p[0]+'.jpg" alt="">';b.addEventListener('click',function(){go(k)});strip.appendChild(b)});
var segs=[].slice.call(rail.children),tabs=[].slice.call(chBox.children),thumbs=[].slice.call(strip.children);
function firstOf(ci){for(var k=0;k<seq.length;k++)if(seq[k].c===ci)return k;return 0}
function src(n,bigI){var p=ph(n);return (bigI?P:S)+p[0]+'.jpg'}
function pre(k){var s=seq[(k+seq.length)%seq.length];var im=new Image();im.src=src(s.n,true)}
function clip(n){
 var name=MOTION[n];
 if(name&&motionOK&&inView){V.onplaying=function(){V.classList.add('on')};if(V.getAttribute('src')!==M+name+'.mp4'){V.src=M+name+'.mp4'}V.currentTime=0;var p=V.play();if(p&&p.catch)p.catch(function(){})}
 else{V.onplaying=null}
}
function go(k,fromPlay){
 k=(k+seq.length)%seq.length;if(k===pos)return;var s=seq[k],c=CH[s.c],p=ph(s.n);var prevC=pos>=0?seq[pos].c:-1;pos=k;
 V.classList.remove('on');
 var back=front===A?B:A;back.onload=function(){back.className='tour-img on'+(reduce?'':' kb'+(1+k%4));front.className='tour-img';front=back;clip(s.n)};
 back.alt=p[1];back.src=src(s.n,true);
 tCount.textContent=pad(s.c+1)+' / 08 · '+(s.i+1)+' of '+c.f.length;
 tTitle.textContent=c.t;
 tText.textContent=s.i===0?c.d:p[1]+'.';
 if(prevC!==s.c){big.textContent=pad(s.c+1);big.classList.remove('swap');void big.offsetWidth;big.classList.add('swap')}
 if(prevC!==s.c||!fromPlay){cap.classList.remove('swap');void cap.offsetWidth;cap.classList.add('swap')}
 segs.forEach(function(g,gi){g.firstChild.style.setProperty('--p',gi<s.c?1:gi>s.c?0:(s.i)/c.f.length)});
 tabs.forEach(function(b,bi){b.setAttribute('aria-selected',bi===s.c?'true':'false')});
 thumbs.forEach(function(b,bi){b.classList.toggle('on',bi===k)});
 var tb=tabs[s.c];if(tb&&chBox.scrollWidth>chBox.clientWidth){chBox.scrollTo({left:tb.offsetLeft-24,behavior:'smooth'})}
 var th=thumbs[k];if(th&&strip.scrollWidth>strip.clientWidth){strip.scrollTo({left:th.offsetLeft-strip.clientWidth/2+th.offsetWidth/2,behavior:'smooth'})}
 pre(k+1);el=0;
}
var el=0,last=0;
function loop(now){raf=requestAnimationFrame(loop);var dt=last?Math.min(now-last,100):0;last=now;if(!(playing&&inView&&!document.hidden&&pos>=0))return;el+=dt;
 var e=el/DUR;var s=seq[pos],c=CH[s.c];segs[s.c].firstChild.style.setProperty('--p',Math.min(1,(s.i+Math.min(e,1))/c.f.length));if(e>=1){go(pos+1,true)}}
function setPlay(v){playing=v;tour.classList.toggle('paused',!v);playBtn.setAttribute('aria-label',v?'Pause':'Play');el=0}
playBtn.addEventListener('click',function(){setPlay(!playing)});
function user(k){go(k)}
$('tourNext').addEventListener('click',function(){user(pos+1)});
$('tourPrev').addEventListener('click',function(){user(pos-1)});
$('tourNextHit').addEventListener('click',function(){user(pos+1)});
$('tourPrevHit').addEventListener('click',function(){user(pos-1)});
tour.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){user(pos+1);e.preventDefault()}else if(e.key==='ArrowLeft'){user(pos-1);e.preventDefault()}else if(e.key===' '&&e.target===tour){setPlay(!playing);e.preventDefault()}else if(e.key==='Escape'&&tourImm){imm(false)}});
var sx=null,sy=0;var stage=$('tourStage');
stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){user(dx<0?pos+1:pos-1);e.preventDefault()}sx=null});
function imm(on){tourImm=on;tour.classList.toggle('immersive',on);document.body.classList.toggle('lock',on);onScroll();
 if(on){if(tour.requestFullscreen){tour.requestFullscreen().catch(function(){})}tour.focus()}else if(document.fullscreenElement){document.exitFullscreen().catch(function(){})}}
$('tourFull').addEventListener('click',function(){imm(!tourImm)});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&tourImm)imm(false)});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){var was=inView;inView=e[0].isIntersecting;onScroll();if(inView&&!was&&pos>=0)clip(seq[pos].n);if(!inView)V.pause()},{threshold:0.35}).observe(stage)}else inView=true;
setPlay(playing);
var m=location.hash.match(/^#walk-(\d+)(?:-(\d+))?/);
go(m?firstOf(+m[1]-1)+(+(m[2]||1)-1):0);
window.addEventListener('hashchange',function(){var m=location.hash.match(/^#walk-(\d+)(?:-(\d+))?/);if(m)go(firstOf(+m[1]-1)+(+(m[2]||1)-1))});
raf=requestAnimationFrame(loop);
[].slice.call(document.querySelectorAll('[data-chapter]')).forEach(function(b){b.addEventListener('click',function(){go(firstOf(+b.dataset.chapter));$('walk').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(function(){tour.focus({preventScroll:true})},600)})});

/* gallery + lightbox */
var GROUPS=[['All 31',null],['From the air',[1,2,3,4,29,30,31]],['Views',[8,19]],['Living & kitchens',[10,11,12,13,14]],['Bedrooms & baths',[15,16,17,18,23,24,25]],['Family level',[21,22]],['Outside',[5,6,7,9,20,26,27,28]]];
var grid=$('galGrid'),filt=$('galFilters'),lb=$('lb'),lbImg=$('lbImg'),lbCap=$('lbCap'),lbBg=$('lbBg'),lbCount=$('lbCount'),lbThumbs=$('lbThumbs'),li=0,lastFocus=null,list=PHOTOS.map(function(_,i){return i});
var cells=PHOTOS.map(function(p,i){var b=document.createElement('button');b.type='button';var cls=i%9===0?'w':i%9===5?'t':'';if(cls)b.className=cls;b.setAttribute('aria-label','Open photo '+(i+1)+': '+p[1]);b.innerHTML='<img loading="lazy" src="'+S+p[0]+'.jpg" alt="'+p[1]+'"><span>'+pad(i+1)+'</span><em>'+p[1]+'</em>';b.addEventListener('click',function(){openLb(i,b)});grid.appendChild(b);return b});
GROUPS.forEach(function(g,gi){var b=document.createElement('button');b.type='button';b.textContent=g[0];b.setAttribute('aria-pressed',gi===0?'true':'false');
 b.addEventListener('click',function(){[].slice.call(filt.children).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});list=[];
  cells.forEach(function(c,i){var on=!g[1]||g[1].indexOf(i+1)>=0;c.classList.toggle('dim',!on);if(on)list.push(i);c.classList.toggle('w',on&&!g[1]&&i%9===0);c.classList.toggle('t',on&&!g[1]&&i%9===5)})});filt.appendChild(b)});
var lbt=PHOTOS.map(function(p,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Photo '+(i+1));b.innerHTML='<img loading="lazy" src="'+S+p[0]+'.jpg" alt="">';b.addEventListener('click',function(){showLb(i)});lbThumbs.appendChild(b);return b});
function step(d){var j=list.indexOf(li);if(j<0)j=0;showLb(list[(j+d+list.length)%list.length])}
function showLb(i){li=i;var p=PHOTOS[li];lbImg.classList.add('fade');var im=new Image();im.onload=function(){lbImg.src=im.src;lbImg.alt=p[1];lbImg.classList.remove('fade')};im.src=P+p[0]+'.jpg';
 lbBg.src=S+p[0]+'.jpg';lbCap.textContent=p[1];lbCount.textContent=pad(li+1)+' / '+PHOTOS.length;
 lbt.forEach(function(b,bi){b.classList.toggle('on',bi===li)});var t=lbt[li];lbThumbs.scrollTo({left:t.offsetLeft-lbThumbs.clientWidth/2+32,behavior:reduce?'auto':'smooth'})}
function openLb(i,from){lastFocus=from;lb.hidden=false;lbOpen=true;document.body.classList.add('lock');showLb(i);onScroll();$('lbX').focus()}
function closeLb(){lb.hidden=true;lbOpen=false;document.body.classList.remove('lock');onScroll();if(lastFocus)lastFocus.focus()}
$('lbX').addEventListener('click',closeLb);
$('lbP').addEventListener('click',function(){step(-1)});
$('lbN').addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb||e.target===lbBg)closeLb()});
document.addEventListener('keydown',function(e){if(!lbOpen)return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1)});
var lx=null;lb.addEventListener('touchstart',function(e){lx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(lx===null)return;var dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>50)step(dx<0?1:-1);lx=null});

/* viewing form */
var form=document.getElementById('vform'),prcWrap=document.getElementById('prcWrap');
form.addEventListener('change',function(){prcWrap.hidden=form.who.value!=='agent'});
var d=form.date;var today=new Date();d.min=today.toISOString().slice(0,10);
form.addEventListener('submit',function(e){e.preventDefault();
 var nameF=form.name.parentNode;if(!form.name.value.trim()){nameF.classList.add('err');form.name.focus();return}nameF.classList.remove('err');
 var who=form.who.value==='agent'?'A licensed agent'+(form.prc.value.trim()?' (PRC no. '+form.prc.value.trim()+')':''):'The buyer';
 var dt='';if(d.value){var x=new Date(d.value+'T00:00:00');dt=x.toLocaleDateString('en-PH',{weekday:'short',month:'short',day:'numeric',year:'numeric'})}
 var msg='Hi Violeta! I saw the lake-view house in Tagaytay City and would like to book a private viewing.\n\n'+
 'Name: '+form.name.value.trim()+'\n'+'I am: '+who+'\n'+'Asking price: '+(form.budget.value==='fits'?'Fits my budget':"I'd like to discuss")+'\n'+
 'Payment: '+(form.pay.value==='cash'?'Cash':'Bank financing')+'\n'+'Preferred date: '+(dt||'Flexible')+', '+(form.time.value==='am'?'morning (9:00–11:30 AM)':'afternoon (2:00–4:00 PM)')+'\n'+
 'People coming: '+(form.ppl.value||'1')+'\n\nThank you!';
 document.getElementById('vmsg').textContent=msg;document.getElementById('vsms').href='sms:+639276252512?&body='+encodeURIComponent(msg);
 var out=document.getElementById('vout'),ok=document.getElementById('vok');out.hidden=false;
 function done(c){ok.textContent=c?'Copied. Viber will open to Violeta\u2019s chat. Paste and send.':'Copy the message below, then tap Open Viber and paste it.';if(c){setTimeout(function(){location.href='viber://chat?number=%2B639276252512'},700)}}
 function fb(){try{var ta=document.createElement('textarea');ta.value=msg;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var r=document.execCommand('copy');document.body.removeChild(ta);done(r)}catch(_){done(false)}}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(msg).then(function(){done(true)},fb)}else fb();
 out.scrollIntoView({behavior:'smooth',block:'nearest'});
});
})();
