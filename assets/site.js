(function(){
'use strict';
var doc=document.documentElement;doc.classList.add('js');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var P='assets/img/',S='assets/img/sm/';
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

/* nav + mobile cta */
var nav=document.getElementById('nav'),mcta=document.getElementById('mcta'),hero=document.querySelector('.hero'),contact=document.getElementById('contact');
var contactVisible=false;
function onScroll(){var y=window.scrollY,h=hero.offsetHeight;nav.classList.toggle('solid',y>h-90);mcta.classList.toggle('show',y>h*0.6&&!contactVisible&&!lbOpen&&!tourImm&&!inView)}
window.addEventListener('scroll',onScroll,{passive:true});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){contactVisible=e[0].isIntersecting;onScroll()},{threshold:0.15}).observe(contact)}

/* hero slideshow */
var hs=[].slice.call(document.querySelectorAll('.hero-slides img')),hi=0;
function loadImg(im){if(im.dataset.src){if(im.dataset.srcset)im.srcset=im.dataset.srcset;im.src=im.dataset.src;delete im.dataset.src}}
if(!reduce&&hs.length>1){setTimeout(function(){hs.forEach(loadImg)},1500);setInterval(function(){if(document.hidden)return;var cur=hs[hi];hi=(hi+1)%hs.length;var nx=hs[hi];loadImg(nx);nx.classList.remove('on');void nx.offsetWidth;nx.classList.add('on');setTimeout(function(){cur.classList.remove('on')},1700)},7000)}

/* reveal */
var rv=[].slice.call(document.querySelectorAll('.reveal'));
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08});rv.forEach(function(el){io.observe(el)})}else{rv.forEach(function(el){el.classList.add('in')})}
if(/[?&]static=1/.test(location.search)){rv.forEach(function(el){el.classList.add('in')});setTimeout(function(){[].slice.call(document.querySelectorAll('img[loading=lazy]')).forEach(function(i){i.loading='eager'})},50)}

/* parallax */
var px=document.querySelector('.parallax');
if(px&&!reduce){var tick=false;window.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){var r=px.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){var k=(r.top+r.height/2-innerHeight/2)/innerHeight;px.style.transform='translate3d(0,'+(k*-8)+'%,0)'}tick=false})},{passive:true})}

/* walkthrough */
var tour=document.getElementById('tour'),A=document.getElementById('tourA'),B=document.getElementById('tourB'),rail=document.getElementById('tourRail'),chBox=document.getElementById('tourChapters');
var tCount=document.getElementById('tourCount'),tTitle=document.getElementById('tourTitle'),tText=document.getElementById('tourText'),cap=document.querySelector('.tour-cap');
var playBtn=document.getElementById('tourPlay');
var pos=-1,front=A,playing=!reduce,inView=false,DUR=5200,raf=0,tourImm=false;
CH.forEach(function(c,ci){var i=document.createElement('i');i.style.setProperty('--n',c.f.length);i.appendChild(document.createElement('b'));rail.appendChild(i);
 var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<small>'+String(ci+1).padStart(2,'0')+'</small>'+c.t;b.addEventListener('click',function(){go(firstOf(ci));});chBox.appendChild(b)});
var segs=[].slice.call(rail.children),tabs=[].slice.call(chBox.children);
function firstOf(ci){for(var k=0;k<seq.length;k++)if(seq[k].c===ci)return k;return 0}
function src(n,big){var p=ph(n);return (big?P:S)+p[0]+'.jpg'}
function pre(k){var s=seq[(k+seq.length)%seq.length];var im=new Image();im.src=src(s.n,true)}
function go(k,fromPlay){
 k=(k+seq.length)%seq.length;if(k===pos)return;var s=seq[k],c=CH[s.c],p=ph(s.n);var prevC=pos>=0?seq[pos].c:-1;pos=k;
 var back=front===A?B:A;back.onload=function(){back.className='tour-img on'+(reduce?'':' kb'+(1+k%4));front.className='tour-img'+(front.className.match(/kb\d/)?' '+front.className.match(/kb\d/)[0]:'');front=back};
 back.alt=p[1];back.src=src(s.n,true);
 tCount.textContent=String(s.c+1).padStart(2,'0')+' / 08 · '+(s.i+1)+' of '+c.f.length;
 tTitle.textContent=c.t;
 tText.textContent=s.i===0?c.d:p[1]+'.';
 if(prevC!==s.c||!fromPlay){cap.classList.remove('swap');void cap.offsetWidth;cap.classList.add('swap')}
 segs.forEach(function(g,gi){g.firstChild.style.setProperty('--p',gi<s.c?1:gi>s.c?0:(s.i)/c.f.length)});
 tabs.forEach(function(b,bi){b.setAttribute('aria-selected',bi===s.c?'true':'false')});
 var tb=tabs[s.c];if(tb&&chBox.scrollWidth>chBox.clientWidth){chBox.scrollTo({left:tb.offsetLeft-24,behavior:'smooth'})}
 pre(k+1);el=0;
}
var el=0,last=0;
function loop(now){raf=requestAnimationFrame(loop);var dt=last?Math.min(now-last,100):0;last=now;if(!(playing&&inView&&!document.hidden&&pos>=0))return;el+=dt;
 var e=el/DUR;var s=seq[pos],c=CH[s.c];segs[s.c].firstChild.style.setProperty('--p',Math.min(1,(s.i+Math.min(e,1))/c.f.length));if(e>=1){go(pos+1,true)}}
var paused=0;
function setPlay(v){playing=v;tour.classList.toggle('paused',!v);playBtn.setAttribute('aria-label',v?'Pause':'Play');el=0}
playBtn.addEventListener('click',function(){setPlay(!playing)});
function user(k){go(k)}
document.getElementById('tourNext').addEventListener('click',function(){user(pos+1)});
document.getElementById('tourPrev').addEventListener('click',function(){user(pos-1)});
document.getElementById('tourNextHit').addEventListener('click',function(){user(pos+1)});
document.getElementById('tourPrevHit').addEventListener('click',function(){user(pos-1)});
tour.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){user(pos+1);e.preventDefault()}else if(e.key==='ArrowLeft'){user(pos-1);e.preventDefault()}else if(e.key===' '&&e.target===tour){setPlay(!playing);e.preventDefault()}else if(e.key==='Escape'&&tourImm){imm(false)}});
var sx=null,sy=0;var stage=document.getElementById('tourStage');
stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){user(dx<0?pos+1:pos-1);e.preventDefault()}sx=null});
function imm(on){tourImm=on;tour.classList.toggle('immersive',on);document.body.classList.toggle('lock',on);onScroll();
 if(on){if(tour.requestFullscreen){tour.requestFullscreen().catch(function(){})}tour.focus()}else if(document.fullscreenElement){document.exitFullscreen().catch(function(){})}}
document.getElementById('tourFull').addEventListener('click',function(){imm(!tourImm)});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&tourImm)imm(false)});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){inView=e[0].isIntersecting;onScroll()},{threshold:0.35}).observe(stage)}else inView=true;
setPlay(playing);
var m=location.hash.match(/^#walk-(\d+)(?:-(\d+))?/);
go(m?firstOf(+m[1]-1)+(+(m[2]||1)-1):0);
window.addEventListener('hashchange',function(){var m=location.hash.match(/^#walk-(\d+)(?:-(\d+))?/);if(m)go(firstOf(+m[1]-1)+(+(m[2]||1)-1))});
raf=requestAnimationFrame(loop);
/* map pins */
[].slice.call(document.querySelectorAll('[data-chapter]')).forEach(function(b){b.addEventListener('click',function(){go(firstOf(+b.dataset.chapter));document.getElementById('walk').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(function(){tour.focus({preventScroll:true})},600)})});

/* gallery + lightbox */
var grid=document.getElementById('galGrid'),lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap'),li=0,lbOpen=false,lastFocus=null;
PHOTOS.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Open photo '+(i+1)+': '+p[1]);b.innerHTML='<img loading="lazy" src="'+S+p[0]+'.jpg" alt="'+p[1]+'"><span>'+String(i+1).padStart(2,'0')+'</span>';b.addEventListener('click',function(){openLb(i,b)});grid.appendChild(b)});
function showLb(i){li=(i+PHOTOS.length)%PHOTOS.length;var p=PHOTOS[li];lbImg.src=P+p[0]+'.jpg';lbImg.alt=p[1];lbCap.textContent=(li+1)+' / '+PHOTOS.length+' · '+p[1]}
function openLb(i,from){lastFocus=from;showLb(i);lb.hidden=false;lbOpen=true;document.body.classList.add('lock');onScroll();document.getElementById('lbX').focus()}
function closeLb(){lb.hidden=true;lbOpen=false;document.body.classList.remove('lock');onScroll();if(lastFocus)lastFocus.focus()}
document.getElementById('lbX').addEventListener('click',closeLb);
document.getElementById('lbP').addEventListener('click',function(){showLb(li-1)});
document.getElementById('lbN').addEventListener('click',function(){showLb(li+1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(!lbOpen)return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowRight')showLb(li+1);else if(e.key==='ArrowLeft')showLb(li-1)});
var lx=null;lb.addEventListener('touchstart',function(e){lx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(lx===null)return;var dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>50)showLb(dx<0?li+1:li-1);lx=null});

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
