const HUD_DATA=[
  {xp:5, eng:20,label:'INTRO',    lvl:1},
  {xp:15,eng:22,label:'ORIGEN',   lvl:1},
  {xp:28,eng:25,label:'TIMELINE', lvl:2},
  {xp:38,eng:30,label:'DECISIÓN', lvl:2},
  {xp:48,eng:38,label:'CLIENTE',  lvl:3},
  {xp:58,eng:42,label:'EMAILS',   lvl:3},
  {xp:70,eng:55,label:'ORGULLO',  lvl:4},
  {xp:75,eng:58,label:'C1',       lvl:4},
  {xp:80,eng:62,label:'C2',       lvl:4},
  {xp:84,eng:66,label:'C3',       lvl:5},
  {xp:88,eng:70,label:'C4',       lvl:5},
  {xp:91,eng:74,label:'C5',       lvl:5},
  {xp:94,eng:78,label:'C6',       lvl:5},
  {xp:97,eng:82,label:'C7',       lvl:5},
  {xp:98,eng:83,label:'REACCIÓN', lvl:5},
  {xp:100,eng:85,label:'CIERRE',  lvl:5},
];
const LVL_NAMES=['','ROOKIE','FOUNDER','SURVIVOR','TECH LEAD','ARCHITECT'];

function updateHUD(idx){
  const d=HUD_DATA[Math.min(idx,HUD_DATA.length-1)];
  const xf=document.getElementById('xp-fill');
  const xv=document.getElementById('xp-val');
  const ef=document.getElementById('eng-fill');
  const ev=document.getElementById('eng-val');
  const lv=document.getElementById('hud-lvl');
  const sn=document.getElementById('hud-slide-num');
  if(xf)xf.style.width=d.xp+'%';
  if(xv)xv.textContent=d.xp+'%';
  if(ef)ef.style.width=d.eng+'%';
  if(ev)ev.textContent=d.eng+'%';
  if(lv)lv.textContent='LVL '+d.lvl+' · '+LVL_NAMES[d.lvl];
  if(sn)sn.textContent=(idx+1)+'/'+document.querySelectorAll('.slide').length;
  // update global sprite label
  const sl=document.getElementById('sprite-label-global');
  if(sl&&window.CONFIGS)sl.textContent=(window.CONFIGS[Math.min(idx,window.CONFIGS.length-1)]||{label:''}).label;
}
window.updateHUD=updateHUD;
