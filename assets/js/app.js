/* ==========================================================================
   KARUÃ BRASA — INTERACTIVE ENGINE
   - Preloader 000 -> 100
   - Hero Split-Stage Dish Switcher
   - Crimson Spotlight Carousel (Touch Swipe + Arrows + Dots)
   - Interactive Anatomy Hotspots
   - Live Editorial Cardápio with Hover (Desktop) & Bottom-Sheet (Mobile)
   - Palate Quiz Chef Match
   - 5-Step Live Plate Builder with Dynamic Price Ticker & Receipt
   - Floating Comanda Drawer -> WhatsApp (99) 98473-1371
   ========================================================================== */

(() => {
  'use strict';

  const WA = '5599984731371';
  const fmt = (v) => `R$ ${v.toLocaleString('pt-BR')}`;

  const DISHES = [
    {
      id: 'picanha',
      shortName: 'Picanha',
      ghost: 'PICANHA',
      cat: 'CORTES NA BRASA',
      badge: '350G · LENHA FRUTÍFERA',
      name: 'Picanha na Parrilla',
      desc: '350g de picanha Angus fatiada ao ponto rosado, capa de gordura dourada, alho assado na brasa, alecrim fresco e flor de sal.',
      price: 89,
      img: 'assets/img/prato-picanha.jpg'
    },
    {
      id: 'costela',
      shortName: 'Costela',
      ghost: 'COSTELA',
      cat: 'CORTES NA BRASA',
      badge: '12H DEFUMAÇÃO LENTA',
      name: 'Costela 12h na Brasa',
      desc: 'Costela bovina assada lentamente por 12 horas em lenha frutífera até desmanchar, finalizada com glaze defumado, cebolinha tostada e batatas rústicas.',
      price: 84,
      img: 'assets/img/prato-costela.jpg'
    },
    {
      id: 'ancho',
      shortName: 'Ancho',
      ghost: 'ANCHO',
      cat: 'CORTES NA BRASA',
      badge: '320G · MARMOREIO ANGUS',
      name: 'Bife Ancho & Manteiga de Ervas',
      desc: 'Corte alto de ancho selado em parrilla de ferro fundido, servido com manteiga composta de alho negro e ervas derretendo e chimichurri artesanal.',
      price: 92,
      img: 'assets/img/prato-ancho.jpg'
    },
    {
      id: 'salmao',
      shortName: 'Salmão',
      ghost: 'SALMÃO',
      cat: 'PRATOS AUTORAIS',
      badge: 'PELE CROCANTE NA BRASA',
      name: 'Salmão Cítrico na Brasa',
      desc: 'Filé de salmão grelhado com pele crocante, glaze suave de mel e limão siciliano tostado, acompanhado de aspargos frescos na brasa.',
      price: 78,
      img: 'assets/img/prato-salmao.jpg'
    },
    {
      id: 'risoto',
      shortName: 'Risoto',
      ghost: 'RISOTO',
      cat: 'PRATOS AUTORAIS',
      badge: 'FUNGHI & FILÉ MIGNON',
      name: 'Risoto Trufado com Filé',
      desc: 'Arroz arbóreo cremoso com cogumelos silvestres, azeite trufado e lascas de parmesão 24 meses, coroado com medalhões de filé mignon na brasa.',
      price: 86,
      img: 'assets/img/prato-risoto.jpg'
    },
    {
      id: 'provolone',
      shortName: 'Provolone',
      ghost: 'ENTRADA',
      cat: 'ENTRADAS & PORÇÕES',
      badge: 'FRIGIDEIRA DE FERRO',
      name: 'Provolone Defumado na Brasa',
      desc: 'Provolone artesanal gratinado em ferro fundido com tomates cereja confit, tomilho fresco e fatias de pão de fermentação natural tostado.',
      price: 48,
      img: 'assets/img/prato-entrada.jpg'
    },
    {
      id: 'petit',
      shortName: 'Petit Gâteau',
      ghost: 'DOCE',
      cat: 'SOBREMESAS',
      badge: 'CHOCOLATE BELGA 70%',
      name: 'Petit Gâteau & Gelato de Baunilha',
      desc: 'Bolo quente de chocolate belga com interior cremoso, servido com quenelle de gelato artesanal de fava de baunilha e avelãs caramelizadas.',
      price: 36,
      img: 'assets/img/prato-sobremesa.jpg'
    }
  ];

  const MENU_GROUPS = [
    {
      title: 'CORTES NA BRASA',
      items: ['picanha', 'costela', 'ancho']
    },
    {
      title: 'PRATOS AUTORAIS',
      items: ['salmao', 'risoto']
    },
    {
      title: 'ENTRADAS & SOBREMESAS',
      items: ['provolone', 'petit']
    }
  ];

  const QUIZ_MAP = {
    defumado: 'costela',
    suculento: 'picanha',
    cremoso: 'risoto',
    citrico: 'salmao'
  };

  const BUILDER_STEPS = [
    {
      key: 'corte',
      title: 'ESCOLHA O CORTE PRINCIPAL',
      multi: false,
      options: [
        { id: 'b-picanha', label: 'Picanha Angus 300g', sub: 'Suculência clássica na parrilla', price: 74, img: 'assets/img/prato-picanha.jpg' },
        { id: 'b-ancho', label: 'Bife Ancho 300g', sub: 'Marmoreio intenso e maciez', price: 78, img: 'assets/img/prato-ancho.jpg' },
        { id: 'b-costela', label: 'Costela 12h Desmanchando', sub: 'Defumada em lenha frutífera', price: 72, img: 'assets/img/prato-costela.jpg' },
        { id: 'b-salmao', label: 'Salmão na Brasa', sub: 'Pele crocante e toque cítrico', price: 68, img: 'assets/img/prato-salmao.jpg' }
      ]
    },
    {
      key: 'ponto',
      title: 'ESCOLHA O PONTO DA BRASA',
      multi: false,
      options: [
        { id: 'mal', label: 'Mal Passado (54°C)', sub: 'Centro vermelho intenso e suculento', price: 0 },
        { id: 'menos', label: 'Ao Ponto pra Menos (58°C)', sub: 'Ponto recomendado pelo Chef', price: 0 },
        { id: 'ponto', label: 'Ao Ponto (63°C)', sub: 'Centro rosado uniforme', price: 0 },
        { id: 'bem', label: 'Bem Passado (70°C)', sub: 'Totalmente selado sem perder maciez', price: 0 }
      ]
    },
    {
      key: 'acomp',
      title: 'ESCOLHA O ACOMPANHAMENTO',
      multi: false,
      options: [
        { id: 'biro', label: 'Arroz Biro-Biro da Casa', sub: 'Bacon crocante, ovo cremoso e palha', price: 14 },
        { id: 'batata', label: 'Batatas Rústicas ao Alecrim', sub: 'Assadas com flor de sal', price: 12 },
        { id: 'farofa', label: 'Farofa de Castanha & Banana', sub: 'Manteiga de garrafa artesanal', price: 12 },
        { id: 'pure', label: 'Purê de Batata Trufado', sub: 'Cremoso com azeite de trufas brancas', price: 16 }
      ]
    },
    {
      key: 'molho',
      title: 'ESCOLHA O MOLHO ARTESANAL',
      multi: false,
      options: [
        { id: 'chimi', label: 'Chimichurri da Casa', sub: 'Ervas frescas e pimenta calabresa suave', price: 6 },
        { id: 'manteiga', label: 'Manteiga de Alho Negro', sub: 'Derretida sobre o corte quente', price: 8 },
        { id: 'demi', label: 'Demi-Glace de Vinho Tinto', sub: 'Redução encorpada de 8 horas', price: 10 },
        { id: 'bbq', label: 'Barbecue Defumado de Goiaba', sub: 'Agridoce leve com toque de brasa', price: 7 }
      ]
    },
    {
      key: 'extras',
      title: 'ADICIONE EXTRAS NA BRASA',
      multi: true,
      options: [
        { id: 'coalho', label: 'Queijo Coalho na Brasa', sub: 'Com mel de engenho e orégano', price: 16 },
        { id: 'pao-alho', label: 'Pão de Alho Artesanal', sub: 'Fermentação natural gratinado', price: 14 },
        { id: 'legumes', label: 'Legumes Tostados na Parrilla', sub: 'Aspargos, abobrinha e tomate confit', price: 15 },
        { id: 'nenhum', label: 'Sem extras, já está perfeito', sub: 'Manter a montagem atual', price: 0 }
      ]
    }
  ];

  const state = {
    heroIdx: 0,
    spotIdx: 0,
    comanda: [],
    previewDishId: 'picanha',
    modalDishId: 'picanha',
    builderStep: 0,
    builderChoice: {
      corte: BUILDER_STEPS[0].options[0],
      ponto: BUILDER_STEPS[1].options[1],
      acomp: BUILDER_STEPS[2].options[0],
      molho: BUILDER_STEPS[3].options[0],
      extras: []
    }
  };


  /* ========================================================================
     0. INSTANT FEEDBACK TOAST + ORGANIC RISING STEAM ON HERO DISH
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  function initHeroSteam() {
    const canvas = document.getElementById('hero-steam');
    const frame = document.getElementById('hero-dish-frame');
    if (!canvas || !frame) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 480, h = 340;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) {
        w = Math.floor(rect.width);
        h = Math.floor(rect.height);
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();
    window.addEventListener('resize', resize);
    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(frame);
    }

    const spawnPuff = (randomY = false) => ({
      x: w * (0.24 + Math.random() * 0.52),
      y: randomY ? h * (0.2 + Math.random() * 0.72) : h * (0.78 + Math.random() * 0.16),
      rRatio: 0.07 + Math.random() * 0.075,
      vy: 0.34 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      maxAlpha: 0.065 + Math.random() * 0.075
    });

    const puffs = Array.from({ length: 28 }, () => spawnPuff(true));

    const spawnSpark = (randomY = false) => ({
      x: w * (0.22 + Math.random() * 0.56),
      y: randomY ? h * (0.2 + Math.random() * 0.72) : h * (0.76 + Math.random() * 0.18),
      vy: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      r: 1.2 + Math.random() * 1.8
    });

    const sparks = Array.from({ length: 11 }, () => spawnSpark(true));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.y -= p.vy;
        p.phase += 0.015;
        p.x += Math.sin(p.phase) * 0.38 + p.vx;

        const progress = 1 - p.y / h;
        const fadeIn = Math.min(1, progress * 2.8);
        const fadeOut = Math.max(0, 1 - Math.max(0, (progress - 0.42) / 0.58));
        const alpha = p.maxAlpha * fadeIn * fadeOut;

        if (alpha > 0.002) {
          const radius = w * p.rRatio * (0.65 + progress * 0.95);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          grad.addColorStop(0, `rgba(255, 242, 228, ${alpha.toFixed(4)})`);
          grad.addColorStop(0.5, `rgba(255, 198, 150, ${(alpha * 0.48).toFixed(4)})`);
          grad.addColorStop(1, 'rgba(255, 198, 150, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.y < h * 0.04 || progress > 1.02) {
          puffs[i] = spawnPuff(false);
        }
      }

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.y -= s.vy;
        s.phase += 0.055;
        const sx = s.x + Math.sin(s.phase) * 8;
        const progress = 1 - s.y / h;
        const a = Math.max(0, 0.72 * (1 - progress));
        ctx.fillStyle = `rgba(255, 146, 60, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.y < h * 0.06) {
          sparks[i] = spawnSpark(false);
        }
      }

      requestAnimationFrame(draw);
    };

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(draw);
    }
  }
  initHeroSteam();

  /* ========================================================================
     1. CINEMATIC PRELOADER (000 -> 100)
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  const preCounter = document.getElementById('preloader-counter');
  if (preloader && preCounter) {
    let val = 0;
    const step = () => {
      val = Math.min(100, val + Math.floor(Math.random() * 14) + 8);
      preCounter.textContent = String(val).padStart(3, '0');
      if (val < 100) {
        setTimeout(step, 55);
      } else {
        setTimeout(() => preloader.classList.add('is-done'), 240);
      }
    };
    setTimeout(step, 90);
  }

  /* ========================================================================
     2. HEADER & MOBILE MENU
     ======================================================================== */
  const header = document.getElementById('site-header');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');

  window.addEventListener('scroll', () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  const setMenu = (open) => {
    mobileMenu?.classList.toggle('is-open', open);
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    menuOpenBtn?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('locked', open);
  };
  menuOpenBtn?.addEventListener('click', () => setMenu(true));
  menuCloseBtn?.addEventListener('click', () => setMenu(false));
  mobileMenu?.addEventListener('click', (e) => { if (e.target === mobileMenu) setMenu(false); });
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ========================================================================
     3. HERO SPLIT-STAGE INTERACTIVE DISH SWITCHER
     ======================================================================== */
  const heroDishes = DISHES.slice(0, 4);
  const heroThumbs = document.getElementById('hero-thumbs');
  const heroFrame = document.getElementById('hero-dish-frame');

  function renderHeroThumbs() {
    if (!heroThumbs) return;
    heroThumbs.innerHTML = heroDishes.map((d, i) => `
      <button type="button" class="hero-thumb-btn ${i === state.heroIdx ? 'is-active' : ''}" data-hero-idx="${i}">
        <img src="${d.img}" alt="${d.name}" />
        <span>${d.shortName}</span>
      </button>
    `).join('');
  }

  function setHeroDish(idx) {
    state.heroIdx = idx;
    const d = heroDishes[idx];
    heroFrame?.classList.add('is-swapping');
    setTimeout(() => {
      document.getElementById('hero-dish-img').src = d.img;
      document.getElementById('hero-dish-img').alt = d.name;
      document.getElementById('hero-dish-tag').textContent = d.badge;
      document.getElementById('hero-dish-name').textContent = d.name;
      document.getElementById('hero-dish-price').textContent = fmt(d.price);
      heroFrame?.classList.remove('is-swapping');
    }, 180);
    renderHeroThumbs();
  }

  heroThumbs?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hero-idx]');
    if (btn) setHeroDish(Number(btn.dataset.heroIdx));
  });

  document.getElementById('hero-dish-add')?.addEventListener('click', () => {
    addToComanda(heroDishes[state.heroIdx]);
  });

  renderHeroThumbs();

  /* ========================================================================
     4. CRIMSON SPOTLIGHT CAROUSEL ("OS CLÁSSICOS DA CASA")
     ======================================================================== */
  const spotDishes = DISHES.slice(0, 5);
  const spotDots = document.getElementById('spot-dots');
  const spotVisual = document.getElementById('spotlight-visual');

  function renderSpotDots() {
    if (!spotDots) return;
    spotDots.innerHTML = spotDishes.map((_, i) => `
      <button type="button" class="spot-dot ${i === state.spotIdx ? 'is-active' : ''}" data-spot="${i}" aria-label="Slide ${i + 1}"></button>
    `).join('');
  }

  function setSpotSlide(idx) {
    state.spotIdx = (idx + spotDishes.length) % spotDishes.length;
    const d = spotDishes[state.spotIdx];
    spotVisual?.classList.add('is-swapping');
    setTimeout(() => {
      document.getElementById('spotlight-bg-word').textContent = d.ghost;
      document.getElementById('spotlight-counter').textContent = `0${state.spotIdx + 1} / 0${spotDishes.length}`;
      document.getElementById('spotlight-img').src = d.img;
      document.getElementById('spotlight-img').alt = d.name;
      document.getElementById('spotlight-badge').textContent = d.badge;
      document.getElementById('spotlight-name').textContent = d.name.toUpperCase();
      document.getElementById('spotlight-desc').textContent = d.desc;
      document.getElementById('spotlight-price').textContent = fmt(d.price);
      document.getElementById('spotlight-wa-btn').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Olá! Quero pedir *${d.name}* (${fmt(d.price)}) no Karuã Brasa.`)}`;
      spotVisual?.classList.remove('is-swapping');
    }, 180);
    renderSpotDots();
  }

  document.getElementById('spot-prev')?.addEventListener('click', () => setSpotSlide(state.spotIdx - 1));
  document.getElementById('spot-next')?.addEventListener('click', () => setSpotSlide(state.spotIdx + 1));
  spotDots?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-spot]');
    if (b) setSpotSlide(Number(b.dataset.spot));
  });
  document.getElementById('spotlight-add-btn')?.addEventListener('click', () => addToComanda(spotDishes[state.spotIdx]));

  // Touch swipe on Spotlight
  const spotStage = document.getElementById('spotlight-stage');
  let spotTouchX = 0;
  spotStage?.addEventListener('touchstart', (e) => { spotTouchX = e.touches[0].clientX; }, { passive: true });
  spotStage?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - spotTouchX;
    if (Math.abs(dx) > 45) setSpotSlide(state.spotIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  setSpotSlide(0);

  /* ========================================================================
     5. INTERACTIVE ANATOMY HOTSPOTS
     ======================================================================== */
  const ANATOMY_DATA = [
    ['01', 'FLOR DE SAL & FINALIZAÇÃO', 'Cristais crocantes lançados apenas no descanso final, preservando 100% da suculência.'],
    ['02', 'CORTE MATURADO 28 DIAS', 'Seleção Angus com marmoreio equilibrado e maturação controlada para maciez amanteigada.'],
    ['03', 'PARRILLA EM FERRO FUNDIDO', 'Selagem imediata a 340°C para crosta dourada perfeita e centro rosado suculento.'],
    ['04', 'BRASA DE LENHA FRUTÍFERA', 'Calor estável de carvão nobre e lenha frutífera com perfume defumado sutil.']
  ];
  const setHotspot = (idx) => {
    document.querySelectorAll('.hotspot, .anatomy-row').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.hotspot) === idx);
    });
    const item = ANATOMY_DATA[idx];
    if (item) {
      document.getElementById('anat-cap-num').textContent = item[0];
      document.getElementById('anat-cap-title').textContent = item[1];
      document.getElementById('anat-cap-desc').textContent = item[2];
    }
  };
  document.querySelectorAll('.hotspot, .anatomy-row').forEach((el) => {
    el.addEventListener('click', () => setHotspot(Number(el.dataset.hotspot)));
  });

  /* ========================================================================
     6. INTERACTIVE EDITORIAL CARDÁPIO
     ======================================================================== */
  const menuColumns = document.getElementById('menu-columns');
  const getDish = (id) => DISHES.find((d) => d.id === id);

  let activeMenuCat = 'all';
  document.getElementById('menu-filters')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mcat]');
    if (!b) return;
    activeMenuCat = b.dataset.mcat;
    document.querySelectorAll('.m-filter').forEach((x) => x.classList.toggle('is-active', x === b));
    renderMenu();
  });

  function renderMenu() {
    if (!menuColumns) return;
    const groups = activeMenuCat === 'all' ? MENU_GROUPS : MENU_GROUPS.filter((g) => g.title === activeMenuCat);
    menuColumns.innerHTML = groups.map((grp) => `
      <div class="menu-group">
        <h3 class="menu-group-title">${grp.title}</h3>
        ${grp.items.map((id) => {
          const d = getDish(id);
          return `
            <button type="button" class="menu-row ${id === state.previewDishId ? 'is-active' : ''}" data-dish-id="${d.id}">
              <span class="menu-row-left">
                <strong>${d.name}</strong>
                <small>${d.badge}</small>
              </span>
              <span class="menu-row-right">
                <span class="menu-row-price">${fmt(d.price)}</span>
                <span class="menu-plus" aria-hidden="true">+</span>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `).join('');
  }

  function updateDesktopPreview(id) {
    const d = getDish(id);
    if (!d) return;
    state.previewDishId = id;
    document.getElementById('menu-preview-img').src = d.img;
    document.getElementById('menu-preview-cat').textContent = d.cat;
    document.getElementById('menu-preview-name').textContent = d.name;
    document.getElementById('menu-preview-desc').textContent = d.desc;
    document.getElementById('menu-preview-price').textContent = fmt(d.price);
    document.querySelectorAll('.menu-row').forEach((r) => r.classList.toggle('is-active', r.dataset.dishId === id));
  }

  menuColumns?.addEventListener('mouseover', (e) => {
    const row = e.target.closest('[data-dish-id]');
    if (row && window.innerWidth >= 768) updateDesktopPreview(row.dataset.dishId);
  });

  menuColumns?.addEventListener('click', (e) => {
    const row = e.target.closest('[data-dish-id]');
    if (!row) return;
    const d = getDish(row.dataset.dishId);
    if (!d) return;
    if (window.innerWidth < 768) {
      state.modalDishId = d.id;
      document.getElementById('dish-modal-img').src = d.img;
      document.getElementById('dish-modal-cat').textContent = d.cat;
      document.getElementById('dish-modal-title').textContent = d.name;
      document.getElementById('dish-modal-desc').textContent = d.desc;
      document.getElementById('dish-modal-price').textContent = fmt(d.price);
      openModal('dish-modal');
    } else {
      updateDesktopPreview(d.id);
      addToComanda(d);
    }
  });

  document.getElementById('menu-preview-add')?.addEventListener('click', () => addToComanda(getDish(state.previewDishId)));
  document.getElementById('dish-modal-add')?.addEventListener('click', () => {
    addToComanda(getDish(state.modalDishId));
    closeModal('dish-modal');
  });

  renderMenu();

  /* ========================================================================
     7. PALATE QUIZ ("QUAL SABOR COMBINA COM VOCÊ?")
     ======================================================================== */
  let quizDish = null;
  document.getElementById('quiz-grid')?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-quiz]');
    if (!card) return;
    document.querySelectorAll('.quiz-card').forEach((c) => c.classList.toggle('is-active', c === card));
    quizDish = getDish(QUIZ_MAP[card.dataset.quiz]);
    if (!quizDish) return;
    document.getElementById('quiz-res-img').src = quizDish.img;
    document.getElementById('quiz-res-title').textContent = quizDish.name;
    document.getElementById('quiz-res-desc').textContent = quizDish.desc;
    document.getElementById('quiz-res-price').textContent = fmt(quizDish.price);
    document.getElementById('quiz-res-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Olá! Fiz o teste de sabor no site do Karuã Brasa e quero pedir *${quizDish.name}* (${fmt(quizDish.price)}).`)}`;
    const box = document.getElementById('quiz-result');
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('quiz-res-add')?.addEventListener('click', () => {
    if (quizDish) addToComanda(quizDish);
  });

  /* ========================================================================
     8. LIVE STEP-BY-STEP PLATE BUILDER ("MONTE SEU PRATO")
     ======================================================================== */
  function calcBuilderTotal() {
    const c = state.builderChoice;
    const extrasSum = c.extras.reduce((s, x) => s + x.price, 0);
    return (c.corte?.price || 0) + (c.ponto?.price || 0) + (c.acomp?.price || 0) + (c.molho?.price || 0) + extrasSum;
  }

  function renderBuilderLiveStage() {
    const c = state.builderChoice;
    const totalStr = fmt(calcBuilderTotal());
    document.getElementById('builder-live-price').textContent = totalStr;
    if (c.corte?.img) document.getElementById('builder-plate-img').src = c.corte.img;
    const miniPick = document.getElementById('builder-mini-pick');
    const miniPrice = document.getElementById('builder-mini-price');
    const miniBar = document.getElementById('builder-mobile-bar');
    if (miniPick && miniPrice) {
      miniPick.textContent = `${c.corte?.label || ''} · ${c.ponto?.label?.split(' (')[0] || ''}`;
      miniPrice.textContent = totalStr;
      if (miniBar) {
        miniBar.classList.remove('is-pulse');
        void miniBar.offsetWidth;
        miniBar.classList.add('is-pulse');
      }
    }

    const chips = [c.corte?.label, c.ponto?.label, c.acomp?.label, c.molho?.label, ...c.extras.map((x) => x.label)].filter(Boolean);
    document.getElementById('builder-live-chips').innerHTML = chips.map((t) => `<span class="live-chip">${t}</span>`).join('');
  }

  function renderBuilderStep() {
    const stepView = document.getElementById('builder-step-view');
    const receiptView = document.getElementById('builder-receipt');
    const stepIdx = state.builderStep;

    document.querySelectorAll('.b-step').forEach((el, i) => {
      el.classList.toggle('is-active', i === stepIdx);
      el.classList.toggle('is-done', i < stepIdx);
    });

    if (stepIdx >= BUILDER_STEPS.length) {
      stepView.hidden = true;
      receiptView.hidden = false;
      const c = state.builderChoice;
      const rows = [
        [c.corte.label, fmt(c.corte.price)],
        [`Ponto: ${c.ponto.label}`, 'Incluso'],
        [c.acomp.label, `+ ${fmt(c.acomp.price)}`],
        [c.molho.label, `+ ${fmt(c.molho.price)}`],
        ...c.extras.map((x) => [x.label, x.price ? `+ ${fmt(x.price)}` : 'Incluso'])
      ];
      document.getElementById('receipt-list').innerHTML = rows.map(([l, p]) => `<li><span>${l}</span><span>${p}</span></li>`).join('');
      const total = calcBuilderTotal();
      document.getElementById('receipt-total').textContent = fmt(total);

      const summary = rows.map(([l]) => `• ${l}`).join('\n');
      const waMsg = `Olá! Montei meu prato personalizado no Karuã Brasa:\n${summary}\nTotal estimado: ${fmt(total)}.`;
      document.getElementById('builder-send-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(waMsg)}`;
      renderBuilderLiveStage();
      return;
    }

    stepView.hidden = false;
    receiptView.hidden = true;
    const step = BUILDER_STEPS[stepIdx];
    document.getElementById('builder-step-label').textContent = `PASSO 0${stepIdx + 1} DE 0${BUILDER_STEPS.length}`;
    document.getElementById('builder-step-title').textContent = step.title;
    document.getElementById('builder-prev').hidden = stepIdx === 0;
    document.getElementById('builder-next').textContent = stepIdx === BUILDER_STEPS.length - 1 ? 'Finalizar Prato →' : 'Próximo →';

    const cur = state.builderChoice[step.key];
    document.getElementById('builder-options').innerHTML = step.options.map((opt) => {
      const selected = step.multi
        ? cur.some((x) => x.id === opt.id)
        : cur?.id === opt.id;
      return `
        <button type="button" class="b-opt ${selected ? 'is-selected' : ''}" data-opt-id="${opt.id}">
          <span>
            <strong>${opt.label}</strong>
            <small>${opt.sub}</small>
          </span>
          <span class="b-opt-price">${opt.price > 0 ? `+ ${fmt(opt.price)}` : 'Incluso'}</span>
        </button>
      `;
    }).join('');

    renderBuilderLiveStage();
  }

  document.getElementById('builder-options')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-opt-id]');
    if (!btn) return;
    const step = BUILDER_STEPS[state.builderStep];
    const opt = step.options.find((o) => o.id === btn.dataset.optId);
    if (!opt) return;

    if (step.multi) {
      if (opt.id === 'nenhum') {
        state.builderChoice.extras = [];
      } else {
        const exists = state.builderChoice.extras.some((x) => x.id === opt.id);
        state.builderChoice.extras = exists
          ? state.builderChoice.extras.filter((x) => x.id !== opt.id)
          : [...state.builderChoice.extras, opt];
      }
    } else {
      state.builderChoice[step.key] = opt;
    }
    renderBuilderStep();
  });

  document.getElementById('builder-prev')?.addEventListener('click', () => {
    if (state.builderStep > 0) { state.builderStep--; renderBuilderStep(); }
  });
  document.getElementById('builder-next')?.addEventListener('click', () => {
    state.builderStep++;
    renderBuilderStep();
  });
  document.getElementById('builder-reset')?.addEventListener('click', () => {
    state.builderStep = 0;
    state.builderChoice.extras = [];
    renderBuilderStep();
  });
  document.getElementById('builder-add-comanda')?.addEventListener('click', () => {
    const c = state.builderChoice;
    addToComanda({
      id: `custom-${Date.now()}`,
      name: `Prato Montado (${c.corte.label} · ${c.ponto.label})`,
      price: calcBuilderTotal()
    });
  });

  renderBuilderStep();

  /* ========================================================================
     9. COMANDA DRAWER + MODALS + SCROLL REVEAL
     ======================================================================== */
  function addToComanda(item) {
    if (!item) return;
    state.comanda.push({ uid: `${item.id}-${Date.now()}`, name: item.name, price: item.price });
    syncComanda();
    showToast(`✓ ${item.name} adicionado à Comanda`);
  }

  function removeFromComanda(uid) {
    state.comanda = state.comanda.filter((i) => i.uid !== uid);
    syncComanda();
  }

  function syncComanda() {
    const count = state.comanda.length;
    const total = state.comanda.reduce((s, i) => s + i.price, 0);

    const hBtn = document.getElementById('header-comanda-btn');
    if (hBtn) {
      hBtn.hidden = count === 0;
      document.getElementById('header-comanda-count').textContent = String(count);
    }

    const dock = document.getElementById('floating-comanda');
    if (dock) {
      dock.hidden = count === 0;
      document.getElementById('fc-count').textContent = String(count);
      document.getElementById('fc-total').textContent = fmt(total);
    }

    const listEl = document.getElementById('comanda-list');
    if (count === 0) {
      listEl.innerHTML = `<p style="color:var(--muted);text-align:center;padding:24px 0;">Sua comanda está vazia. Adicione cortes do cardápio ou monte seu prato na brasa.</p>`;
    } else {
      listEl.innerHTML = state.comanda.map((i) => `
        <div class="comanda-row">
          <div>
            <strong>${i.name}</strong>
            <small>${fmt(i.price)}</small>
          </div>
          <button type="button" class="close-btn" style="width:32px;height:32px;font-size:1.1rem;" data-del-uid="${i.uid}" aria-label="Remover">&times;</button>
        </div>
      `).join('');
    }

    document.getElementById('comanda-total-val').textContent = fmt(total);
    const lines = state.comanda.map((i) => `• ${i.name} (${fmt(i.price)})`).join('\n');
    const msg = count > 0
      ? `Olá! Gostaria de fazer meu pedido no Karuã Brasa:\n${lines}\nTotal: ${fmt(total)}.`
      : 'Olá! Gostaria de fazer um pedido no Karuã Brasa.';
    document.getElementById('comanda-send-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  }

  document.getElementById('comanda-list')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-del-uid]');
    if (b) removeFromComanda(b.dataset.delUid);
  });

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.is-open, .mobile-menu.is-open')) {
      document.body.classList.remove('locked');
    }
  }

  ['header-comanda-btn', 'floating-comanda'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => openModal('comanda-modal'));
  });
  document.getElementById('open-legal-btn')?.addEventListener('click', () => openModal('legal-modal'));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => closeModal(b.dataset.close)));
  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => { if (e.target === bd) closeModal(bd.id); });
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenu(false);
      ['dish-modal', 'comanda-modal', 'legal-modal'].forEach(closeModal);
    }
  });

  // Scroll reveals
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

  syncComanda();
})();
