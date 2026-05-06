/* ════════════════════════════════════════
   HERO VIDEO SLIDER ENGINE
════════════════════════════════════════ */
const SLIDE_DURATION = 5800;
const TITLES = [
  { l1:'Investing in a',   l2:'Stronger',    l3:'Tomorrow'   },
  { l1:'Powering the',     l2:'Future',      l3:'Together'   },
  { l1:'Building a',       l2:'Sustainable', l3:'Economy'    },
  { l1:'Leading the',      l2:'Digital',     l3:'Revolution' },
];

let heroIdx   = 0;
let heroTimer = null;
let progTimer = null;
let progVal   = 0;

const slides   = document.querySelectorAll('.hslide');
const pills    = document.querySelectorAll('.slide-pill');
const spf      = document.getElementById('spf');
const slideNum = document.getElementById('slide-cur');

function heroGoTo(i) {
  slides[heroIdx].classList.remove('active');
  pills[heroIdx].classList.remove('on');
  heroIdx = (i + slides.length) % slides.length;
  slides[heroIdx].classList.add('active');
  pills[heroIdx].classList.add('on');
  // Play video on new slide
  const vid = slides[heroIdx].querySelector('.hslide-video');
  if (vid && vid.src) { vid.currentTime = 0; vid.play().catch(()=>{}); }
  slideNum.textContent = String(heroIdx + 1).padStart(2,'0');
  scGo(heroIdx);
  changeTitles(heroIdx);
  resetProgressBar();
}

function heroNext() { heroGoTo(heroIdx + 1); }

function resetProgressBar() {
  clearInterval(progTimer);
  progVal = 0; spf.style.width = '0%';
  progTimer = setInterval(() => {
    progVal += 100 / (SLIDE_DURATION / 80);
    spf.style.width = Math.min(progVal, 100) + '%';
    if (progVal >= 100) clearInterval(progTimer);
  }, 80);
}

heroTimer = setInterval(heroNext, SLIDE_DURATION);
resetProgressBar();

pills.forEach((p, i) => p.addEventListener('click', () => {
  clearInterval(heroTimer);
  heroGoTo(i);
  heroTimer = setInterval(heroNext, SLIDE_DURATION);
}));

/* ── Animated title change per slide ── */
function changeTitles(idx) {
  const d  = TITLES[idx];
  const l1 = document.getElementById('hl1');
  const l2 = document.getElementById('hl2');
  const l3 = document.getElementById('hl3');
  const cw = document.getElementById('cycle-word');
  // Fade out
  [l1, l2, l3].forEach(el => { el.style.transition = 'opacity .35s ease, transform .35s ease'; el.style.opacity = '0'; el.style.transform = 'translateY(18px)'; });
  setTimeout(() => {
    l1.textContent = d.l1;
    l2.innerHTML   = `<em id="cycle-word" class="underline-in">${d.l2}</em>`;
    l3.textContent = d.l3;
    [l1, l2, l3].forEach((el, i) => setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, i * 80));
  }, 370);
}

/* ════════════════════════════════════════
   PROJECT SHOWCASE SLIDER (right panel)
════════════════════════════════════════ */
let scI = 0;
function scGo(i) {
  scI = i;
  document.getElementById('sc-track').style.transform = `translateX(-${i * 100}%)`;
  document.querySelectorAll('.sc-dot').forEach((d, j) => d.classList.toggle('on', j === i));
}
function scNext() { scGo((scI + 1) % 4); }
function scPrev() { scGo((scI - 1 + 4) % 4); }

/* ════════════════════════════════════════
   VIDEO MODAL
════════════════════════════════════════ */
function openVid() { document.getElementById('vmodal').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeVid() { document.getElementById('vmodal').classList.remove('open'); document.body.style.overflow = ''; }

/* ════════════════════════════════════════
   GALLERY LIGHTBOX
════════════════════════════════════════ */
const GALLERY = [
  {bg:'linear-gradient(145deg,#0c2034,#1e3d58)', ico:'🏗️', tag:'Real Estate',    name:'Doma Skytower Construction'},
  {bg:'linear-gradient(145deg,#1a0e06,#4a2f12)', ico:'⚡',  tag:'Clean Energy',   name:'SolarGrid Panel Field'},
  {bg:'linear-gradient(145deg,#061310,#1a3d29)', ico:'🌿',  tag:'Logistics',      name:'EcoHub Site Works'},
  {bg:'linear-gradient(145deg,#1a0830,#2e1d50)', ico:'🏙️', tag:'Real Estate',    name:'Doma Residences Sylhet'},
  {bg:'linear-gradient(145deg,#0c1620,#1e3040)', ico:'🌊',  tag:'Energy',         name:"CoastalWind — Cox's Bazar"},
  {bg:'linear-gradient(145deg,#0d1505,#1a2e0a)', ico:'🏭',  tag:'Infrastructure', name:'Chittagong Industrial Zone'},
  {bg:'linear-gradient(145deg,#0c0c1e,#1a1a40)', ico:'💻',  tag:'Technology',     name:'FinEdge Headquarters'},
  {bg:'linear-gradient(145deg,#14080a,#3a1520)', ico:'🏥',  tag:'Healthcare',     name:'Doma Medical Centre'},
];
let lbI = 0;
function openLb(i)  { lbI=i; renderLb(); document.getElementById('lb').classList.add('open'); document.body.style.overflow='hidden'; }
function closeLb()  { document.getElementById('lb').classList.remove('open'); document.body.style.overflow=''; }
function shiftLb(d) { lbI=(lbI+d+GALLERY.length)%GALLERY.length; renderLb(); }
function renderLb() {
  const g  = GALLERY[lbI];
  const el = document.getElementById('lb-img');
  el.style.background = g.bg; el.textContent = g.ico;
  document.getElementById('lb-cap').textContent = `${g.tag} — ${g.name} (${lbI+1}/${GALLERY.length})`;
}
document.addEventListener('keydown', e => {
  if (e.key==='Escape')      { closeVid(); closeLb(); }
  if (e.key==='ArrowLeft')   shiftLb(-1);
  if (e.key==='ArrowRight')  shiftLb(1);
});

/* ════════════════════════════════════════
   PARTICLE CANVAS — mouse-interactive
════════════════════════════════════════ */
(function(){
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);

  const pts = Array.from({length: 65}, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    r:  Math.random() * 1.6 + 0.25,
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.38,
    o:  Math.random() * 0.44 + 0.08,
    gold: Math.random() > 0.62,
  }));

  let mx = -9999, my = -9999;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      // Mouse repulsion
      const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
      if (d < 110) { p.vx += (dx/d) * 0.05; p.vy += (dy/d) * 0.05; }
      // Speed cap
      const sp = Math.hypot(p.vx, p.vy);
      if (sp > 0.85) { p.vx *= 0.85/sp; p.vy *= 0.85/sp; }
      // Move & wrap
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      // Draw dot
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.gold ? `rgba(188,132,43,${p.o})` : `rgba(255,255,255,${p.o*.38})`;
      ctx.fill();
    });
    // Connecting lines
    for (let i=0; i<pts.length; i++) {
      for (let j=i+1; j<pts.length; j++) {
        const d = Math.hypot(pts[i].x-pts[j].x, pts[i].y-pts[j].y);
        if (d < 115) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(188,132,43,${0.09*(1-d/115)})`; ctx.lineWidth = 0.55; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ════════════════════════════════════════
   HERO STAT BAR COUNTER (separate from
   main counter-section, fires on load)
════════════════════════════════════════ */
window.addEventListener('load', () => {
  document.querySelectorAll('.hstat-n.counter-num[data-target]').forEach(el => {
    const target = +el.dataset.target, suffix = el.dataset.suffix||'', prefix = el.dataset.prefix||'';
    const start = performance.now();
    const update = ts => {
      const pct = Math.min((ts-start)/2000, 1), ease = 1-Math.pow(1-pct,3);
      el.textContent = prefix + Math.round(ease*target) + suffix;
      if (pct < 1) requestAnimationFrame(update);
    };
    setTimeout(() => requestAnimationFrame(update), 900);
  });
});