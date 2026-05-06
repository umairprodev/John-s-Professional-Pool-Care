/* =====================================================
   JOHN'S PROFESSIONAL POOL CARE
   Vanilla JavaScript — Interactions & Animations
   ===================================================== */

'use strict';

/* ── NAVBAR SCROLL ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll behaviour
  let lastScroll = 0;
  function onScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger toggle
  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();

/* ── SMOOTH SCROLL ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── SCROLL REVEAL ── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(function (el) { observer.observe(el); });
})();

/* ── GALLERY FILTER ── */
(function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Update active button
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      const filter = this.getAttribute('data-filter');

      galleryItems.forEach(function (item) {
        const category = item.getAttribute('data-category');
        const matches = filter === 'all' || category === filter;

        if (matches) {
          item.style.display = '';
          item.classList.remove('hidden');
          // Re-trigger reveal animation
          item.classList.remove('visible');
          setTimeout(function () { item.classList.add('visible'); }, 30);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(function () {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
})();

/* ── TESTIMONIALS SLIDER ── */
(function initTestimonialsSlider() {
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  const dotsContainer = document.getElementById('testiDots');

  if (!track || !prevBtn || !nextBtn) return;

  const cards = track.querySelectorAll('.testi-card');
  const total = cards.length;
  let current = 0;
  let autoTimer = null;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;

  // Determine visible count based on viewport
  function getVisible() {
    return window.innerWidth <= 768 ? 1 : 3;
  }

  function getMaxIndex() {
    return total - getVisible();
  }

  // Create dots
  function buildDots() {
    dotsContainer.innerHTML = '';
    const max = getMaxIndex() + 1;
    for (let i = 0; i < max; i++) {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === current ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      dot.setAttribute('role', 'tab');
      dot.addEventListener('click', function () { goTo(i); });
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    dotsContainer.querySelectorAll('.testi-dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    const max = getMaxIndex();
    current = Math.max(0, Math.min(index, max));
    const cardWidth = cards[0].offsetWidth + 28; // gap = 28
    track.style.transform = 'translateX(-' + (current * cardWidth) + 'px)';
    updateDots();
  }

  function next() { goTo(current + 1 < getMaxIndex() + 1 ? current + 1 : 0); }
  function prev() { goTo(current - 1 >= 0 ? current - 1 : getMaxIndex()); }

  prevBtn.addEventListener('click', function () { prev(); resetAuto(); });
  nextBtn.addEventListener('click', function () { next(); resetAuto(); });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 5500);
  }

  // Touch / drag support
  track.addEventListener('mousedown', function (e) {
    isDragging = true;
    dragStartX = e.pageX;
    track.style.transition = 'none';
    track.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    const diff = e.pageX - dragStartX;
    const cardWidth = cards[0].offsetWidth + 28;
    const base = -(current * cardWidth);
    track.style.transform = 'translateX(' + (base + diff) + 'px)';
  });

  document.addEventListener('mouseup', function (e) {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';
    track.style.cursor = '';
    const diff = e.pageX - dragStartX;
    if (Math.abs(diff) > 60) {
      if (diff < 0) next(); else prev();
    } else {
      goTo(current);
    }
    resetAuto();
  });

  // Touch
  let touchStartX = 0;
  track.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', function (e) {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0) next(); else prev();
      resetAuto();
    }
  }, { passive: true });

  // Init
  buildDots();
  resetAuto();

  // Recalculate on resize
  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      buildDots();
      goTo(current);
    }, 200);
  });
})();

/* ── CONTACT FORM ── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const successEl = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('[type="submit"]');
    const required = form.querySelectorAll('[required]');
    let valid = true;

    // Simple validation
    required.forEach(function (field) {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#e53e3e';
        field.focus();
        valid = false;
      }
    });

    // Email check
    const emailField = form.querySelector('#email');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.style.borderColor = '#e53e3e';
      valid = false;
    }

    if (!valid) return;

    // Simulate submission
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(function () {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      successEl.classList.add('show');
      form.reset();
      successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      setTimeout(function () {
        successEl.classList.remove('show');
      }, 6000);
    }, 1800);
  });

  // Clear error state on input
  form.querySelectorAll('input, textarea, select').forEach(function (field) {
    field.addEventListener('input', function () {
      this.style.borderColor = '';
    });
  });
})();

/* ── BACK TO TOP ── */
(function initBackTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ── COUNTER ANIMATION ── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  if (!stats.length) return;

  const targets = [];
  stats.forEach(function (el) {
    const text = el.textContent.trim();
    const num = parseInt(text.replace(/\D/g, ''));
    const suffix = text.replace(/[\d]/g, '');
    if (isNaN(num)) return;
    targets.push({ el, num, suffix, current: 0 });
    el.textContent = '0' + suffix;
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const t = targets.find(function (t) { return t.el === entry.target; });
      if (!t) return;
      observer.unobserve(entry.target);
      animateCounter(t);
    });
  }, { threshold: 0.5 });

  targets.forEach(function (t) { observer.observe(t.el); });

  function animateCounter(t) {
    const duration = 1800;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
      const value = Math.round(eased * t.num);
      t.el.textContent = value + t.suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();

/* ── GALLERY LIGHTBOX (Simple) ── */
(function initLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  // Create lightbox DOM
  const lightbox = document.createElement('div');
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image lightbox');
  lightbox.style.cssText = [
    'position:fixed', 'inset:0', 'z-index:9999',
    'background:rgba(10,22,40,0.95)', 'display:none',
    'align-items:center', 'justify-content:center',
    'backdrop-filter:blur(12px)', 'cursor:zoom-out',
    'padding:32px'
  ].join(';');

  const inner = document.createElement('div');
  inner.style.cssText = [
    'max-width:800px', 'width:100%', 'border-radius:16px',
    'overflow:hidden', 'position:relative'
  ].join(';');

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '✕';
  closeBtn.setAttribute('aria-label', 'Close lightbox');
  closeBtn.style.cssText = [
    'position:absolute', 'top:16px', 'right:16px', 'z-index:10',
    'width:40px', 'height:40px', 'border-radius:50%',
    'background:rgba(11,60,93,0.8)', 'color:white',
    'border:none', 'font-size:1.1rem', 'cursor:pointer',
    'display:flex', 'align-items:center', 'justify-content:center'
  ].join(';');

  lightbox.appendChild(inner);
  inner.appendChild(closeBtn);
  document.body.appendChild(lightbox);

  function openLightbox(item) {
    const placeholder = item.querySelector('.gallery-placeholder');
    const tag = item.querySelector('.gal-tag');
    const loc = item.querySelector('.gal-loc');

    // Clone the placeholder for display
    const clone = placeholder.cloneNode(true);
    clone.style.height = '420px';
    clone.style.borderRadius = '0';

    const caption = document.createElement('div');
    caption.style.cssText = 'padding:24px 28px;background:#0B3C5D;';
    if (tag) {
      const tagEl = document.createElement('p');
      tagEl.style.cssText = 'font-size:0.75rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#48CAE4;margin:0 0 4px;font-family:Outfit,sans-serif;';
      tagEl.textContent = tag.textContent;
      caption.appendChild(tagEl);
    }
    if (loc) {
      const locEl = document.createElement('p');
      locEl.style.cssText = 'font-size:1.1rem;color:white;margin:0;font-family:"Cormorant Garamond",serif;font-style:italic;';
      locEl.textContent = loc.textContent;
      caption.appendChild(locEl);
    }

    // Clear previous content (keep close btn)
    Array.from(inner.children).forEach(function (c) {
      if (c !== closeBtn) c.remove();
    });

    inner.appendChild(clone);
    inner.appendChild(caption);

    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () { openLightbox(this); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(this);
      }
    });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.style.display !== 'none') closeLightbox();
  });
})();

/* ── PARALLAX HERO ── */
(function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function onScroll() {
    const scrollY = window.scrollY;
    const max = window.innerHeight;
    if (scrollY > max) return;
    const factor = scrollY * 0.3;
    heroBg.style.transform = 'translateY(' + factor + 'px)';
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── POOL TILE HOVER EFFECT (service cards) ── */
(function initCardRipple() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
})();

/* ── ACTIVE NAV LINK (scroll spy) ── */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;

  function updateActive() {
    let current = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - navH - 60;
      if (window.scrollY >= sectionTop) {
        current = '#' + section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.style.color = '';
      if (link.getAttribute('href') === current) {
        link.style.color = 'rgba(255,255,255,1)';
      }
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();

/* ── LOG ── */
console.log('%cJohn\'s Professional Pool Care', 'color:#00B4D8;font-size:1.2rem;font-weight:bold;');
console.log('%cCosta Blanca\'s Premium Pool Specialists', 'color:#F4A261;font-size:0.9rem;');
