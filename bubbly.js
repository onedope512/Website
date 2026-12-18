/* Bubbly layer: icons, card art, hero rotator, counters, flight-path diagram, scroll reveal. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  // ---------- icons (stroke icons, 24px grid) ----------
  const P = {
    route:  '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    book:   '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6a6 6 0 0 1-8 1.9L6 21.5a2.1 2.1 0 0 1-3-3l7-7a6 6 0 0 1 1.9-8l1.3 1.3a4 4 0 0 0 1.5 1.5z"/>',
    flask:  '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    board:  '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h4M7 13h10M7 17h6"/>',
    award:  '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    gauge:  '<path d="M12 14 16 9"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    chat:   '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    plane:  '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    pin:    '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    tower:  '<path d="M12 2v4M8 6h8l-1 5H9zM10 11l-2 11M14 11l2 11M9 17h6"/>',
    mail:   '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
    link:   '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5a2.5 2.5 0 0 1 5 0V17"/>',
    git:    '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    file:   '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h4"/>',
    code:   '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    cpu:    '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    tool:   '<path d="M3 21h18M6 21V10l6-6 6 6v11M10 21v-5h4v5"/>',
    star:   '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    orbit:  '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="20" cy="8" r="1.5"/>',
    hand:   '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
    chart:  '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>'
  };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

  // section waypoint badges
  const sectionIcons = { path: 'route', log: 'book', builds: 'wrench', research: 'flask', terminal: 'board', ratings: 'award', panel: 'gauge', briefing: 'chat', pattern: 'plane', destinations: 'pin', destination: 'tower' };
  Object.entries(sectionIcons).forEach(([id, name]) => {
    const badge = $(`#${id} .wp-num`);
    if(badge) badge.insertAdjacentHTML('afterbegin', icon(name));
  });

  // skill group icons
  ['code', 'cpu', 'tool'].forEach((name, i) => {
    const h = $$('.panel-group h3')[i];
    if(h) h.insertAdjacentHTML('afterbegin', `<span class="panel-ico">${icon(name)}</span>`);
  });

  // contact card icons
  ['mail', 'link', 'git', 'file'].forEach((name, i) => {
    const c = $$('.dest-card')[i];
    if(c) c.insertAdjacentHTML('afterbegin', `<span class="dest-ico">${icon(name)}</span>`);
  });

  // ---------- illustrated headers on build cards ----------
  const art = {
    starforge: { icon: 'star', bg: 'linear-gradient(135deg,#2b1d6b,#6a3fd1 55%,#ff7ab8)', svg:
      `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><g fill="#fff">${Array.from({length: 40}, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 150}" r="${(i % 3) * .6 + .6}" opacity="${.35 + (i % 4) * .15}"/>`).join('')}</g>
        <circle cx="300" cy="78" r="38" fill="#ffd27a"/><circle cx="300" cy="78" r="54" fill="#ffd27a" opacity=".18"/>
        <ellipse cx="300" cy="78" rx="92" ry="22" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
        <circle cx="210" cy="84" r="9" fill="#7ee0ff"><animateTransform attributeName="transform" type="rotate" from="0 300 78" to="360 300 78" dur="14s" repeatCount="indefinite"/></circle>
        <circle cx="160" cy="40" r="14" fill="#9f8bff"/><circle cx="110" cy="110" r="6" fill="#ff9bd0"/></svg>` },
    orbital: { icon: 'orbit', bg: 'linear-gradient(135deg,#0c2a5c,#2f6bff 60%,#7fd3ff)', svg:
      `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff" stroke-opacity=".18">${[30, 55, 80, 105].map(r => `<ellipse cx="270" cy="80" rx="${r * 1.5}" ry="${r * .55}"/>`).join('')}</g>
        <circle cx="270" cy="80" r="16" fill="#ffe08a"/>
        <circle r="7" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite" path="M 187.5 80 a 82.5 30.25 0 1 0 165 0 a 82.5 30.25 0 1 0 -165 0"/></circle>
        <circle r="5" fill="#ff8fc8"><animateMotion dur="9s" repeatCount="indefinite" path="M 112.5 80 a 157.5 57.75 0 1 1 315 0 a 157.5 57.75 0 1 1 -315 0"/></circle></svg>` },
    hand: { icon: 'hand', bg: 'linear-gradient(135deg,#0f6e5a,#1fae85 55%,#b8f5d8)', svg:
      `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><g fill="#fff" fill-opacity=".22">
        <rect x="250" y="70" width="90" height="70" rx="22"/>
        ${[[256,22,58],[280,8,72],[304,14,66],[326,28,52]].map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="18" height="${h}" rx="9"><animate attributeName="height" values="${h};${h * .55};${h}" dur="${2.4 + i * .3}s" begin="${i * .2}s" repeatCount="indefinite"/></rect>`).join('')}
        <rect x="222" y="88" width="34" height="22" rx="11"/></g>
        <g stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"><path d="M30 120h60l20-30h50"/><circle cx="30" cy="120" r="4"/><circle cx="160" cy="90" r="4"/></g></svg>` },
    finml: { icon: 'chart', bg: 'linear-gradient(135deg,#7a2a55,#e2559a 55%,#ffb36b)', svg:
      `<svg viewBox="0 0 400 150" preserveAspectRatio="none"><g stroke="#fff" stroke-opacity=".14">${[30, 60, 90, 120].map(y => `<line x1="0" x2="400" y1="${y}" y2="${y}"/>`).join('')}</g>
        <path d="M0 120 L40 100 L80 110 L120 80 L160 92 L200 60 L240 70 L280 40 L320 52 L360 24 L400 30" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
        <path d="M0 120 L40 100 L80 110 L120 80 L160 92 L200 60 L240 70 L280 40 L320 52 L360 24 L400 30 V150 H0Z" fill="#fff" fill-opacity=".14"/>
        <path d="M0 126 L40 116 L80 124 L120 104 L160 112 L200 96 L240 100 L280 80 L320 88 L360 70 L400 74" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="5 6"/></svg>` }
  };
  $$('.build-card[data-modal]').forEach(card => {
    const a = art[card.dataset.modal];
    if(!a) return;
    card.insertAdjacentHTML('afterbegin', `<div class="build-art" aria-hidden="true" style="background:${a.bg}">${a.svg}<span class="build-icon">${icon(a.icon)}</span></div>`);
  });

  // ---------- hero word rotator ----------
  const rot = $('#heroRotator');
  if(rot && !reduce){
    const words = rot.dataset.words.split('|');
    const tints = ['blue', 'violet', 'green', 'magenta', 'amber'];
    let i = 0;
    setInterval(() => {
      rot.classList.add('is-swapping');
      setTimeout(() => {
        i = (i + 1) % words.length;
        rot.textContent = words[i];
        const t = tints[i % tints.length];
        rot.style.color = `var(--${t})`;
        rot.style.background = `color-mix(in srgb, var(--${t}) 14%, var(--card))`;
        rot.classList.remove('is-swapping');
      }, 300);
    }, 2400);
  }

  // ---------- count-up stats ----------
  const countUp = el => {
    const target = parseFloat(el.dataset.count);
    const dec = +(el.dataset.decimals || 0);
    const suf = el.dataset.suffix || '';
    if(reduce || isNaN(target)) return;
    const t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = (target * e).toFixed(dec) + suf;
      if(k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  setTimeout(() => $$('.hero-stats [data-count]').forEach(countUp), 500);

  // ---------- flight path diagram ----------
  const journey = $('#journey');
  const line = $('#journeyLine');
  const plane = $('#journeyPlane');
  const svg = journey && $('.journey-svg', journey);
  if(journey && line && plane && svg){
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;
    line.style.strokeDashoffset = `${len}`;
    const stops = $$('.journey-stop', journey);
    // length along the path where each stop sits (path runs left to right)
    const stopAt = stops.map(s => {
      const x = parseFloat(s.style.getPropertyValue('--x')) * 10;
      let lo = 0, hi = len;
      for(let k = 0; k < 24; k++){ const mid = (lo + hi) / 2; (line.getPointAtLength(mid).x < x ? lo = mid : hi = mid); }
      return lo / len;
    });
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = journey.getBoundingClientRect();
      const vh = window.innerHeight;
      let p = (vh * 0.8 - r.top) / (r.height + vh * 0.25);
      p = Math.max(0.02, Math.min(1, p));
      if(reduce) p = 1;
      line.style.strokeDashoffset = `${len * (1 - p)}`;
      const sr = svg.getBoundingClientRect();
      const pt = line.getPointAtLength(len * p);
      const ahead = line.getPointAtLength(Math.min(len, len * p + 2));
      const behind = line.getPointAtLength(Math.max(0, len * p - 2));
      const sx = sr.width / 1000, sy = sr.height / 200;
      const ang = Math.atan2((ahead.y - behind.y) * sy, (ahead.x - behind.x) * sx) * 180 / Math.PI;
      plane.style.transform = `translate(${sr.left - r.left + pt.x * sx}px, ${sr.top - r.top + pt.y * sy}px) rotate(${ang}deg)`;
      stops.forEach((s, i) => s.classList.toggle('is-reached', p >= stopAt[i] - 0.01));
    };
    const onScroll = () => { if(!ticking){ ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  // ---------- scroll reveal ----------
  if(!reduce && 'IntersectionObserver' in window){
    const groups = ['.section-title', '.section-lede', '.journey', '.log-entry', '.build-card', '.research-workbench', '.research-context', '.board', '.rating-card', '.education-strip', '.panel-group', '.briefing-box', '.game', '.globe-wrap', '.dest-card', '.paper-wrap'];
    const els = $$(groups.join(','));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if(!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('is-in');
        io.unobserve(el);
        // hand transforms back to the element's own hover transitions once revealed
        setTimeout(() => { el.classList.remove('reveal', 'is-in'); el.style.removeProperty('--d'); }, 1400);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if(r.top < window.innerHeight) return; // already on screen at load
      const sibs = Array.from(el.parentElement.children).filter(c => c.matches(groups.join(',')));
      el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 5) * 0.08}s`);
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // ---------- highlight the nav link for the section in view ----------
  const links = $$('.topnav a[href^="#"]');
  if(links.length && 'IntersectionObserver' in window){
    const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const nio = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if(en.isIntersecting){ links.forEach(a => a.classList.remove('is-current')); byId.get(en.target.id)?.classList.add('is-current'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if(s) nio.observe(s); });
  }
})();
