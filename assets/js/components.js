/* ================================================================
   DOMA HOLDING — components.js v3
   Navbar · Footer · Scroll Animations · Counters · Progress Bars
================================================================ */

const NAV_HTML = `
<nav class="navbar" id="main-nav">
  <a href="index.html" class="nav-logo">
    <div class="nav-logo-mark">DH</div>
    <div class="nav-logo-text">
      <div class="name">DOMA</div>
      <div class="sub">Holding Group</div>
    </div>
  </a>
  <div class="nav-links">
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="projects.html">Projects</a>
    <a href="project-status.html">Status</a>
    <a href="services.html">Services</a>
    <a href="blog.html">Blog</a>
    <a href="contact.html">Contact</a>
  </div>
  <div class="nav-cta">
    <a href="contact.html" class="btn btn-outline btn-sm">Invest With Us</a>
    <a href="contact.html" class="btn btn-gold btn-sm">Get In Touch</a>
  </div>
  <button class="nav-toggle" id="nav-toggle" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-nav" id="mobile-nav">
  <button id="mobile-close" style="position:absolute;top:22px;right:22px;font-size:28px;color:#fff;background:none;border:none;cursor:pointer;">&times;</button>
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="projects.html">Projects</a>
  <a href="project-status.html">Status</a>
  <a href="services.html">Services</a>
  <a href="blog.html">Blog</a>
  <a href="contact.html">Contact</a>
  <a href="contact.html" class="btn btn-gold" style="margin-top:12px;">Get In Touch</a>
</div>`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo">
          <div class="nav-logo-mark">DH</div>
          <div class="nav-logo-text"><div class="name">DOMA</div><div class="sub">Holding Group</div></div>
        </a>
        <p>A diversified holding group with strategic investments across real estate, energy, technology, and infrastructure — building tomorrow's economy today.</p>
        <div class="footer-socials">
          <a href="#" class="social-btn"><i class="bi bi-linkedin"></i></a>
          <a href="#" class="social-btn"><i class="bi bi-twitter-x"></i></a>
          <a href="#" class="social-btn"><i class="bi bi-facebook"></i></a>
          <a href="#" class="social-btn"><i class="bi bi-instagram"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h5>Company</h5>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="about.html#leadership">Leadership</a></li>
          <li><a href="about.html#timeline">Our Journey</a></li>
          <li><a href="about.html#awards">Awards</a></li>
          <li><a href="blog.html">News &amp; Blog</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Ventures</h5>
        <ul>
          <li><a href="projects.html">All Projects</a></li>
          <li><a href="project-status.html">Project Status</a></li>
          <li><a href="services.html">Our Services</a></li>
          <li><a href="projects.html">Real Estate</a></li>
          <li><a href="projects.html">Clean Energy</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Contact</h5>
        <div class="footer-contact-item">
          <i class="bi bi-geo-alt-fill"></i>
          <span>Level 12, Doma Tower<br>Gulshan 2, Dhaka 1212<br>Bangladesh</span>
        </div>
        <div class="footer-contact-item">
          <i class="bi bi-telephone-fill"></i>
          <span>+880 2 9876543</span>
        </div>
        <div class="footer-contact-item">
          <i class="bi bi-envelope-fill"></i>
          <span>info@domaholding.com</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2025 <span>DOMA Holding Group</span>. All rights reserved.</p>
      <p>Designed with <span>♦</span> for Growth &amp; Trust</p>
    </div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {

  /* ── Inject Navbar & Footer ── */
  const navEl  = document.getElementById('navbar-placeholder');
  const footEl = document.getElementById('footer-placeholder');
  if (navEl)  navEl.innerHTML  = NAV_HTML;
  if (footEl) footEl.innerHTML = FOOTER_HTML;

  /* ── Active nav link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  /* ── Navbar scroll effect ── */
  const nav = document.getElementById('main-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile nav ── */
  const toggle    = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const closeBtn  = document.getElementById('mobile-close');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    const closeMenu = () => { mobileNav.classList.remove('open'); document.body.style.overflow = ''; };
    closeBtn?.addEventListener('click', closeMenu);
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ── Scroll-reveal: [data-anim] system ── */
  const animEls = document.querySelectorAll('[data-anim]');
  if (animEls.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('anim-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    animEls.forEach(el => io.observe(el));
  }

  /* ── Legacy .reveal support ── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const rio = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 70);
          rio.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => rio.observe(el));
  }

  /* ── Counter Animation ── */
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix  || '';
    const prefix   = el.dataset.prefix  || '';
    const duration = 1900;
    const start    = performance.now();
    const update = ts => {
      const pct  = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      el.textContent = prefix + Math.round(ease * target) + suffix;
      if (pct < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); counterIO.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.counter-num[data-target]').forEach(c => counterIO.observe(c));

  /* ── Progress Bar Animation ── */
  const fillIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        fillIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.progress-fill[data-width]').forEach(f => {
    f.style.width = '0'; fillIO.observe(f);
  });

  /* ── Section label lines (animate ::before width) ── */
  const labelIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--w', '32px'); labelIO.unobserve(e.target); } });
  }, { threshold: 0.5 });
  document.querySelectorAll('.section-label').forEach(el => labelIO.observe(el));

  /* ── Legacy filter buttons ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const bar    = this.closest('.filter-bar');
      const filter = this.dataset.filter;
      const target = this.dataset.target;
      bar?.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      if (target && filter) {
        document.querySelectorAll(target).forEach(card => {
          const show = filter === 'all' || card.dataset.industry === filter || card.dataset.status === filter;
          card.style.display = show ? '' : 'none';
        });
      }
    });
  });

  /* ── Legacy search bars ── */
  document.querySelectorAll('.search-bar input').forEach(input => {
    input.addEventListener('input', function() {
      const val    = this.value.toLowerCase();
      const target = this.dataset.target;
      if (target) {
        document.querySelectorAll(target).forEach(card => {
          card.style.display = card.textContent.toLowerCase().includes(val) ? '' : 'none';
        });
      }
    });
  });

  /* ── Smooth hover tilt on cards (optional, lightweight) ── */
  document.querySelectorAll('.service-card,.testimonial-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r   = card.getBoundingClientRect();
      const x   = ((e.clientX - r.left) / r.width  - 0.5) * 6;
      const y   = ((e.clientY - r.top)  / r.height - 0.5) * -6;
      card.style.transform = `translateY(-7px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

});
