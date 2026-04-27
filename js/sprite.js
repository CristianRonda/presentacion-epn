const C={
  t1:'#C08050',t2:'#A06838',t3:'#7A4820',t4:'#D49868',
  h1:'#111111',h2:'#222222',h3:'#333333',
  gfr:'#888866',gfl:'#aaaaaa',gf:'#c8d8e8',gfh:'#ddeeff',
  ol1:'#6B7C3A',ol2:'#7D9044',ol3:'#505E2A',
  j1:'#1e3566',j2:'#2a4580',j3:'#112255',
  w:'#eeeeee',bl:'#080808',
  gold:'#ffcc00',goldd:'#886600',goldb:'#ffe066',
  hd:'#0d1830',hd2:'#182840',
  ar:'#2266dd',ar2:'#44aaff',ar3:'#113399',
  ep:'#ffcc00',ep2:'#ffe066',ep3:'#aa8800',
  pk:'#cc8866',lip:'#b06040',
  grn:'#44ff44',grnd:'#226622',cy:'#44ffff'
};

function rr(c,x,y,w,h,col){if(!col||!c)return;c.fillStyle=col;c.fillRect(x,y,w,h);}
function pp(c,x,y,col){rr(c,x,y,1,1,col);}

function drawCristian(ctx,o={}){
  if(!ctx)return;
  const s={shirt:C.ol1,shirt2:C.ol2,shirt3:C.ol3,pants:C.j1,pants2:C.j2,pants3:C.j3,blink:false,smile:true,worried:false,extra:null,...o};
  ctx.clearRect(0,0,64,64);
  rr(ctx,18,4,28,8,C.h1);rr(ctx,16,6,32,6,C.h1);rr(ctx,20,3,24,4,C.h1);
  rr(ctx,22,4,8,3,C.h2);rr(ctx,24,3,6,2,C.h3);
  rr(ctx,17,8,4,10,C.h1);rr(ctx,43,8,4,10,C.h1);
  rr(ctx,20,8,24,3,C.h1);pp(ctx,19,9,C.h1);pp(ctx,43,9,C.h1);
  rr(ctx,20,10,24,22,C.t1);rr(ctx,19,12,1,18,C.t2);rr(ctx,44,12,1,18,C.t2);
  rr(ctx,18,14,2,12,C.t2);rr(ctx,44,14,2,12,C.t2);
  rr(ctx,20,10,24,4,C.t4);rr(ctx,26,12,12,8,C.t4);
  rr(ctx,20,30,24,3,C.t2);rr(ctx,22,32,20,1,C.t3);
  rr(ctx,26,33,12,1,C.t2);rr(ctx,28,34,8,1,C.t3);
  rr(ctx,17,18,3,6,C.t2);rr(ctx,44,18,3,6,C.t2);
  pp(ctx,17,20,C.pk);pp(ctx,46,20,C.pk);
  rr(ctx,19,18,10,8,C.gf);rr(ctx,20,16,8,2,C.gf);rr(ctx,20,26,8,2,C.gf);
  pp(ctx,19,17,C.gf);pp(ctx,28,17,C.gf);pp(ctx,19,25,C.gf);pp(ctx,28,25,C.gf);
  rr(ctx,19,18,10,1,C.gfr);rr(ctx,19,25,10,1,C.gfr);
  rr(ctx,19,18,1,8,C.gfr);rr(ctx,28,18,1,8,C.gfr);
  rr(ctx,20,16,8,2,C.gfr);rr(ctx,20,26,8,2,C.gfr);
  pp(ctx,19,17,C.gfr);pp(ctx,28,17,C.gfr);pp(ctx,19,25,C.gfr);pp(ctx,28,25,C.gfr);
  rr(ctx,35,18,10,8,C.gf);rr(ctx,36,16,8,2,C.gf);rr(ctx,36,26,8,2,C.gf);
  pp(ctx,35,17,C.gf);pp(ctx,44,17,C.gf);pp(ctx,35,25,C.gf);pp(ctx,44,25,C.gf);
  rr(ctx,35,18,10,1,C.gfr);rr(ctx,35,25,10,1,C.gfr);
  rr(ctx,35,18,1,8,C.gfr);rr(ctx,44,18,1,8,C.gfr);
  rr(ctx,36,16,8,2,C.gfr);rr(ctx,36,26,8,2,C.gfr);
  pp(ctx,35,17,C.gfr);pp(ctx,44,17,C.gfr);pp(ctx,35,25,C.gfr);pp(ctx,44,25,C.gfr);
  rr(ctx,29,21,6,2,C.gfr);
  rr(ctx,16,19,3,2,C.gfl);rr(ctx,45,19,3,2,C.gfl);
  pp(ctx,20,18,C.gfh);pp(ctx,21,18,C.gfh);pp(ctx,36,18,C.gfh);pp(ctx,37,18,C.gfh);
  if(!s.blink){
    rr(ctx,22,20,5,4,C.bl);rr(ctx,37,20,5,4,C.bl);
    rr(ctx,23,21,3,3,'#3a2010');rr(ctx,38,21,3,3,'#3a2010');
    pp(ctx,24,22,C.bl);pp(ctx,39,22,C.bl);
    pp(ctx,22,20,C.w);pp(ctx,26,20,C.w);pp(ctx,37,20,C.w);pp(ctx,41,20,C.w);
    pp(ctx,23,21,C.gfh);pp(ctx,38,21,C.gfh);
  }else{rr(ctx,22,22,5,1,C.h1);rr(ctx,37,22,5,1,C.h1);}
  if(s.worried){rr(ctx,20,15,8,2,C.h1);rr(ctx,36,15,8,2,C.h1);pp(ctx,20,14,C.h1);pp(ctx,43,14,C.h1);}
  else{rr(ctx,21,15,7,2,C.h1);rr(ctx,36,15,7,2,C.h1);}
  pp(ctx,31,24,C.t3);pp(ctx,32,24,C.t3);
  rr(ctx,30,26,4,1,C.t3);pp(ctx,30,25,C.t3);pp(ctx,33,25,C.t3);
  if(s.smile){
    rr(ctx,27,29,10,1,C.lip);pp(ctx,26,28,C.lip);pp(ctx,36,28,C.lip);
    pp(ctx,27,30,C.lip);pp(ctx,35,30,C.lip);
    rr(ctx,28,30,8,1,C.t2);rr(ctx,28,29,8,1,C.w);
  }else{rr(ctx,28,29,8,1,C.lip);pp(ctx,27,29,C.lip);pp(ctx,35,29,C.lip);}
  rr(ctx,27,35,10,4,C.t2);
  rr(ctx,14,39,36,20,s.shirt);rr(ctx,14,39,4,20,s.shirt3);rr(ctx,46,39,4,20,s.shirt3);
  rr(ctx,18,39,6,20,s.shirt2);rr(ctx,25,37,14,4,s.shirt2);
  rr(ctx,28,36,8,3,s.shirt2);pp(ctx,27,38,C.w);pp(ctx,36,38,C.w);
  rr(ctx,8,39,8,18,s.shirt);rr(ctx,48,39,8,18,s.shirt);
  rr(ctx,8,39,2,18,s.shirt3);rr(ctx,54,39,2,18,s.shirt3);
  rr(ctx,8,57,8,5,C.t1);rr(ctx,48,57,8,5,C.t1);
  rr(ctx,8,57,2,5,C.t2);rr(ctx,54,57,2,5,C.t2);
  rr(ctx,9,61,6,1,C.t3);
  rr(ctx,16,59,14,5,s.pants);rr(ctx,34,59,14,5,s.pants);
  rr(ctx,16,59,3,5,s.pants3);rr(ctx,19,59,4,5,s.pants2);
  rr(ctx,34,59,4,5,s.pants2);rr(ctx,38,59,3,5,s.pants3);
  rr(ctx,16,59,32,2,C.goldd);rr(ctx,30,59,4,2,C.gold);
  rr(ctx,14,63,16,1,C.bl);rr(ctx,34,63,16,1,C.bl);
  rr(ctx,14,62,4,1,C.h2);rr(ctx,46,62,4,1,C.h2);
  if(s.extra)s.extra(ctx);
}

window.CONFIGS=[
  {opts:{},label:'LVL 1 · ROOKIE'},
  {opts:{},label:'LVL 1 · ROOKIE'},
  {opts:{extra:ctx=>{rr(ctx,23,19,2,7,C.goldd);pp(ctx,23,22,C.gold);}},label:'LVL 2 · FOUNDER'},
  {opts:{shirt:C.hd,shirt2:C.hd2,shirt3:'#080e1a',smile:false,extra:ctx=>{rr(ctx,16,8,32,6,C.hd);rr(ctx,12,12,6,14,C.hd);rr(ctx,46,12,6,14,C.hd);}},label:'LVL 3 · SURVIVOR'},
  {opts:{shirt:C.ar,shirt2:C.ar2,shirt3:C.ar3,extra:ctx=>{rr(ctx,6,38,10,12,C.ar3);rr(ctx,48,38,10,12,C.ar3);rr(ctx,6,38,10,3,C.ar2);rr(ctx,48,38,10,3,C.ar2);pp(ctx,21,20,C.cy);pp(ctx,22,20,C.cy);pp(ctx,37,20,C.cy);pp(ctx,38,20,C.cy);}},label:'LVL 4 · TECH LEAD'},
  {opts:{shirt:C.ep3,shirt2:C.ep,shirt3:'#886600',extra:ctx=>{rr(ctx,4,37,12,14,C.ep3);rr(ctx,48,37,12,14,C.ep3);rr(ctx,4,37,12,4,C.ep2);rr(ctx,48,37,12,4,C.ep2);rr(ctx,16,39,32,20,C.ep3);rr(ctx,20,41,24,16,C.ep);rr(ctx,22,5,20,4,C.ep);pp(ctx,15,1,C.goldb);pp(ctx,16,1,C.goldb);pp(ctx,11,20,C.goldb);pp(ctx,12,20,C.goldb);pp(ctx,37,20,C.goldb);pp(ctx,38,20,C.goldb);}},label:'LVL 5 · ARCHITECT'},
  {opts:{shirt:C.ep3,shirt2:C.ep,shirt3:'#886600',extra:ctx=>{rr(ctx,4,37,12,14,C.ep3);rr(ctx,48,37,12,14,C.ep3);rr(ctx,16,39,32,20,C.ep);rr(ctx,22,5,20,4,C.ep);pp(ctx,15,1,C.goldb);pp(ctx,16,1,C.goldb);}},label:'GOD OF CODE'},
];

// ── animation state (single source of truth) ──
let curSlide = 0;

// idle state
let idleLastTick = 0;
let idleFrame = 0;

// level-up state
let lvlActive = false;
let lvlFrame = 0;
let lvlLastTick = 0;

// arrow particles — each: {x, y, alpha}
let arrows = [];

function renderSprite(slideIdx) {
  curSlide = slideIdx;
  const cfg = CONFIGS[Math.min(slideIdx, CONFIGS.length - 1)];
  document.querySelectorAll('.sprite-label').forEach(el => el.textContent = cfg.label);
  drawFrame(0, false, false);
}

function drawArrows(ctx) {
  if (!arrows.length) return;
  ctx.save();
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  arrows.forEach(a => {
    ctx.globalAlpha = a.alpha;
    ctx.fillStyle = '#44ff88';
    ctx.fillText('▲', a.x, a.y);
  });
  ctx.globalAlpha = 1;
  ctx.restore();
}

function drawFrame(yOffset, blink, smile) {
  const cfg = CONFIGS[Math.min(curSlide, CONFIGS.length - 1)];
  document.querySelectorAll('canvas.main-sprite').forEach(c => {
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);
    if (yOffset !== 0) { ctx.save(); ctx.translate(0, yOffset); }
    drawCristian(ctx, { ...cfg.opts, blink, smile });
    if (yOffset !== 0) ctx.restore();
    drawArrows(ctx);
  });
}

function animLoop(now) {
  // tick arrows every frame regardless of mode
  arrows = arrows
    .map(a => ({ ...a, y: a.y - 0.6, alpha: a.alpha - 0.03 }))
    .filter(a => a.alpha > 0);

  if (lvlActive) {
    if (now - lvlLastTick >= 80) {
      lvlLastTick = now;
      lvlFrame++;
      const ph = lvlFrame % 16;
      const jy = ph < 8 ? -ph * 0.7 : (-(8 - (ph - 8)) * 0.7);
      const off = Math.max(-5, Math.min(0, Math.round(jy)));
      drawFrame(off, false, ph > 7);
      if (lvlFrame > 24) {
        lvlActive = false;
        lvlFrame = 0;
        idleFrame = 0;
        idleLastTick = now;
      }
    }
  } else {
    if (now - idleLastTick >= 380) {
      idleLastTick = now;
      idleFrame = (idleFrame + 1) % 10;
      const bob = idleFrame < 5 ? 0 : -1;
      const blink = idleFrame === 9;
      drawFrame(bob, blink, !blink);
    }
  }
  requestAnimationFrame(animLoop);
}

function playLevelUp() {
  lvlActive = true;
  lvlFrame = 0;
  lvlLastTick = 0;
  // spawn arrows at different x positions, staggered
  arrows = [
    { x: 16, y: 40, alpha: 1 },
    { x: 32, y: 44, alpha: 0.85 },
    { x: 48, y: 40, alpha: 1 },
    { x: 24, y: 48, alpha: 0.7 },
    { x: 40, y: 46, alpha: 0.9 },
  ];
}

window.drawCristian=drawCristian;
window.renderSprite=renderSprite;
window.animLoop=animLoop;
window.playLevelUp=playLevelUp;
