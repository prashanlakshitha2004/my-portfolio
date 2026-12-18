(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const bar=document.createElement('div');bar.id='bar';document.body.prepend(bar);
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1))*100+'%'},{passive:true});
const b=$('.burger'),l=$('.links');
b&&b.addEventListener('click',()=>{const o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%6)*80+'ms';io.observe(el)});
const g=$('#glow');addEventListener('pointermove',e=>{if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}});
if(matchMedia('(hover:hover)').matches)$$('.card').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-6px)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')});
const t=$('[data-type]');
if(t){const w=t.dataset.type.split('|');let i=0,j=0,d=false;
 (function tick(){const s=w[i];t.textContent=s.slice(0,j);
  if(!d&&j===s.length){d=true;return setTimeout(tick,1600)}
  if(d&&j===0){d=false;i=(i+1)%w.length}
  j+=d?-1:1;setTimeout(tick,d?35:75)})()}
const f=$('#contactForm');
f&&f.addEventListener('submit',e=>{e.preventDefault();
 const d=new FormData(f),to=f.dataset.email;
 location.href=`mailto:${to}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(d.get('message')+'\n\n— '+d.get('name')+' ('+d.get('email')+')')}`;
 $('#note').textContent='Opening your email app… thank you for reaching out!'});

/* ---- scroll experience ---- */
const nav=$('nav'),tl=$('.tl'),pars=[...$$('.bg i').map((e,i)=>[e,[.18,-.12,.1][i]]),...$$('.avatar').map(e=>[e,-.06]),...$$('.frame').map(e=>[e,.05])];
const top=document.createElement('button');top.id='top';top.setAttribute('aria-label','Back to top');
top.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
document.body.append(top);top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
let last=0,tick=false;
function onScroll(){
 const y=scrollY,h=document.documentElement,max=h.scrollHeight-h.clientHeight||1;
 nav.classList.toggle('scrolled',y>30);
 nav.classList.toggle('hide',y>last&&y>240&&!$('.links.open'));
 last=y;
 top.classList.toggle('show',y>500);top.style.setProperty('--sp',(y/max*100)+'%');
 pars.forEach(([e,s])=>e.style.translate=`0 ${y*s}px`);
 if(tl){const r=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));tl.style.setProperty('--p',p*100+'%')}
 tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
$$('a[href]').forEach(a=>{const u=a.getAttribute('href');
 if(/\.html$/.test(u)&&!a.target&&!a.hasAttribute('download'))a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leave');setTimeout(()=>location.href=u,260)})});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leave')});
})();
