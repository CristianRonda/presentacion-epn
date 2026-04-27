/* ── REMOTE CONTROL — Host (laptop) + Phone (remote.html) ── */
(function () {
  const EFFECTIVE_PIN = '2815';

  const PEERJS_CDN = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';

  // En desarrollo local (http) usamos un servidor PeerJS local (npx peerjs --port 9000)
  // En producción (https / GitHub Pages) usamos peerjs.com
  function isLocal() {
    const h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || /^192\.168\./.test(h) || /^10\./.test(h);
  }

  function peerConfig() {
    if (isLocal()) {
      return { host: location.hostname, port: 9000, path: '/', secure: false, debug: 1 };
    }
    return { debug: 0 }; // peerjs.com por defecto
  }

  function loadPeerJS(cb) {
    if (window.Peer) return cb();
    const s = document.createElement('script');
    s.src = PEERJS_CDN;
    s.onload = cb;
    s.onerror = () => console.error('[Remote] No se pudo cargar PeerJS');
    document.head.appendChild(s);
  }

  /* ════════════════════════════════════
     MODO LAPTOP — startHost
  ════════════════════════════════════ */
  function startHost() {
    loadPeerJS(() => {
      const pill = document.getElementById('remote-pill');
      if (!pill) return;

      let activeConn = null;
      let failCount = 0;

      const shortId = Math.random().toString(36).slice(2, 8).toUpperCase();
      const peer = new Peer(shortId, peerConfig());

      peer.on('error', (e) => { console.error('[Remote host]', e); setPill('⚠ REMOTO ERROR', 'pill-error'); });

      peer.on('open', (id) => {
        setPill('📱 ID: ' + id, 'pill-ready');
        pill.title = id;
        pill.style.cursor = 'pointer';
        pill.onclick = () => { navigator.clipboard && navigator.clipboard.writeText(id); };
      });

      peer.on('connection', (conn) => {
        if (activeConn) { conn.close(); return; }
        activeConn = conn;
        failCount = 0;

        conn.on('close', () => {
          activeConn = null;
          unwrapGoToSlide();
          setPill('📱 ID: ' + (peer.id || ''), 'pill-ready');
        });

        conn.on('data', (data) => {
          if (!data || data.pin !== EFFECTIVE_PIN) {
            failCount++;
            if (failCount >= 5) conn.close();
            return;
          }
          failCount = 0;

          if (data.type === 'auth') {
            const total = document.querySelectorAll('.slide').length;
            conn.send({ type: 'authOk', total, idx: window._currentSlideIdx || 0 });
            setPill('📱 CONECTADO', 'pill-connected');
            wrapGoToSlide(conn);
            return;
          }

          if (data.type === 'cmd') {
            if (data.cmd === 'next' && window.nextSlide) window.nextSlide();
            else if (data.cmd === 'prev' && window.prevSlide) window.prevSlide();
            else if (data.cmd === 'goto' && window.goToSlide) window.goToSlide(data.idx);
          }
        });
      });
    });
  }

  /* Thin wrapper — sólo activo mientras hay conexión */
  let _wrappedGoToSlide = null;
  function wrapGoToSlide(conn) {
    if (_wrappedGoToSlide) return;
    const orig = window.goToSlide;
    _wrappedGoToSlide = orig;
    window.goToSlide = function (idx) {
      orig(idx);
      window._currentSlideIdx = idx;
      if (conn && conn.open) conn.send({ type: 'slideChanged', idx });
    };
  }
  function unwrapGoToSlide() {
    if (_wrappedGoToSlide) {
      window.goToSlide = _wrappedGoToSlide;
      _wrappedGoToSlide = null;
    }
  }

  function setPill(text, cls) {
    const p = document.getElementById('remote-pill');
    if (!p) return;
    p.textContent = text;
    p._state = cls || '';
    // solo actualiza visibilidad si ya estaba visible
    if (p.classList.contains('pill-visible')) {
      p.className = 'remote-pill pill-visible ' + (cls || '');
    } else {
      p.className = 'remote-pill ' + (cls || '');
    }
  }

  window.toggleRemotePill = function () {
    const p = document.getElementById('remote-pill');
    if (!p) return;
    const visible = p.classList.contains('pill-visible');
    p.className = 'remote-pill ' + (p._state || '') + (visible ? '' : ' pill-visible');
  };

  /* ════════════════════════════════════
     MODO TELÉFONO — startPhone
  ════════════════════════════════════ */
  function startPhone() {
    loadPeerJS(() => {
      let conn = null;
      let touchStartX = 0;

      const $ = (id) => document.getElementById(id);

      setState('pin');

      const inputId = $('input-id');
      const inputPin = $('input-pin');

      function updateConnect() {
        const btn = $('btn-connect');
        if (!btn) return;
        const idVal = (inputId && inputId.value.trim()) || '';
        const pinVal = (inputPin && inputPin.value.trim()) || '';
        btn.disabled = !(idVal.length === 6 && pinVal.length === 4);
      }

      if (inputId) inputId.addEventListener('input', () => { inputId.value = inputId.value.toUpperCase(); updateConnect(); });
      if (inputPin) inputPin.addEventListener('input', updateConnect);

      $('btn-connect') && $('btn-connect').addEventListener('click', connect);

      function connect() {
        const peerId = (inputId && inputId.value.trim().toUpperCase()) || '';
        const enteredPin = (inputPin && inputPin.value.trim()) || '';
        setState('connecting');
        const myPeer = new Peer(undefined, peerConfig());
        myPeer.on('error', () => setState('error'));
        myPeer.on('open', () => {
          conn = myPeer.connect(peerId);
          conn.on('error', () => setState('error'));
          conn.on('open', () => {
            conn.send({ type: 'auth', pin: enteredPin });
          });
          conn.on('data', (data) => {
            if (data.type === 'authOk') {
              updateCounter(data.idx, data.total);
              setState('pad');
            } else if (data.type === 'slideChanged') {
              updateCounter(data.idx, null);
            }
          });
          conn.on('close', () => setState('error'));
        });
      }

      let lastSent = 0;
      function send(cmd, idx) {
        const now = Date.now();
        if (now - lastSent < 400) return;
        lastSent = now;
        if (!conn || !conn.open) return;
        const enteredPin = (inputPin && inputPin.value.trim()) || '';
        vibrate();
        conn.send({ type: 'cmd', cmd, idx, pin: enteredPin });
      }

      function updateCounter(idx, total) {
        const el = $('slide-counter');
        if (!el) return;
        if (total !== null) el.dataset.total = total;
        el.textContent = (idx + 1) + ' / ' + (el.dataset.total || '?');
      }

      /* Pad touch — solo touch events, sin click para evitar doble disparo */
      const padLeft = $('pad-left');
      const padRight = $('pad-right');
      if (padLeft) {
        padLeft.addEventListener('touchstart', (e) => { e.preventDefault(); touchStartX = e.touches[0].clientX; }, { passive: false });
        padLeft.addEventListener('touchend', (e) => {
          e.preventDefault();
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) < 50) send('prev');
        }, { passive: false });
      }
      if (padRight) {
        padRight.addEventListener('touchstart', (e) => { e.preventDefault(); touchStartX = e.touches[0].clientX; }, { passive: false });
        padRight.addEventListener('touchend', (e) => {
          e.preventDefault();
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) < 50) send('next');
        }, { passive: false });
      }

      /* Swipe global en el pad */
      const padArea = $('pad-area');
      if (padArea) {
        padArea.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
        padArea.addEventListener('touchend', (e) => {
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (dx > 50) send('next');
          else if (dx < -50) send('prev');
        });
      }

      $('btn-retry') && $('btn-retry').addEventListener('click', () => {
        enteredPin = ''; peerId = '';
        renderId(); renderPin(); updateConnect();
        setState('pin');
      });

      function setState(s) {
        document.body.className = 'remote-page state-' + s;
      }

      function vibrate() {
        if (navigator.vibrate) navigator.vibrate(40);
      }
    });
  }

  /* ════════════════════════════════════
     INIT
  ════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.goToSlide === 'function') {
      startHost();
    } else if (document.body && document.body.classList.contains('remote-page')) {
      startPhone();
    }
  });
})();
