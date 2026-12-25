/* ==========================================================================
   PREMIUM MOTION ENGINE v2.0 — Desktop & Mobile (60 fps)
   ========================================================================== */
(function initPremiumMotion() {
  if (window.__PM_ENGINE_INIT__) return;
  window.__PM_ENGINE_INIT__ = true;

  const run = () => {
    const cfg = window.__PM_CONFIG__ || {};
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isTouch = !finePointer;

    if (cfg.accent) document.documentElement.style.setProperty('--pm-accent', cfg.accent);
    if (cfg.accentRgb) document.documentElement.style.setProperty('--pm-accent-rgb', cfg.accentRgb);
    if (cfg.bttBg) document.documentElement.style.setProperty('--pm-btt-bg', cfg.bttBg);
    if (cfg.bttText) document.documentElement.style.setProperty('--pm-btt-text', cfg.bttText);
    if (cfg.ddBg) document.documentElement.style.setProperty('--pm-dd-bg', cfg.ddBg);
    if (cfg.ddText) document.documentElement.style.setProperty('--pm-dd-text', cfg.ddText);
    if (cfg.ddMuted) document.documentElement.style.setProperty('--pm-dd-muted', cfg.ddMuted);

    /* ----------------------------------------------------------------------
       5. STICKY GLASS NAV + BARRA DE PROGRESSO NO TOPO (Desktop + Mobile)
       ---------------------------------------------------------------------- */
    const header = document.querySelector('header.site-header, header#siteHeader, header#site-header, header');
    let progressBar = null;
    if (!document.querySelector('.scroll-progress, #scrollProgressBar')) {
      progressBar = document.createElement('div');
      progressBar.className = 'pm-scroll-bar';
      progressBar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(progressBar);
    }

    const onScrollTop = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (header) {
        if (y > 24) header.classList.add('pm-nav-stuck');
        else header.classList.remove('pm-nav-stuck');
      }
      if (progressBar) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH)).toFixed(4)})`;
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    onScrollTop();

    /* ----------------------------------------------------------------------
       7. DROPDOWN MENU ANIMADO (DESKTOP + ACCORDION NO MENU MOBILE)
       ---------------------------------------------------------------------- */
    if (cfg.dropdown && Array.isArray(cfg.dropdown.items) && cfg.dropdown.items.length) {
      // 7A. Desktop dropdown
      const nav = document.querySelector(cfg.dropdown.navSelector || 'header nav');
      if (nav && !nav.querySelector('.pm-dropdown')) {
        const wrap = document.createElement('div');
        wrap.className = 'pm-dropdown';
        const itemsHtml = cfg.dropdown.items.map((it) => {
          const ext = it.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          const sub = it.sub ? `<small>${it.sub}</small>` : '';
          return `<a class="pm-dd-item" href="${it.href}"${ext}><span>${it.label}</span>${sub}</a>`;
        }).join('');
        wrap.innerHTML = `
          <button type="button" class="pm-dd-trigger" aria-expanded="false" aria-haspopup="true">
            <span>${cfg.dropdown.label || 'Explorar'}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="pm-dd-panel" role="menu">${itemsHtml}</div>
        `;
        nav.appendChild(wrap);

        const trigger = wrap.querySelector('.pm-dd-trigger');
        let closeTimer = null;
        const setOpen = (open) => {
          clearTimeout(closeTimer);
          wrap.classList.toggle('is-open', open);
          trigger.setAttribute('aria-expanded', String(open));
        };
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          setOpen(!wrap.classList.contains('is-open'));
        });
        if (finePointer) {
          wrap.addEventListener('mouseenter', () => setOpen(true));
          wrap.addEventListener('mouseleave', () => {
            closeTimer = setTimeout(() => setOpen(false), 160);
          });
        }
        wrap.querySelectorAll('.pm-dd-item').forEach((a) => {
          a.addEventListener('click', () => setOpen(false));
        });
        document.addEventListener('click', (e) => {
          if (!wrap.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') setOpen(false);
        });
      }

      // 7B. Mobile accordion dropdown dentro do menu mobile (quando existir)
      const mobileMenu = document.querySelector(
        cfg.dropdown.mobileSelector ||
        '#mobileMenu, #mobile-menu, .mobile-menu, .mobile-drawer__nav, .sheet-nav, .drawer-nav'
      );
      if (mobileMenu && !mobileMenu.querySelector('.pm-mob-dd')) {
        const mobWrap = document.createElement('div');
        mobWrap.className = 'pm-mob-dd';
        const mobItems = cfg.dropdown.items.map((it) => {
          const ext = it.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          const sub = it.sub ? `<small>${it.sub}</small>` : '';
          return `<a class="pm-mob-dd-item" href="${it.href}"${ext}><span>${it.label}</span>${sub}</a>`;
        }).join('');
        mobWrap.innerHTML = `
          <button type="button" class="pm-mob-dd-trigger" aria-expanded="false">
            <span>${cfg.dropdown.label || 'Explorar'}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="pm-mob-dd-list"><div class="pm-mob-dd-inner">${mobItems}</div></div>
        `;
        const foot = mobileMenu.querySelector('.mobile-menu-foot');
        if (foot && foot.parentNode === mobileMenu) mobileMenu.insertBefore(mobWrap, foot);
        else mobileMenu.appendChild(mobWrap);

        const mTrig = mobWrap.querySelector('.pm-mob-dd-trigger');
        mTrig.addEventListener('click', (e) => {
          e.stopPropagation();
          const open = !mobWrap.classList.contains('is-open');
          mobWrap.classList.toggle('is-open', open);
          mTrig.setAttribute('aria-expanded', String(open));
        });
      }
    }

    /* ----------------------------------------------------------------------
       9. SMOOTH SCROLLING (Âncoras com compensação do Header)
       ---------------------------------------------------------------------- */
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#' || hash.length < 2) return;
      let target = null;
      try { target = document.querySelector(hash); } catch (_) {}
      if (!target) return;
      e.preventDefault();
      const offset = header ? Math.min(header.offsetHeight + 14, 110) : 76;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* ----------------------------------------------------------------------
       10. BACK TO TOP COM ANEL DE PROGRESSO (Desktop + Mobile, sem duplicar)
       ---------------------------------------------------------------------- */
    if (!document.querySelector('.pm-back-to-top, #back-to-top, #back-to-top-btn')) {
      const btt = document.createElement('button');
      btt.type = 'button';
      btt.className = 'pm-back-to-top' + (cfg.bttLeft ? ' pm-btt-left' : '');
      btt.setAttribute('aria-label', 'Voltar ao topo');
      btt.title = 'Voltar ao topo';
      btt.innerHTML = `
        <svg class="pm-btt-ring" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="21"/></svg>
        <svg class="pm-btt-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>
      `;
      document.body.appendChild(btt);
      const circle = btt.querySelector('circle');
      const circumference = 2 * Math.PI * 21;
      if (circle) {
        circle.style.strokeDasharray = String(circumference);
        circle.style.strokeDashoffset = String(circumference);
      }
      const updateBtt = () => {
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, y / docH));
        btt.classList.toggle('is-visible', y > 320);
        if (circle) circle.style.strokeDashoffset = String(circumference * (1 - pct));
      };
      window.addEventListener('scroll', updateBtt, { passive: true });
      updateBtt();
      btt.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }

    /* ----------------------------------------------------------------------
       4. SCROLL REVEAL EM CASCATA (Desktop + Mobile, toca 1 vez só + fail-safe)
       ---------------------------------------------------------------------- */
    if (!reduced) {
      const revealCandidates = document.querySelectorAll(
        'section > div > h2, section .section-head, section .card, section article, ' +
        '.project-card, .auto-card, .s-metric, .method-item, .plan-card, .feature-card, ' +
        '.product-card, .suite-card, .dish-card, .protocol-card, .residence-card, .area-card, .review-card'
      );
      const toObserve = [];
      revealCandidates.forEach((el, idx) => {
        if (el.closest('header, footer, .preloader, .modal-overlay, [hidden], .hero-section, #hero, #topo > section:first-of-type')) return;
        if (el.hasAttribute('data-reveal') || el.classList.contains('reveal') || el.classList.contains('pm-reveal')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) return;
        el.classList.add('pm-reveal');
        el.style.setProperty('--pm-delay', `${(idx % 4) * 55}ms`);
        toObserve.push(el);
      });

      if (toObserve.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('pm-revealed');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
        toObserve.forEach((el) => io.observe(el));

        window.addEventListener('scroll', () => {
          const vh = window.innerHeight;
          toObserve.forEach((el) => {
            if (!el.classList.contains('pm-revealed') && el.getBoundingClientRect().top < vh + 40) {
              el.classList.add('pm-revealed');
              io.unobserve(el);
            }
          });
        }, { passive: true });
      } else {
        toObserve.forEach((el) => el.classList.add('pm-revealed'));
      }
    }

    /* ----------------------------------------------------------------------
       1 & 6. MAGNETIC BUTTON (Desktop) + TAP LIGHT RIPPLE & SPRING (Mobile)
       ---------------------------------------------------------------------- */
    document.querySelectorAll('header nav a').forEach((a) => a.classList.add('pm-nav-link'));

    const spawnRipple = (btn, clientX, clientY) => {
      if (reduced) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 0.9;
      const span = document.createElement('span');
      span.className = 'pm-ripple';
      span.style.width = `${size}px`;
      span.style.height = `${size}px`;
      span.style.left = `${(clientX - r.left) - size / 2}px`;
      span.style.top = `${(clientY - r.top) - size / 2}px`;
      btn.appendChild(span);
      setTimeout(() => span.remove(), 650);
    };

    const attachMagnetic = (root = document) => {
      const btns = root.querySelectorAll(
        '.btn-primary, .btn-header-cta, .btn-surubim, .btn-dark-solid, .magnetic, ' +
        '.btn-cta, .btn--primary, .cta-primary, a[href*="wa.me"], button[type="submit"], [data-pm-magnetic]'
      );
      btns.forEach((btn) => {
        if (btn.dataset.pmMagBound || btn.closest('.pm-back-to-top')) return;
        btn.dataset.pmMagBound = '1';
        btn.classList.add('pm-magnetic', 'pm-hover-btn');

        // Tap ripple & spring press (funciona no celular e no desktop!)
        btn.addEventListener('pointerdown', (e) => {
          btn.classList.add('pm-pressed');
          spawnRipple(btn, e.clientX, e.clientY);
        });
        const release = () => btn.classList.remove('pm-pressed');
        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointercancel', release);
        btn.addEventListener('pointerleave', () => {
          release();
          btn.style.transform = '';
        });

        // Atração magnética no mouse (desktop)
        if (finePointer && !reduced) {
          btn.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            const r = btn.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            const tx = Math.max(-8, Math.min(8, dx * 7));
            const ty = Math.max(-6, Math.min(6, dy * 5));
            btn.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
          });
        }
      });
    };
    attachMagnetic();

    /* ----------------------------------------------------------------------
       2 & 3. CURSOR / TOUCH SPOTLIGHT + 3D TILT CARD (DESKTOP + CELULAR)
       ---------------------------------------------------------------------- */
    const CARD_SELECTOR = [
      '.project-card', '.auto-card', '.s-metric', '.method-item', '.scope-box',
      '.creator-card', '.plan-card', '.feature-card', '.device-card', '.card',
      '.product-card', '.p-card', '.suite-card', '.dish-card', '.protocol-card',
      '.residence-card', '.area-card', '.review-card', '.bento-card', '.stat-card',
      '.diff-card', '.trust-card', '[data-pm-card]'
    ].join(', ');

    const trackedMobileCards = new Set();

    const attachCards = (root = document) => {
      root.querySelectorAll(CARD_SELECTOR).forEach((card) => {
        if (card.dataset.pmCardBound) return;
        if (card.closest('.modal-overlay, #spatialMainCard, .spatial-scene')) return;
        card.dataset.pmCardBound = '1';
        card.classList.add('pm-spotlight');

        const allowTilt = !card.matches('.scope-box, .creator-card') && card.offsetWidth > 0 && card.offsetWidth < 760;
        if (allowTilt) card.classList.add('pm-tilt');
        if (isTouch) trackedMobileCards.add(card);

        const applyTiltAndLight = (clientX, clientY, strength = 1) => {
          const r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const x = clientX - r.left;
          const y = clientY - r.top;
          card.style.setProperty('--pm-mx', `${x.toFixed(1)}px`);
          card.style.setProperty('--pm-my', `${y.toFixed(1)}px`);
          if (allowTilt && !reduced) {
            const rx = (((y / r.height) - 0.5) * -7 * strength).toFixed(2);
            const ry = (((x / r.width) - 0.5) * 8 * strength).toFixed(2);
            card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -3px, 0)`;
          }
        };

        // Desktop mouse
        if (finePointer) {
          card.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse') return;
            card.classList.add('pm-spot-active');
            if (allowTilt) card.classList.add('pm-tilting');
          });
          card.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            applyTiltAndLight(e.clientX, e.clientY, 1);
          });
          card.addEventListener('pointerleave', () => {
            card.classList.remove('pm-spot-active', 'pm-tilting');
            if (allowTilt) card.style.transform = '';
          });
        }

        // Mobile touch spotlight + 3D tilt responsivo ao toque
        card.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse') return;
          card.classList.add('pm-spot-active');
          if (allowTilt) card.classList.add('pm-tilting');
          applyTiltAndLight(e.clientX, e.clientY, 0.75);
        });
        card.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'mouse' || !card.classList.contains('pm-spot-active')) return;
          applyTiltAndLight(e.clientX, e.clientY, 0.75);
        });
        const endTouch = (e) => {
          if (e && e.pointerType === 'mouse') return;
          card.classList.remove('pm-tilting');
          if (allowTilt) card.style.transform = '';
          setTimeout(() => card.classList.remove('pm-spot-active'), 260);
        };
        card.addEventListener('pointerup', endTouch);
        card.addEventListener('pointercancel', endTouch);
      });
    };
    attachCards();

    // Mobile Scroll-Driven Ambient Spotlight & Depth Focus (60 fps via rAF)
    if (isTouch && !reduced) {
      let scrollRaf = null;
      const updateMobileFocus = () => {
        scrollRaf = null;
        const vh = window.innerHeight;
        const centerY = vh * 0.48;
        let bestCard = null;
        let bestDist = Infinity;

        trackedMobileCards.forEach((card) => {
          const r = card.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh || r.width === 0) {
            card.classList.remove('pm-in-focus');
            return;
          }
          const cy = r.top + r.height * 0.5;
          const dist = Math.abs(cy - centerY);
          // Varredura suave da luz conforme o card cruza a tela
          const prog = Math.min(1, Math.max(0, 1 - (r.top / vh)));
          if (!card.classList.contains('pm-spot-active')) {
            card.style.setProperty('--pm-mx', `${(20 + prog * 60).toFixed(1)}%`);
            card.style.setProperty('--pm-my', `${(18 + prog * 54).toFixed(1)}%`);
          }
          if (dist < bestDist && dist < vh * 0.34) {
            bestDist = dist;
            bestCard = card;
          }
        });

        trackedMobileCards.forEach((card) => {
          card.classList.toggle('pm-in-focus', card === bestCard);
        });
      };

      window.addEventListener('scroll', () => {
        if (!scrollRaf) scrollRaf = requestAnimationFrame(updateMobileFocus);
      }, { passive: true });
      setTimeout(updateMobileFocus, 450);
    }

    // Re-anexa em cards renderizados dinamicamente (filtros / vitrine JS / Supabase)
    if ('MutationObserver' in window) {
      let moTimer = null;
      const mo = new MutationObserver(() => {
        clearTimeout(moTimer);
        moTimer = setTimeout(() => {
          attachCards();
          attachMagnetic();
        }, 120);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    /* ----------------------------------------------------------------------
       8. CUSTOM CURSOR (anel magnético sutil 60 fps em desktop)
       ---------------------------------------------------------------------- */
    if (finePointer && !reduced) {
      const ring = document.createElement('div');
      const dot = document.createElement('div');
      ring.className = 'pm-cursor-ring';
      dot.className = 'pm-cursor-dot';
      ring.setAttribute('aria-hidden', 'true');
      dot.setAttribute('aria-hidden', 'true');
      document.body.append(ring, dot);

      let mx = -100, my = -100, rx = -100, ry = -100;
      let rafId = null;
      const renderCursor = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        dot.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
        if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) {
          rafId = requestAnimationFrame(renderCursor);
        } else {
          rafId = null;
        }
      };

      document.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        mx = e.clientX;
        my = e.clientY;
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
        const interactive = e.target.closest('a, button, [role="button"], .pm-spotlight, .pm-dd-trigger');
        const isInput = e.target.closest('input, textarea, select');
        ring.classList.toggle('is-hover', Boolean(interactive) && !isInput);
        if (isInput) {
          ring.classList.remove('is-visible');
          dot.classList.remove('is-visible');
        }
        if (!rafId) rafId = requestAnimationFrame(renderCursor);
      }, { passive: true });

      document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
      document.addEventListener('pointerup', () => ring.classList.remove('is-down'));
      document.addEventListener('mouseleave', () => {
        ring.classList.remove('is-visible');
        dot.classList.remove('is-visible');
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
