let currentSlide=0,totalSlides=0;

const SKILL_UNLOCKS={
  2:['EMPRENDIMIENTO · RESILIENCIA','InitGrammers · CNE · Cuentas claras'],
  3:['FREELANCE · AUTONOMÍA','Upwork · Workana · El ban del link'],
  4:['NEGOCIACIÓN · VISIÓN','No todo es el salario — elegí bien'],
  5:['TRABAJO EN EQUIPO · CRISIS','Tu PM habló cuando tú no podías'],
  6:['CLOUD · DEBUGGING · HUMILDAD','Configura alertas. Siempre.'],
  7:['MOBILE EXPERT · SUERTE PREPARADA','Shopmonkey + GIZ · tu build única'],
  13:['AI ARCHITECT · GOD OF CODE','All skills unlocked 🎮'],
};

function goToSlide(idx){
  const slides=document.querySelectorAll('.slide');
  totalSlides=slides.length;
  if(idx<0||idx>=totalSlides)return;
  slides[currentSlide].classList.remove('active');
  slides[idx].classList.add('active','slide-enter');
  setTimeout(()=>slides[idx].classList.remove('slide-enter'),350);
  currentSlide=idx;
  if(window.updateHUD)window.updateHUD(currentSlide);
  if(window.renderSprite)window.renderSprite(currentSlide);
  if(SKILL_UNLOCKS[idx]){
    setTimeout(()=>{
      if(window.playLevelUp)window.playLevelUp();
      showSkillUnlock(...SKILL_UNLOCKS[idx]);
    },500);
  }
  // easter eggs visuales automáticos por slide
  const AUTO_EGGS={
    0: ()=>window.eggVaca&&window.eggVaca(),
    4: ()=>window.eggVaca&&window.eggVaca(),
    5: ()=>window.eggEmails&&window.eggEmails(),
  };
  if(AUTO_EGGS[idx])setTimeout(()=>AUTO_EGGS[idx](),700);
  document.getElementById('btn-prev').disabled=currentSlide===0;
  document.getElementById('btn-next').disabled=currentSlide===totalSlides-1;
  document.querySelectorAll('.hud-node').forEach((n,i)=>{
    n.classList.remove('active','done');
    if(i===currentSlide)n.classList.add('active');
    else if(i<currentSlide)n.classList.add('done');
  });
}

function nextSlide(){goToSlide(currentSlide+1);}
function prevSlide(){goToSlide(currentSlide-1);}

function showSkillUnlock(title,sub){
  const p=document.getElementById('skill-popup');
  if(!p)return;
  p.innerHTML=`<strong>+ SKILL DESBLOQUEADA</strong>${title}<br><span style="color:#88ff88;font-size:6px">${sub}</span>`;
  p.classList.add('show');
  clearTimeout(window._skillT);
  window._skillT=setTimeout(()=>p.classList.remove('show'),3200);
}

document.addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowDown',' '].includes(e.key)){e.preventDefault();nextSlide();}
  else if(['ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();prevSlide();}
  else if(e.key==='Escape')closeKonami();
});

document.addEventListener('mousemove',e=>{
  const c=document.getElementById('cursor');
  if(c){c.style.left=(e.clientX-5)+'px';c.style.top=(e.clientY-5)+'px';}
});

window.addEventListener('DOMContentLoaded',()=>{
  totalSlides=document.querySelectorAll('.slide').length;
  // stars
  const sc=document.querySelector('.intro-stars');
  if(sc){for(let i=0;i<90;i++){const s=document.createElement('div');s.className='star';s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${1.5+Math.random()*3}s;--delay:${Math.random()*2}s;opacity:${0.3+Math.random()*0.7}`;sc.appendChild(s);}}
  // minimap
  const mm=document.getElementById('hud-minimap');
  if(mm){for(let i=0;i<totalSlides;i++){const n=document.createElement('div');n.className='hud-node';n.title='Slide '+(i+1);n.onclick=()=>goToSlide(i);mm.appendChild(n);}}
  goToSlide(0);
  if(window.animLoop)window.animLoop();
});

window.nextSlide=nextSlide;
window.prevSlide=prevSlide;
window.goToSlide=goToSlide;
window.showSkillUnlock=showSkillUnlock;
