# 🎮 Del Aula al Mundo Real

## Presentación RPG · Cristian Ronda · 2026

🔗 **[Ver presentación en vivo](https://cristianronda.github.io/presentacion-epn/)**

## Cómo usar

1. Abre `index.html` en tu navegador (Chrome recomendado)
2. Conecta la laptop al proyector
3. Presiona F11 para pantalla completa
4. Navega con **← →** o los botones en pantalla

## Control remoto desde el teléfono 📱

La presentación incluye un sistema de control remoto que permite avanzar y retroceder slides desde el celular, sin necesidad de un servidor propio.

### Cómo funciona

Se usa **PeerJS** para establecer una conexión WebRTC directa entre el laptop y el teléfono. WebRTC es el mismo protocolo que usa Google Meet o WhatsApp Web para transmitir video — en este caso lo usamos solo para enviar comandos de texto (next/prev).

```mermaid
sequenceDiagram
    participant L as 💻 Laptop (index.html)
    participant S as ☁️ peerjs.com (señalización)
    participant T as 📱 Teléfono (remote.html)

    L->>S: Registro con ID "A3F9B2"
    S-->>L: ID confirmado
    Note over L: Pill muestra "📱 ID: A3F9B2"

    T->>S: Quiero conectar a "A3F9B2"
    S-->>T: Info de conexión del laptop
    S-->>L: Info de conexión del teléfono
    Note over S: Handshake WebRTC (ICE/STUN)<br/>peerjs.com solo facilita este paso

    T-->>L: Canal P2P establecido (DataChannel)
    Note over S: peerjs.com ya no interviene

    T->>L: {type:"auth", pin:"2815"}
    L-->>T: {type:"authOk", total:16, idx:0}
    Note over L: Pill cambia a "📱 CONECTADO"

    loop Durante la presentación
        T->>L: {type:"cmd", cmd:"next", pin:"2815"}
        L->>L: nextSlide()
        L-->>T: {type:"slideChanged", idx:3}
    end
```

El flujo es:
1. La presentación genera un ID corto aleatorio (ej. `A3F9B2`) y lo muestra en la barra inferior
2. El teléfono abre `remote.html`, escribe ese ID y el PIN
3. PeerJS usa `peerjs.com` como servidor de señalización para hacer el handshake inicial
4. Una vez conectados, la comunicación es **P2P directa** — peerjs.com ya no interviene
5. Desde el teléfono: tap izquierda = slide anterior, tap derecha = slide siguiente

### Por qué PeerJS y no WebSockets / Firebase

| Opción | Problema |
|--------|----------|
| WebSockets | Requiere servidor propio — incompatible con GitHub Pages |
| Firebase | Requiere cuenta y configuración, los comandos pasan por servidores de Google |
| BroadcastChannel | Solo funciona entre pestañas del mismo browser, no entre dispositivos |
| PeerJS | Serverless una vez conectado, funciona en cualquier red, sin cuenta |

Una vez establecida la conexión P2P, si `peerjs.com` cae la sesión sigue funcionando. Si el feature falla por cualquier razón, la presentación sigue navegable con teclado sin ningún cambio.

### Requisitos para usarlo en local

En local (Live Server, `file://`, IP local) el browser no permite conectar a `peerjs.com` desde HTTP. Se necesita correr un servidor PeerJS local:

```bash
npx peer --port 9000
```

Dejarlo corriendo en una terminal aparte mientras se presenta. En producción (GitHub Pages con HTTPS) no hace falta — PeerJS se conecta directo a `peerjs.com`.

### PIN

El PIN está hardcodeado en `js/remote-control.js`. Si querés cambiarlo, buscá esta línea al inicio del archivo:

```js
const EFFECTIVE_PIN = '2815';
```

### Estructura del control remoto

```
js/remote-control.js   ← Lógica compartida: modo laptop y modo teléfono
remote.html            ← UI del teléfono: entrada de ID + PIN + pad ← →
```

El mismo archivo `remote-control.js` detecta en qué contexto corre:
- Si `window.goToSlide` existe → está en `index.html` → modo laptop (host)
- Si `<body class="remote-page">` → está en `remote.html` → modo teléfono (controller)

---

## Easter Eggs 🥚

- **↑↑↓↓←→←→BA** → Konami Code secreto
- **Escribe "navidad"** → Sorpresa navideña
- **Click en 🐄** → La vaca canadiense
- **Click en 💸** → La factura de AWS
- **Click en el sprite** → Frases de Cristian

---

## Estructura del proyecto

```
presentacion-epn/
├── index.html              ← Presentación principal (abrir en laptop)
├── remote.html             ← Control remoto (abrir en teléfono)
├── css/styles.css
├── js/
│   ├── slides.js           ← Navegación y skill unlocks
│   ├── sprite.js           ← Pixel art animado
│   ├── hud.js              ← Barras XP/Inglés
│   ├── easter-eggs.js      ← Easter eggs
│   └── remote-control.js  ← Control remoto P2P
├── .github/workflows/
│   └── deploy.yml          ← Deploy automático a GitHub Pages
└── assets/
    ├── images/             ← Fotos y memes
    ├── logos/              ← Logos empresas SVG
    └── tech/               ← Logos tecnologías SVG
```

## Slides (15 en total)

0. Intro / Title Screen
1. CAP 1 · EPN + Foto grupo
2. Timeline RPG · trayectoria completa
3. Decisión · Shockoe vs Argentina
4. CAP 2 · Cliente canadiense + Vaca MOOO
5. CAP 3 · El millón de emails + Spongebob
6. CAP 4 · La suerte preparada
7. Consejo 1 · Pregunta siempre
8. Consejo 2 · El inglés es el cheat code
9. Consejo 3 · Consigue un contador
10. Consejo 4 · Sal del cuarto
11. Consejo 5 · La IA es tu compañera
12. Consejo 6 · Networking
13. Consejo 7 · Evalúa la oferta completa
14. Facepalm · Simpsons
15. Cierre épico · Tu foto en los Andes

---
Hecho con ❤️ y mucho café · Quito, Ecuador · 2026
