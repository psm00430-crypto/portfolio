/* =============================================================
   스크롤 연출 + 마우스 반응
   (내용 수정은 content.js 에서 하면 됩니다)
   ============================================================= */
(() => {
  const P = window.PORTFOLIO;
  /* private.js(내 컴퓨터에만 있는 파일)가 있으면 전화번호 등을 덧붙임 */
  if (window.PORTFOLIO_PRIVATE) Object.assign(P.contact, window.PORTFOLIO_PRIVATE);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* content.js 의 최신 내용으로 다시 그림 (index.html 에 미리 들어간 내용은 스크립트가 꺼졌을 때용) */
  const R = window.renderPortfolio(P);
  $('#app').innerHTML = R.html;
  $('.preview').innerHTML = R.preview;
  if (!window.gsap || !window.ScrollTrigger) return; // 애니메이션 라이브러리를 못 불러오면 정적인 페이지로 둡니다
  gsap.registerPlugin(ScrollTrigger);

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());

  gsap.to('.hdr-progress i', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
  });

  if (!reduce) {
    const ease = 'expo.out';
    /* 1. Intro: 이름이 올라옴, 스크롤하면 글자가 터져 흩어짐 */
    gsap.from($$('.intro-name .ci'), { yPercent: 105, duration: 1.2, ease, stagger: 0.04, delay: 0.2 });
    gsap.from('.intro-foot > *', { opacity: 0, y: 16, duration: 1, delay: 1, stagger: 0.1 });
    gsap.timeline({ scrollTrigger: { trigger: '.intro', start: 'top top', end: '+=110%', scrub: 1, pin: true } })
      .to($$('.intro-name .ch'), {
        y: () => gsap.utils.random(-0.6, 0.6) * innerHeight,
        x: () => gsap.utils.random(-0.25, 0.25) * innerWidth,
        rotate: () => gsap.utils.random(-50, 50),
        opacity: 0, ease: 'power2.in', stagger: { each: 0.02, from: 'center' },
      }, 0)
      .to('.intro-foot', { opacity: 0, y: -40 }, 0);

    /* 2. 소개: 사진이 아래에서 드러남 */
    const aboutST = { trigger: '.about', start: 'top 85%', end: 'top 20%', scrub: 1 };
    gsap.fromTo('.about-photo .media', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: aboutST });
    gsap.fromTo('.about-photo .media > *', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: aboutST });
    $$('.about-text h2, .about-lead p, .fact').forEach((el) => {
      gsap.from(el, { y: 32, opacity: 0, duration: 1.1, ease, scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    /* 졸업작품 개요 */
    gsap.from('.grad-title, .grad-en, .grad-concept', { y: 40, opacity: 0, stagger: 0.1, duration: 1.2, ease, scrollTrigger: { trigger: '.grad', start: 'top 70%' } });
    gsap.from('.grad-point', { y: 40, opacity: 0, stagger: 0.12, duration: 1.1, ease, scrollTrigger: { trigger: '.grad-points', start: 'top 85%' } });

    /* 3. 룩 인트로: 화면 고정 + 키워드 교체 */
    $$('.col-intro').forEach((sec) => {
      const kws = $$('.kw', sec);
      gsap.set(kws, { yPercent: 105 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=260%', scrub: 1, pin: true } });
      tl.from($('.col-num', sec), { yPercent: 30, opacity: 0, duration: 1 }, 0)
        .from($$('.col-title .ci', sec), { yPercent: 105, stagger: 0.03, duration: 0.8, ease: 'power3.out' }, 0)
        .from($$('.col-title-ko, .col-head .meta, .kw-wrap > .meta', sec), { opacity: 0, y: 20, duration: 0.6 }, 0.4);
      kws.forEach((kw, i) => {
        tl.to(kw, { yPercent: 0, duration: 0.6, ease: 'power3.out' });
        if (i < kws.length - 1) tl.to(kw, { yPercent: -105, duration: 0.6, ease: 'power3.in' }, '+=0.6');
      });
      tl.from($('.col-concept', sec), { opacity: 0, y: 30, duration: 0.8 }, '-=0.3')
        .to($('.col-num', sec), { yPercent: -15, duration: tl.duration() }, 0)
        .to({}, { duration: 0.5 });
    });

    /* 4. 무드: 이미지마다 다른 속도 */
    $$('.mood').forEach((sec) => {
      gsap.from($$('.mood-head > *', sec), { opacity: 0, y: 40, stagger: 0.1, duration: 1.1, ease, scrollTrigger: { trigger: sec, start: 'top 60%' } });
      $$('.mood-item', sec).forEach((it) => {
        const sp = parseFloat(it.dataset.speed);
        gsap.fromTo(it, { y: () => sp * 0.35 * innerHeight }, {
          y: () => -sp * 0.35 * innerHeight, ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        });
      });
    });

    /* 5. 컬러: 아래에서 차오름 / 소재 */
    $$('.palette').forEach((sec) => {
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=100%', scrub: 1, pin: true } })
        .from($('.split-head', sec), { opacity: 0, y: 30, duration: 0.4 })
        .from($$('.stripe', sec), { yPercent: 101, stagger: 0.15, duration: 0.6, ease: 'power3.out' }, 0.1)
        .from($$('.stripe-name, .stripe-note', sec), { opacity: 0, y: 14, stagger: 0.05, duration: 0.3 })
        .to({}, { duration: 0.3 });
    });
    $$('.fabric').forEach((sec) => {
      gsap.from($$('.swatch', sec), { y: 60, rotate: -8, opacity: 0, stagger: 0.1, duration: 1.2, ease, scrollTrigger: { trigger: sec, start: 'top 70%' } });
    });

    /* 6. 디자인 전개: 가로 스크롤 */
    $$('.dev').forEach((sec) => {
      const track = $('.dev-track', sec);
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: 1, pin: true, invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set($('.dev-bar i', sec), { scaleX: self.progress }),
        },
      });
    });

    /* 가봉: 네 방향이 차례로 바닥선 위에 섬 */
    $$('.toile-row').forEach((row) => {
      gsap.from($$('.toile .card-hit', row), { y: 60, opacity: 0, stagger: 0.14, duration: 1.3, ease, scrollTrigger: { trigger: row, start: 'top 75%' } });
    });

    /* 7. 제작 과정: 타임라인 선 */
    $$('.process').forEach((sec) => {
      gsap.from($$('.process-head > *', sec), { opacity: 0, y: 40, stagger: 0.1, duration: 1.1, ease, scrollTrigger: { trigger: sec, start: 'top 75%' } });
      gsap.to($('.tl-line i', sec), { scaleY: 1, ease: 'none', scrollTrigger: { trigger: $('.timeline', sec), start: 'top 60%', end: 'bottom 60%', scrub: true } });
      $$('.tl-item', sec).forEach((it) => {
        gsap.from($('.tl-card', it), { x: it.classList.contains('right') ? 80 : -80, opacity: 0, duration: 1.2, ease, scrollTrigger: { trigger: it, start: 'top 75%' } });
        gsap.from($('.tl-dot', it), { scale: 0, duration: 0.5, ease: 'power3.out', scrollTrigger: { trigger: it, start: 'top 60%' } });
      });
    });

    /* 8. 룩북: 작은 창이 전체 화면으로 */
    $$('.lb-hero').forEach((sec) => {
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=160%', scrub: 1, pin: true } })
        .fromTo($('.lb-frame', sec), { clipPath: 'inset(16% 38% 16% 38%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
        .fromTo($('.lb-frame img', sec), { scale: 1.35 }, { scale: 1, ease: 'power2.inOut' }, 0)
        .to($('.lb-title .l', sec), { xPercent: -80, opacity: 0, ease: 'power2.in' }, 0.15)
        .to($('.lb-title .r', sec), { xPercent: 80, opacity: 0, ease: 'power2.in' }, 0.15)
        .from($('.lb-sub', sec), { opacity: 0, y: 20, duration: 0.3 }, 0.7);
    });
    $$('.lb-grid').forEach((sec) => {
      $$('.look', sec).forEach((lk) => {
        gsap.fromTo($('.media', lk), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: lk, start: 'top 90%' } });
      });
      const mid = $$('.lb-col', sec)[1];
      if (mid) gsap.fromTo(mid, { y: 120 }, { y: -120, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* 런웨이 */
    gsap.from('.runway-row figure', { y: 80, opacity: 0, stagger: 0.12, duration: 1.3, ease, scrollTrigger: { trigger: '.runway-row', start: 'top 80%' } });

    /* 9~10. 인터랙티브 구간 */
    gsap.from('.zone-note', { opacity: 0, y: -12, duration: 0.8, scrollTrigger: { trigger: '.index', start: 'top 60%' } });
    gsap.from('.index-head h2', { yPercent: 40, opacity: 0, duration: 1.2, ease, scrollTrigger: { trigger: '.index', start: 'top 70%' } });
    gsap.from('.index-row', { y: 40, opacity: 0, stagger: 0.07, duration: 1, ease, scrollTrigger: { trigger: '.index-list', start: 'top 85%' } });
    gsap.from('.card', { y: 80, opacity: 0, stagger: 0.1, duration: 1.2, ease, scrollTrigger: { trigger: '.card-grid', start: 'top 85%' } });
    gsap.from('.record-table tbody tr', { y: 24, opacity: 0, stagger: 0.05, duration: 0.9, ease, scrollTrigger: { trigger: '.record-table', start: 'top 80%' } });
    gsap.from('.contact-big, .contact-line, .contact-links', { y: 50, opacity: 0, stagger: 0.12, duration: 1.2, ease, scrollTrigger: { trigger: '.contact', start: 'top 65%' } });
  }

  /* 헤더의 현재 구간 이름 */
  const secText = $('.hdr-sec-text');
  let current = 'Intro';
  const setLabel = (t) => {
    if (t === current) return;
    current = t;
    gsap.killTweensOf(secText);
    gsap.to(secText, {
      yPercent: -100, duration: 0.2, ease: 'power2.in',
      onComplete: () => { secText.textContent = current; gsap.fromTo(secText, { yPercent: 100 }, { yPercent: 0, duration: 0.35, ease: 'power3.out' }); },
    });
  };
  $$('[data-label]').forEach((el) => {
    const t = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el;
    ScrollTrigger.create({ trigger: t, start: 'top 50%', end: 'bottom 50%', onToggle: (self) => self.isActive && setLabel(el.dataset.label) });
  });

  /* 스크롤 연출이 끝나는 지점에서 마우스 반응 켜기
     기본 포인터는 커스텀 커서가 실제로 마우스를 따라 움직이기 시작한 뒤에만 숨김 */
  let inZone = false, cursorLive = false;
  const syncCursor = () => document.body.classList.toggle('cursor-on', inZone && cursorLive);
  ScrollTrigger.create({
    trigger: '.zone', start: 'top 45%', end: 'max',
    onToggle: (self) => { inZone = self.isActive; syncCursor(); },
  });

  if (!reduce && window.initFlows) window.initFlows(); // Look 1 연기, Look 2 빛 배경 (flow.js)
  ScrollTrigger.sort();
  addEventListener('load', () => ScrollTrigger.refresh());
  if (reduce) $$('.mood video').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });

  /* ---------------- 클릭: 크게 보기 / 구간 이동 ---------------- */
  const lbx = $('.lbx');
  let lastFocus = null;
  const openLbx = (k) => {
    const d = R.lbx[k];
    const r = window.renderRatio((d.item && d.item.ratio) || '2/3');
    $('.lbx-inner').style.width = `min(86vw, calc(78svh * ${r.toFixed(4)}))`;
    $('.lbx-inner').innerHTML = window.renderMedia(d.item, { slot: d.item.slot || d.caption, player: true });
    $('.lbx-cap').textContent = d.caption;
    lastFocus = document.activeElement;
    lbx.hidden = false;
    requestAnimationFrame(() => lbx.classList.add('open'));
    $('.lbx-close').focus();
    if (!reduce) gsap.fromTo('.lbx-inner', { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' });
  };
  const closeLbx = () => {
    if (lbx.hidden) return;
    lbx.classList.remove('open');
    $$('.lbx video').forEach((v) => v.pause());
    setTimeout(() => { lbx.hidden = true; $('.lbx-inner').innerHTML = ''; }, 300);
    lastFocus && lastFocus.focus();
  };
  lbx.addEventListener('click', (e) => { if (!e.target.closest('video')) closeLbx(); });
  addEventListener('keydown', (e) => e.key === 'Escape' && closeLbx());
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lbx], [data-anchor]');
    if (!t) return;
    e.preventDefault();
    if (t.dataset.anchor) document.getElementById(t.dataset.anchor)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    else openLbx(+t.dataset.lbx);
  });

  if (!canHover) return;

  /* ---------------- 마우스 반응 ---------------- */
  /* 커스텀 커서 */
  const cursor = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), ctext = $('.cursor-text');
  gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
  gsap.set(ring, { scale: 0.42 });
  const dX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' }), dY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
  const rX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' }), rY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
  addEventListener('mousemove', (e) => {
    dX(e.clientX); dY(e.clientY); rX(e.clientX); rY(e.clientY);
    if (!cursorLive) { gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); cursorLive = true; syncCursor(); }
  });
  /* 창 밖으로 나가면 기본 포인터로 돌아감 */
  document.documentElement.addEventListener('mouseleave', () => { cursorLive = false; syncCursor(); });
  /* 기기 종류가 바뀌면(예: 창 크기 시험) 커스텀 커서를 끄고 기본 포인터 사용 */
  matchMedia('(hover: hover) and (pointer: fine)').addEventListener('change', (m) => { if (!m.matches) { cursorLive = false; syncCursor(); } });
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-cursor], a, button');
    const label = t && t.dataset.cursor;
    cursor.classList.toggle('is-big', !!label);
    if (label) ctext.textContent = label;
    gsap.to(ring, { scale: label ? 1 : t ? 0.2 : 0.42, duration: 0.45, ease: 'expo.out' });
  });

  /* 작업 목록: 제목에 올리면 사진이 커서를 따라옴 */
  const prev = $('.preview'), pItems = $$('.preview-item'), list = $('.index-list');
  gsap.set(prev, { xPercent: -50, yPercent: -50, scale: 0.6 });
  const pX = gsap.quickTo(prev, 'x', { duration: 0.7, ease: 'power3' }), pY = gsap.quickTo(prev, 'y', { duration: 0.7, ease: 'power3' });
  const pR = gsap.quickTo(prev, 'rotate', { duration: 0.8, ease: 'power3' });
  let lastX = 0;
  list.addEventListener('mousemove', (e) => {
    pX(e.clientX); pY(e.clientY);
    pR(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
    lastX = e.clientX;
  });
  $$('.index-row').forEach((row) => row.addEventListener('mouseenter', () => {
    pItems.forEach((p, i) => p.classList.toggle('on', i === +row.dataset.i));
    gsap.to(prev, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' });
  }));
  const hidePrev = () => gsap.to(prev, { opacity: 0, scale: 0.6, duration: 0.4, overwrite: 'auto' });
  list.addEventListener('mouseleave', hidePrev);
  addEventListener('scroll', () => { if (!list.matches(':hover')) hidePrev(); }, { passive: true });

  /* 카드: 커서 방향으로 3D 기울기 */
  $$('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(card, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 900, duration: 0.6, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'expo.out' }));
  });

  /* 사진: 올리면 확대되며 커서 쪽으로 살짝 움직이고, 재단선이 벌어지고, 같은 묶음의 다른 사진은 흐려짐 */
  $$('.look, .runway-row figure, .about-photo, .dev-panel, .tl-card .crop, .swatch, .mood-item, .toile').forEach((fig) => {
    const img = $('.media > img, .media > video', fig);
    const group = fig.closest('.lb-grid, .runway-row, .fabric-grid, .dev-track, .mood, .timeline, .toile-row');
    const o = { duration: 0.9, ease: 'power3' };
    const ix = img && gsap.quickTo(img, 'xPercent', o), iy = img && gsap.quickTo(img, 'yPercent', o);
    fig.addEventListener('mouseenter', () => {
      fig.classList.add('is-hot');
      group && group.classList.add('has-hot');
      if (img && !reduce) gsap.to(img, { scale: 1.08, duration: 0.9, ease: 'expo.out', overwrite: 'auto' });
    });
    fig.addEventListener('mousemove', (e) => {
      if (!img || reduce) return;
      const r = fig.getBoundingClientRect();
      ix(((e.clientX - r.left) / r.width - 0.5) * -6);
      iy(((e.clientY - r.top) / r.height - 0.5) * -6);
    });
    fig.addEventListener('mouseleave', () => {
      fig.classList.remove('is-hot');
      group && group.classList.remove('has-hot');
      if (img && !reduce) { gsap.to(img, { scale: 1, duration: 1, ease: 'expo.out', overwrite: 'auto' }); ix(0); iy(0); }
    });
  });

  /* 메일, 전화: 커서 근처 글자가 떠오름 */
  $$('.contact-line').forEach((line) => {
    const ci = $$('.ci', line);
    line.addEventListener('mousemove', (e) => {
      ci.forEach((c) => {
        const r = c.getBoundingClientRect();
        const f = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / 160);
        gsap.to(c, { yPercent: -26 * f, duration: 0.4, ease: 'power3.out' });
      });
    });
    line.addEventListener('mouseleave', () => gsap.to(ci, { yPercent: 0, duration: 0.7, ease: 'expo.out' }));
  });

  /* 버튼: 자석처럼 커서에 끌려옴 */
  $$('[data-magnetic]').forEach((el) => {
    const inner = $('span', el);
    const o = { duration: 0.7, ease: 'expo.out' };
    const xTo = gsap.quickTo(el, 'x', o), yTo = gsap.quickTo(el, 'y', o);
    const ixTo = gsap.quickTo(inner, 'x', o), iyTo = gsap.quickTo(inner, 'y', o);
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      xTo(x * 0.35); yTo(y * 0.35); ixTo(x * 0.15); iyTo(y * 0.15);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); ixTo(0); iyTo(0); });
  });
})();
