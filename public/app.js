document.documentElement.classList.add('js');
const header=document.querySelector('.header'), opening=document.querySelector('.opening'), hero=document.querySelector('.hero');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let ticking=false;
function onScroll(){
 if(ticking)return;
 ticking=true;
 requestAnimationFrame(()=>{
  const y=window.scrollY, span=Math.max(1,opening.offsetHeight-innerHeight);
  const p=Math.min(1,Math.max(0,y/span));
  header.classList.toggle('scrolled',y>35);
  if(!reduced.matches){
    hero.style.setProperty('--zoom',1+p*.14);
    hero.style.setProperty('--hero-opacity',1-p*.25);
    hero.style.setProperty('--hero-y',(-45*p)+'px');
    hero.style.setProperty('--copy-opacity',1-p*.38);
  }
  ticking=false;
 });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
const reveals=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('show');reveals.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>reveals.observe(el));
const menu=document.querySelector('.menu-button'),mobile=document.querySelector('.mobile-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');mobile.hidden=true;}
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true'){closeMenu()}else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');mobile.hidden=false}});
mobile.querySelectorAll('a,button').forEach(el=>el.addEventListener('click',closeMenu));
addEventListener('resize',()=>{if(innerWidth>850)closeMenu()});
const data=[
 {title:'На грани',src:'assets/swing.png',file:'VV-На-грани.png'},
 {title:'Небо VV',src:'assets/clouds.png',file:'VV-Небо.png'},
 {title:'Частота VV',src:'assets/sound.png',file:'VV-Частота.png'},
 {title:'Символ',src:'assets/sunset.png',file:'VV-Символ.png'}
];
const viewer=document.querySelector('#viewer'), viewerImage=document.querySelector('#viewer-image'), title=document.querySelector('#viewer-title'),counter=document.querySelector('#counter'),download=document.querySelector('#download'),auto=document.querySelector('#autoplay');let index=0, timer=null,returnFocus=null;
function setFrame(n){index=(n+data.length)%data.length;let item=data[index];viewerImage.src=item.src;viewerImage.alt=item.title;title.textContent=item.title;counter.textContent=(index+1)+' / '+data.length;download.href=item.src;download.download=item.file}
function stopAuto(){if(timer){clearInterval(timer);timer=null}auto.setAttribute('aria-pressed','false');auto.setAttribute('aria-label','Начать автоматический показ');auto.lastElementChild.textContent='Автопоказ'}
function openViewer(n,origin){returnFocus=origin;setFrame(n);stopAuto();viewer.showModal();document.querySelector('.close').focus()}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openViewer(+b.dataset.open,b)));
document.querySelector('.close').addEventListener('click',()=>viewer.close());
document.querySelector('.previous').addEventListener('click',()=>setFrame(index-1));
document.querySelector('.next').addEventListener('click',()=>setFrame(index+1));
auto.addEventListener('click',()=>{if(timer){stopAuto()}else{timer=setInterval(()=>setFrame(index+1),4000);auto.setAttribute('aria-pressed','true');auto.setAttribute('aria-label','Остановить автоматический показ');auto.lastElementChild.textContent='Пауза'}});
viewer.addEventListener('close',()=>{stopAuto();returnFocus?.focus()});
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();setFrame(index+1)}if(e.key==='ArrowLeft'){e.preventDefault();setFrame(index-1)}});
let touch=0;viewerImage.addEventListener('touchstart',e=>{touch=e.changedTouches[0].clientX},{passive:true});viewerImage.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>55)setFrame(index+(dx<0?1:-1))},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!viewer.open)closeMenu()});
const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.desktop-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}}),{rootMargin:'-20% 0px -50% 0px'});
document.querySelectorAll('#world,#gallery,#downloads').forEach(el=>navObserver.observe(el));
