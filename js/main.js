// ============================================================
//  Builds the page from content.js and wires up everything:
//  menu + scroll spy, CRT jumps, glitchy titles, tabs, carousels,
//  experience rows, project filter/search/pop-ups, case study,
//  blog reader, lightbox, video, dark mode, pause motion.
// ============================================================
{
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const body = document.body;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const rot = i => [-2, 1.5, -1, 2, -1.5, 1][i % 6];
  const tapes = ['rgba(255,232,0,.85)', 'rgba(255,72,176,.6)', 'rgba(0,120,191,.45)'];

  // ---------- Hide spots still waiting on content ----------
  // Anything that's only "[a bracketed note]" stays off the page until it's filled in.
  const blank = v => typeof v === 'string' && /^\s*\[[^\]]*\]\s*$/.test(v);
  S.photos = S.photos.filter(p => p.src);
  S.scraps = S.scraps.filter(s => s.src || !blank(s.caption));
  S.posts = S.posts.filter(p => !p.body.every(blank));
  const hide = el => { if (el) el.style.display = 'none'; };
  $$('main p, .sheet p').forEach(p => { if (blank(p.textContent)) hide(p.closest('.step') || p); });
  if (S.photos.length < 2) hide($('.carousel__ctrl'));
  if (!S.scraps.length) { hide($('#scraps')); hide($('#scraps').previousElementSibling); }
  if (!S.resumePdf || S.resumePdf === '#') { hide($('#resumeUpdated').closest('p')); hide($('#resumeOpen').closest('.btns')); }
  if (blank(S.resumeUpdated)) hide($('#resumeUpdated').closest('p'));
  hide($('.paper__stamp'));

  // ---------- Fill in the simple bits ----------
  const marq = S.marquee.map(w => `${esc(w)}<i>✦</i>`).join('');
  $('#marquee').innerHTML = `<span>${marq}</span><span>${marq}</span>`;
  $('#resumeUpdated').textContent = S.resumeUpdated;
  $('#resumeOpen').href = S.resumePdf;
  $('#resumeDl').href = S.resumePdf;
  [['#mailLink', 'mailto:' + S.email, S.email], ['#fMail', 'mailto:' + S.email], ['#liLink', S.linkedin], ['#fLi', S.linkedin], ['#ghLink', S.github], ['#fGh', S.github]]
    .forEach(([sel, href, text]) => { const a = $(sel); a.href = href; if (text) a.textContent = text; });

  // Toolstack
  $('#tools').innerHTML = S.tools.map((g, i) => `
    <div class="tool" style="--r:${[-1, 1, -.5, 1.5][i % 4]}deg">
      <p class="tool__name" style="background:${{ yellow: '#FFE800', pink: '#FF8FCF', blue: '#8FD0FF' }[g.color]}">${esc(g.name)}</p>
      <div class="tags">${g.items.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    </div>`).join('');

  // ---------- Experience ----------
  const plus = '<svg class="job__plus" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg>';
  $('#jobs').innerHTML = S.jobs.map((j, i) => `
    <div class="job">
      <button class="job__row" aria-expanded="${i === 0}" aria-controls="job${i}">
        <span class="job__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="job__head"><span class="job__name">${esc(j.title)}</span><span class="job__org">${esc(j.org)} <span class="job__when">· ${esc(j.dates)}</span></span></span>
        ${plus}
      </button>
      <div class="acc${i === 0 ? ' is-open' : ''}" id="job${i}"><div><div class="job__body">
        <p>${esc(j.desc)}</p>
        <div class="tags">${j.tags.map(t => `<span class="tag tag--fill">${esc(t)}</span>`).join('')}</div>
      </div></div></div>
    </div>`).join('');
  $$('.job__row').forEach(row => row.addEventListener('click', () => {
    const open = row.getAttribute('aria-expanded') === 'true';
    $$('.job__row').forEach(r => { r.setAttribute('aria-expanded', 'false'); r.nextElementSibling.classList.remove('is-open'); });
    if (!open) { row.setAttribute('aria-expanded', 'true'); row.nextElementSibling.classList.add('is-open'); }
  }));

  // ---------- About tabs ----------
  const tabs = [$('#tab-work'), $('#tab-self')];
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    if (typeof spy === 'function') { current = ''; spy(); }
  }));
  $('[role="tablist"]').addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = tabs[(i + 1) % 2]; n.focus(); n.click();
  });

  // Photo carousel
  const tints = ['dots-yellow', 'dots-blue', 'dots-pink'];
  $('#photoTrack').innerHTML = S.photos.map((p, i) => p.src
    ? `<div class="shot has-img" style="aspect-ratio:auto"><img src="${esc(p.src)}" alt="${esc(p.alt || '')}"></div>`
    : `<div class="shot ${tints[i % 3]}" style="aspect-ratio:auto"><span>${esc(p)}</span></div>`).join('');
  let photo = 0;
  const setPhoto = n => {
    photo = (n + S.photos.length) % S.photos.length;
    $$('#photoTrack > div').forEach(d => d.style.transform = `translateX(-${photo * 100}%)`);
    $('#photoCount').textContent = `photo ${photo + 1} of ${S.photos.length}`;
  };
  $('#photoPrev').onclick = () => setPhoto(photo - 1);
  $('#photoNext').onclick = () => setPhoto(photo + 1);
  setPhoto(0);

  // Bookshelf
  let book = -1;
  const bookHint = '<span class="muted">pick a book to see what it is</span>';
  $('#shelf').innerHTML = S.books.map((b, i) => `<button class="cover cover--${b.color}${b.img ? ' has-img' : ''}" data-i="${i}"${b.accent ? ` style="--accent:${esc(b.accent)}"` : ''} aria-label="${esc(b.title)} by ${esc(b.by)}">${b.img ? `<img src="${esc(b.img)}" alt="" loading="lazy">` : `<span>${esc(b.short)}</span>`}</button>`).join('');
  const setBook = n => {
    if (n === book) n = -1; // pressing the open book again puts it back
    book = n;
    $$('.cover').forEach((c, i) => { c.classList.toggle('is-on', i === n); c.setAttribute('aria-pressed', i === n); });
    const b = S.books[n];
    $('#shelfNow').innerHTML = b ? `<strong>${esc(b.title)}</strong> · ${esc(b.by)} <span class="muted">· ${n + 1} of ${S.books.length}</span>` : bookHint;
  };
  $$('.cover').forEach(c => c.onclick = () => setBook(+c.dataset.i));
  $('#shelfNow').innerHTML = bookHint;

  // Record crate
  $('#crate').innerHTML = S.albums.map((a, i) => `<button class="sleeve sleeve--${a.color}" data-i="${i}" style="${a.label ? `--label:${esc(a.label)};` : ''}${a.wear ? `--wear:${a.wear[0]};--wear-rot:${a.wear[1]}deg;--wear-x:${a.wear[2]}%;` : ''}" aria-label="${esc(a.title)} by ${esc(a.by)}"><span class="sleeve__disc" aria-hidden="true"></span>${a.img ? `<span class="sleeve__face has-img"><img src="${esc(a.img)}" alt="" loading="lazy"></span>` : `<span class="sleeve__face dots-${a.color}"><span class="sleeve__title">${esc(a.title)}</span><span class="sleeve__by">${esc(a.by)}</span></span>`}</button>`).join('');
  let album = -1;
  const albumHint = '<span class="muted">pick a record to spin it</span>';
  const setAlbum = n => {
    if (n === album) n = -1; // pressing the spinning record again stops it
    album = n;
    $$('.sleeve').forEach((s, i) => { s.classList.toggle('is-on', i === n); s.setAttribute('aria-pressed', i === n); });
    const a = S.albums[n];
    $('#crateNow').innerHTML = a ? `now spinning: <strong>${esc(a.title)}</strong> · ${esc(a.by)} <span class="muted">· ${n + 1} of ${S.albums.length}</span>` : albumHint;
  };
  $$('.sleeve').forEach(s => s.onclick = () => setAlbum(+s.dataset.i));
  $('#crateNow').innerHTML = albumHint;

  // Scrapbook + lightbox
  $('#scraps').innerHTML = S.scraps.map((s, i) => `
    <button class="snap" data-i="${i}" style="--r:${rot(i)}deg" aria-label="Enlarge ${esc(s.label)}">
      <span class="shot dots-${s.tint}"><span>${esc(s.label)}</span></span><b>${esc(s.caption)}</b>
    </button>`).join('');
  let lb = 0;
  const setLb = n => {
    lb = (n + S.scraps.length) % S.scraps.length;
    const s = S.scraps[lb];
    $('#lbShot').className = `shot shot--big dots-${s.tint}`;
    $('#lbLabel').textContent = s.label;
    $('#lbCap').textContent = `${s.caption} · ${lb + 1} of ${S.scraps.length}`;
  };
  $$('.snap').forEach(b => b.onclick = () => { setLb(+b.dataset.i); openLayer($('#lightbox'), b); });
  $('#lbPrev').onclick = () => setLb(lb - 1);
  $('#lbNext').onclick = () => setLb(lb + 1);

  // ---------- Projects ----------
  const statusLabel = { shipped: 'SHIPPED', progress: 'IN PROGRESS', archived: 'ARCHIVED' };
  let pFilter = 'active', pQuery = '';
  const pFilters = [
    { id: 'active', label: 'active', test: p => p.status !== 'archived' },
    { id: 'shipped', label: 'shipped', test: p => p.status === 'shipped' },
    { id: 'progress', label: 'in progress', test: p => p.status === 'progress' },
    { id: 'archived', label: 'archived', test: p => p.status === 'archived' }
  ];
  const matches = (p, q) => !q || [p.title, p.blurb, p.summary, p.role, ...p.stack].join(' ').toLowerCase().includes(q);
  function renderProjects() {
    $('#projFilters').innerHTML = pFilters.filter(f => f.id === 'active' || S.projects.some(f.test)).map(f => `<button class="chip${f.id === pFilter ? ' is-on' : ''}" data-f="${f.id}" aria-pressed="${f.id === pFilter}">${f.label} <small>(${S.projects.filter(f.test).length})</small></button>`).join('');
    $$('#projFilters .chip').forEach(c => c.onclick = () => { pFilter = c.dataset.f; renderProjects(); });
    const test = pFilters.find(f => f.id === pFilter).test;
    const shown = S.projects.filter(p => test(p) && matches(p, pQuery));
    $('#projCards').innerHTML = shown.map((p, i) => `
      <button class="pcard" data-id="${esc(p.id)}" style="--r:${rot(i)}deg;--tape:${tapes[i % 3]};animation-delay:${i * 60}ms">
        <span class="stamp stamp--${p.status}">${statusLabel[p.status]}</span>
        ${p.img ? `<span class="shot pcard__shot has-img"><img src="${esc(p.img)}" alt="${esc(p.shot)}" loading="lazy"></span>` : `<span class="shot pcard__shot dots-${p.tint}"><span>${esc(p.shot)}</span></span>`}
        <span class="pcard__top"><span class="pcard__title">${esc(p.title)}</span><span class="pcard__year">${esc(p.year)}</span></span>
        <span class="pcard__blurb">${esc(p.blurb)}</span>
        <span class="tags">${p.stack.slice(0, 3).map(s => `<span class="tag tag--yellow">${esc(s)}</span>`).join('')}</span>
      </button>`).join('');
    $$('.pcard').forEach(c => c.onclick = () => openProject(c.dataset.id, c));
    const empty = $('#projEmpty');
    empty.hidden = shown.length > 0;
    empty.textContent = `nothing in this issue matches “${pQuery}”. try another word?`;
  }
  $('#projSearch').addEventListener('input', e => { pQuery = e.target.value.trim().toLowerCase(); renderProjects(); });
  renderProjects();

  function openProject(id, from) {
    const p = S.projects.find(x => x.id === id);
    const st = $('#pmStamp'); st.className = `stamp stamp--${p.status}`; st.textContent = statusLabel[p.status];
    $('#pmTitle').textContent = p.title;
    $('#pmSummary').textContent = p.summary;
    $('#pmStack').textContent = p.stack.join(' · ');
    $('#pmRole').textContent = p.role;
    $('#pmYear').textContent = p.year;
    const g = $('#pmGallery');
    g.hidden = !p.gallery;
    g.innerHTML = (p.gallery || []).map(s => `<img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">`).join('');
    const story = p.caseStudy ? `<button class="btn btn--solid" data-story="${esc(p.caseStudy)}">${esc(p.storyLabel || 'read the full story →')}</button>` : '';
    $('#pmLinks').innerHTML = story + p.links.map((l, i) => `<a class="btn${i === 0 && !story ? ' btn--solid' : ''}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
    const sb = $('[data-story]', $('#pmLinks'));
    if (sb) sb.onclick = () => { const sheet = $('#' + sb.dataset.story); openLayer(sheet, from); sheet.scrollTop = 0; };
    openLayer($('#projModal'), from);
  }
  $('#bvNext').onclick = () => { closeLayer(); setTimeout(() => { const s = $('#caseStudy'); openLayer(s, $('.pcard[data-id="honey"]')); s.scrollTop = 0; }, 50); };
  // Mop Mania: load the game only when asked, unload it when the page closes
  const mopFrame = $('#mopGame iframe');
  $('#mopStart').onclick = () => { mopFrame.src = mopFrame.dataset.src; $('#mopGame').classList.add('is-on'); setTimeout(() => mopFrame.focus(), 300); };
  new MutationObserver(() => { if ($('#caseStudyMop').hidden && mopFrame.src) { mopFrame.removeAttribute('src'); $('#mopGame').classList.remove('is-on'); } })
    .observe($('#caseStudyMop'), { attributes: true, attributeFilter: ['hidden'] });
  $('#mopNext').onclick = () => { closeLayer(); setTimeout(() => openProject('bv', $('.pcard[data-id="bv"]')), 50); };
  $('#csNext').onclick = () => { closeLayer(); setTimeout(() => openProject('ieee', $('.pcard[data-id="ieee"]')), 50); };
  // Brick Veteran kit switcher: tabs pick the kit, the small buttons flip v1 / final / real.
  // It steps through the views on its own every 4s; switching kits keeps the same view.
  const kitCap = $('.kitsw__cap');
  const kitViews = ['v1', 'render', 'real'];
  let kitView = 'real';
  const kitPanel = () => $$('.kitsw__panel').find(p => !p.hidden);
  const showView = view => {
    kitView = view;
    const panel = kitPanel();
    $$('.kitsw__stage img', panel).forEach(im => im.classList.toggle('is-on', im.dataset.view === view));
    $$('.kitsw__views button', panel).forEach(b => { const on = b.dataset.view === view; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    kitCap.textContent = $(`.kitsw__stage img[data-view="${view}"]`, panel).dataset.cap;
  };
  let kitTimer = null, kitHover = false;
  const kitTick = () => {
    const sheet = $('#caseStudyBv');
    if (sheet.hidden || kitHover || body.classList.contains('motion-off')) return;
    showView(kitViews[(kitViews.indexOf(kitView) + 1) % kitViews.length]);
  };
  const kitRestart = () => { clearInterval(kitTimer); kitTimer = setInterval(kitTick, 4000); };
  $$('.kitsw__views button').forEach(b => b.onclick = () => { showView(b.dataset.view); kitRestart(); });
  $$('.kitsw__tabs .chip').forEach(t => t.onclick = () => {
    $$('.kitsw__tabs .chip').forEach(x => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
    $$('.kitsw__panel').forEach(panel => { panel.hidden = panel.dataset.kit !== t.dataset.kit; });
    showView(kitView); kitRestart();
  });
  const kitStage = $('.kitsw');
  kitStage.addEventListener('mouseenter', () => kitHover = true);
  kitStage.addEventListener('mouseleave', () => kitHover = false);
  kitRestart();
  {
    const box = $('#compare'), rng = $('#compareRange');
    let drag = false;
    const set = v => { v = Math.max(0, Math.min(100, v)); rng.value = v; box.style.setProperty('--reveal', v + '%'); };
    const fromX = x => { const r = box.getBoundingClientRect(); set((x - r.left) / r.width * 100); };
    rng.addEventListener('input', () => set(+rng.value));
    box.addEventListener('pointerdown', e => { if (e.button) return; drag = true; try { box.setPointerCapture(e.pointerId); } catch (_) {} box.classList.add('is-dragging'); fromX(e.clientX); });
    box.addEventListener('pointermove', e => { if (drag) fromX(e.clientX); });
    const end = () => { drag = false; box.classList.remove('is-dragging'); };
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  }

  // ---------- Blog ----------
  let bTag = 'all', bQuery = '';
  const allTags = ['all', ...new Set(S.posts.flatMap(p => p.tags))];
  function renderPosts() {
    $('#postTags').innerHTML = allTags.map(t => `<button class="chip${t === bTag ? ' is-on' : ''}" data-t="${esc(t)}" aria-pressed="${t === bTag}">#${esc(t)}</button>`).join('');
    $$('#postTags .chip').forEach(c => c.onclick = () => { bTag = c.dataset.t; renderPosts(); });
    const shown = S.posts.map((p, i) => ({ p, i })).filter(({ p }) =>
      (bTag === 'all' || p.tags.includes(bTag)) && (!bQuery || [p.title, p.deck, ...p.tags].join(' ').toLowerCase().includes(bQuery)));
    $('#posts').innerHTML = shown.map(({ p, i }) => `
      <button class="postrow" data-i="${i}">
        ${p.cover ? `<span class="shot postrow__cover has-img"><img src="${esc(p.cover)}" alt="" loading="lazy"></span>` : `<span class="shot postrow__cover dots-${p.tint}"><span>[cover]</span></span>`}
        <span class="postrow__text">
          <span class="postrow__date">${esc(p.date)}</span>
          <span class="postrow__title">${esc(p.title)}</span>
          <span>${esc(p.deck)}</span>
          <span class="tags">${p.tags.map(t => `<span class="tag tag--pink">#${esc(t)}</span>`).join('')}</span>
        </span>
      </button>`).join('');
    $$('.postrow').forEach(r => r.onclick = () => openPost(+r.dataset.i, r));
    $('#postEmpty').hidden = shown.length > 0;
  }
  $('#postSearch').addEventListener('input', e => { bQuery = e.target.value.trim().toLowerCase(); renderPosts(); });
  renderPosts();

  let postIdx = 0;
  function fillPost(i) {
    postIdx = i;
    const p = S.posts[i];
    $('#psTitle').textContent = p.title;
    $('#psDeck').textContent = p.deck;
    $('#psMeta').innerHTML = `posted ${esc(p.date)} ${p.tags.map(t => `<span class="tag tag--pink">#${esc(t)}</span>`).join('')}`;
    const cv = $('#psCover');
    cv.className = p.cover ? 'shot shot--hero has-img post__cover' : `shot shot--hero dots-${p.tint}`;
    cv.innerHTML = p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.coverAlt || '')}">` : '<span>[cover image]</span>';
    const paras = p.body.map(t => `<p>${esc(t)}</p>`);
    if (p.quote) paras.splice(1, 0, `<blockquote${p.quotePlain ? ' class="post__longquote post__thesis"' : ''}>${esc(p.quote)}</blockquote>`);
    if (p.excerpts) paras.push(`<div class="excerpts"><p class="excerpts__label">from the paper</p>${p.excerpts.map(t => `<p class="excerpts__item">${esc(t)}</p>`).join('')}</div>`);
    if (p.facts) paras.push(`<dl class="facts post__facts">${p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`);
    if (p.qa) {
      if (p.qaHead) paras.push(`<h3 class="post__subhead">${esc(p.qaHead)}</h3>`);
      p.qa.forEach(([q, ans]) => paras.push(`<p class="post__q">${esc(q)}</p><blockquote class="post__longquote">${esc(ans)}</blockquote>`));
    }
    (p.images || []).forEach(im => paras.push(`<figure class="post__fig"><img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy">${im.cap ? `<figcaption class="shot__cap">${esc(im.cap)}</figcaption>` : ''}</figure>`));
    if (p.paper) {
      const fn = t => esc(t).replace(/\[\^(\d+)\]/g, '<sup>$1</sup>');
      const pp = p.paper;
      paras.push(`<details class="fullpaper"><summary class="btn btn--solid">${esc(pp.label)}</summary><div class="fullpaper__doc">` +
        `<p class="fullpaper__head">${esc(pp.head)}</p><h3 class="fullpaper__title">${esc(pp.title || p.title)}</h3>` +
        pp.body.map(t => `<p>${fn(t)}</p>`).join('') +
        `<h4 class="fullpaper__sub">Works Cited</h4>` + pp.cited.map(t => `<p class="fullpaper__cite">${esc(t)}</p>`).join('') +
        `<h4 class="fullpaper__sub">Notes</h4><ol class="fullpaper__notes">${pp.notes.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div></details>`);
    }
    if (p.link) paras.push(`<p><a class="btn btn--solid" href="${esc(p.link.href)}" target="_blank" rel="noopener">${esc(p.link.label)}</a></p>`);
    $('#psBody').innerHTML = paras.join('');
    $('#psOlder').style.visibility = i < S.posts.length - 1 ? 'visible' : 'hidden';
    $('#psNewer').style.visibility = i > 0 ? 'visible' : 'hidden';
    $('#postSheet').scrollTop = 0;
  }
  function openPost(i, from) { fillPost(i); openLayer($('#postSheet'), from); }
  $('#psOlder').onclick = () => fillPost(Math.min(postIdx + 1, S.posts.length - 1));
  $('#psNewer').onclick = () => fillPost(Math.max(postIdx - 1, 0));

  // ---------- Overlays: open/close, focus, Escape ----------
  let layer = null, opener = null;
  function openLayer(el, from) {
    if (layer) layer.hidden = true;
    layer = el; opener = from || document.activeElement;
    el.hidden = false; body.classList.add('is-locked');
    const box = el.querySelector('[role="dialog"]');
    box.focus({ preventScroll: true });
  }
  function closeLayer() {
    if (!layer) return;
    layer.hidden = true; layer = null; body.classList.remove('is-locked');
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }
  $$('[data-close]').forEach(b => b.addEventListener('click', closeLayer));
  document.addEventListener('keydown', e => {
    if (!layer) return;
    if (e.key === 'Escape') { closeLayer(); return; }
    if (layer.id === 'lightbox' && e.key === 'ArrowRight') setLb(lb + 1);
    if (layer.id === 'lightbox' && e.key === 'ArrowLeft') setLb(lb - 1);
    if (e.key === 'Tab') { // keep focus inside the open layer
      const f = $$('button, a[href], input', layer).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------- Menu: scroll spy + solid bar once you scroll ----------
  const nav = $('#nav');
  const sections = $$('[data-section]');
  const navLinks = $$('[data-nav]');
  let current = '';
  function spy() {
    nav.classList.toggle('is-scrolled', scrollY > 40);
    const mid = innerHeight * 0.4;
    let cur = 'home';
    sections.forEach(s => { if (s.getBoundingClientRect().top <= mid) cur = s.dataset.section; });
    if (cur === current) return;
    current = cur;
    const onTab = a => !a.dataset.tab || $('#' + a.dataset.tab).classList.contains('is-on');
    navLinks.forEach(a => a.setAttribute('aria-current', a.dataset.nav === cur && onTab(a)));
    const active = navLinks.find(a => a.dataset.nav === cur && onTab(a));
    if (active) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; spy(); }); } }, { passive: true });
  spy();

  // ---------- Titles glitch in the first time they scroll into view ----------
  const titles = $$('.section .title');
  if (!reduced && 'IntersectionObserver' in window) {
    titles.forEach(t => t.classList.add('is-waiting'));
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.remove('is-waiting'); en.target.classList.add('is-in'); io.unobserve(en.target);
    }), { threshold: .6 });
    titles.forEach(t => io.observe(t));
  }

  // ---------- Menu links: CRT shut-off, jump, switch back on ----------
  const main = $('main');
  let busy = false;
  function jump(id) {
    const target = document.getElementById(id);
    if (!target || busy) return;
    history.replaceState(null, '', '#' + id);
    // land with the section title just under the menu
    const anchor = target.querySelector('.title') || target;
    const y = id === 'home' ? 0 : Math.max(0, anchor.getBoundingClientRect().top + scrollY - nav.offsetHeight - 36);
    if (reduced || body.classList.contains('motion-off')) { scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' }); return; }
    busy = true;
    const origin = () => main.style.transformOrigin = `50% ${scrollY + innerHeight * .45}px`;
    origin();
    main.classList.add('is-off');
    setTimeout(() => {
      scrollTo({ top: y, behavior: 'instant' });
      origin();
      main.classList.remove('is-off'); void main.offsetWidth; main.classList.add('is-on');
      const fl = $('#crtFlash'); fl.classList.remove('is-on'); void fl.offsetWidth; fl.classList.add('is-on');
      spy();
      setTimeout(() => { main.classList.remove('is-on'); main.style.transformOrigin = ''; busy = false; current = ''; spy(); }, 320);
    }, 250);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || layer) return;
    const id = a.getAttribute('href').slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    if (a.dataset.tab) $('#' + a.dataset.tab).click();
    jump(id);
  });

  // ---------- Background video ----------
  const video = $('#bgVideo');
  const media = $('.hero__media');
  const reelBtns = $$('.hero__reel button');
  function setVideo(n, instant) {
    reelBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.bg === n));
    store.set('ss-video', n);
    if (video.dataset.bg === n) return;
    const swap = () => {
      video.src = `assets/bg${n}.mp4`; video.dataset.bg = n; video.load();
      if (!body.classList.contains('motion-off')) video.play().catch(() => {});
      media.classList.remove('is-swapping');
    };
    if (instant) return swap();
    media.classList.add('is-swapping'); setTimeout(swap, 350);
  }
  reelBtns.forEach(b => b.onclick = () => setVideo(b.dataset.bg));
  setVideo(store.get('ss-video', '2'), true);
  video.addEventListener('error', () => media.classList.add('is-swapping'));

  // ---------- Dark mode (dark by default) ----------
  $('#themeBtn').onclick = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next; store.set('ss-theme', next);
  };

  // ---------- Pause motion ----------
  const motionBtn = $('#motionBtn');
  const setMotion = off => {
    body.classList.toggle('motion-off', off);
    motionBtn.setAttribute('aria-pressed', off);
    motionBtn.setAttribute('aria-label', off ? 'Play motion' : 'Pause motion');
    off ? video.pause() : video.play().catch(() => {});
    $$('.bvvid video').forEach(v => off ? v.pause() : v.play().catch(() => {}));
    store.set('ss-motion', off ? 'off' : 'on');
  };
  motionBtn.onclick = () => setMotion(!body.classList.contains('motion-off'));
  setMotion(reduced || store.get('ss-motion', 'on') === 'off');

  // Opening the site with #projects etc. lands right there
  const start = location.hash.slice(1);
  if (start && document.getElementById(start)) requestAnimationFrame(() => document.getElementById(start).scrollIntoView());
}
