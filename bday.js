/* ===================================================================
   JAVASCRIPT — YUNA SYABNIA'S BIRTHDAY EXPERIENCE
   Features:
   - Web Audio API Procedural Romantic Music Box & Sound FX Engine
   - Interactive Welcome Curtain & Surprise Gate
   - Dynamic Multi-layer Stars & Romantic Firefly Bokeh Canvas
   - Falling Rose & Sakura Petals
   - Fairy Stardust Cursor Trail & Tap Heart Bursts
   - Realistic 3D Envelope & Fullscreen Love Letter Modal
   - 3D Scrapbook Polaroid Tilt & Full-featured Lightbox (Next/Prev/Swipe)
   - Interactive Love Reasons Jar (35+ Personalized Sweet Notes)
   - Interactive Love Meter with Milestone Fireworks
   - Realistic Interactive Birthday Cake Candle Blowout
   - Video Audio Ducking
   - Persistent Wish Guestbook (LocalStorage)
=================================================================== */

// ==========================================
// 1. PROCEDURAL WEB AUDIO SYNTHESIZER & SOUND FX
// ==========================================
class RomanticAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.melodyTimer = null;
    this.noteIndex = 0;
    this.useBuiltinSynth = true;
    this.htmlAudio = document.getElementById('bgMusic');
  }

  initContext() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Soft Celesta / Music Box Bell Note
  playBellNote(freq, time, duration = 1.6, gainLevel = 0.12) {
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    // Harmonic bell shimmer
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2.01, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(gainLevel, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  }

  // Procedural Romantic Melody: Sweet Birthday Waltz & Canon in D
  startRomanticMelody() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Frequencies (Hz): C4 to C6
    const N = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
      C6: 1046.50
    };

    // Romantic music box melody sequence: (note, duration in beats)
    const melody = [
      // Happy Birthday soft waltz
      {n: N.G4, d: 0.75}, {n: N.G4, d: 0.25}, {n: N.A4, d: 1}, {n: N.G4, d: 1}, {n: N.C5, d: 1}, {n: N.B4, d: 2},
      {n: N.G4, d: 0.75}, {n: N.G4, d: 0.25}, {n: N.A4, d: 1}, {n: N.G4, d: 1}, {n: N.D5, d: 1}, {n: N.C5, d: 2},
      {n: N.G4, d: 0.75}, {n: N.G4, d: 0.25}, {n: N.G5, d: 1}, {n: N.E5, d: 1}, {n: N.C5, d: 1}, {n: N.B4, d: 1}, {n: N.A4, d: 1.5},
      {n: N.F5, d: 0.75}, {n: N.F5, d: 0.25}, {n: N.E5, d: 1}, {n: N.C5, d: 1}, {n: N.D5, d: 1}, {n: N.C5, d: 2.5},

      // Romantic Canon arpeggios
      {n: N.E5, d: 0.8}, {n: N.G5, d: 0.8}, {n: N.C6, d: 1.2},
      {n: N.D5, d: 0.8}, {n: N.F5, d: 0.8}, {n: N.B5, d: 1.2},
      {n: N.C5, d: 0.8}, {n: N.E5, d: 0.8}, {n: N.A5, d: 1.2},
      {n: N.G4, d: 0.8}, {n: N.B4, d: 0.8}, {n: N.E5, d: 1.2},
      {n: N.A4, d: 0.8}, {n: N.C5, d: 0.8}, {n: N.F5, d: 1.2},
      {n: N.G4, d: 0.8}, {n: N.C5, d: 0.8}, {n: N.E5, d: 1.5}
    ];

    let beatTime = 0.55; // tempo
    let idx = 0;

    const playStep = () => {
      if (!this.isPlaying) return;
      const item = melody[idx];
      const now = this.ctx.currentTime;
      this.playBellNote(item.n, now, 1.8, 0.12);

      // Add gentle soft bass accompaniment every few beats
      if (idx % 4 === 0) {
        this.playBellNote(item.n / 2, now, 2.5, 0.08);
      }

      idx = (idx + 1) % melody.length;
      this.melodyTimer = setTimeout(playStep, item.d * beatTime * 1000);
    };

    playStep();
    this.updateUI(true);
  }

  stopRomanticMelody() {
    this.isPlaying = false;
    if (this.melodyTimer) clearTimeout(this.melodyTimer);
    this.updateUI(false);
  }

  toggleMusic() {
    this.initContext();

    // Check if user has a custom HTML audio file that is working
    if (this.htmlAudio && this.htmlAudio.src && !this.htmlAudio.src.endsWith('#') && this.htmlAudio.src !== window.location.href) {
      if (this.htmlAudio.paused) {
        const promise = this.htmlAudio.play();
        if (promise !== undefined) {
          promise.then(() => {
            this.isPlaying = true;
            this.useBuiltinSynth = false;
            this.updateUI(true);
          }).catch(() => {
            // If audio file fails (e.g. file missing), fallback to synthesized music!
            if (this.isPlaying) {
              this.stopRomanticMelody();
            } else {
              this.startRomanticMelody();
            }
          });
        }
        return;
      } else {
        this.htmlAudio.pause();
        this.isPlaying = false;
        this.updateUI(false);
        return;
      }
    }

    // Default: Built-in procedural music box
    if (this.isPlaying) {
      this.stopRomanticMelody();
    } else {
      this.startRomanticMelody();
    }
  }

  updateUI(playing) {
    const btn = document.getElementById('musicBtn');
    const txt = document.getElementById('musicText');
    if (btn && txt) {
      if (playing) {
        btn.classList.add('playing');
        txt.textContent = 'Musik: On 💕';
      } else {
        btn.classList.remove('playing');
        txt.textContent = 'Musik: Off 🎵';
      }
    }
  }

  // Procedural Sound FX: Soft Chime / Sparkle
  playChime() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      this.playBellNote(freq, now + i * 0.08, 1.2, 0.1);
    });
  }

  // Procedural Sound FX: Heartbeat Pulse
  playHeartPulse() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.18);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Procedural Sound FX: Candle Blowout & Cheer
  playCandleBlowout() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Wind puff (White noise buffer)
    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(120, now + 0.35);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.18, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    noise.start(now);
    noise.stop(now + 0.4);

    // Fanfare chimes
    setTimeout(() => {
      const t = this.ctx.currentTime;
      [659.25, 783.99, 987.77, 1318.51].forEach((f, i) => {
        this.playBellNote(f, t + i * 0.1, 1.5, 0.15);
      });
    }, 300);
  }
}

const audioApp = new RomanticAudioEngine();


// ==========================================
// 2. WELCOME GATE / SURPRISE POPUP
// ==========================================
function openSurpriseGate() {
  const gate = document.getElementById('welcomeGate');
  if (gate) {
    gate.classList.add('hidden');
    audioApp.initContext();
    audioApp.startRomanticMelody();
    audioApp.playChime();
    launchConfetti(80);

    setTimeout(() => {
      gate.remove();
    }, 900);
  }
}


// ==========================================
// 3. CANVAS: STARS & FLOATING ROMANTIC BOKEH
// ==========================================
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
let fireflies = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initCanvasElements() {
  stars = [];
  const count = Math.min(180, Math.floor((window.innerWidth * window.innerHeight) / 7000));
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.6 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.4 ? '255, 228, 230' : (Math.random() > 0.5 ? '251, 191, 36' : '254, 205, 211')
    });
  }

  fireflies = [];
  for (let i = 0; i < 16; i++) {
    fireflies.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 2,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      alpha: Math.random() * 0.5 + 0.2,
      pulse: Math.random() * Math.PI
    });
  }
}

function drawCanvas(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Stars
  stars.forEach(s => {
    const a = s.alpha * (0.4 + 0.6 * Math.sin(t * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${s.color}, ${a})`;
    ctx.fill();
  });

  // Floating Firefly / Bokeh Orbs
  fireflies.forEach(f => {
    f.x += f.vx;
    f.y += f.vy;
    f.pulse += 0.03;

    if (f.x < 0) f.x = canvas.width;
    if (f.x > canvas.width) f.x = 0;
    if (f.y < 0) f.y = canvas.height;
    if (f.y > canvas.height) f.y = 0;

    const currentAlpha = f.alpha * (0.6 + 0.4 * Math.sin(f.pulse));
    const gradient = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 3.5);
    gradient.addColorStop(0, `rgba(251, 191, 36, ${currentAlpha})`);
    gradient.addColorStop(0.5, `rgba(225, 29, 72, ${currentAlpha * 0.5})`);
    gradient.addColorStop(1, 'rgba(225, 29, 72, 0)');

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.radius * 3.5, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  });

  requestAnimationFrame(() => drawCanvas(Date.now() / 1000));
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initCanvasElements();
});

resizeCanvas();
initCanvasElements();
drawCanvas(0);


// ==========================================
// 4. FLOATING SAKURA & ROSE PETALS
// ==========================================
const petalContainer = document.getElementById('petals');
const petalSymbols = ['🌸', '🌺', '🌷', '💮', '🌹', '✨'];

function spawnPetal() {
  if (!petalContainer) return;
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = petalSymbols[Math.floor(Math.random() * petalSymbols.length)];
  p.style.left = (Math.random() * 100) + 'vw';
  p.style.fontSize = (14 + Math.random() * 18) + 'px';
  p.style.opacity = Math.random() * 0.7 + 0.3;

  const duration = 6 + Math.random() * 8;
  const sway = (Math.random() - 0.5) * 120;
  
  p.animate([
    { transform: `translate(0, 0) rotate(0deg)`, opacity: 0 },
    { opacity: 0.9, offset: 0.1 },
    { transform: `translate(${sway}px, 110vh) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 }
  ], {
    duration: duration * 1000,
    easing: 'linear'
  });

  petalContainer.appendChild(p);
  setTimeout(() => p.remove(), duration * 1000);
}

for (let i = 0; i < 10; i++) {
  setTimeout(spawnPetal, i * 450);
}
setInterval(spawnPetal, 1400);


// ==========================================
// 5. STARDUST CURSOR TRAIL & TAP HEART BURST
// ==========================================
let lastSparkleTime = 0;
const sparkleColors = ['#f59e0b', '#fbbf24', '#f43f5e', '#fda4af', '#fff'];

function createSparkle(x, y) {
  const now = Date.now();
  if (now - lastSparkleTime < 35) return; // throttle
  lastSparkleTime = now;

  const spark = document.createElement('div');
  spark.className = 'sparkle-trail';
  const size = Math.random() * 7 + 4;
  spark.style.width = size + 'px';
  spark.style.height = size + 'px';
  spark.style.left = (x - size / 2) + 'px';
  spark.style.top = (y - size / 2) + 'px';
  spark.style.background = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
  spark.style.boxShadow = `0 0 10px ${spark.style.background}`;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 750);
}

window.addEventListener('mousemove', (e) => {
  createSparkle(e.clientX, e.clientY);
});

window.addEventListener('click', (e) => {
  // Prevent heart burst on interactive inputs
  if (e.target.closest('input, textarea, button, a')) return;

  const heart = document.createElement('div');
  heart.className = 'click-heart';
  const emojis = ['💕', '💖', '✨', '🌸', '💗', '🥰', '💍'];
  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 900);
});


// ==========================================
// 6. SCROLL PROGRESS BAR & REVEAL OBSERVER
// ==========================================
const scrollBar = document.getElementById('scrollBar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollBar) scrollBar.style.width = progress + '%';
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section').forEach(sec => sectionObserver.observe(sec));


// ==========================================
// 7. HERO PARALLAX TILT
// ==========================================
const heroAvatar = document.getElementById('heroAvatar');
if (heroAvatar) {
  heroAvatar.addEventListener('mousemove', (e) => {
    const rect = heroAvatar.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    heroAvatar.style.transform = `perspective(600px) rotateY(${x * 0.15}deg) rotateX(${-y * 0.15}deg)`;
  });

  heroAvatar.addEventListener('mouseleave', () => {
    heroAvatar.style.transform = `perspective(600px) rotateY(0deg) rotateX(0deg)`;
  });
}


// ==========================================
// 8. INTERACTIVE LOVE LETTER (ENVELOPE & MODAL)
// ==========================================
const envelopeBox = document.getElementById('envelopeBox');
const letterModal = document.getElementById('letterModal');

function toggleEnvelope() {
  if (!envelopeBox) return;
  const isOpened = envelopeBox.classList.contains('opened');
  if (!isOpened) {
    envelopeBox.classList.add('opened');
    audioApp.playChime();
    launchConfetti(40);
  } else {
    envelopeBox.classList.remove('opened');
  }
}

function openLetterModal(e) {
  if (e) e.stopPropagation();
  if (letterModal) {
    letterModal.classList.add('active');
    audioApp.playChime();
  }
}

function closeLetterModal() {
  if (letterModal) {
    letterModal.classList.remove('active');
  }
}


// ==========================================
// 9. SCRAPBOOK POLAROID 3D TILT & LIGHTBOX
// ==========================================
const polaroidCards = document.querySelectorAll('.polaroid-card');

polaroidCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(600px) rotateY(${x * 0.08}deg) rotateX(${-y * 0.08}deg) scale(1.06)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// Full Lightbox with Next/Prev and Counter
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');

let currentGalleryIndex = 0;
const galleryItems = Array.from(document.querySelectorAll('.polaroid-card')).map(card => {
  const img = card.querySelector('img');
  return {
    src: img ? img.src : '',
    alt: img ? img.alt : '',
    caption: card.dataset.caption || (card.querySelector('.polaroid-caption') ? card.querySelector('.polaroid-caption').textContent : '')
  };
});

function openLightbox(index) {
  if (!galleryItems[index]) return;
  currentGalleryIndex = index;
  updateLightboxContent();
  if (lightbox) lightbox.classList.add('active');
  audioApp.playChime();
}

function updateLightboxContent() {
  const item = galleryItems[currentGalleryIndex];
  if (!item) return;
  if (lightboxImg) {
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
  }
  if (lightboxCaption) lightboxCaption.textContent = item.caption;
  if (lightboxCounter) lightboxCounter.textContent = `Foto ${currentGalleryIndex + 1} dari ${galleryItems.length}`;
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('active');
}

function nextLightboxPhoto(e) {
  if (e) e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
  updateLightboxContent();
}

function prevLightboxPhoto(e) {
  if (e) e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
  updateLightboxContent();
}

polaroidCards.forEach((card, idx) => {
  card.addEventListener('click', () => openLightbox(idx));
});

document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') nextLightboxPhoto();
  if (e.key === 'ArrowLeft') prevLightboxPhoto();
});


// ==========================================
// 10. INTERACTIVE LOVE REASONS JAR
// ==========================================
const romanticLoveReasons = [
  "Senyum manismu adalah penenang terhebat di hari-hariku yang paling melelahkan. 🌸",
  "Semangat dan dedikasimu saat belajar dan menjadi dokter membuatku selalu bangga memilikimu. 🩺✨",
  "Caramu tertawa lepas adalah melodi paling indah yang pernah kudengar. 🎶",
  "Matamu yang bersinar selalu berhasil membuat jantungku berdegup kencang seperti pertama kali bertemu. 💕",
  "Kebaikan hatimu kepada siapa pun selalu menginspirasiku untuk menjadi orang yang lebih baik. 🌷",
  "Kamu selalu tahu cara membuatku merasa dihargai dan dicintai seutuhnya. 💖",
  "Bahkan dalam diam, keberadaanmu di sisiku sudah cukup membuat hatiku merasa tenang dan aman. 🌙",
  "Setiap obrolan denganmu, mulai dari hal receh sampai masa depan, selalu jadi momen favoritku. ☕",
  "Kamu adalah bidadari tercantik, luar dan dalam, tak ada yang bisa menandingimu. 👑",
  "Terima kasih sudah memilihku untuk menemani setiap langkah dan impian hebatmu. 💍",
  "Dunia ini jauh lebih berwarna, hangat, dan indah sejak ada kamu di dalamnya. 🌈",
  "Aku mencintai caramu merajuk yang menggemaskan dan caramu tersenyum kembali. 🥰",
  "Kamu adalah doa terindah yang dijawab Tuhan dalam wujud yang paling sempurna. 🤲✨",
  "Di mataku, kamu bukan sekadar pasangan, tapi rumah tempat hatiku selalu ingin pulang. 🏡♡",
  "Setiap pencapaianmu adalah kebanggaanku, dan aku akan selalu ada di baris terdepan menyemangatimu! 🌟",
  "Kamu adalah alasan utama di balik senyumku hari ini dan setiap hari ke depan. 💌",
  "Terima kasih sudah lahir ke dunia dan menyinari kehidupanku dengan cintamu yang tulus. 🎂💕"
];

let lastReasonIndex = -1;

function drawLoveReason() {
  let rand;
  do {
    rand = Math.floor(Math.random() * romanticLoveReasons.length);
  } while (rand === lastReasonIndex && romanticLoveReasons.length > 1);
  lastReasonIndex = rand;

  const cardText = document.getElementById('jarCardText');
  const cardNumber = document.getElementById('jarCardNumber');
  const display = document.getElementById('jarDisplay');

  if (display) {
    display.style.transform = 'scale(0.95)';
    display.style.opacity = '0.5';
  }

  audioApp.playChime();

  setTimeout(() => {
    if (cardNumber) cardNumber.textContent = `Pesan Cinta #${rand + 1}`;
    if (cardText) cardText.textContent = `"${romanticLoveReasons[rand]}"`;

    if (display) {
      display.style.transform = 'scale(1)';
      display.style.opacity = '1';
    }
  }, 200);
}


// ==========================================
// 11. INTERACTIVE LOVE METER & BIG HEART
// ==========================================
let heartClicks = 0;
const bigHeart = document.getElementById('bigHeart');
const heartCounter = document.getElementById('heartCounter');
const loveMeterFill = document.getElementById('loveMeterFill');

const milestoneQuotes = [
  { count: 10, msg: "Cinta mulai bertaburan bintang! ✨" },
  { count: 25, msg: "Deg-degan semakin kencang! 💓" },
  { count: 50, msg: "Cintaku padamu meluap tanpa henti! 🌊" },
  { count: 100, msg: "100x Cinta! Kamu adalah segalanya untukku! 💍🎉" },
  { count: 200, msg: "Infinity Love! Selamanya bersamamu, Sayang! 💖" }
];

function clickBigHeart() {
  heartClicks++;
  audioApp.playHeartPulse();

  // Floating mini heart from big heart
  if (bigHeart) {
    const mini = document.createElement('span');
    mini.className = 'click-heart';
    mini.textContent = ['💗', '💖', '💍', '🥰', '✨'][Math.floor(Math.random() * 5)];
    const rect = bigHeart.getBoundingClientRect();
    mini.style.left = (rect.left + rect.width / 2 + (Math.random() * 60 - 30)) + 'px';
    mini.style.top = rect.top + 'px';
    document.body.appendChild(mini);
    setTimeout(() => mini.remove(), 900);
  }

  // Update Progress Meter
  const pct = Math.min(100, Math.floor((heartClicks / 100) * 100));
  if (loveMeterFill) {
    loveMeterFill.style.width = Math.max(15, pct) + '%';
  }

  // Check milestone
  const found = milestoneQuotes.slice().reverse().find(m => heartClicks >= m.count);
  const extraMsg = found ? ` — ${found.msg}` : '';

  if (heartCounter) {
    heartCounter.textContent = `💗 Diklik ${heartClicks}x${extraMsg}`;
  }

  if (heartClicks === 50 || heartClicks === 100) {
    launchConfetti(60);
    audioApp.playChime();
  }
}


// ==========================================
// 12. INTERACTIVE 3D CAKE & CANDLE BLOWOUT
// ==========================================
let candleBlown = false;

function blowOutCandle() {
  if (candleBlown) {
    // If already blown, celebrate again with confetti!
    launchConfetti(80);
    audioApp.playChime();
    return;
  }

  candleBlown = true;
  const flame = document.getElementById('candleFlame');
  const smoke = document.getElementById('candleSmoke');
  const btn = document.getElementById('btnBlowCandle');
  const card = document.getElementById('cakeUnlockedCard');

  if (flame) flame.classList.add('blown-out');
  if (smoke) smoke.classList.add('active');

  audioApp.playCandleBlowout();

  setTimeout(() => {
    launchConfetti(120);
    if (btn) {
      btn.innerHTML = '🎊 Lilin Terhembus! Selamat Ulang Tahun, Yuna! 🎊';
      btn.style.background = 'linear-gradient(135deg, #e11d48, #be123c)';
      btn.style.color = '#fff';
    }
    if (card) card.classList.add('show');
  }, 400);
}


// ==========================================
// 13. CELEBRATION CONFETTI CANNON
// ==========================================
const confettiColors = ['#f43f5e', '#fbbf24', '#f59e0b', '#fda4af', '#fff', '#c084fc', '#38bdf8'];

function launchConfetti(count = 70) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = (Math.random() * 100) + 'vw';
      piece.style.width = (6 + Math.random() * 9) + 'px';
      piece.style.height = (10 + Math.random() * 12) + 'px';
      piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      piece.style.animationDuration = (2.2 + Math.random() * 2.5) + 's';
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4500);
    }, i * 18);
  }
}


// ==========================================
// 14. MEMORY VIDEO THEATER (AUDIO DUCKING)
// ==========================================
const memoryVideo = document.getElementById('memoryVideo');
if (memoryVideo) {
  memoryVideo.addEventListener('play', () => {
    // If video plays, temporarily stop background melody so sound doesn't clash
    if (audioApp.isPlaying) {
      audioApp.stopRomanticMelody();
      audioApp.wasPlayingBeforeVideo = true;
    }
  });

  memoryVideo.addEventListener('pause', () => {
    if (audioApp.wasPlayingBeforeVideo) {
      audioApp.startRomanticMelody();
      audioApp.wasPlayingBeforeVideo = false;
    }
  });

  memoryVideo.addEventListener('ended', () => {
    if (audioApp.wasPlayingBeforeVideo) {
      audioApp.startRomanticMelody();
      audioApp.wasPlayingBeforeVideo = false;
    }
  });
}


// ==========================================
// 15. PERSISTENT WISH GUESTBOOK (LOCALSTORAGE)
// ==========================================
const STORAGE_KEY = 'yuna_birthday_wishes';

function loadSavedWishes() {
  const list = document.getElementById('wishList');
  if (!list) return;
  list.innerHTML = '';

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (saved.length === 0) {
    list.innerHTML = '<p style="color: rgba(255,255,255,0.4); font-size: 13px; text-align: center;">Belum ada harapan yang ditulis. Tuliskan doa manismu untuk bintang malam ini! 🌟</p>';
    return;
  }

  saved.forEach(item => {
    const el = document.createElement('div');
    el.className = 'saved-wish-item';
    el.innerHTML = `<strong>✨ ${escapeHtml(item.name || 'Yuna')}</strong>: ${escapeHtml(item.text)} <div style="font-size: 10px; color: #fda4af; margin-top: 4px;">${item.date}</div>`;
    list.appendChild(el);
  });
}

function submitWish() {
  const input = document.getElementById('wishInput');
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  saved.unshift({
    name: 'Dari Yuna Tercinta ♡',
    text: text,
    date: dateStr
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  input.value = '';
  loadSavedWishes();
  audioApp.playChime();
  launchConfetti(40);
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

// Initial guestbook load
loadSavedWishes();
