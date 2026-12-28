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

/* Filtres vidéos : un clic, pas de filtre compliqué */
(function(){
  const btns=document.querySelectorAll('.fbtn');
  if(!btns.length)return;
  btns.forEach(b=>b.addEventListener('click',()=>{
    btns.forEach(x=>x.classList.toggle('active',x===b));
    const f=b.dataset.f;
    document.querySelectorAll('.reel[data-cat]').forEach(c=>{
      c.classList.toggle('hide',f!=='all'&&!c.dataset.cat.split(' ').includes(f));
    });
  }));
})();

/* Vidéos : modale intégrée (pas de nouvel onglet) */
(function(){
  const modal=document.getElementById('vidModal'),frame=document.getElementById('vidFrame'),btn=modal&&modal.querySelector('.vid-close');
  if(!modal||!frame)return;
  let last=null;
  const close=()=>{modal.hidden=true;frame.innerHTML='';document.body.style.overflow='';if(last)last.focus()};
  const openVideo=id=>{
    last=document.activeElement;
    frame.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0" title="Lecteur vidéo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    modal.hidden=false;document.body.style.overflow='hidden';btn.focus();
  };
  document.querySelectorAll('[data-video]').forEach(c=>{
    const go=()=>openVideo(c.dataset.video);
    c.onclick=go;
    c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};
  });
  btn.onclick=close;
  modal.addEventListener('click',e=>{if(e.target===modal)close()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
})();

/* Formulaire : envoi AJAX FormSubmit (pas de reload, pop-up de confirmation) */
(function(){
  const form=document.getElementById('form');if(!form)return;
  const btn=form.querySelector('.submit'),popup=document.getElementById('sendPopup');
  const title=popup.querySelector('#sendTitle'),text=popup.querySelector('#sendText'),close=popup.querySelector('.send-close');
  const show=(ok,msg)=>{title.textContent=ok?'Message envoyé !':'Oups…';text.textContent=msg;popup.hidden=false;close.focus()};
  close.onclick=()=>popup.hidden=true;
  popup.addEventListener('click',e=>{if(e.target===popup)popup.hidden=true});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!popup.hidden)popup.hidden=true});
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const old=btn.innerHTML;
    btn.disabled=true;btn.innerHTML='Envoi en cours…';
    try{
      const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
      if(!r.ok)throw new Error('http');
      form.reset();
      show(true,'Merci ! Votre message a bien été envoyé. Je te réponds très vite.');
    }catch(_){
      show(false,"L'envoi a échoué. Réessaie, ou écris-moi directement par email.");
    }
    btn.disabled=false;btn.innerHTML=old;
  });
})();
