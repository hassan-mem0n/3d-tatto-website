/* INK LEGACY — content build + motion */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- build content ---------- */
  const STYLES = [
    ['Realism', 'realism', 'skin', 'Photographic depth, light and shadow on skin.'],
    ['Japanese', 'japanese', 'red', 'Koi, waves and legends in bold, flowing color.'],
    ['Black & Grey', 'skull', 'dark', 'Smooth gradients and soft shading in pure ink.'],
    ['Traditional', 'traditional', 'skin', 'Thick lines, bold color — timeless American classics.'],
    ['Neo Traditional', 'neotraditional', 'gold', 'Classic structure with rich, modern ornament.'],
    ['Geometric', 'geometric', 'dark', 'Sacred geometry and razor-precise symmetry.'],
    ['Tribal', 'tribal', 'red', 'Heavy blackwork shapes that follow the body.'],
    ['Fine Line', 'fineline', 'dark', 'Delicate single-needle detail with quiet elegance.'],
  ];
  const ARTISTS = [
    ['Marcus “Raven” Vale', 'Black & Grey Realism', '15 yrs', { skin: '#a47055', hair: '#0d0d0d', hs: 'short', beard: true, acc: '#B00020', tat: 0 }],
    ['Aiko Tanaka', 'Irezumi & Japanese', '12 yrs', { skin: '#d9a98a', hair: '#0a0a0a', hs: 'long', beard: false, acc: '#D4AF37', tat: 1 }],
    ['Dante Cruz', 'Traditional & Neo Trad', '10 yrs', { skin: '#8b5a44', hair: '#1a0f0a', hs: 'mohawk', beard: true, acc: '#B00020', tat: 2 }],
    ['Selene Moreau', 'Fine Line & Botanical', '8 yrs', { skin: '#e0b79a', hair: '#3a1a14', hs: 'bun', beard: false, acc: '#D4AF37', tat: 3 }],
    ['Viktor Kane', 'Geometric & Blackwork', '11 yrs', { skin: '#c9967a', hair: '#161616', hs: 'buzz', beard: true, acc: '#D4AF37', tat: 4 }],
  ];
  const GAL = [
    ['realism', 'dark', '3/4', 'The Watcher', 'Realism'], ['japanese', 'red', '1/1', 'Crimson Tide', 'Japanese'], ['skull', 'skin', '4/5', 'Memento', 'Black & Grey'],
    ['geometric', 'gold', '3/5', 'Sacred Order', 'Geometric'], ['traditional', 'skin', '1/1', 'Dagger & Rose', 'Traditional'], ['fineline', 'dark', '3/4', 'Night Bloom', 'Fine Line'],
    ['neotraditional', 'red', '4/5', 'Gilded Heart', 'Neo Traditional'], ['tribal', 'dark', '3/5', 'Ancestral', 'Tribal'], ['japanese', 'skin', '3/4', 'Koi Rising', 'Japanese'], ['skull', 'red', '1/1', 'Red Crown', 'Black & Grey'],
  ];
  const REVIEWS = [
    ['Daniel R.', 'Full sleeve · Realism', 5, 'Three sessions, zero compromises. Marcus turned a rough idea into a sleeve that stops people in the street. The studio feels like a gallery.'],
    ['Priya S.', 'Back piece · Japanese', 5, 'Aiko spent an hour just listening before she drew a single line. The koi on my back is the best money I have ever spent.'],
    ['Tom W.', 'Forearm · Traditional', 5, 'Clean, bold, healed perfectly. Dante gave honest advice, talked me out of a bad placement, and the result is flawless.'],
    ['Leila H.', 'Fine line · Botanical', 5, 'I was nervous about my first tattoo. Selene made it calm and even fun. The linework is impossibly delicate.'],
    ['Jonas K.', 'Chest · Geometric', 5, 'Symmetry down to the millimetre. Viktor’s precision is unreal, and the aftercare support has been outstanding.'],
    ['Amara O.', 'Cover-up · Neo Trad', 5, 'They covered a tattoo I’d hated for ten years and made it the one I show off. Genuinely life-changing work.'],
  ];
  const star = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg>';
  const igSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>';

  // static [data-art]
  $$('[data-art]').forEach((el) => { el.innerHTML = ART.tile(el.dataset.art, { bg: el.dataset.bg || 'skin' }); });
  $('#photoArt').innerHTML = ART.photo(); $('#ctaBg').innerHTML = ART.studio();
  // marquee
  const words = ['Realism', 'Japanese', 'Black & Grey', 'Traditional', 'Neo Traditional', 'Geometric', 'Tribal', 'Fine Line'];
  const mqHtml = words.map((w) => `<span>${esc(w)}<i>✦</i></span>`).join('');
  $('#mq').innerHTML = mqHtml + mqHtml;
  // styles
  const sTrack = $('#stylesTrack');
  STYLES.forEach((s, i) => {
    const a = document.createElement('article'); a.className = 'scard hoverable';
    a.innerHTML = `<div class="art hreveal">${ART.tile(s[1], { bg: s[2] })}</div><div class="tx"><span class="n">0${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[3])}</p></div>`;
    sTrack.appendChild(a);
  });
  sTrack.insertAdjacentHTML('beforeend', '<div class="panel-end"><h2 class="h2">Not sure? <em>Ask us.</em></h2><p class="lead" style="margin-top:16px">Every consultation is free.</p></div>');
  // artists
  const aTrack = $('#artistsTrack');
  ARTISTS.forEach((a) => {
    const el = document.createElement('article'); el.className = 'artist';
    el.innerHTML = `<div class="pt hreveal">${ART.portrait(a[3])}</div><div class="artist__info"><h3>${esc(a[0])}</h3><div class="spec">${esc(a[1])}</div><div class="meta"><span>${esc(a[2])} experience</span><a class="ig" href="#" aria-label="${esc(a[0])} on Instagram">${igSvg}</a></div></div>`;
    aTrack.appendChild(el);
  });
  aTrack.insertAdjacentHTML('beforeend', '<div class="panel-end"><h2 class="h2">+5 more <em>masters</em></h2><p class="lead" style="margin-top:16px">Ask for any artist when you book.</p></div>');
  // gallery
  const mas = $('#masonry');
  GAL.forEach((g, i) => {
    const b = document.createElement('button'); b.className = 'g-item'; b.style.setProperty('--ar', g[2]); b.type = 'button';
    b.dataset.i = i; b.setAttribute('aria-label', `Expand ${g[3]}, ${g[4]} tattoo`);
    b.innerHTML = ART.tile(g[0], { bg: g[1] }) + `<span class="gl"><span><b>${esc(g[3])}</b><br>${esc(g[4])}</span><i>+</i></span>`;
    mas.appendChild(b);
  });
  // testimonials
  const ts = $('#tscroll');
  REVIEWS.forEach((r) => {
    const c = document.createElement('article'); c.className = 'tcard';
    const init = r[0].split(' ').map((p) => p[0]).join('');
    c.innerHTML = `<div class="stars" role="img" aria-label="${r[2]} out of 5 stars">${star.repeat(r[2])}</div><blockquote>${esc(r[3])}</blockquote><footer><div class="av"><svg viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="av${esc(init)}${r[0].length}" cx="50%" cy="30%"><stop offset="0" stop-color="#5e0f1c"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient></defs><rect width="60" height="60" fill="url(#av${esc(init)}${r[0].length})"/><circle cx="30" cy="24" r="10" fill="#c9967a"/><path d="M8 60c2-16 14-22 22-22s20 6 22 22z" fill="#161616" stroke="#D4AF37" stroke-opacity=".6"/><text x="30" y="55" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="sans-serif" font-weight="700">${esc(init)}</text></svg></div><div><b>${esc(r[0])}</b><small>${esc(r[1])}</small></div></footer>`;
    ts.appendChild(c);
  });

  /* ---------- helpers ---------- */
  function split(el, mode) {
    const text = el.textContent.trim();
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', text);
    // preserve inline <em>/<span> by walking child nodes
    const frag = document.createDocumentFragment();
    const walk = (node, wrapTag, cls) => {
      node.childNodes.forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { (wrapTag || frag).append(' '); return; }
            const w = document.createElement('span'); w.className = 'wd'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = `<span>${esc(tok)}</span>`; (wrapTag || frag).append(w);
          });
        } else if (n.nodeType === 1) {
          const c = n.cloneNode(false); walk(n, c); (wrapTag || frag).append(c);
        }
      });
    };
    walk(el, null); el.innerHTML = ''; el.appendChild(frag);
    return $$('.wd > span', el);
  }
  const fallbackShow = () => { document.documentElement.classList.add('no-anim'); };

  /* ---------- loader + intro ---------- */
  const loader = $('#loader'), loadN = $('#loadN'), loadBar = $('#loadBar');
  let lp = 0, loaded = false;
  const lt = setInterval(() => { lp = Math.min(lp + (loaded ? 12 : 1.6 + Math.random() * 2.2), loaded ? 100 : 92); loadN.textContent = Math.round(lp); loadBar.style.transform = `scaleX(${lp / 100})`; if (lp >= 100) { clearInterval(lt); start(); } }, 40);
  const markLoaded = () => { loaded = true; };
  if (document.readyState === 'complete') markLoaded(); else addEventListener('load', markLoaded);
  setTimeout(markLoaded, 4500);
  let started = false;

  function start() {
    if (started) return; started = true;
    if (!hasG) { loader.remove(); return; }
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    init();
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to(loader, { yPercent: -100, duration: 1.1, ease: 'power4.inOut', onComplete: () => loader.remove() });
    const h = split($('#heroTitle'), 'chars');
    tl.add(() => { if (window.INK3D && INK3D.hero) INK3D.hero.reveal(); }, 0.5);
    tl.from('#heroTitle .l1 .wd > span', { yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.08 }, 0.7)
      .from('#heroTitle .l2 .wd > span', { yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.08 }, 0.85)
      .from('#heroSub', { y: 30, opacity: 0, duration: 1.1 }, 1.3)
      .from('#heroCta .btn', { y: 30, opacity: 0, duration: 1, stagger: 0.12 }, 1.45)
      .from('#nav', { yPercent: -100, opacity: 0, duration: 1.1 }, 1.4)
      .from('.hero__side,.hero__scroll', { opacity: 0, duration: 1.2 }, 1.8);
  }

  /* ---------- main init ---------- */
  function init() {
    // Lenis smooth scroll synced to ScrollTrigger
    let lenis = null;
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
    const go = (target) => { const el = typeof target === 'string' ? $(target) : target; if (!el) return; if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };

    // nav
    const nav = $('#nav'); const onScroll = () => nav.classList.toggle('scrolled', scrollY > 60); addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const burger = $('#burger'), menu = $('#menu');
    const toggleMenu = (open) => { burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); menu.classList.toggle('open', open); menu.setAttribute('aria-hidden', !open); if (lenis) open ? lenis.stop() : lenis.start(); };
    burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); if (menu.classList.contains('open')) toggleMenu(false); setTimeout(() => go(id), menu.classList.contains('open') ? 50 : 0); } }));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) toggleMenu(false); });
    const links = $$('.nav__links a');
    ['home', 'about', 'artists', 'styles', 'gallery', 'contact'].forEach((id) => ScrollTrigger.create({ trigger: '#' + id, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) links.forEach((l) => l.classList.toggle('act', l.getAttribute('href') === '#' + id)); } }));

    // hero scroll
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => { if (window.INK3D && INK3D.hero) INK3D.hero.setScroll(s.progress); } });
    gsap.to('.hero__content', { yPercent: -18, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // split headings
    $$('[data-split="words"]').forEach((h) => {
      const sp = split(h, 'words');
      gsap.from(sp, { yPercent: 115, rotate: 3, duration: 1.1, stagger: 0.06, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%', toggleActions: 'play none none reverse' } });
    });
    const ctaH = $('#ctaH'); if (ctaH && !ctaH.querySelector('.wd')) { const sp = split(ctaH, 'words'); gsap.from(sp, { yPercent: 115, duration: 1.2, stagger: 0.08, ease: 'power4.out', scrollTrigger: { trigger: ctaH, start: 'top 80%' } }); }

    // about statement word scrub
    const st = $('#aboutSt'); const aw = st.textContent.trim().split(/\s+/); st.innerHTML = aw.map((w) => `<span>${esc(w)}</span> `).join('');
    gsap.to('#aboutSt span', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '#aboutSt', start: 'top 82%', end: 'bottom 45%', scrub: true } });
    gsap.fromTo('#aboutFrame', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.6, ease: 'power4.inOut', scrollTrigger: { trigger: '#aboutFrame', start: 'top 85%' } });
    gsap.from('.frame2', { y: 80, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.about__vis', start: 'top 70%' } });
    gsap.to('#aboutFrame > div', { yPercent: -8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.about__vis', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('[data-reveal]').forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));

    // horizontal sections
    const PRI = { work: 4, styles: 2, artists: 1 };
    $$('.hsec').forEach((sec) => {
      const track = $('.h-track', sec), bar = $('.h-progress i', sec);
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: PRI[sec.id] || 0, onUpdate: (s) => { bar.style.transform = `scaleX(${s.progress})`; } } });
      $$('.hreveal', sec).forEach((el) => gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, containerAnimation: tw, start: 'left 94%', toggleActions: 'play none none reverse' } }));
      $$('.hpar', sec).forEach((el) => gsap.fromTo(el, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
      $$('.panel-intro .eyebrow,.panel-intro .lead,.panel-end > *', sec).forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, containerAnimation: tw, start: 'left 95%', toggleActions: 'play none none reverse' } }));
    });

    // style card tilt (desktop)
    if (fine) $$('.scard').forEach((c) => {
      c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(c, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 900, duration: 0.5, ease: 'power2.out' }); });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1,.6)' }));
    });

    // 3D showcase pin
    const steps = $$('.sc-step'), dots = $$('#scDots span'); let cur = -1;
    ScrollTrigger.create({ trigger: '#showcase', start: 'top top', end: '+=300%', pin: true, scrub: true, anticipatePin: 1, refreshPriority: 3, onUpdate: (s) => {
      if (window.INK3D && INK3D.showcase) INK3D.showcase.setProgress(s.progress);
      const i = Math.min(2, Math.round(s.progress * 2)); if (i !== cur) { cur = i; steps.forEach((e, k) => e.classList.toggle('on', k === i)); dots.forEach((e, k) => e.classList.toggle('on', k === i)); }
    } });

    // gallery reveal
    $$('.g-item').forEach((el, i) => {
      gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 92%' } });
      gsap.from($('svg', el), { scale: 1.35, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
    });

    // stats counters
    $$('.stat b').forEach((el) => {
      const target = +el.dataset.n, suf = el.dataset.s || '', o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => gsap.to(o, { v: target, duration: 2.4, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US') + suf; } }) });
    });
    gsap.from('.stat', { y: 60, opacity: 0, stagger: 0.12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.stats__g', start: 'top 85%' } });

    // testimonials
    const sc = $('#tscroll'), tbar = $('#tbar'), step = () => Math.min(520, sc.clientWidth * 0.8);
    $('#tPrev').addEventListener('click', () => sc.scrollBy({ left: -step(), behavior: 'smooth' }));
    $('#tNext').addEventListener('click', () => sc.scrollBy({ left: step(), behavior: 'smooth' }));
    sc.addEventListener('scroll', () => { const m = sc.scrollWidth - sc.clientWidth; tbar.style.transform = `scaleX(${Math.max(0.12, m ? sc.scrollLeft / m : 1)})`; }, { passive: true });
    sc.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') sc.scrollBy({ left: step(), behavior: 'smooth' }); if (e.key === 'ArrowLeft') sc.scrollBy({ left: -step(), behavior: 'smooth' }); });
    let dn = false, sx = 0, sl = 0, moved = 0;
    sc.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; dn = true; sx = e.clientX; sl = sc.scrollLeft; moved = 0; });
    addEventListener('pointermove', (e) => { if (!dn) return; const d = e.clientX - sx; moved = Math.abs(d); if (moved > 4) sc.classList.add('drag'); sc.scrollLeft = sl - d; });
    addEventListener('pointerup', () => { if (!dn) return; dn = false; sc.classList.remove('drag'); });
    if (lenis) sc.setAttribute('data-lenis-prevent-wheel', '');
    gsap.from('.tcard', { x: 120, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sc, start: 'top 85%' } });

    // CTA parallax
    gsap.fromTo('.cta__bg', { yPercent: -6, scale: 1.05 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.foot__big', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.foot__big', start: 'top 100%' } });

    // lightbox
    const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'); let li = 0, lastFocus = null;
    const showLb = (i) => { li = (i + GAL.length) % GAL.length; const g = GAL[li]; lbImg.innerHTML = ART.tile(g[0], { bg: g[1] }); lbImg.style.aspectRatio = g[2]; lbCap.innerHTML = `${esc(g[3])}<span>${esc(g[4])} · ${li + 1} / ${GAL.length}</span>`; };
    const openLb = (i) => { lastFocus = document.activeElement; showLb(i); lb.classList.add('open'); if (lenis) lenis.stop(); $('#lbX').focus(); gsap.fromTo(lbImg, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }); };
    const closeLb = () => { lb.classList.remove('open'); if (lenis) lenis.start(); if (lastFocus) lastFocus.focus(); };
    $$('.g-item').forEach((b) => b.addEventListener('click', () => openLb(+b.dataset.i)));
    $('#lbX').addEventListener('click', closeLb); $('#lbP').addEventListener('click', () => showLb(li - 1)); $('#lbN').addEventListener('click', () => showLb(li + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    addEventListener('keydown', (e) => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') showLb(li - 1); if (e.key === 'ArrowRight') showLb(li + 1); });

    // cursor + magnetic
    if (fine) {
      document.body.classList.add('has-cursor');
      const cur = $('#cur'), glow = $('#curGlow');
      const cx = gsap.quickTo(cur, 'x', { duration: 0.08 }), cy = gsap.quickTo(cur, 'y', { duration: 0.08 }), gx = gsap.quickTo(glow, 'x', { duration: 0.45, ease: 'power3' }), gy = gsap.quickTo(glow, 'y', { duration: 0.45, ease: 'power3' });
      addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY); gx(e.clientX); gy(e.clientY); gsap.to([cur, glow], { opacity: 1, duration: 0.3, overwrite: 'auto' }); }, { passive: true });
      document.addEventListener('pointerleave', () => gsap.to([cur, glow], { opacity: 0, duration: 0.3 }));
      document.addEventListener('pointerover', (e) => { glow.classList.toggle('on', !!e.target.closest('a,button,.scard,.artist,.acard,.g-item,.tcard')); });
      $$('.magnetic').forEach((b) => {
        const mx = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
        b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); mx((e.clientX - (r.left + r.width / 2)) * 0.32); my((e.clientY - (r.top + r.height / 2)) * 0.4); });
        b.addEventListener('pointerleave', () => { gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.45)', overwrite: true }); });
      });
    }

    addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
    setTimeout(() => ScrollTrigger.refresh(), 1200);
  }

  if (!hasG) { loader.remove(); }
})();
