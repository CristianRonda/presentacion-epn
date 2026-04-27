// ─── EASTER EGGS ───

// ── utilidad: contenedor de efectos fixed ──
function fxLayer() {
  let el = document.getElementById('fx-layer');
  if (!el) {
    el = document.createElement('div');
    el.id = 'fx-layer';
    el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:200;overflow:hidden';
    document.body.appendChild(el);
  }
  return el;
}

// ── VACA que camina de derecha a izquierda ──
function eggVaca() {
  const layer = fxLayer();

  const wrap = document.createElement('div');
  wrap.style.cssText = `
    position:absolute;
    bottom:50px;
    right:-120px;
    display:flex;
    flex-direction:column;
    align-items:center;
    animation:vaca-walk 4s linear forwards;
  `;

  // burbuja de diálogo
  const bubble = document.createElement('div');
  bubble.textContent = 'MOO!';
  bubble.style.cssText = `
    background:#fff;
    border:2px solid #333;
    border-radius:8px;
    padding:4px 10px;
    font-family:'Press Start 2P',monospace;
    font-size:9px;
    color:#333;
    margin-bottom:4px;
    position:relative;
    white-space:nowrap;
    animation:bubble-pop 0.3s ease 0.8s both;
    opacity:0;
  `;
  // colita de burbuja
  const tail = document.createElement('div');
  tail.style.cssText = `
    width:0;height:0;
    border-left:6px solid transparent;
    border-right:6px solid transparent;
    border-top:8px solid #333;
    margin-left:20px;
    margin-top:-2px;
    animation:bubble-pop 0.3s ease 0.8s both;
    opacity:0;
  `;

  // vaca en emoji grande
  const cow = document.createElement('div');
  cow.textContent = '🐄';
  cow.style.cssText = `font-size:52px;line-height:1;`;

  wrap.appendChild(bubble);
  wrap.appendChild(tail);
  wrap.appendChild(cow);
  layer.appendChild(wrap);

  // keyframes dinámicos
  if (!document.getElementById('vaca-kf')) {
    const s = document.createElement('style');
    s.id = 'vaca-kf';
    s.textContent = `
      @keyframes vaca-walk {
        0%   { right:-120px; }
        100% { right:110%; }
      }
      @keyframes bubble-pop {
        0%   { opacity:0; transform:scale(0.5); }
        100% { opacity:1; transform:scale(1); }
      }
    `;
    document.head.appendChild(s);
  }

  setTimeout(() => wrap.remove(), 4200);
}

// ── LLUVIA DE EMAILS ──
function eggEmails() {
  const layer = fxLayer();
  const count = 28;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.textContent = '📧';
      const size = 18 + Math.random() * 22;
      const x = Math.random() * 100;
      const dur = 1.8 + Math.random() * 1.4;
      const rot = -30 + Math.random() * 60;
      el.style.cssText = `
        position:absolute;
        top:-60px;
        left:${x}%;
        font-size:${size}px;
        opacity:${0.6 + Math.random() * 0.4};
        animation:email-fall ${dur}s ease-in forwards;
        --rot:${rot}deg;
      `;
      layer.appendChild(el);
      setTimeout(() => el.remove(), dur * 1000 + 100);
    }, i * 80);
  }

  if (!document.getElementById('email-kf')) {
    const s = document.createElement('style');
    s.id = 'email-kf';
    s.textContent = `
      @keyframes email-fall {
        0%   { transform:translateY(0) rotate(0deg); opacity:1; }
        100% { transform:translateY(105vh) rotate(var(--rot)); opacity:0.2; }
      }
    `;
    document.head.appendChild(s);
  }
}

// ── KONAMI CODE ──
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;

document.addEventListener('keydown', e => {
  if (e.key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) { showKonami(); konamiIdx = 0; }
  } else { konamiIdx = 0; }

  if (e.key === 'n' || e.key === 'N') {
    navidad_buffer += e.key.toLowerCase();
    if (navidad_buffer.endsWith('navidad')) { toggleNavidad(); navidad_buffer = ''; }
    if (navidad_buffer.length > 10) navidad_buffer = navidad_buffer.slice(-10);
  }
});

let navidad_buffer = '';
let navidadOn = false;

function toggleNavidad() {
  navidadOn = !navidadOn;
  const hat = document.getElementById('navidad-hat');
  if (hat) hat.classList.toggle('show', navidadOn);
  if (navidadOn) {
    showEggPopup('🎄 ¡NAVIDAD ACTIVADA!\nCristian con gorro solo en su cuarto...\nRichmond: fiesta 🎉\nQuito: Teams + gorro 🎅');
    setTimeout(() => toggleNavidad(), 5000);
  }
}

function showKonami() {
  const overlay = document.getElementById('konami-overlay');
  if (overlay) overlay.classList.add('show');
}

function closeKonami() {
  const overlay = document.getElementById('konami-overlay');
  if (overlay) overlay.classList.remove('show');
}

// click en sprite — frases rotativas
const SPRITE_MSGS = [
  '"No era bug, era feature"',
  '"El inglés: mi cheat code"',
  '"$300... de aprendizaje"',
  '"Works on my machine"',
  '"El SRI me conoce bien"',
  '"Navidad en Teams 🎅"',
  '"GIZ > 10k registros ✓"',
  '"La suerte me encontró listo"',
];
let spriteClickIdx = 0;

function onSpriteClick() {
  showEggPopup('💬 CRISTIAN DICE:\n' + SPRITE_MSGS[spriteClickIdx % SPRITE_MSGS.length]);
  spriteClickIdx++;
}

function showEggPopup(msg) {
  const popup = document.getElementById('egg-popup');
  if (!popup) return;
  popup.innerHTML = msg.replace(/\n/g, '<br>');
  popup.classList.add('show');
  clearTimeout(window._eggTimer);
  window._eggTimer = setTimeout(() => popup.classList.remove('show'), 3500);
}

window.showEggPopup = showEggPopup;
window.eggVaca = eggVaca;
window.eggEmails = eggEmails;
window.onSpriteClick = onSpriteClick;
window.closeKonami = closeKonami;
