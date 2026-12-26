/* 첫 화면: 스크롤로 이어지는 한 장면
   1) 스케치가 그려짐  2) 오른쪽으로 비켜서며 이름이 나타남
   3) 스케치가 실사로 바뀌어 가운데로 나옴  4) 스튜디오를 지나 골목으로 걸어나오고, 소개가 그 위로 올라옴
   - 스케치 프레임: images/sketch  001~148.jpg   걸어나오는 프레임: images/walk  001~163.jpg
     (각 폴더의 l 은 큰 화면, s 는 휴대폰)
   - 속도를 바꾸려면 PACE 를 조절하세요. 클수록 천천히 진행됩니다. */
window.initSketch = function ({ reduce }) {
  const SKETCH = 148, WALK = 163, COUNT = SKETCH + WALK;
  const PACE = 1;
  const FRAME = { w: 1000, h: 1080, cx: 0.53, bodyW: 0.64 }; // cx: 인물 중심, bodyW: 가장 넓은 장면의 폭
  const sec = document.querySelector('.sketch');
  const canvas = sec.querySelector('.sketch-canvas');
  const ctx = canvas.getContext('2d');
  const narrow = () => innerWidth <= 768 || innerHeight >= innerWidth; // 휴대폰, 세로로 든 태블릿
  const set = innerWidth <= 768 ? 's' : 'l';
  const state = { frame: reduce ? SKETCH - 1 : 0, shift: reduce ? 1 : 0, walk: 0, burst: 0 };
  const imgs = new Array(COUNT);
  const ready = new Array(COUNT).fill(false);
  let vw = 0, vh = 0, queued = false;

  const nearest = (i) => {
    for (let d = 0; d < COUNT; d++) {
      if (ready[i - d]) return i - d;
      if (ready[i + d]) return i + d;
    }
    return -1;
  };
  const mix = (a, b, t) => a + (b - a) * t;

  function draw() {
    queued = false;
    ctx.clearRect(0, 0, vw, vh);
    const i = nearest(Math.round(state.frame));
    if (i < 0) return;
    /* 그리는 동안은 가운데, 완성되면 오른쪽 (휴대폰은 오른쪽 위로 작아지며 이름 자리를 비움) */
    const h0 = Math.min(vh, vw / (FRAME.bodyW * FRAME.w / FRAME.h));
    const h1 = narrow() ? Math.min(h0, vh * 0.6) : h0;
    const t = state.shift;
    let h = mix(h0, h1, t);
    let cx = mix(vw * 0.5, vw * (narrow() ? 0.66 : 0.77), t);
    let y = mix((vh - h0) / 2, narrow() ? vh * 0.05 : (vh - h1) / 2, t);
    const im = imgs[i];
    if (i < SKETCH) {
      const w = h * FRAME.w / FRAME.h;
      ctx.drawImage(im, cx - w * FRAME.cx, y, w, h);
      return;
    }
    /* 실사 프레임은 화면을 가득 채우는 크기까지 커지며 가운데로 옴 */
    const ratio = im.naturalWidth / im.naturalHeight;
    const full = Math.max(vh, vw / ratio);
    const k = state.walk;
    cx = mix(cx - h * 0.009, vw / 2, k); // 원본 영상에서 인물은 화면 중심보다 살짝 오른쪽
    y = mix(y, (vh - full) / 2, k);
    h = mix(h, full, k);
    ctx.drawImage(im, cx - h * ratio / 2, y, h * ratio, h);
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    vw = sec.clientWidth; vh = sec.clientHeight;
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingQuality = 'high';
    draw();
  }

  /* 서버가 잠깐 거절하면 간격을 두고 세 번까지 다시 받음 */
  function load(i, tries = 3) {
    return new Promise((done) => {
      const im = new Image();
      im.onload = () => { imgs[i] = im; ready[i] = true; queue(); done(); };
      im.onerror = () => (tries > 0 ? setTimeout(() => load(i, tries - 1).then(done), (4 - tries) * 800) : done());
      im.src = i < SKETCH ? `images/sketch/${set}/${String(i + 1).padStart(3, '0')}.jpg` : `images/walk/${set}/${String(i - SKETCH + 1).padStart(3, '0')}.jpg`;
    });
  }
  /* 듬성듬성 먼저 받고 사이를 채워, 다 받기 전에 스크롤해도 그림이 이어짐 */
  async function loadAll() {
    const order = [];
    const add = (from, to) => {
      order.push(to - 1);
      for (const step of [16, 8, 4, 2, 1]) for (let i = from; i < to; i += step) if (!order.includes(i)) order.push(i);
    };
    add(0, SKETCH); add(SKETCH, COUNT);
    let n = 0;
    await Promise.all(Array.from({ length: 8 }, async () => { while (n < order.length) await load(order[n++]); }));
  }

  new ResizeObserver(size).observe(sec);
  size();
  sec.classList.add('is-live');

  if (reduce) { load(SKETCH - 1); return; }
  loadAll();
  document.documentElement.classList.add('has-walk');

  /* 이름을 글자마다 따로 움직일 수 있게 분리. 원래 글줄은 숨겨 두고 자리를 재는 데 씀 */
  const svg = sec.querySelector('.sketch-name');
  const source = [...svg.querySelectorAll('tspan')];
  const letters = source.map((t) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    el.setAttribute('class', 'sketch-letter');
    el.textContent = t.textContent;
    el.setAttribute('y', t.parentNode.getAttribute('y'));
    svg.append(el);
    return el;
  });
  svg.classList.add('is-split');
  const place = () => {
    const size = parseFloat(getComputedStyle(svg).fontSize);
    source.forEach((t, i) => letters[i].setAttribute('x', `${t.getStartPositionOfChar(0).x / size}em`));
  };
  place();
  document.fonts.ready.then(place);
  document.fonts.addEventListener('loadingdone', place);

  /* 글자별 날아가는 방향(x, y: 화면 크기의 배수), 회전, 최종 크기, 출발 순서 */
  const FLIGHT = [
    [-1.2, -0.7, -160, 1.6, 0.10], [-0.45, -1.3, 120, 0.7, 0.22], [0.02, -1.3, -90, 2.2, 0.04], [0.3, -1.4, 200, 1.2, 0.16],
    [-1.25, 0.3, 110, 2.4, 0.02], [-0.8, 1.2, -200, 0.8, 0.20], [-0.2, 1.3, 75, 1.8, 0.12], [0.3, 1.35, -130, 2.6, 0.00],
    [0.85, 1.2, 150, 1.3, 0.18], [0.12, -1.5, 260, 0.9, 0.08], [1.25, 0.25, -110, 2.0, 0.14],
  ];
  const fly = () => letters.forEach((el, i) => {
    const [x, y, rot, size, delay] = FLIGHT[i % FLIGHT.length];
    const t = Math.min(1, Math.max(0, (state.burst - delay) / 0.76));
    const e = t * t * (0.45 + 0.55 * t); // 살짝 떠오른 뒤 가속
    el.style.transform = t ? `translate(${x * vw * e}px, ${y * vh * e}px) rotate(${rot * Math.pow(t, 1.5)}deg) scale(${1 + (size - 1) * e})` : '';
    el.style.visibility = t === 1 ? 'hidden' : '';
  });
  const hdrName = document.querySelector('.hdr-name');
  gsap.set(letters, { '--d': 1, fillOpacity: 0, strokeOpacity: 0 });
  gsap.set(hdrName, { autoAlpha: 0 });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec, start: 'top top', end: () => '+=' + innerHeight * PACE * tl.duration() * 0.0524, scrub: 0.5, pin: true,
    },
  });
  tl.to(state, { frame: SKETCH - 1, duration: 68, onUpdate: queue }, 0)
    .to('.sketch-cue', { autoAlpha: 0, duration: 4 }, 1)
    .to(state, { shift: 1, duration: 16, ease: 'power2.inOut', onUpdate: queue }, 69)
    .to(letters, { strokeOpacity: 1, duration: 0.1, stagger: 0.7 }, 75)
    .to(letters, { '--d': 0, duration: 11, stagger: 0.7 }, 75)
    .to(letters, { fillOpacity: 1, duration: 5, stagger: 0.7 }, 82)
    .from('.sketch-foot > *', { opacity: 0, y: 18, duration: 5, stagger: 1.5 }, 89)
    /* 영문 이름은 글자마다 사방으로 날아가고, 한글 이름과 설명은 옅어지며 사라짐. 인물은 실사로 바뀌며 가운데로 */
    .to(state, { burst: 1, duration: 18, onUpdate: fly }, 102)
    .to('.sketch-foot', { opacity: 0, y: -14, duration: 9, ease: 'sine.inOut' }, 102)
    .to(state, { walk: 1, duration: 14, ease: 'power1.inOut', onUpdate: queue }, 106)
    .fromTo(state, { frame: SKETCH - 1 }, { frame: SKETCH + 11, duration: 14, onUpdate: queue, immediateRender: false }, 106)
    /* 스튜디오가 그려지고, 현실이 되고, 골목으로 걸어나옴 */
    .to(state, { frame: COUNT - 1, duration: 80, onUpdate: queue }, 120)
    .to({}, { duration: 6 });

  /* 상단 이름은 히어로가 화면을 다 지나간 뒤에 표시 */
  const showName = (on) => gsap.to(hdrName, { autoAlpha: on ? 1 : 0, duration: 0.25, overwrite: true });
  ScrollTrigger.create({ trigger: '.about', start: 'top 8%', onEnter: () => showName(true), onLeaveBack: () => showName(false) });
};
