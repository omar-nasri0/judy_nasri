// ====== عدّلي هالمعلومات ======
// ✨ لإضافة صورة: ارفعي الصورة لمجلد اسمه photos بالـGitHub، وبعدين اكتبي اسمها هون بين الأقواس
// مثال: var PHOTOS=["photos/1.jpg","photos/2.jpg",{src:"photos/3.jpg",cap:"عرس سارة"}];
var PHOTOS=["photos/11.jpg","photos/12.jpg","photos/13.jpg","photos/14.jpg","photos/15.jpg","photos/16.jpg","photos/17.jpg","photos/18.jpg","photos/19.jpg","photos/20.jpg","photos/21.jpg","photos/22.jpg","photos/23.jpg","photos/24.jpg","photos/25.jpg","photos/1.jpg","photos/2.jpg","photos/3.jpg","photos/4.jpg","photos/5.jpg","photos/6.jpg","photos/7.jpg","photos/8.jpg","photos/9.jpg","photos/10.jpg"];
var INFO={name:"جودي نصري",tel:"+963935919530",insta:"photo.judy.nasri"};
var SITE_URL="https://omar-nasri0.github.io/judy_nasri/"; // حطي هون رابط الصفحة النهائي، وإذا تركتيه فاضي بياخد رابط الصفحة الحالي
// ===============================
(function(){
 var CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
 try{qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];var q=qrcode(0,'M');q.addData(SITE_URL||location.href.split('#')[0]);q.make();document.getElementById('qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 var d=document.getElementById('dots');
 for(var i=0;i<18;i++){var s=document.createElement('i');s.className='dot';var z=14+Math.random()*18;s.style.width=z+'px';s.style.height=z+'px';s.style.setProperty('--r',(Math.random()*50-25)+'deg');s.style.left=Math.random()*100+'%';s.style.bottom='-40px';s.style.animationDuration=(9+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*16)+'s';s.innerHTML=CAM;d.appendChild(s)}
 var cf=document.getElementById('cf'),nav=document.getElementById('nav'),cap=document.getElementById('cap'),lb=document.getElementById('lb');
 var ph='<div class="ph0"><div><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>ضيفي صورتك هون</div></div>';
 var P=PHOTOS.map(function(p){return typeof p=='string'?{src:p}:p});
 var N=P.length||5,cur=0,timer,items=[],dots=[];
 for(var i=0;i<N;i++)(function(i){var p=P[i],e=document.createElement('div');e.className='it';
  if(p){var im=new Image();im.src=p.src;im.alt=p.cap||'';im.draggable=false;im.onerror=function(){e.innerHTML=ph};e.appendChild(im)}else e.innerHTML=ph;
  e.onclick=function(){if(i==cur)openLb(i);else go(i)};cf.appendChild(e);items.push(e);
  var t=document.createElement('i');t.onclick=function(){go(i)};nav.appendChild(t);dots.push(t)})(i);
 function layout(){items.forEach(function(e,i){var o=i-cur;if(o>N/2)o-=N;if(o<-N/2)o+=N;var a=Math.abs(o);
  e.className='it'+(o==0?' c':'');e.style.zIndex=20-a;e.style.opacity=a>2?0:1-a*.25;e.style.pointerEvents=a>2?'none':'auto';e.style.filter='brightness('+(1-a*.25)+')';
  e.style.transform='translateX('+(o*135)+'px) translateZ('+(-a*130)+'px) rotateY('+(-o*34)+'deg)'});
  dots.forEach(function(t,i){t.className=i==cur?'on':''});cap.textContent=(P[cur]&&P[cur].cap)||''}
 function go(i){cur=(i+N)%N;layout();play()}
 function play(){clearInterval(timer);if(N>1)timer=setInterval(function(){go(cur+1)},3400)}
 var sx=null;cf.addEventListener('pointerdown',function(e){sx=e.clientX});
 cf.addEventListener('pointerup',function(e){if(sx!==null&&Math.abs(e.clientX-sx)>40)go(cur+(e.clientX<sx?1:-1));sx=null});
 function openLb(i){var p=P[i];if(!p)return;lb.innerHTML='';var im=new Image();im.src=p.src;lb.appendChild(im);lb.className='lb on'}
 lb.onclick=function(){lb.className='lb'};
 layout();play();
 var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
})();
