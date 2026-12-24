/* Look 1, 2 배경: 스크롤을 따라 흐르고, 나뭇가지처럼 갈라져 뻗는 연기와 빛
   - 선이 아니라 반투명한 막을 여러 겹 겹쳐 그리고 흐리게 번지게 함
   - 뒤로 갈수록 가지가 길고 촘촘해짐
   - 아래 두 묶음에서 값을 바꾸면 됨
     ink: 막의 진하기, haze: 주변 번짐, core: 가운데 흰 빛의 세기(0이면 없음), rgb/mid/tip: 뿌리에서 끝까지의 색, width: 굵기, curl: 끝이 말리는 정도, seed: 가지 모양 */
window.initFlows = function () {
  document.documentElement.classList.add('has-flow');
  /* Look 1: 검은 연기 */
  flow({ from: '#look-1', to: '#look-2', lead: 0, name: 'smoke', rgb: '13,16,18', mid: '13,16,18', tip: '13,16,18', ink: 0.5, haze: 1, core: 0, width: 1, curl: 1, wobble: 1, seed: 20261 });
  /* Look 2: 흰 배경 위의 가는 빛줄기. 가운데는 희고, 가장자리만 상앗빛에서 끝의 옅은 라벤더로 감돎 */
  flow({ from: '#look-2', to: '#runway', lead: 0.75, name: 'light', rgb: '243,221,190', mid: '243,214,204', tip: '196,204,250', ink: 1.3, haze: 1.2, core: 1, width: 0.26, curl: 0.55, wobble: 0.6, seed: 4302 });
};

function flow(o) {
  const FLOW = 0.8, GAP = 230, STEP = 14; // FLOW: 스크롤 대비 자라는 속도, GAP: 큰 가지 사이 간격(px)
  const canvas = document.createElement('canvas');
  canvas.className = `flow flow--${o.name}`;
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const { sin, cos, PI, min, max, pow } = Math;
  const clamp = (v) => min(1, max(0, v));

  let seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let vw = 0, vh = 0, unit = 0, world = 0, limbs = [], pos = 0, running = false, last = 0;
  const st = { start: 0, end: 0 };

  const trunkX = (y) => vw * (0.5 + 0.17 * sin(y / 820 + 0.6) + 0.05 * sin(y / 310) + 0.012 * sin(y / 118));
  const sway = (y, t) => 6 * sin(y / 240 + t * 0.35);

  /* 가지 하나: 줄기 방향으로 나와 바깥으로 휘고, 끝에서 말림 */
  function limb(x, y, angle, side, len, depth) {
    const n = max(6, Math.round(len / STEP));
    const pts = [];
    const open = 0.75 + rnd() * 0.6, curl = (0.1 + rnd() * 0.2) * o.curl, wob = rnd() * 6;
    let a = angle;
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      pts.push({ x, y, nx: -sin(a), ny: cos(a) });
      a -= side * (open * 2.4 * pow(1 - s, 2) / n + curl * pow(s, 3)) + 0.075 * o.wobble * sin(i * 0.3 + wob);
      x += cos(a) * STEP; y += sin(a) * STEP;
    }
    const kids = [];
    if (depth < 3) {
      const count = depth === 1 ? 3 : 2;
      for (let k = 0; k < count; k++) {
        const at = Math.round(n * (0.22 + 0.5 * (k + rnd() * 0.7) / count));
        const p = pts[at], ang = Math.atan2(-p.nx, p.ny);
        const sd = (k % 2 ? side : -side);
        kids.push({ at, limb: limb(p.x, p.y, ang, sd, len * (0.38 + rnd() * 0.26), depth + 1) });
      }
    }
    let far = 0;
    const reach = pts.map((p) => (far = max(far, Math.hypot(p.x - pts[0].x, p.y - pts[0].y))));
    return { pts, reach, n, depth, kids, phase: rnd() * 6.28, strands: 8 - depth, spread: (74 - depth * 16) * (0.7 + rnd() * 0.6) };
  }

  function build() {
    seed = o.seed;
    limbs = [];
    let side = 1;
    for (let y = vh * 0.12; y < world; y += GAP * (0.65 + rnd() * 0.7) * (1.15 - 0.4 * y / world)) {
      const grow = 0.6 + 0.65 * y / world;
      const slope = (trunkX(y + 4) - trunkX(y - 4)) / 8;
      limbs.push({ y, limb: limb(trunkX(y), y, PI / 2 - Math.atan(slope), side, unit * (0.34 + rnd() * 0.3) * grow, 1) });
      side = rnd() < 0.8 ? -side : side;
    }
  }

  /* 연기의 옅은 번짐: 흐린 점을 겹쳐 찍음 */
  const makePuff = (rgb) => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const p = c.getContext('2d'), g = p.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(0.4, `rgba(${rgb},.38)`); g.addColorStop(1, `rgba(${rgb},0)`);
    p.fillStyle = g; p.fillRect(0, 0, 128, 128);
    return c;
  };
  const puff = makePuff(o.rgb);
  const haze = (x, y, d, a) => { if (a > 0.002) { ctx.globalAlpha = min(1, a); ctx.drawImage(puff, x - d / 2, y - d / 2, d, d); } };
  const ink = (a, rgb = o.rgb) => `rgba(${rgb},${a.toFixed(3)})`;

  /* 이웃한 두 흐름 사이를 반투명하게 채움. 막이 접혀 겹치는 곳만 자연스럽게 짙어짐 */
  function veils(count, layers, point, alpha) {
    let prev = null;
    for (let k = 0; k < layers; k++) {
      const row = [];
      for (let i = 0; i < count + 1; i++) row.push(point(min(i, count), k));
      if (prev) {
        ctx.globalAlpha = min(1, alpha(k));
        ctx.beginPath();
        prev.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        for (let i = row.length - 1; i >= 0; i--) ctx.lineTo(row[i][0], row[i][1]);
        ctx.fill();
      }
      prev = row;
    }
  }

  function glow(count, point, style, width, alpha) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = style; ctx.lineWidth = width; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < count + 1; i++) { const p = point(min(i, count)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke();
  }

  function drawLimb(b, grown, dx, dy, t, out) {
    if (grown <= 0) return;
    out *= clamp(grown * 4); // 막 돋은 가지는 옅게
    const tip = b.n * grown;
    const off = (i) => 16 * pow(i / b.n, 1.3) * sin(i / 7 - t * 0.55 + b.phase);
    const at = (i, o) => {
      const lo = min(b.n - 1, Math.floor(i)), f = i - lo, p = b.pts[lo], q = b.pts[lo + 1];
      return [dx + p.x + (q.x - p.x) * f + p.nx * o, dy + p.y + (q.y - p.y) * f + p.ny * o];
    };
    const root = b.pts[0], size = max(8, b.reach[min(b.n, Math.ceil(tip))]);
    const g = ctx.createRadialGradient(dx + root.x, dy + root.y, 0, dx + root.x, dy + root.y, size * 1.04);
    g.addColorStop(0, ink(0.75)); g.addColorStop(0.35, ink(1)); g.addColorStop(0.75, ink(0.55, o.mid)); g.addColorStop(1, ink(0, o.tip));
    if (b.depth === 1) for (let i = 2; i < tip; i += 2) { const p = at(i, off(i)); haze(p[0], p[1], o.width * (70 + 110 * i / b.n), 0.022 * o.haze * (1 - i / tip) * out); }
    ctx.fillStyle = g;
    veils(tip, b.strands,
      (i, k) => {
        const u = i / b.n, ph = b.phase + k * 0.8;
        return at(i, off(i) + o.width * (5 + b.spread * pow(u, 0.75)) * sin(i / (10 + k * 0.7) + ph * (0.35 + u) - t * 0.4));
      },
      (k) => o.ink * [0, 0.17, 0.14, 0.11][b.depth] * (0.6 + 0.4 * sin(b.phase + k * 2.3)) * out);
    if (o.core) {
      /* 흰 빛 둘레에 좁고 진한 빛무리, 그 위에 흰 심 */
      const d = [0, 34, 25, 18][b.depth];
      for (let i = 0; i < tip; i += 0.6) { const p = at(i, off(i)); haze(p[0], p[1], d * (1 - 0.4 * i / b.n), 0.34 * o.core * pow(1 - i / tip, 0.7) * out); }
      const w = ctx.createRadialGradient(dx + root.x, dy + root.y, 0, dx + root.x, dy + root.y, size);
      w.addColorStop(0, 'rgba(255,255,255,1)'); w.addColorStop(0.6, 'rgba(255,255,255,.9)'); w.addColorStop(1, 'rgba(255,255,255,0)');
      glow(tip, (i) => at(i, off(i)), w, [0, 3, 2, 1.4][b.depth], out);
    }
    for (const k of b.kids) {
      const p = b.pts[k.at], o = off(k.at);
      drawLimb(k.limb, clamp((tip - k.at) / (b.n * 0.5)), dx + p.nx * o, dy + p.ny * o, t, out);
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, vw, vh);
    const tip = pos * FLOW;
    const cam = max(0, tip - vh * 0.74);
    const out = clamp((st.end - st.start - pos - vh * 0.25) / (vh * 0.7));
    if (tip <= 0 || out <= 0) return;
    ctx.save();
    ctx.translate(0, -cam);
    ctx.lineJoin = 'round';
    const from = Math.floor(max(0, cam - 40) / STEP) * STEP;
    const count = (tip - from) / STEP;
    const X = (v) => trunkX(v) + sway(v, t);
    for (let v = from; v < tip; v += 26) haze(X(v), v, o.width * (190 + 70 * sin(v / 210)), 0.032 * o.haze * clamp((tip - v) / 320) * out);
    const g = ctx.createLinearGradient(0, tip - 420, 0, tip);
    g.addColorStop(0, ink(1)); g.addColorStop(0.5, ink(0.6)); g.addColorStop(1, ink(0));
    ctx.fillStyle = g;
    veils(count, 11,
      (i, k) => {
        const v = min(tip, from + i * STEP);
        const wide = o.width * (14 + 58 * pow(0.5 + 0.5 * sin(v / 330 + 1), 1.4) + 40 * clamp(1 - (tip - v) / 380)); // 모였다가 풀어지고, 앞쪽 끝은 퍼짐
        return [X(v) + wide * sin(v / (190 + k * 9) + k * 0.62 - t * 0.3), v];
      },
      (k) => o.ink * 0.16 * (0.6 + 0.4 * sin(k * 2.1)) * out);
    if (o.core) {
      for (let v = from; v < tip; v += 9) haze(X(v), v, 48 + 10 * sin(v / 170), 0.34 * o.core * clamp((tip - v) / 320) * out);
      const w = ctx.createLinearGradient(0, tip - 300, 0, tip);
      w.addColorStop(0, 'rgba(255,255,255,1)'); w.addColorStop(1, 'rgba(255,255,255,0)');
      glow(count, (i) => { const v = min(tip, from + i * STEP); return [X(v), v]; }, w, 4.5, out);
    }
    const reach = unit * 1.1;
    for (const l of limbs) {
      if (l.y > tip) break;
      if (l.y < cam - reach) continue;
      drawLimb(l.limb, clamp((tip - l.y) / (vh * 0.62)), sway(l.y, t), 0, t, out);
    }
    ctx.restore();
  }

  function frame(now) {
    if (!running) return;
    const dt = min(50, now - last || 16); last = now;
    const goal = scrollY - st.start;
    pos += (goal - pos) * (Math.abs(goal - pos) > vh * 3 ? 1 : 1 - Math.exp(-dt / 110));
    draw(now / 1000);
    requestAnimationFrame(frame);
  }
  const run = (on) => {
    if (on === running) return;
    running = on;
    if (on) { last = 0; pos = scrollY - st.start; requestAnimationFrame(frame); }
    else ctx.clearRect(0, 0, vw, vh);
  };
  function size() {
    const dpr = o.width < 1 ? 1 : 0.6; // 흐린 연기는 낮은 해상도로 충분하고 가벼움
    vw = document.documentElement.clientWidth; vh = innerHeight; unit = min(max(vw, 520), 1300);
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    world = (st.end - st.start) * FLOW + vh;
    build();
  }
  /* 고정 구간의 길이까지 모두 반영된 뒤, 실제 화면에서 시작과 끝 위치를 잼 */
  const top = (q) => { const el = document.querySelector(q); return (el.closest('.pin-spacer') || el).getBoundingClientRect().top + scrollY; };
  const check = () => run(scrollY >= st.start && scrollY < st.end);
  const measure = () => {
    st.start = top(o.from);
    st.end = top(o.to) - innerHeight * o.lead;
    size();
    check();
  };
  ScrollTrigger.addEventListener('refresh', measure);
  addEventListener('scroll', check, { passive: true });
  measure();
}
