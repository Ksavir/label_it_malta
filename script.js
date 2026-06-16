/* ============================================
   Label it — Interactivity
   Architecture: small module pattern with
   event delegation, IntersectionObserver,
   and a tiny state object.
   ============================================ */

(() => {
  'use strict';

  /* --- Tiny helpers --- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const onReady = (fn) => document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', fn, { once: true })
    : fn();

  /* Respect reduced-motion at the top */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- State --- */
  const state = {
    config: {
      name: 'Luca',
      color: '#F4BB01',
      color2: '#FAF5E8',
      textColor: '#1A1A1A',
      icon: 'star',
      shape: 'circle'
    }
  };

  /* --- ICONS library (re-used in HTML + JS) --- */
  const ICONS = {
    star:     '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M16 2 L20 13 L31 13 L22 20 L25 31 L16 24 L7 31 L10 20 L1 13 L12 13 Z"/></svg>',
    heart:    '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M16 28 C 6 22 2 16 2 10 C 2 5 6 2 10 2 C 13 2 15 4 16 6 C 17 4 19 2 22 2 C 26 2 30 5 30 10 C 30 16 26 22 16 28 Z"/></svg>',
    dino:     '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M6 22 Q4 14 10 12 L14 8 L16 10 L20 10 L22 12 L26 12 L28 16 L26 20 L22 22 L20 26 L12 26 L10 24 Z"/><circle cx="22" cy="16" r="1.8" fill="#FAF5E8"/></svg>',
    rainbow:  '<svg viewBox="0 0 32 32" width="44" height="44" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M4 26 A 12 12 0 0 1 28 26"/><path d="M8 26 A 8 8 0 0 1 24 26" stroke="#FF5841"/><path d="M12 26 A 4 4 0 0 1 20 26" stroke="#F4BB01"/></svg>',
    football: '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><circle cx="16" cy="16" r="12"/><path d="M16 6 L20 12 L26 14 L22 20 L24 26 L16 22 L8 26 L10 20 L6 14 L12 12 Z" fill="#FAF5E8"/></svg>',
    cat:      '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M6 14 L8 6 L14 12 L18 12 L24 6 L26 14 L28 18 L26 22 L24 26 L8 26 L6 22 L4 18 Z"/><circle cx="12" cy="18" r="1.8" fill="#FAF5E8"/><circle cx="20" cy="18" r="1.8" fill="#FAF5E8"/></svg>'
  };

  /* ============================================
     Module: Year
     ============================================ */
  const Year = {
    init() {
      const el = $('#year');
      if (el) el.textContent = new Date().getFullYear();
    }
  };

  /* ============================================
     Module: MobileNav
     ============================================ */
  const MobileNav = {
    btn: null,
    menu: null,
    init() {
      this.btn = $('#burger');
      this.menu = $('#mobileNav');
      if (!this.btn || !this.menu) return;

      this.btn.addEventListener('click', () => this.toggle());
      this.menu.addEventListener('click', (e) => {
        if (e.target.closest('a')) this.close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.close();
      });
    },
    open() {
      this.btn.setAttribute('aria-expanded', 'true');
      this.menu.hidden = false;
      requestAnimationFrame(() => this.menu.classList.add('is-open'));
    },
    close() {
      this.btn.setAttribute('aria-expanded', 'false');
      this.menu.classList.remove('is-open');
      this.menu.hidden = true;
    },
    toggle() {
      const isOpen = this.btn.getAttribute('aria-expanded') === 'true';
      isOpen ? this.close() : this.open();
    }
  };

  /* ============================================
     Module: Reveal (IntersectionObserver)
     ============================================ */
  const Reveal = {
    init() {
      const items = $$('.reveal');
      if (!items.length) return;

      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        items.forEach((i) => i.classList.add('is-in'));
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-in');
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      items.forEach((i) => io.observe(i));
    }
  };

  /* ============================================
     Module: Path (Bright Path drawing)
     ============================================ */
  const Path = {
    init() {
      const path = $('.path-fill');
      if (!path) return;

      if (prefersReducedMotion) {
        path.classList.add('is-drawn');
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              path.classList.add('is-drawn');
              io.unobserve(path);
            }
          });
        },
        { threshold: 0.3 }
      );
      io.observe(path);
    }
  };

  /* ============================================
     Module: FAQ
     ============================================ */
  const FAQ = {
    init() {
      const list = $('.faq-list');
      if (!list) return;

      list.addEventListener('click', (e) => {
        const q = e.target.closest('.faq-q');
        if (!q) return;
        const item = q.closest('.faq');
        const willOpen = !item.classList.contains('is-open');
        // close all
        $$('.faq').forEach((f) => {
          f.classList.remove('is-open');
          f.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          q.setAttribute('aria-expanded', 'true');
        }
      });
    }
  };

  /* ============================================
     Module: Configurator (Sticker preview)
     ============================================ */
  const Configurator = {
    preview: null,
    nameEl: null,
    iconEl: null,
    init() {
      this.preview = $('#stickerPreview');
      this.nameEl  = $('#stickerName');
      this.iconEl  = $('#stickerIcon');
      if (!this.preview || !this.nameEl || !this.iconEl) return;

      const form = $('.studio-form');
      if (!form) return;

      // Event delegation for the whole form
      form.addEventListener('input',  (e) => this.onInput(e));
      form.addEventListener('click',   (e) => this.onClick(e));
    },
    onInput(e) {
      if (e.target.id !== 'cfgName') return;
      const v = e.target.value.trim() || 'Luca';
      state.config.name = v;
      this.nameEl.textContent = v;
      this.bounce();
    },
    onClick(e) {
      const swatch = e.target.closest('.swatch');
      if (swatch) return this.setColor(swatch);

      const tsw = e.target.closest('.tsw');
      if (tsw) return this.setTextColor(tsw);

      const iconBtn = e.target.closest('.icon-btn');
      if (iconBtn) return this.setIcon(iconBtn);

      const shapeBtn = e.target.closest('.shape-btn');
      if (shapeBtn) return this.setShape(shapeBtn);
    },
    setColor(el) {
      $$('.swatch').forEach((s) => s.classList.remove('is-active'));
      el.classList.add('is-active');
      state.config.color  = el.dataset.c;
      state.config.color2 = el.dataset.c2;
      this.preview.style.setProperty('--c',  state.config.color);
      this.preview.style.setProperty('--c2', state.config.color2);
      this.bounce();
    },
    setTextColor(el) {
      $$('.tsw').forEach((s) => s.classList.remove('is-active'));
      el.classList.add('is-active');
      state.config.textColor = el.dataset.tx;
      this.preview.style.setProperty('--tx', state.config.textColor);
      this.bounce();
    },
    setIcon(el) {
      $$('.icon-btn').forEach((b) => b.classList.remove('is-active'));
      el.classList.add('is-active');
      const key = el.dataset.icon;
      state.config.icon = key;
      if (ICONS[key]) this.iconEl.innerHTML = ICONS[key];
      this.bounce();
    },
    setShape(el) {
      $$('.shape-btn').forEach((b) => b.classList.remove('is-active'));
      el.classList.add('is-active');
      const shape = el.dataset.shape;
      state.config.shape = shape;
      this.preview.className = 'sticker-preview';
      if (shape !== 'circle') {
        this.preview.classList.add(`sticker-preview--${shape}`);
      }
      this.bounce();
    },
    bounce() {
      if (prefersReducedMotion) return;
      this.preview.classList.remove('bounce');
      // restart animation
      void this.preview.offsetWidth;
      this.preview.classList.add('bounce');
    }
  };

  /* ============================================
     Module: AddToCart (demo feedback)
     ============================================ */
  const AddToCart = {
    init() {
      const btn = $('#addToCart');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const original = btn.innerHTML;
        const successStyle = {
          background: '#6BAA75',
          color: '#FAF5E8',
          boxShadow: '0 6px 0 -2px #558F5E, 0 12px 24px -10px rgba(26,26,26,.25)'
        };
        Object.assign(btn.style, successStyle);
        btn.innerHTML =
          '✓ Added to cart' +
          '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        clearTimeout(this._t);
        this._t = setTimeout(() => {
          btn.innerHTML = original;
          btn.style.background = '';
          btn.style.color = '';
          btn.style.boxShadow = '';
        }, 2400);
      });
    }
  };

  /* ============================================
     Module: StickyMasthead
     ============================================ */
  const StickyMasthead = {
    el: null,
    init() {
      this.el = $('#masthead');
      if (!this.el) return;
      const onScroll = () => {
        if (window.scrollY > 12) this.el.classList.add('is-scrolled');
        else this.el.classList.remove('is-scrolled');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  };

  /* ============================================
     Module: CoverCollage (mouse parallax)
     Composes a parallax translate with the
     stickerFloat animation via a wrapper.
     ============================================ */
  const Collage = {
    init() {
      if (prefersReducedMotion) return;
      const wrap = $('.cover-collage');
      if (!wrap || !matchMedia('(hover: hover)').matches) return;

      // Apply parallax by overriding transform smoothly.
      // Pauses the float animation while moving for crisp parallax.
      const items = $$('.sticker, .float-name', wrap);

      const apply = (cx, cy) => {
        items.forEach((el, i) => {
          const depth = (i % 3) + 1;
          const tx = (cx * 14 * depth).toFixed(1);
          const ty = (cy * 14 * depth).toFixed(1);
          el.style.transform = `translate(${tx}px, ${ty}px)`;
        });
      };

      wrap.addEventListener('mousemove', (e) => {
        const r = wrap.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width - 0.5;
        const cy = (e.clientY - r.top) / r.height - 0.5;
        items.forEach((el) => (el.style.animationPlayState = 'paused'));
        apply(cx, cy);
      });
      wrap.addEventListener('mouseleave', () => {
        items.forEach((el) => {
          el.style.animationPlayState = '';
          el.style.transform = '';
        });
      });
    }
  };

  /* ============================================
     Boot
     ============================================ */
  onReady(() => {
    Year.init();
    MobileNav.init();
    Reveal.init();
    Path.init();
    FAQ.init();
    Configurator.init();
    AddToCart.init();
    StickyMasthead.init();
    Collage.init();
  });
})();
