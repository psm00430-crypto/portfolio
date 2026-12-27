/* content.js 의 내용을 HTML 로 바꾸는 템플릿.
   브라우저(main.js)와 build.mjs 가 함께 사용합니다. */
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ratioNum = (r) => { const [a, b] = String(r).split('/').map(Number); return b ? a / b : a || 0.75; };

  /* 글자 분리: 단어 단위로 줄바꿈 유지 */
  const chars = (text) =>
    String(text).split(' ').map((w) =>
      `<span class="w">${[...w].map((c) => `<span class="ch"><span class="ci">${esc(c)}</span></span>`).join('')}</span>`
    ).join(' ');

  /* 사진, 또는 무엇을 넣을지 적힌 빈 자리 */
  function media(item, { slot = '', ratio = '2/3', cls = '', eager = false, player = false } = {}) {
    const r = (item && item.ratio) || ratio;
    if (item && item.video) {
      const attrs = player ? 'controls muted autoplay loop playsinline' : 'muted autoplay loop playsinline preload="auto" tabindex="-1"';
      return `<div class="media ${cls}" style="aspect-ratio:${r}"><video src="${esc(item.video)}" ${attrs} aria-label="${esc(item.alt || '')}"></video></div>`;
    }
    if (item && item.src) {
      return `<div class="media ${cls}" style="aspect-ratio:${r}"><img src="${esc(item.src)}" alt="${esc(item.alt || '')}" width="1200" height="${Math.round(1200 / ratioNum(r))}" ${eager ? '' : 'loading="lazy"'} decoding="async"></div>`;
    }
    const label = (item && item.slot) || slot;
    return `<div class="media ${cls}" data-slot="${esc(label)}" style="aspect-ratio:${r}"><span class="slot-label">${esc(label)}<br>${esc(String(r).replace('/', ':'))} 비율</span></div>`;
  }

  function render(P) {
    const LBX = [];
    const reg = (item, caption) => (LBX.push({ item, caption }), LBX.length - 1);

    const collection = (c) => {
      const [hero, ...rest] = c.looks;
      const cols = [[], [], []];
      rest.forEach((l, i) => cols[i % 3].push({ l, n: i + 2 }));
      const speeds = [0.5, 1.2, 0.7, 1.5, 0.4, 1.1, 0.8, 1.3];
      const panels = [...c.sketches, c.flats];
      return `
      <section class="col-intro" id="look-${esc(c.number)}" data-label="Look ${esc(c.number)}">
        <div class="col-num" aria-hidden="true">${esc(c.number)}</div>
        <div class="col-intro-inner container">
          <div class="col-head">
            <h2 class="col-title">${chars(c.title)}</h2>
            <p class="col-title-ko">${esc(c.titleKo)}</p>
            <p class="meta">Look ${esc(c.number)}, ${esc(c.season)}</p>
          </div>
          <div class="kw-wrap">
            <p class="meta">키워드</p>
            <ol class="kw-stack">${c.keywords.map((k, i) => `<li class="kw"><span class="kw-n">${i + 1}</span>${esc(k)}</li>`).join('')}</ol>
          </div>
          <p class="col-concept">${esc(c.concept)}</p>
        </div>
      </section>

      <section class="mood" data-label="Look ${esc(c.number)} 무드">
        <div class="mood-head">
          <h3 class="sec-title">Research and mood</h3>
          <p class="meta">Look ${esc(c.number)}의 영감 이미지</p>
        </div>
        ${c.mood.map((m, i) => `
          <figure class="mood-item m${i + 1} crop" data-speed="${speeds[i % 8]}">${m.video
            ? `<button type="button" class="card-hit" data-lbx="${reg(m, m.alt || m.slot)}" data-cursor="재생" aria-label="${esc(m.alt || m.slot)} 크게 보기">${media(m)}</button>`
            : media(m)}</figure>`).join('')}
      </section>

      <section class="palette container" data-label="Look ${esc(c.number)} 컬러와 소재">
        <div class="split-head">
          <h3 class="sec-title">Colour</h3>
          <p class="meta">Look ${esc(c.number)}에 쓰인 컬러</p>
        </div>
        <div class="stripes">${c.palette.map((p) => `
          <div class="stripe" style="--c:var(${esc(p.token)})">
            <span class="stripe-name">${esc(p.name)}</span>${p.hex ? `<span class="stripe-hex">${esc(p.hex)}</span>` : ''}<span class="stripe-note">${esc(p.note)}</span>
          </div>`).join('')}
        </div>
      </section>

      <section class="fabric container" data-label="Look ${esc(c.number)} 컬러와 소재">
        <div class="split-head">
          <h3 class="sec-title">Material</h3>
          <p class="meta">원단과 부자재</p>
        </div>
        <div class="fabric-grid">${c.fabrics.map((f) => `
          <figure class="swatch">
            ${media(f, { slot: f.name + ' 스와치', ratio: '1/1' })}
            <figcaption><b>${esc(f.name)}</b><span>${esc(f.note)}</span></figcaption>
          </figure>`).join('')}
        </div>
      </section>

      <section class="dev" data-label="Look ${esc(c.number)} 디자인 전개">
        <div class="dev-track">
          <div class="dev-intro">
            <h3 class="sec-title">Design development</h3>
            <p>${esc(c.devText)}</p>
          </div>
          ${panels.map((d) => `
          <figure class="dev-panel crop" style="--w:${ratioNum(d.ratio || '3/4').toFixed(4)}">
            ${media(d, { slot: `Look ${c.number} ${d.caption}`, ratio: d.ratio || '3/4' })}
            <figcaption class="dev-cap"><b>${esc(d.caption)}</b><span>${esc(d.kind)}</span></figcaption>
          </figure>`).join('')}
        </div>
        <div class="dev-bar" aria-hidden="true"><i></i></div>
      </section>
${c.toiles && c.toiles.length ? `
      <section class="toiles container" data-label="Look ${esc(c.number)} 가봉">
        <div class="split-head">
          <h3 class="sec-title">Toile</h3>
          <p class="meta">Look ${esc(c.number)} 가봉, 누르면 크게 볼 수 있습니다</p>
        </div>
        <div class="toile-row">${c.toiles.map((d) => `
          <figure class="toile">
            <button type="button" class="card-hit" data-lbx="${reg(d, `Look ${c.number}, ${d.caption}`)}" data-cursor="크게" aria-label="${esc(d.alt || d.caption)} 크게 보기">${media({ ...d, ratio: '1/2' })}</button>
            <figcaption>${esc(d.caption)}</figcaption>
          </figure>`).join('')}
        </div>
      </section>
` : ''}
      <section class="process container" data-label="Look ${esc(c.number)} 제작 과정">
        <div class="process-head">
          <h3 class="sec-title">Making</h3>
          <p class="meta">Look ${esc(c.number)}을 만든 순서</p>
        </div>
        <ol class="timeline">
          <li class="tl-line" aria-hidden="true"><i></i></li>
          ${c.process.map((s, i) => `
          <li class="tl-item ${i % 2 ? 'right' : 'left'}">
            <span class="tl-dot" aria-hidden="true"></span>
            <div class="tl-card">
              <div class="crop">${media(s, { slot: `Look ${c.number} 제작 사진, ${s.step}`, ratio: '4/3' })}</div>
              <h4><span class="tl-n">${i + 1}</span>${esc(s.step)}</h4>
              <p>${esc(s.text)}</p>
            </div>
          </li>`).join('')}
        </ol>
      </section>

      <section class="lb-hero" data-label="Look ${esc(c.number)} 룩북">
        <div class="lb-frame">${media(hero, { cls: 'fill' })}</div>
        <h3 class="lb-title"><span class="l">Look</span><span class="r">book</span></h3>
        <p class="lb-sub">${esc(c.title)}, ${esc(c.titleKo)}</p>
      </section>

      <section class="lb-grid container" data-label="Look ${esc(c.number)} 룩북">
        ${cols.map((col) => `<div class="lb-col">${col.map(({ l, n }) => `
          <figure class="look crop">
            ${media(l)}
            <figcaption lang="en">${esc(l.view || c.title)}</figcaption>
          </figure>`).join('')}</div>`).join('')}
      </section>`;
    };

    const w = P.works;
    const selected = P.collections.flatMap((c) => c.looks.slice(1, 5).map((l, i) => ({ l, c, n: i + 2 })));

    const html = `
    <section class="sketch" id="top" data-label="Intro">
      <img class="sketch-still" src="images/sketch/l/148.jpg" alt="박상민의 Look 1 연필 스케치, 부푼 볼륨의 크롭 아우터와 팬츠를 입은 전신" width="1000" height="1080">
      <canvas class="sketch-canvas" aria-hidden="true"></canvas>
      <div class="sketch-inner container">
        <h1 class="sketch-h1"><span class="visually-hidden">${esc(P.nameKo)}, ${esc(P.name)}</span>
          <svg class="sketch-name" aria-hidden="true" focusable="false">${String(P.name).split(' ').map((w, i) => `<text x="0" y="${(0.8 + i * 0.94).toFixed(2)}em">${[...w].map((c) => `<tspan>${esc(c)}</tspan>`).join('')}</text>`).join('')}</svg>
        </h1>
        <div class="sketch-foot">
          <p class="sketch-ko">${esc(P.nameKo)}</p>
          <p class="sketch-sub">${esc(P.statement)}</p>
          <p class="sketch-meta">${esc(P.role)}, ${esc(P.focus)}<br>${esc(P.school)}</p>
        </div>
      </div>
      <p class="sketch-cue">스크롤하면 스케치가 그려집니다</p>
    </section>

    <section class="about container" data-label="소개">
      <figure class="about-photo crop">${media(P.about.photo, { slot: P.about.photo.slot, ratio: '4/5' })}</figure>
      <div class="about-text">
        <h2 class="sec-title">${esc(P.about.heading)}</h2>
        <div class="about-lead">${P.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <dl class="facts">${P.about.facts.map((f) => `<div class="fact"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}</dl>
      </div>
    </section>

    <section class="grad container" id="graduation" data-label="졸업작품">
      <h2 class="grad-title">${esc(P.graduation.title)}</h2>
      <p class="grad-en">${esc(P.graduation.titleEn)}</p>
      <p class="grad-concept">${esc(P.graduation.concept)}</p>
      <div class="grad-points">${P.graduation.points.map((p) => `
        <div class="grad-point"><h3>${esc(p.head)}</h3><p>${esc(p.text)}</p></div>`).join('')}
      </div>
    </section>

    ${P.collections.map(collection).join('')}

    <section class="runway container" id="runway" data-label="런웨이">
      <div class="split-head">
        <h2 class="sec-title">${esc(P.runway.title)}</h2>
        <p class="meta">${esc(P.runway.caption)}</p>
      </div>
      <div class="runway-row">${P.runway.photos.map((r) => `<figure class="crop">${media(r)}</figure>`).join('')}</div>
    </section>

    <div class="zone">
      <section class="index container" data-label="작업 목록">
        <p class="zone-note">여기서부터는 마우스를 올리면 반응합니다</p>
        <div class="index-head">
          <h2>Index</h2>
          <p class="meta">작업 ${w.length}개</p>
        </div>
        <ul class="index-list" role="list">
          ${w.map((x, i) => {
            const attr = x.anchor ? `href="#${esc(x.anchor)}" data-anchor="${esc(x.anchor)}" data-cursor="이동"`
              : x.url ? `href="${esc(x.url)}" target="_blank" rel="noopener" data-cursor="열기" aria-label="${esc(x.title)}, 새 창에서 사이트 열기"`
              : `href="#" role="button" data-lbx="${reg(x, x.title)}" data-cursor="보기"`;
            return `
            <li><a class="index-row" data-i="${i}" ${attr}>
              <span class="ir-num">${i + 1}</span>
              <span class="ir-title">${esc(x.title)}</span>
              <span class="ir-cat">${esc(x.category)}</span>
              <span class="ir-year">${esc(x.year)}</span>
            </a></li>`;
          }).join('')}
        </ul>

        <div class="cards">
          <div class="index-head index-head--sub">
            <h3 class="sec-title">Selected looks</h3>
            <p class="meta">누르면 크게 볼 수 있습니다</p>
          </div>
          <div class="card-grid">
            ${selected.map(({ l, c, n }) => `
            <figure class="card crop">
              <button type="button" class="card-hit" data-tilt data-cursor="크게" data-lbx="${reg(l, `${c.title}, ${c.titleKo}`)}" aria-label="${esc(l.alt || c.title)} 사진 크게 보기">
                <span class="card-img">${media(l)}</span>
              </button>
              <figcaption class="card-cap"><b>${esc(c.title)}</b><span>Look ${esc(c.number)}</span></figcaption>
            </figure>`).join('')}
          </div>
        </div>
      </section>

      <section class="record container" id="record" data-label="이력">
        <h2 class="sec-title">Record</h2>
        <table class="record-table">
          <thead><tr><th scope="col">시기</th><th scope="col">구분</th><th scope="col">내용</th><th scope="col">비고</th></tr></thead>
          <tbody>${P.record.map((r) => `
            <tr><td class="num">${esc(r.date)}</td><td>${esc(r.kind)}</td><td>${esc(r.what)}</td><td>${esc(r.note)}</td></tr>`).join('')}
          </tbody>
        </table>
      </section>

      <section class="contact container" id="contact" data-label="연락처">
        <h2 class="contact-big">Contact</h2>
        <ul class="contact-lines" role="list">
          <li><a class="contact-line" href="mailto:${esc(P.contact.email)}" data-cursor="메일" aria-label="메일 ${esc(P.contact.email)}"><svg class="contact-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg><span class="contact-txt">${chars(P.contact.email)}</span></a></li>
          ${P.contact.phone ? `<li><a class="contact-line" href="tel:${esc(P.contact.phone.replace(/[^0-9+]/g, ''))}" data-cursor="전화" aria-label="전화 ${esc(P.contact.phone)}"><svg class="contact-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg><span class="contact-txt">${chars(P.contact.phone)}</span></a></li>` : ''}
        </ul>
        <div class="contact-links">
          <a class="btn btn--ghost" data-magnetic href="${esc(P.contact.instagramUrl)}" target="_blank" rel="noopener"><span>Instagram ${esc(P.contact.instagram)}</span></a>
          ${P.contact.cv
            ? `<a class="btn btn--ghost" data-magnetic href="${esc(P.contact.cv)}" download><span>이력서 내려받기</span></a>`
            : `<a class="btn btn--ghost" data-magnetic href="#record"><span>이력 보기</span></a>`}
          <a class="btn btn--ghost" data-magnetic href="#top"><span>맨 위로</span></a>
        </div>
        <footer class="foot">
          <p>${esc(P.nameKo)} ${esc(P.name)}, ${esc(P.year)}</p>
          <p>${esc(P.school)}</p>
        </footer>
      </section>
    </div>`;

    const preview = w.map((x) => `<div class="preview-item">${media(x, { cls: 'fill' })}</div>`).join('');
    return { html, preview, lbx: LBX };
  }

  root.renderPortfolio = render;
  root.renderMedia = media;
  root.renderRatio = ratioNum;
})(typeof window !== 'undefined' ? window : globalThis);
