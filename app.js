const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Scroll reveal + stagger
$$('.cards .reveal,.why div,.masonry .reveal').forEach((el,i)=>el.style.setProperty('--i',i%6));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
// İlerleme çubuğu + parallax
const prog=$('#prog'),par=$$('.parallax');
function onScroll(){if(prog)prog.style.transform='scaleX('+scrollY/Math.max(1,document.body.scrollHeight-innerHeight)+')';
  if(!reduce)par.forEach(im=>{const r=im.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)im.style.transform=`translateY(${((r.top+r.height/2)-innerHeight/2)*-.06}px) scale(1.04)`})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Manyetik butonlar, 3D kartlar
$$('.magnetic').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
$$('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
// Arka plan parçacıkları
const cv=$('#bg'),g=cv&&cv.getContext('2d');let W,H,P=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(220,W/8|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.4,v:Math.random()*.55+.1,c:['#D4A24C','#EAD2A0','#8C7B65'][Math.random()*3|0]}))}
if(cv&&!reduce){addEventListener('resize',rs);rs();(function f(){g.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}g.globalAlpha=.35+Math.abs(Math.sin((p.y+p.x)*.01))*.5;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()});requestAnimationFrame(f)})()}
// FONDÖTEN TOZ İZİ: fare hareketinde altın pudra bırakır, yavaşça dağılıp kaybolur
const dc=$('#dust');
if(dc&&!reduce&&matchMedia('(pointer:fine)').matches){
  const x=dc.getContext('2d');let dw,dh,D=[],lx=null,ly=null;
  const sz=()=>{dw=dc.width=innerWidth;dh=dc.height=innerHeight};sz();addEventListener('resize',sz);
  const COL=['212,162,76','234,210,160','196,139,44','245,239,230'];
  addEventListener('pointermove',e=>{
    const dx=lx===null?0:e.clientX-lx,dy=ly===null?0:e.clientY-ly,sp=Math.min(Math.hypot(dx,dy),60);lx=e.clientX;ly=e.clientY;
    const n=Math.ceil(sp/4)+1;
    for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*(.4+sp*.04);
      D.push({x:e.clientX-dx*Math.random()+(Math.random()-.5)*10,y:e.clientY-dy*Math.random()+(Math.random()-.5)*10,vx:Math.cos(a)*s-dx*.02,vy:Math.sin(a)*s-dy*.02+.12,r:Math.random()*2.2+.4,l:1,d:.008+Math.random()*.014,c:COL[Math.random()*4|0]})}
    if(D.length>900)D.splice(0,D.length-900)},{passive:true});
  (function loop(){x.clearRect(0,0,dw,dh);x.globalCompositeOperation='lighter';
    for(let i=D.length-1;i>=0;i--){const p=D[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy=p.vy*.97+.004;p.l-=p.d;p.r+=.012;
      if(p.l<=0){D.splice(i,1);continue}
      const gr=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*2.2);gr.addColorStop(0,`rgba(${p.c},${p.l*.8})`);gr.addColorStop(1,`rgba(${p.c},0)`);x.fillStyle=gr;x.beginPath();x.arc(p.x,p.y,p.r*2.2,0,7);x.fill()}
    requestAnimationFrame(loop)})();
}
// Sayfa geçişi: altın perde + toz
const veil=$('#veil');
if(veil){requestAnimationFrame(()=>veil.classList.add('open'));
  document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.target==='_blank')return;
    const u=new URL(a.href,location.href);if(u.origin!==location.origin||(u.pathname===location.pathname&&u.hash)||/\.(png|jpe?g)$/i.test(u.pathname))return;
    e.preventDefault();veil.style.transition='none';veil.className='veil';veil.style.transform='translateY(-101%)';void veil.offsetHeight;veil.style.transition='';veil.style.transform='';veil.classList.add('close');setTimeout(()=>location.href=a.href,reduce?0:360)});
  // Sayfaları önceden yükle: tıklanınca beklemesin
  const pf=new Set(),pre=h=>{const u=new URL(h,location.href);if(u.origin!==location.origin||pf.has(u.pathname)||u.pathname===location.pathname)return;pf.add(u.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=u.pathname;document.head.appendChild(l)};
  document.querySelectorAll('a[href]').forEach(a=>{a.addEventListener('pointerenter',()=>pre(a.href),{passive:true});a.addEventListener('touchstart',()=>pre(a.href),{passive:true})});
  (window.requestIdleCallback||setTimeout)(()=>document.querySelectorAll('.nav nav a').forEach(a=>pre(a.href)));
  addEventListener('pageshow',e=>{if(e.persisted){veil.className='veil open'}})}
// Galeri ışık kutusu
const lb=$('#lb');
if(lb){$$('[data-lb]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lb.querySelector('img').src=a.href;lb.classList.add('on')}));
  lb.addEventListener('click',()=>lb.classList.remove('on'));addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('on'))}
// Randevu formu
const form=$('#form');
if(form){
  const q=new URLSearchParams(location.search).get('hizmet');if(q)form.hizmet.value=q;
  form.addEventListener('submit',async e=>{
    e.preventDefault();const f=e.target,m=$('#msg'),d=Object.fromEntries(new FormData(f));
    if(!d.ad||!d.telefon||!d.hizmet||!d.tarih||!f.kvkk.checked){m.className='full err';m.textContent='Lütfen zorunlu alanları doldurup KVKK metnini onaylayın.';return}
    if(!/^[0-9+\s()-]{10,18}$/.test(d.telefon)){m.className='full err';m.textContent='Geçerli bir telefon numarası girin.';return}
    const b=f.querySelector('button');b.disabled=true;m.className='full';m.textContent='Gönderiliyor…';
    try{const r=await fetch('/api/randevu.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
      if(!r.ok)throw 0;f.reset();m.className='full ok';m.textContent='Talebiniz alındı. Ekibimiz sizinle en kısa sürede iletişime geçecek.';}
    catch{m.className='full err';m.textContent='Gönderilemedi, lütfen tekrar deneyin.'}
    b.disabled=false})}

const bg=document.getElementById('burger');if(bg){bg.addEventListener('click',()=>{const n=bg.closest('.nav');const o=n.classList.toggle('open');bg.setAttribute('aria-expanded',o)});document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>bg.closest('.nav').classList.remove('open')))}


// İletişim: açık/kapalı durumu, adres kopyalama, harita yükleme
(function(){
  const st=document.getElementById('status');
  if(st){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    const m=(+p.find(x=>x.type==='hour').value)*60+(+p.find(x=>x.type==='minute').value);const open=m>=570&&m<1200;
    st.textContent=open?'Şu an açık':'Şu an kapalı';st.className='status '+(open?'open':'closed')}
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);const o=b.textContent;b.textContent='Kopyalandı ✓';setTimeout(()=>b.textContent=o,1800)}catch{}}));
  const mb=document.getElementById('mapbtn');
  if(mb)mb.addEventListener('click',()=>{const m=document.getElementById('map');const f=document.createElement('iframe');f.src=m.dataset.src;f.title='Peramis Vip konumu';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';m.innerHTML='';m.appendChild(f)});
})();

// Damla: her döngüde ışık başka bir yerde belirir
document.querySelectorAll('.orbs i').forEach(o=>{const mv=()=>{o.style.left=(8+Math.random()*70)+'%';o.style.top=(10+Math.random()*60)+'%';o.style.right='auto';o.style.bottom='auto'};mv();o.addEventListener('animationiteration',mv)});

