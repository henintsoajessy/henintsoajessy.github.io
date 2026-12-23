const root=document.documentElement,$=s=>document.querySelector(s);

/* Intro : une fois par session, un clic la passe */
const intro=$('#intro');
function finIntro(){if(!root.classList.contains('intro-on')||intro.classList.contains('out'))return;
  intro.classList.add('out');root.classList.add('go');
  try{sessionStorage.setItem('intro','1')}catch(e){}
  setTimeout(()=>intro.remove(),850)}
if(root.classList.contains('intro-on')){setTimeout(finIntro,1700);intro.onclick=finIntro}

/* Apparition au défilement */
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* Bandeau défilant */
const track=$('.marquee-track');track.innerHTML+=track.innerHTML+track.innerHTML;

/* Curseur : point précis + anneau avec inertie */
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
  const dot=document.createElement('div'),ring=document.createElement('div');
  dot.className='cur';ring.className='cur-ring off';document.body.append(dot,ring);root.classList.add('has-cur');
  let x=0,y=0,rx=0,ry=0;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;
    const t=e.target,play=t.closest('[data-video]'),field=t.closest('input,textarea,select');
    ring.classList.toggle('play',!!play);
    ring.classList.toggle('hover',!play&&!!t.closest('a,button,summary'));
    ring.classList.toggle('off',!!field);dot.style.opacity=field?0:1});
  addEventListener('mousedown',()=>ring.classList.add('down'));
  addEventListener('mouseup',()=>ring.classList.remove('down'));
  root.addEventListener('mouseleave',()=>{ring.classList.add('off');dot.style.opacity=0});
  (function loop(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;
    dot.style.transform=`translate(${x}px,${y}px)`;ring.style.transform=`translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop)})();
}

/* Vidéos (liens dans textes.json) */
document.querySelectorAll('[data-video]').forEach(c=>{const go=()=>open(c.dataset.video,'_blank','noopener');c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter')go()}});

/* Formulaire : ouvre la messagerie du visiteur avec le message prérempli */
const form=$('#form');
form.onsubmit=e=>{e.preventDefault();const v=id=>$('#f-'+id).value;
  const to=$('.btn-mail').href;
  location.href=`${to}?subject=${encodeURIComponent('Projet : '+v('type'))}&body=${encodeURIComponent(v('msg')+'\n\n'+v('nom')+' ('+v('mail')+')')}`;
  form.classList.add('sent')};
