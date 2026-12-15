/* Mobile Glow website studio — browse the six concepts, react, and build a brief. No build step. */
(function () {
  'use strict';

  var C = window.MG_CONCEPTS;
  var PT = window.MG_PAGE_TYPES;
  var CONTENT = window.MG_CONTENT;
  var KEY = 'mg-picks-v1';
  var app = document.getElementById('app');

  var ASPECTS = [['look', 'Look & colours'], ['type', 'Typography'], ['layout', 'Layout'], ['words', 'Words & tone']];
  var REACT = [[2, 'Love'], [1, 'Like'], [-1, 'Not me']];
  var STAR_LABELS = ['Tap to rate', 'Not for me', 'Maybe', 'Nice', 'Love it', 'This is the one'];
  var DEVICES = { phone: [390, 844], tablet: [820, 1180], desktop: [1280, 800] };
  var CONTENT_STATES = [['', 'Choose…'], ['have', 'I have it'], ['help', 'Need help'], ['na', 'Not needed']];

  // ------------------------------------------------------------------ helpers
  function pageUrl(c, file) { return c.app ? 'concepts/' + c.id + '/app.html#' + file : 'concepts/' + c.id + '/' + file + '.html'; }
  function pageFromLocation(path, hash) {
    var m = /\/concepts\/([a-z]+)\/([A-Za-z]+)\.html$/.exec(path || '');
    if (!m) return null;
    var c = byId(m[1]);
    if (!c) return null;
    var file = c.app ? String(hash || '').replace(/^#/, '') || c.pages[0].file : m[2];
    return c.pages.some(function (p) { return p.file === file; }) ? { id: c.id, file: file } : null;
  }
  function byId(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); }
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $all(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  var HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';

  // ------------------------------------------------------------------ state
  function blank() {
    return { v: 1, name: '', device: '', device2: '', concepts: {}, build: { base: '', colours: '', type: '', pages: {}, features: null, content: {}, notes: '' }, updated: 0 };
  }
  function normalise(obj) {
    var s = blank();
    if (!obj || typeof obj !== 'object') return s;
    s.name = typeof obj.name === 'string' ? obj.name.slice(0, 80) : '';
    s.device = DEVICES[obj.device] ? obj.device : '';
    s.device2 = DEVICES[obj.device2] ? obj.device2 : '';
    if (obj.concepts && typeof obj.concepts === 'object') {
      C.forEach(function (c) {
        var x = obj.concepts[c.id];
        if (!x || typeof x !== 'object') return;
        s.concepts[c.id] = {
          fav: !!x.fav,
          rating: Math.max(0, Math.min(5, Number(x.rating) || 0)),
          aspects: typeof x.aspects === 'object' && x.aspects ? x.aspects : {},
          features: typeof x.features === 'object' && x.features ? x.features : {},
          pages: typeof x.pages === 'object' && x.pages ? x.pages : {},
          notes: typeof x.notes === 'string' ? x.notes.slice(0, 2000) : ''
        };
      });
    }
    if (obj.build && typeof obj.build === 'object') {
      var b = obj.build;
      s.build.base = byId(b.base) ? b.base : '';
      s.build.colours = byId(b.colours) ? b.colours : '';
      s.build.type = byId(b.type) ? b.type : '';
      s.build.pages = typeof b.pages === 'object' && b.pages ? b.pages : {};
      s.build.features = Array.isArray(b.features) ? b.features.filter(function (f) { return typeof f === 'string'; }) : null;
      s.build.content = typeof b.content === 'object' && b.content ? b.content : {};
      s.build.notes = typeof b.notes === 'string' ? b.notes.slice(0, 3000) : '';
    }
    s.updated = Number(obj.updated) || 0;
    return s;
  }
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) return normalise(JSON.parse(raw)); } catch (e) { /* private mode or bad data */ }
    return blank();
  }
  var S = load();
  function save(msg) {
    S.updated = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ }
    updateBadge();
    if (msg) toast(msg);
  }
  function cs(id) {
    if (!S.concepts[id]) S.concepts[id] = { fav: false, rating: 0, aspects: {}, features: {}, pages: {}, notes: '' };
    return S.concepts[id];
  }
  function reviewed(id) {
    var c = S.concepts[id];
    if (!c) return false;
    return c.rating > 0 || c.fav || Object.keys(c.aspects).length > 0 || wantedIn(id).length > 0 || Object.keys(c.pages).length > 0 || !!c.notes;
  }
  function wantedIn(id) {
    var c = S.concepts[id];
    if (!c) return [];
    return byId(id).features.filter(function (f) { return c.features[f.id]; });
  }
  function score(id) {
    var c = S.concepts[id];
    if (!c) return 0;
    var s = c.rating * 2 + (c.fav ? 3 : 0);
    Object.keys(c.aspects).forEach(function (k) { var v = c.aspects[k]; s += v === 2 ? 2 : v === 1 ? 1 : v === -1 ? -2 : 0; });
    s += wantedIn(id).length * 0.5;
    Object.keys(c.pages).forEach(function (k) { s += c.pages[k] === 1 ? 0.5 : c.pages[k] === -1 ? -0.5 : 0; });
    return s;
  }
  function ranked() {
    return C.slice().sort(function (a, b) { return score(b.id) - score(a.id); });
  }
  function topPick() {
    var r = ranked().filter(function (c) { return reviewed(c.id) && score(c.id) > 0; });
    return r.length ? r[0] : null;
  }

  // ------------------------------------------------------------------ ui bits
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }
  function updateBadge() {
    var n = C.filter(function (c) { return reviewed(c.id); }).length;
    var b = document.getElementById('navBadge');
    b.textContent = n;
    b.hidden = n === 0;
    b.setAttribute('aria-label', n + ' of ' + C.length + ' concepts reviewed');
  }
  function setNav(name) {
    $all('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function swatches(c, small) {
    return '<span class="swatches" aria-label="Colours">' + c.palette.map(function (p) { return '<i style="background:' + p + '"></i>'; }).join('') + (small ? '' : '<small>' + esc(c.fonts) + '</small>') + '</span>';
  }
  function favButton(id) {
    var on = !!(S.concepts[id] && S.concepts[id].fav);
    var c = byId(id);
    return '<button class="fav-btn" type="button" data-action="fav" data-id="' + id + '" aria-pressed="' + on + '" aria-label="Favourite ' + esc(c.name) + '">' + HEART_SVG + '</button>';
  }
  function miniStars(n) {
    if (!n) return '<span>Not rated yet</span>';
    var s = '';
    for (var i = 1; i <= 5; i++) s += i <= n ? '★' : '☆';
    return '<span class="mini-stars" aria-label="' + n + ' out of 5">' + s + '</span>';
  }
  function modal(html) {
    var bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(bg);
    var first = bg.querySelector('button, a, input');
    if (first) first.focus();
    bg.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    function close() { bg.remove(); }
    return { el: bg, close: close };
  }
  function copyText(text, msg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(msg); } catch (e) { toast('Could not copy — select and copy manually'); }
      ta.remove();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(msg); }, fallback);
    else fallback();
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  // ------------------------------------------------------------------ share links
  function encodeState() {
    var json = JSON.stringify(S);
    var b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeState(str) {
    var b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    return normalise(JSON.parse(decodeURIComponent(escape(atob(b64)))));
  }
  function shareLink() {
    return location.origin + location.pathname + '#/import/' + encodeState();
  }

  // ------------------------------------------------------------------ router
  var VIEW = {};
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    cleanupView();
    if (parts[0] === 'import' && parts[1]) return importFlow(parts.slice(1).join('/'));
    if (parts[0] === 'c' && byId(parts[1])) return viewer(parts[1], decodeURIComponent(parts[2] || ''));
    if (parts[0] === 'compare') return compare();
    if (parts[0] === 'playbook') return playbook();
    if (parts[0] === 'build') return build();
    return home();
  }
  var observers = [];
  function cleanupView() {
    document.body.classList.remove('in-viewer');
    observers.forEach(function (o) { o.disconnect(); });
    observers = [];
    VIEW = {};
  }
  function show(html) {
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------------ home
  function home() {
    setNav('home');
    var n = C.filter(function (c) { return reviewed(c.id); }).length;
    var B5 = C.filter(function (c) { return c.batch === 5; }), B4 = C.filter(function (c) { return c.batch === 4; }), B3 = C.filter(function (c) { return c.batch === 3; }), RB = C.filter(function (c) { return c.rebuilt; }), B2 = C.filter(function (c) { return c.batch === 2; }), B1 = C.filter(function (c) { return c.batch === 1 && !c.rebuilt; });
    var ORDER = B5.concat(B4, B3, RB, B2, B1);
    var firstUnreviewed = ORDER.filter(function (c) { return !reviewed(c.id); })[0] || ORDER[0];
    var cta = n === 0
      ? '<a class="btn" href="#/c/' + ORDER[0].id + '">Start with ' + esc(ORDER[0].name) + ' →</a>'
      : n < C.length
        ? '<a class="btn" href="#/c/' + firstUnreviewed.id + '">Continue: ' + esc(firstUnreviewed.name) + ' →</a>'
        : '<a class="btn" href="#/build">Build your site →</a>';
    show(
      '<div class="wrap view">' +
      '<section class="hero"><div>' +
      '<span class="eyebrow">mobileglow.ca · ' + C.length + ' directions · ' + C.reduce(function (t, c) { return t + c.pages.length; }, 0) + ' screens</span>' +
      '<h1>Find the website that feels like <em>your glow.</em></h1>' +
      '<p>' + C.length + ' complete directions for Mobile Glow, most of them built phone-first for the women who book from their phones. Click through every screen, react to what you love, and your picks turn into the plan for the real site.</p>' +
      '</div>' +
      '<div class="who">' +
      '<label for="who">Who’s choosing?</label>' +
      '<input id="who" autocomplete="given-name" placeholder="Your name" value="' + esc(S.name) + '">' +
      '<div class="progress"><div class="ring" style="--p:' + Math.round(n / C.length * 100) + '"><span>' + n + '/' + C.length + '</span></div>' +
      '<div><b>' + (n === C.length ? 'All reviewed' : n === 0 ? 'Nothing reviewed yet' : n + ' of ' + C.length + ' reviewed') + '</b><br><span style="font-size:14px;color:var(--muted)">Your picks save on this device as you go.</span></div></div>' +
      cta +
      '</div></section>' +
      '<section class="steps" aria-label="How it works">' +
      '<div class="step"><i>1</i><div><b>Explore</b><span>Open a concept and click through its five pages on phone, tablet or desktop.</span></div></div>' +
      '<div class="step"><i>2</i><div><b>React</b><span>Rate it, mark what you love, and tick the features you want.</span></div></div>' +
      '<div class="step"><i>3</i><div><b>Build</b><span>Mix your favourite style with features from any concept, then send the brief.</span></div></div>' +
      '</section>' +
      '<section class="batch-head"><div><span class="pill">New · Batch 5</span><h2>Built to earn: the revenue engine.</h2><p>Four concepts with the money built in: a membership that pays for itself, a live map that fills empty hours, shoppable reels that turn scrolling into bookings, and a bridal studio that closes a wedding in one sitting. <a href="#/playbook">See the $1M-a-month model →</a></p></div></section>' +
      '<section class="grid" aria-label="Batch 5 concepts">' + B5.map(card).join('') + '</section>' +
      '<section class="batch-head"><div><span class="pill soft">Batch 4</span><h2>Feel the visit before you book it.</h2><p>Three concepts that sell how the evening feels: a scroll-through story from the knock to the mirror, a booking you do like texting a friend, and a vanity where everything on the table comes to you.</p></div></section>' +
      '<section class="grid" aria-label="Batch 4 concepts">' + B4.map(card).join('') + '</section>' +
      '<section class="batch-head"><div><span class="pill soft">Batch 3</span><h2>Get found. Get booked. Get shared.</h2><p>Three app-style concepts built from the patterns that winning beauty apps use to bring clients in and back: swipe-to-match with referrals, a self-care calendar with a stamp card, and a polaroid wall clients add to. <a href="#/playbook">See the growth playbook →</a></p></div></section>' +
      '<section class="grid" aria-label="Batch 3 concepts">' + B3.map(card).join('') + '</section>' +
      '<section class="batch-head"><div><span class="pill">Rebuilt phone-first</span><h2>Your three favourites, made for her phone.</h2><p>Glow Lines, Glow Squad and Glow Shop, rebuilt as phone apps with tab bars, sheets you can swipe away, and booking in a few taps.</p></div></section>' +
      '<section class="grid" aria-label="Rebuilt concepts">' + RB.map(card).join('') + '</section>' +
      '<section class="batch-head"><div><span class="pill soft">Batch 2</span><h2>Made for her. Built for her phone.</h2><p>Four app-like concepts, each built around a reason she books: rest, a big moment, comfort, and her people.</p></div></section>' +
      '<section class="grid" aria-label="Batch 2 concepts">' + B2.map(card).join('') + '</section>' +
      '<section class="batch-head"><div><span class="pill soft">Batch 1</span><h2>Desktop-first directions.</h2><p>The rest of the first round, fixed to fit phones without side-scrolling.</p></div></section>' +
      '<section class="grid" aria-label="Batch 1 concepts">' + B1.map(card).join('') + '</section>' +
      '</div>' + footer()
    );
  }
  function card(c) {
    var st = S.concepts[c.id];
    return '<article class="card">' +
      '<a class="cover" href="#/c/' + c.id + '" aria-label="Open ' + esc(c.name) + '"></a>' +
      (c.app
        ? '<div class="thumb phones" style="background:' + c.bg + '"><span class="no">' + c.no + '</span><img src="assets/thumbs/' + c.id + '-a.jpg" alt="" loading="lazy"><img src="assets/thumbs/' + c.id + '-b.jpg" alt="" loading="lazy"></div>'
        : '<div class="thumb" style="background:' + c.bg + '"><span class="no">' + c.no + '</span><img src="assets/thumbs/' + c.id + '.jpg" alt="" loading="lazy"></div>') +
      '<div class="card-body">' +
      '<div class="card-head"><div><h2>' + esc(c.name) + '</h2><span class="tag">' + esc(c.tagline) + '</span></div>' + favButton(c.id) + '</div>' +
      '<p>' + esc(c.pitch) + '</p>' + swatches(c) +
      '<div class="card-foot"><span class="lever">' + esc(c.lever) + '</span>' + (reviewed(c.id) ? miniStars(st.rating) : '<span>Not reviewed</span>') + '</div>' +
      '</div></article>';
  }
  function fitThumbs() {
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (en) {
        var f = en.target.querySelector('iframe');
        if (f) f.style.transform = 'scale(' + (en.contentRect.width / 1280) + ')';
      });
    });
    $all('.thumb').forEach(function (t) { ro.observe(t); });
    observers.push(ro);
  }
  function footer() {
    return '<footer class="foot"><div class="wrap">Concept studio for <a href="https://mobileglow.ca">mobileglow.ca</a> · Prices from the live site · Photos from <a href="https://www.instagram.com/mobileglow.to/">@mobileglow.to</a></div></footer>';
  }

  // ------------------------------------------------------------------ playbook
  function playbook() {
    setNav('playbook');
    var P = [
      ['Make booking a three-step habit', 'Glamsquad, Priv and Secret Spa all reduce booking to service → time → place, and say “book in minutes”. Address first tells her right away if you come to her.', 'Glow Lines checks her neighbourhood on the home screen; every concept books in one screen with 48-hour notice built in.', ['city', 'shop']],
      ['Show who is coming', 'Zeel sends the therapist’s photo and bio with the confirmation; Secret Spa lets clients book into a favourite therapist’s diary. Letting a stranger into your home is the biggest worry.', 'Glow Crush ends on an artist card; At Ease builds a comfort card. Add real artist photos and bios before launch.', ['match', 'ease']],
      ['Give and get referrals', 'Soothe gives a new friend $50 off and the referrer $50 once the friend has been. It is their main growth loop and it lives inside the app.', 'Glow Crush has a give-$20-get-$20 code (suggested amount). Glow Circle turns friends into a group booking.', ['match', 'circle']],
      ['Sell groups and parties', 'Glamsquad, Soothe and Priv all push group sessions, bridal parties and office events; one visit, many clients, one trip.', 'Glow Squad: group builder, bridal morning schedule and office budgets, all ending in a quote.', ['squad']],
      ['Gift cards and gift bookings', 'Glamsquad lets you book for someone else at their address or send a gift card; Zeel and Soothe sell gift cards in-app.', 'Glow Shop has a live gift-card builder; Her Hour has ready-made notes for moms and new moms.', ['shop', 'hour']],
      ['Bring her back on a rhythm', 'LeSalon reviews praise “keeps track of my bookings” and a favourite therapist. Soothe and Zeel sell memberships for regular visits.', 'Glow Rhythm knows when nails or lashes are due, offers standing visits, and has a stamp card that unlocks row by row.', ['rhythm']],
      ['Prep her for the first visit', 'Glamsquad publishes what to expect and how to prepare (light, space, a clean face). First-timers are nervous; prep cuts no-shows and surprises.', 'At Ease walks through a visit step by step; every confirmation says what to have ready.', ['ease']],
      ['Book the way she texts', 'Texting is how she already plans everything else. A short back-and-forth feels like talking to someone, not filling in paperwork.', 'Concierge books in a chat: quick replies, photos, a receipt, and any answer can be changed with a tap.', ['concierge']],
      ['Never lose a half-finished booking', 'Salon software makers track abandoned online bookings as lost revenue. The simplest fix is to remember where she stopped.', 'Concierge saves every answer and says “welcome back” when she returns; Glow Vanity keeps her kit packed.', ['concierge', 'vanity']],
      ['Sell the feeling, not the menu', 'She is booking a feeling, not a line on a price list. Her real worry is “will this be awkward in my home?”, so show it going well.', 'The Arrival walks through the evening from the knock to the mirror, then a prep list that removes the guesswork.', ['arrival']],
      ['Memberships that pay for themselves', 'Heyday runs most of its facials on monthly memberships, and its credit can be gifted to a friend. Salons with memberships keep clients longer.', 'Glow Club turns a monthly fee into more credit than she paid, says honestly when pay-as-you-go is cheaper, and lets members gift credit.', ['club']],
      ['Deposits that keep the calendar full', 'Booking platforms report far fewer no-shows when online bookings take a small deposit, and reminders 48 and 24 hours before cut them further.', 'Glow Now holds a time for 10 minutes with a deposit that comes off the bill, sends two reminders, and offers a waitlist for full times.', ['now']],
      ['Video that sells the look', 'Beauty brands that add shoppable video to their pages see higher conversion in controlled tests.', 'Glow Reels puts a Book button on every look and a “complete the look” offer in the bag.', ['reels']],
      ['Close the wedding in one sitting', 'Bridal teams that win use one flow: a per-person quote, a contract, a deposit, then the day-of timeline.', 'Bridal Studio builds the party, writes the proposal, takes a signature and a deposit, and plans the morning minute by minute.', ['bridal']],
      ['Let clients do the marketing', 'Every app above leans on ratings and reviews. The strongest proof for a mobile service is real photos in real homes.', 'Glow Wall turns client photos into a polaroid wall and lets her make her own polaroid to post and tag @mobileglow.to.', ['wall', 'moment']]
    ];
    var L = [
      ['Glamsquad — how it works', 'https://glamsquad.com/how-it-works'], ['Soothe — referral program', 'https://help.soothe.com/docs/client-referral-program'], ['Zeel — App Store listing', 'https://apps.apple.com/us/app/id621692157'],
      ['Priv — App Store listing', 'https://apps.apple.com/app/id796726649'], ['Secret Spa', 'https://secretspa.co.uk/'], ['LeSalon — App Store listing', 'https://apps.apple.com/app/id946475548'], ['Blys — mobile hair in Canada', 'https://getblys.com/ca/services/hair/'], ['PYMNTS — Heyday’s membership model', 'https://pymnts.com/news/retail/2023/personalized-skincare-made-affordable-how-heyday-is-making-spa-treatments-accessible'], ['Rework — salon membership models', 'https://resources.rework.com/libraries/beauty-center-growth/membership-models-spas-salons'], ['Phorest — online booking deposits', 'https://www.phorest.com/?p=8563'], ['Fresha — deposits and reminders', 'https://www.fresha.com/en-GB/blog/summer-bookings'], ['Whatmore — shoppable video benchmarks 2026', 'https://www.whatmore.ai/blog/shoppable-video-benchmarks-2026/'], ['Agiled — bridal booking flow', 'https://agiled.app/blog/best-crm-for-hair-and-makeup-artists'], ['Airbnb Services — makeup in Toronto', 'https://www.airbnb.com/services/6096889']
    ];
    var REV = [
      ['members', 'Glow Club members', 'avg $199 a month (suggested Glow Plus)', 400, 4000, 50],
      ['visits', 'Pay-as-you-go visits a month', 'avg $140 a visit at menu prices', 600, 4000, 50],
      ['brides', 'Bridal parties a month', 'avg $2,300 a party (6 people + trial)', 20, 200, 5],
      ['events', 'Office and group events a month', 'avg $1,500 an event', 4, 60, 1]
    ];
    var cname = function (id) { var c = byId(id); return '<a class="pill soft" href="#/c/' + id + '">' + c.no + ' ' + esc(c.name) + '</a>'; };
    show(
      '<div class="wrap view">' +
      '<section class="batch-head" style="margin-top:8px"><div><span class="eyebrow">Growth playbook</span><h2>What the best at-home beauty apps do to win clients.</h2><p>Fifteen patterns from Glamsquad, Priv, Soothe, Zeel, Secret Spa, LeSalon and Blys, which competes for Toronto clients, and where each one shows up in these concepts.</p></div></section>' +
      '<section class="playbook">' + P.map(function (p, i) {
        return '<article class="play"><span class="play-no">' + (i + 1) + '</span><div><h3>' + esc(p[0]) + '</h3><p><b>What they do.</b> ' + esc(p[1]) + '</p><p><b>For Mobile Glow.</b> ' + esc(p[2]) + '</p><div class="play-links">' + p[3].map(cname).join('') + '</div></div></article>';
      }).join('') + '</section>' +
      '<section class="batch-head"><div><span class="eyebrow">The $1M month</span><h2>What a million a month takes.</h2><p>Move the levers. Prices come from the menu and the suggested memberships; the artist count is the reality check. Illustrative, not a forecast.</p></div></section>' +
      '<section class="rev" id="rev">' + REV.map(function (r) { return '<label class="rev-row"><span><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + '</small></span><output id="rv-' + r[0] + '"></output><input type="range" min="0" max="' + r[4] + '" step="' + r[5] + '" value="' + r[3] + '" data-rev="' + r[0] + '" aria-label="' + esc(r[1]) + '"></label>'; }).join('') +
      '<div class="rev-out"><div class="rev-bar"><span id="rv-bar"></span></div><div class="rev-tot"><b id="rv-total"></b><span id="rv-pct"></span></div><p id="rv-mix"></p><p id="rv-artists"></p><button class="btn ghost" type="button" id="rv-million">Show one way to a $1M month</button></div></section>' +
      '<section class="batch-head"><div><h2>Before launch</h2><p>The concepts mark every placeholder in [brackets] and every suggested program as “suggested”. To go live: real reviews, artist photos and bios, the owner’s referral and loyalty amounts, and a calendar connected to the times boards.</p></div></section>' +
      '<section class="play-sources"><b>Sources</b>' + L.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>'; }).join('') + '</section>' +
      '</div>' + footer()
    );
    bindRev(REV);
  }
  // The $1M model: four revenue streams, and how many artists it would keep busy.
  function bindRev(REV) {
    var box = document.getElementById('rev'); if (!box) return;
    var price = { members: 199, visits: 140, brides: 2300, events: 1500 };
    var looks = { members: 1.5, visits: 1, brides: 7, events: 10 };
    var money = function (n) { return '$' + Math.round(n).toLocaleString('en-CA'); };
    var calc = function () {
      var v = {}; box.querySelectorAll('[data-rev]').forEach(function (i) { v[i.getAttribute('data-rev')] = +i.value; });
      var parts = Object.keys(price).map(function (k) { return [k, v[k] * price[k]]; }), total = parts.reduce(function (t, p) { return t + p[1]; }, 0);
      Object.keys(v).forEach(function (k) { document.getElementById('rv-' + k).textContent = v[k].toLocaleString('en-CA'); });
      var pct = Math.min(100, total / 1e6 * 100);
      document.getElementById('rv-bar').style.width = pct + '%';
      document.getElementById('rv-total').textContent = money(total) + ' a month';
      document.getElementById('rv-pct').textContent = total >= 1e6 ? 'Goal reached' : Math.round(pct) + '% of $1M';
      var names = { members: 'memberships', visits: 'visits', brides: 'bridal', events: 'events' };
      document.getElementById('rv-mix').textContent = parts.filter(function (p) { return p[1]; }).map(function (p) { return names[p[0]] + ' ' + Math.round(p[1] / Math.max(total, 1) * 100) + '%'; }).join(' · ') + (v.members ? ' · ' + money(v.members * price.members * 12) + ' a year is recurring' : '');
      var lk = Object.keys(looks).reduce(function (t, k) { return t + v[k] * looks[k]; }, 0), artists = Math.ceil(lk / 88);
      document.getElementById('rv-artists').textContent = 'About ' + Math.round(lk).toLocaleString('en-CA') + ' appointments a month, or ' + artists + ' full-time artists at 4 a day, 22 days a month.';
    };
    box.addEventListener('input', calc);
    document.getElementById('rv-million').addEventListener('click', function () {
      var preset = { members: 2500, visits: 1450, brides: 120, events: 20 };
      box.querySelectorAll('[data-rev]').forEach(function (i) { i.value = preset[i.getAttribute('data-rev')]; }); calc();
    });
    calc();
  }

  // ------------------------------------------------------------------ viewer
  function viewer(id, file) {
    setNav('home');
    var c = byId(id);
    var page = c.pages.filter(function (p) { return p.file === file; })[0] || c.pages[0];
    var dev = c.app ? (S.device2 || 'phone') : (S.device || (window.innerWidth < 700 ? 'phone' : 'desktop'));
    var i = C.indexOf(c), prev = C[(i + C.length - 1) % C.length], next = C[(i + 1) % C.length];
    VIEW = { id: id, page: page.file, device: dev };
    document.body.classList.add('in-viewer');
    show(
      '<div class="wrap view">' +
      '<div class="vhead"><a class="icon-btn" href="#/" aria-label="All concepts">←</a>' +
      '<div><span class="eyebrow">Concept ' + c.no + ' of ' + C.length + (c.app ? ' · phone-first' : '') + '</span><h1>' + esc(c.name) + '</h1></div>' +
      '<span class="tag">' + esc(c.tagline) + ' · ' + esc(c.lever) + '</span>' +
      '<div class="vnav"><a class="icon-btn" href="#/c/' + prev.id + '" aria-label="Previous concept: ' + esc(prev.name) + '">‹</a><a class="icon-btn" href="#/c/' + next.id + '" aria-label="Next concept: ' + esc(next.name) + '">›</a></div></div>' +
      '<div class="viewer"><div>' +
      '<div class="toolbar"><div class="tabs" role="tablist" aria-label="Pages" id="tabs"></div>' +
      '<div style="display:flex;gap:8px;align-items:center">' +
      '<div class="seg" role="group" aria-label="Screen size" id="devs">' +
      devBtn('phone', 'Phone', '<rect x="7" y="2" width="10" height="20" rx="2"/>') +
      devBtn('tablet', 'Tablet', '<rect x="4" y="2" width="16" height="20" rx="2"/>') +
      devBtn('desktop', 'Desktop', '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8"/>') +
      '</div><a class="icon-btn" id="openNew" target="_blank" rel="noopener" aria-label="Open this page in a new tab">↗</a></div></div>' +
      '<div class="stage" id="stage"><div class="loading" id="loading">Loading…</div><div class="device" id="device"><iframe id="frame" title="' + esc(c.name) + ' page preview"></iframe></div></div>' +
      '</div><aside class="panel" id="panel" aria-label="Your take on ' + esc(c.name) + '"></aside></div></div>'
    );
    var frame = $('#frame');
    frame.addEventListener('load', function () {
      $('#stage').classList.add('loaded');
      try {
        var at = pageFromLocation(frame.contentWindow.location.pathname, frame.contentWindow.location.hash);
        if (at && at.id === VIEW.id && at.file !== VIEW.page) { VIEW.page = at.file; syncPage(false); }
      } catch (e) { /* ignore */ }
    });
    var ro = new ResizeObserver(layoutDevice);
    ro.observe($('#stage'));
    observers.push(ro);
    syncPage(true);
    layoutDevice();
  }
  function devBtn(key, label, shape) {
    return '<button type="button" data-action="device" data-dev="' + key + '" aria-pressed="' + (VIEW.device === key) + '" aria-label="' + label + ' size"><svg viewBox="0 0 24 24" aria-hidden="true">' + shape + '</svg><span class="sr">' + label + '</span></button>';
  }
  function syncPage(loadFrame) {
    var c = byId(VIEW.id);
    var page = c.pages.filter(function (p) { return p.file === VIEW.page; })[0];
    var url = pageUrl(c, page.file);
    var st = S.concepts[c.id] || { pages: {} };
    $('#tabs').innerHTML = c.pages.map(function (p) {
      var k = st.pages && st.pages[p.file];
      var dot = k === 1 ? '<i class="dot" style="background:var(--ok)" aria-hidden="true"></i>' : k === -1 ? '<i class="dot" style="background:#B5AAA0" aria-hidden="true"></i>' : '';
      return '<button role="tab" type="button" data-action="page" data-file="' + p.file + '" aria-selected="' + (p.file === VIEW.page) + '">' + dot + esc(p.label) + '</button>';
    }).join('');
    $('#openNew').href = url;
    if (loadFrame) {
      var fr = $('#frame'), same = false;
      try { same = c.app && fr.contentWindow && fr.contentWindow.location.pathname.indexOf('/concepts/' + c.id + '/app.html') !== -1; } catch (e) { same = false; }
      if (same) {
        fr.contentWindow.location.hash = page.file;
      } else {
        $('#stage').classList.remove('loaded');
        $('#loading').textContent = 'Loading ' + page.label + '…';
        fr.src = url;
      }
    }
    history.replaceState(null, '', '#/c/' + c.id + '/' + page.file);
    renderPanel();
    var active = $('#tabs [aria-selected="true"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function layoutDevice() {
    var stage = $('#stage'), device = $('#device'), frame = $('#frame');
    if (!stage || !device) return;
    var dims = DEVICES[VIEW.device];
    var W = stage.clientWidth, H = stage.clientHeight;
    var framed = VIEW.device !== 'desktop';
    var pad = framed ? 24 : 0;
    var s, fh;
    if (VIEW.device === 'phone' && window.innerWidth < 700) {
      // On a real phone, show the page edge to edge like the web app it is.
      device.className = 'device fill';
      frame.style.width = W + 'px';
      frame.style.height = H + 'px';
      device.style.left = '0px';
      device.style.top = '0px';
      device.style.transform = 'none';
      $all('#devs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-dev') === VIEW.device)); });
      return;
    }
    if (framed) {
      s = Math.min(1, (W - 32) / (dims[0] + pad), (H - 32) / (dims[1] + pad));
      fh = dims[1];
    } else {
      s = Math.min(1, W / dims[0]);
      fh = Math.ceil(H / s);
    }
    device.className = 'device ' + (framed ? 'frame' : 'desktop');
    frame.style.width = dims[0] + 'px';
    frame.style.height = fh + 'px';
    var outerW = (dims[0] + pad) * s, outerH = (fh + pad) * s;
    device.style.left = Math.max(0, (W - outerW) / 2) + 'px';
    device.style.top = framed ? Math.max(0, (H - outerH) / 2) + 'px' : '0px';
    device.style.transform = 'scale(' + s + ')';
    $all('#devs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-dev') === VIEW.device)); });
  }
  function renderPanel() {
    var panel = $('#panel');
    if (!panel) return;
    var keepScroll = panel.scrollTop;
    var c = byId(VIEW.id), st = S.concepts[c.id] || { fav: false, rating: 0, aspects: {}, features: {}, pages: {}, notes: '' };
    var page = c.pages.filter(function (p) { return p.file === VIEW.page; })[0];
    var i = C.indexOf(c), next = C[(i + 1) % C.length];
    var stars = '';
    for (var n = 1; n <= 5; n++) {
      stars += '<button type="button" role="radio" class="' + (n <= st.rating ? 'on' : '') + '" data-action="rate" data-v="' + n + '" aria-checked="' + (n === st.rating) + '" aria-label="' + n + ' star' + (n > 1 ? 's' : '') + ': ' + STAR_LABELS[n] + '">' + STAR_SVG + '</button>';
    }
    var keep = st.pages[page.file];
    panel.innerHTML =
      '<div class="panel-top"><div><span class="eyebrow">Your take</span><h2>' + esc(c.name) + '</h2></div>' + favButton(c.id) + '</div>' +
      '<section><h3 id="rateLbl">Overall</h3><div class="stars" role="radiogroup" aria-labelledby="rateLbl">' + stars + '</div><div class="star-label" aria-live="polite">' + STAR_LABELS[st.rating] + '</div></section>' +
      '<section><h3>What works?</h3><div class="asp">' + ASPECTS.map(function (a) {
        return '<span>' + a[1] + '</span><div class="chips" role="group" aria-label="' + a[1] + '">' + REACT.map(function (r) {
          return '<button type="button" class="chip" data-action="aspect" data-k="' + a[0] + '" data-v="' + r[0] + '" aria-pressed="' + (st.aspects[a[0]] === r[0]) + '">' + r[1] + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div></section>' +
      '<section><h3>This page</h3><div class="pagekeep"><b>' + esc(page.label) + '</b><div class="chips" role="group" aria-label="Keep this page?">' +
      '<button type="button" class="chip" data-action="keep" data-v="1" aria-pressed="' + (keep === 1) + '">Keep it</button>' +
      '<button type="button" class="chip" data-action="keep" data-v="-1" aria-pressed="' + (keep === -1) + '">Skip</button></div></div></section>' +
      '<section><h3>Features I want</h3><div class="feat">' + c.features.map(function (f) {
        return '<label><input type="checkbox" data-action="feature" data-f="' + f.id + '"' + (st.features[f.id] ? ' checked' : '') + '><span class="t">' + esc(f.label) + '</span>' +
          (f.page !== VIEW.page ? '<button type="button" class="go" data-action="page" data-file="' + f.page + '">See it</button>' : '<span class="go" style="color:var(--ok)">On screen</span>') + '</label>';
      }).join('') + '</div></section>' +
      '<section><h3><label for="notes">Notes</label> <span class="saved" id="savedNote">Saved</span></h3><textarea class="notes" id="notes" data-action="notes" placeholder="What do you love? What would you change?">' + esc(st.notes) + '</textarea></section>' +
      (i === C.length - 1
        ? '<a class="btn" href="#/build">Build your site →</a>'
        : '<a class="btn" href="#/c/' + next.id + '">Next: ' + esc(next.name) + ' →</a>') +
      '<a class="btn soft" href="#/compare">Compare all six</a>';
    panel.scrollTop = keepScroll;
  }

  // ------------------------------------------------------------------ compare
  function aspectMark(v) {
    if (v === 2) return '<span class="mark v2">Love</span>';
    if (v === 1) return '<span class="mark v1">Like</span>';
    if (v === -1) return '<span class="mark vm">Not me</span>';
    return '<span class="mark v0">—</span>';
  }
  function compare() {
    setNav('compare');
    var n = C.filter(function (c) { return reviewed(c.id); }).length;
    var top = topPick();
    var maxScore = Math.max.apply(null, C.map(function (c) { return score(c.id); }).concat([1]));
    var body = n === 0
      ? '<div class="empty"><b>Nothing to compare yet</b>Open a concept, rate it, and it shows up here side by side.<br><br><a class="btn" href="#/c/' + C[0].id + '">Start with ' + esc(C[0].name) + '</a></div>'
      : '<div class="table-box"><table><caption class="sr">Your reactions to each concept</caption><thead><tr><th scope="col">Concept</th><th scope="col">Overall</th>' +
        ASPECTS.map(function (a) { return '<th scope="col">' + a[1] + '</th>'; }).join('') +
        '<th scope="col">Features</th><th scope="col">Pages kept</th><th scope="col">Fit</th></tr></thead><tbody>' +
        ranked().map(function (c) {
          var st = S.concepts[c.id] || { rating: 0, aspects: {}, pages: {}, fav: false };
          var kept = Object.keys(st.pages || {}).filter(function (k) { return st.pages[k] === 1; }).length;
          return '<tr class="' + (top && top.id === c.id ? 'top-row' : '') + '"><td><a class="nm" href="#/c/' + c.id + '">' + swatches(c, true) + '<b>' + esc(c.name) + '</b>' + (st.fav ? ' <span aria-label="favourite" style="color:var(--love)">♥</span>' : '') + '</a></td>' +
            '<td>' + (st.rating ? miniStars(st.rating) : '<span class="mark v0">—</span>') + '</td>' +
            ASPECTS.map(function (a) { return '<td>' + aspectMark(st.aspects && st.aspects[a[0]]) + '</td>'; }).join('') +
            '<td>' + wantedIn(c.id).length + ' / ' + c.features.length + '</td><td>' + kept + ' / 5</td>' +
            '<td><div class="score-bar" aria-label="Fit score"><i style="width:' + Math.max(0, Math.round(score(c.id) / maxScore * 100)) + '%"></i></div></td></tr>';
        }).join('') + '</tbody></table></div>' +
        (top ? '<div class="callout"><div><span class="eyebrow" style="color:#A79C92">Your top pick so far</span><h2>' + esc(top.name) + ' — ' + esc(top.tagline) + '</h2><p>Use it as the base style, then borrow features from the others.</p></div><button class="btn" type="button" data-action="useTop" data-id="' + top.id + '">Build with ' + esc(top.name) + ' →</button></div>' : '');
    show('<div class="wrap view"><div class="page-title"><div><span class="eyebrow">' + n + ' of 6 reviewed</span><h1>Side by side</h1><p>Your reactions in one place, best fit first. Tap a concept to revisit it.</p></div></div>' + body + '</div>');
  }

  // ------------------------------------------------------------------ build
  function baseId() { return S.build.base || (topPick() ? topPick().id : C[0].id); }
  function offering(type) { return C.filter(function (c) { return c.pages.some(function (p) { return p.type === type; }); }); }
  function pageChoice(type) {
    var saved = S.build.pages[type];
    var opts = offering(type);
    var defFrom = opts.some(function (c) { return c.id === baseId(); }) ? baseId() : (ranked().filter(function (c) { return opts.indexOf(c) !== -1; })[0] || opts[0]).id;
    var defOn = !!PT[type].core || opts.some(function (c) {
      var st = S.concepts[c.id];
      if (!st) return false;
      return c.pages.some(function (p) { return p.type === type && (st.pages[p.file] === 1 || c.features.some(function (f) { return f.page === p.file && st.features[f.id]; })); });
    });
    return {
      on: PT[type].core ? true : (saved && typeof saved.on === 'boolean' ? saved.on : defOn),
      from: saved && saved.from && opts.some(function (c) { return c.id === saved.from; }) ? saved.from : defFrom,
      opts: opts
    };
  }
  function chosenFeatures() {
    if (Array.isArray(S.build.features)) return S.build.features;
    var out = [];
    C.forEach(function (c) { wantedIn(c.id).forEach(function (f) { out.push(f.id); }); });
    return out;
  }
  function featureById(fid) {
    for (var i = 0; i < C.length; i++) for (var j = 0; j < C[i].features.length; j++) if (C[i].features[j].id === fid) return { c: C[i], f: C[i].features[j] };
    return null;
  }
  function build() {
    setNav('build');
    var b = baseId();
    show(
      '<div class="wrap view"><div class="page-title"><div><span class="eyebrow">Step 3 of 3</span><h1>Build your site</h1><p>Pick a base style, choose the pages and features, and send the brief. Everything starts from your reactions — change anything.</p></div></div>' +
      '<div class="build"><div>' +
      '<section class="bstep"><header><i>1</i><div><h2>Base style</h2><p>The look the whole site is built on.</p></div></header>' +
      '<div class="styles" role="radiogroup" aria-label="Base style">' + C.map(function (c) {
        var st = S.concepts[c.id];
        return '<label class="style-opt"><input type="radio" name="base" value="' + c.id + '" data-action="base"' + (c.id === b ? ' checked' : '') + '><span class="chk" aria-hidden="true">✓</span>' + swatches(c, true) + '<b>' + esc(c.name) + '</b><small>' + esc(c.tagline) + (st && st.rating ? ' · ' + st.rating + '★' : '') + (st && st.fav ? ' · ♥' : '') + '</small></label>';
      }).join('') + '</div>' +
      '<div class="mixrow">' +
      '<label class="field">Colours from<select data-action="colours">' + C.map(function (c) { return '<option value="' + c.id + '"' + ((S.build.colours || b) === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field">Typography from<select data-action="typeFrom">' + C.map(function (c) { return '<option value="' + c.id + '"' + ((S.build.type || b) === c.id ? ' selected' : '') + '>' + esc(c.name) + ' — ' + esc(c.fonts) + '</option>'; }).join('') + '</select></label>' +
      '</div></section>' +
      '<section class="bstep"><header><i>2</i><div><h2>Pages</h2><p>Home, services and booking are always in. Add the rest and choose whose layout to use.</p></div></header><div id="pagesBox"></div></section>' +
      '<section class="bstep"><header><i>3</i><div><h2>Features</h2><p>Ticked from what you said you want. Mix them from any concept.</p></div></header><div id="featBox"></div></section>' +
      '<section class="bstep"><header><i>4</i><div><h2>What you’ll need</h2><p>So the real site has real content, not placeholders.</p></div></header>' +
      CONTENT.map(function (x) {
        var v = S.build.content[x.id] || '';
        return '<div class="content-row"><label for="ct-' + x.id + '">' + esc(x.label) + '</label><select id="ct-' + x.id + '" data-action="content" data-k="' + x.id + '" style="min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--paper);font:inherit;font-size:14px;padding:0 10px">' +
          CONTENT_STATES.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === v ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></div>';
      }).join('') +
      '<label class="field" style="margin-top:16px">Anything else?<textarea data-action="buildNotes" placeholder="Must-haves, things to avoid, launch date…">' + esc(S.build.notes) + '</textarea></label>' +
      '<label class="field" style="margin-top:12px">Your name<input data-action="name" value="' + esc(S.name) + '" placeholder="So the brief says who chose"></label>' +
      '</section></div>' +
      '<aside class="brief" id="brief" aria-label="Your website brief" aria-live="polite"></aside></div></div>'
    );
    renderPages();
    renderFeatures();
    renderBrief();
  }
  function renderPages() {
    var box = $('#pagesBox');
    if (!box) return;
    box.innerHTML = Object.keys(PT).map(function (type) {
      var ch = pageChoice(type), core = !!PT[type].core;
      return '<div class="prow"><span class="switch"><input type="checkbox" data-action="pageOn" data-type="' + type + '" aria-label="Include ' + esc(PT[type].label) + '"' + (ch.on ? ' checked' : '') + (core ? ' disabled' : '') + '><span></span></span>' +
        '<div class="t"><b>' + esc(PT[type].label) + (core ? ' <span class="pill">Core</span>' : '') + '</b><span>' + esc(PT[type].blurb) + '</span></div>' +
        '<select data-action="pageFrom" data-type="' + type + '" aria-label="Layout for ' + esc(PT[type].label) + '"' + (ch.on ? '' : ' disabled') + '>' +
        ch.opts.map(function (c) { return '<option value="' + c.id + '"' + (c.id === ch.from ? ' selected' : '') + '>' + esc(c.name) + ' layout</option>'; }).join('') + '</select></div>';
    }).join('');
  }
  function renderFeatures() {
    var box = $('#featBox');
    if (!box) return;
    var chosen = chosenFeatures();
    box.innerHTML = C.map(function (c) {
      return '<div class="fgroup"><h4><i style="background:' + c.palette[c.id === 'city' ? 2 : 1] + '"></i>' + esc(c.name) + '</h4><div class="feat">' + c.features.map(function (f) {
        return '<label><input type="checkbox" data-action="buildFeature" data-f="' + f.id + '"' + (chosen.indexOf(f.id) !== -1 ? ' checked' : '') + '><span class="t">' + esc(f.label) + '</span><a class="go" href="#/c/' + c.id + '/' + f.page + '">See it</a></label>';
      }).join('') + '</div></div>';
    }).join('');
  }
  function briefData() {
    var b = byId(baseId()), col = byId(S.build.colours || b.id), typ = byId(S.build.type || b.id);
    var pages = Object.keys(PT).map(function (t) { var ch = pageChoice(t); return { type: t, label: PT[t].label, on: ch.on, from: byId(ch.from) }; }).filter(function (p) { return p.on; });
    var feats = chosenFeatures().map(featureById).filter(Boolean);
    var needs = CONTENT.map(function (x) { return { label: x.label, v: S.build.content[x.id] || '' }; });
    return { base: b, col: col, typ: typ, pages: pages, feats: feats, needs: needs };
  }
  function renderBrief() {
    var box = $('#brief');
    if (!box) return;
    var d = briefData();
    var need = d.needs.filter(function (n) { return n.v === 'help'; });
    var have = d.needs.filter(function (n) { return n.v === 'have'; });
    box.innerHTML =
      '<div><span class="eyebrow" style="color:#A79C92">Website brief' + (S.name ? ' · ' + esc(S.name) : '') + '</span><h2>' + esc(d.base.name) + ' base</h2></div>' +
      '<div class="sw" aria-label="Colours from ' + esc(d.col.name) + '">' + d.col.palette.map(function (p) { return '<i style="background:' + p + '"></i>'; }).join('') + '</div>' +
      '<dl>' +
      '<div><dt>Style</dt><dd>' + esc(d.base.tagline) + ' · colours from ' + esc(d.col.name) + ' · type: ' + esc(d.typ.fonts) + '</dd></div>' +
      '<div><dt>Pages (' + d.pages.length + ')</dt><dd><ul>' + d.pages.map(function (p) { return '<li>' + esc(p.label) + ' <span style="color:#A79C92">— ' + esc(p.from.name) + '</span></li>'; }).join('') + '</ul></dd></div>' +
      '<div><dt>Features (' + d.feats.length + ')</dt><dd>' + (d.feats.length ? '<ul>' + d.feats.map(function (x) { return '<li>' + esc(x.f.label) + ' <span style="color:#A79C92">— ' + esc(x.c.name) + '</span></li>'; }).join('') + '</ul>' : '<span style="color:#A79C92">None yet — tick features on the left or in each concept.</span>') + '</dd></div>' +
      (have.length || need.length ? '<div><dt>Content</dt><dd>' + (have.length ? 'Ready: ' + have.map(function (n) { return esc(n.label.toLowerCase()); }).join(', ') + '.<br>' : '') + (need.length ? 'Needs help: ' + need.map(function (n) { return esc(n.label.toLowerCase()); }).join(', ') + '.' : '') + '</dd></div>' : '') +
      (S.build.notes ? '<div><dt>Notes</dt><dd>' + esc(S.build.notes) + '</dd></div>' : '') +
      '</dl>' +
      '<div class="acts"><button class="btn" type="button" data-action="share">Copy share link</button><button class="btn" type="button" data-action="copyBrief">Copy brief</button>' +
      '<button class="btn ghost" type="button" data-action="downloadMd">Download .md</button><button class="btn ghost" type="button" data-action="email">Email it</button></div>' +
      '<p style="margin:0;font-size:13px;color:#A79C92">The share link carries all your picks — whoever opens it sees exactly what you chose.</p>' +
      '<button class="reset" type="button" data-action="reset">Start over</button>';
  }
  function markdown() {
    var d = briefData();
    var L = [];
    L.push('# Mobile Glow — website brief', '');
    L.push('Chosen by: ' + (S.name || '—') + '  ', 'Date: ' + new Date().toLocaleDateString('en-CA'), '');
    L.push('## Style', '', '- Base concept: **' + d.base.name + '** (' + d.base.tagline + ')', '- Colours from: ' + d.col.name + ' (' + d.col.palette.join(', ') + ')', '- Typography from: ' + d.typ.name + ' (' + d.typ.fonts + ')', '');
    L.push('## Pages', '');
    d.pages.forEach(function (p) { L.push('- ' + p.label + ' — ' + p.from.name + ' layout'); });
    L.push('', '## Features', '');
    if (d.feats.length) d.feats.forEach(function (x) { L.push('- ' + x.f.label + ' (from ' + x.c.name + ')'); }); else L.push('- None selected');
    L.push('', '## Reactions by concept', '');
    C.forEach(function (c) {
      var st = S.concepts[c.id];
      if (!st || !reviewed(c.id)) { L.push('- ' + c.name + ': not reviewed'); return; }
      var asp = ASPECTS.map(function (a) { var v = st.aspects[a[0]]; return v ? a[1] + ' ' + (v === 2 ? 'love' : v === 1 ? 'like' : 'not me') : null; }).filter(Boolean).join(', ');
      var kept = c.pages.filter(function (p) { return st.pages[p.file] === 1; }).map(function (p) { return p.label; });
      var skipped = c.pages.filter(function (p) { return st.pages[p.file] === -1; }).map(function (p) { return p.label; });
      L.push('- **' + c.name + '**: ' + (st.rating ? st.rating + '/5' : 'no rating') + (st.fav ? ', favourite' : '') + (asp ? '; ' + asp : '') + (kept.length ? '; keep: ' + kept.join(', ') : '') + (skipped.length ? '; skip: ' + skipped.join(', ') : '') + (st.notes ? '\n  - Notes: ' + st.notes.replace(/\n+/g, ' ') : ''));
    });
    L.push('', '## Content', '');
    d.needs.forEach(function (n) { L.push('- ' + n.label + ': ' + (n.v === 'have' ? 'have it' : n.v === 'help' ? 'needs help' : n.v === 'na' ? 'not needed' : 'not answered')); });
    if (S.build.notes) L.push('', '## Notes', '', S.build.notes);
    L.push('', '---', 'Open these picks: ' + shareLink());
    return L.join('\n');
  }

  // ------------------------------------------------------------------ import
  function importFlow(data) {
    setNav('build');
    var incoming;
    try { incoming = decodeState(data); } catch (e) { incoming = null; }
    show('<div class="wrap view"><div class="page-title"><div><h1>Opening picks…</h1></div></div></div>');
    if (!incoming) {
      var bad = modal('<h2>That link didn’t work</h2><p>It may have been cut off when it was copied. Ask for the link again.</p><div class="row"><button class="btn" type="button" data-close>OK</button></div>');
      bad.el.querySelector('[data-close]').onclick = function () { bad.close(); location.hash = '#/'; };
      return;
    }
    var hasMine = C.some(function (c) { return reviewed(c.id); });
    var m = modal('<h2>Open ' + (incoming.name ? esc(incoming.name) + '’s' : 'these') + ' picks?</h2><p>' + C.filter(function (c) { return incoming.concepts[c.id]; }).length + ' concepts reviewed.' + (hasMine ? ' This replaces the picks saved on this device.' : '') + '</p><div class="row"><button class="btn soft" type="button" data-cancel>Cancel</button><button class="btn" type="button" data-ok>Open picks</button></div>');
    m.el.querySelector('[data-cancel]').onclick = function () { m.close(); location.hash = '#/'; };
    m.el.querySelector('[data-ok]').onclick = function () { S = incoming; save('Picks loaded'); m.close(); location.hash = '#/build'; };
  }

  // ------------------------------------------------------------------ events
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-action]');
    if (!t) return;
    var a = t.getAttribute('data-action');
    if (a === 'fav') {
      e.preventDefault();
      var st = cs(t.getAttribute('data-id'));
      st.fav = !st.fav;
      save(st.fav ? 'Added to favourites' : 'Removed from favourites');
      $all('[data-action="fav"][data-id="' + t.getAttribute('data-id') + '"]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(st.fav));
        b.classList.remove('pop'); void b.offsetWidth; if (st.fav) b.classList.add('pop');
      });
      return;
    }
    if (a === 'page') {
      e.preventDefault();
      VIEW.page = t.getAttribute('data-file');
      syncPage(true);
      if (window.innerWidth < 1060) $('#stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (a === 'device') {
      VIEW.device = t.getAttribute('data-dev');
      if (byId(VIEW.id).app) S.device2 = VIEW.device; else S.device = VIEW.device;
      save();
      layoutDevice();
      return;
    }
    if (a === 'rate') {
      var s1 = cs(VIEW.id), v = Number(t.getAttribute('data-v'));
      s1.rating = s1.rating === v ? 0 : v;
      save(s1.rating ? 'Rated ' + s1.rating + ' of 5' : 'Rating cleared');
      renderPanel();
      return;
    }
    if (a === 'aspect') {
      var s2 = cs(VIEW.id), k = t.getAttribute('data-k'), val = Number(t.getAttribute('data-v'));
      if (s2.aspects[k] === val) delete s2.aspects[k]; else s2.aspects[k] = val;
      save();
      renderPanel();
      return;
    }
    if (a === 'keep') {
      var s3 = cs(VIEW.id), kv = Number(t.getAttribute('data-v'));
      if (s3.pages[VIEW.page] === kv) delete s3.pages[VIEW.page]; else s3.pages[VIEW.page] = kv;
      save(kv === 1 && s3.pages[VIEW.page] ? 'Page kept' : null);
      syncPage(false);
      return;
    }
    if (a === 'useTop') {
      S.build.base = t.getAttribute('data-id');
      save();
      location.hash = '#/build';
      return;
    }
    if (a === 'share') { copyText(shareLink(), 'Share link copied'); return; }
    if (a === 'copyBrief') { copyText(markdown(), 'Brief copied'); return; }
    if (a === 'downloadMd') { download('mobile-glow-brief.md', markdown(), 'text/markdown'); toast('Brief downloaded'); return; }
    if (a === 'email') {
      var d = briefData();
      var body = 'Here are my picks for the Mobile Glow website.\n\nBase style: ' + d.base.name + '\nPages: ' + d.pages.map(function (p) { return p.label; }).join(', ') + '\nFeatures: ' + d.feats.length + '\n\nOpen everything here:\n' + shareLink();
      location.href = 'mailto:?subject=' + encodeURIComponent('Mobile Glow website picks' + (S.name ? ' — ' + S.name : '')) + '&body=' + encodeURIComponent(body);
      return;
    }
    if (a === 'reset') {
      var m = modal('<h2>Start over?</h2><p>This clears every rating, note and choice on this device. Copy your share link first if you want to keep them.</p><div class="row"><button class="btn soft" type="button" data-cancel>Keep my picks</button><button class="btn" type="button" data-ok>Clear everything</button></div>');
      m.el.querySelector('[data-cancel]').onclick = m.close;
      m.el.querySelector('[data-ok]').onclick = function () { S = blank(); save('Cleared'); m.close(); location.hash = '#/'; route(); };
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target, a = t.getAttribute && t.getAttribute('data-action');
    if (!a) return;
    if (a === 'feature') {
      var st = cs(VIEW.id), f = t.getAttribute('data-f');
      if (t.checked) st.features[f] = true; else delete st.features[f];
      save(t.checked ? 'Feature added to your wish list' : null);
      return;
    }
    if (a === 'base') { S.build.base = t.value; save(); renderPages(); renderBrief(); syncMixSelects(); return; }
    if (a === 'colours') { S.build.colours = t.value; save(); renderBrief(); return; }
    if (a === 'typeFrom') { S.build.type = t.value; save(); renderBrief(); return; }
    if (a === 'pageOn' || a === 'pageFrom') {
      var type = t.getAttribute('data-type'), ch = pageChoice(type);
      S.build.pages[type] = { on: a === 'pageOn' ? t.checked : ch.on, from: a === 'pageFrom' ? t.value : ch.from };
      save();
      if (a === 'pageOn') { var sel = t.closest('.prow').querySelector('select'); sel.disabled = !t.checked; }
      renderBrief();
      return;
    }
    if (a === 'buildFeature') {
      var list = chosenFeatures().slice(), fid = t.getAttribute('data-f'), idx = list.indexOf(fid);
      if (t.checked && idx === -1) list.push(fid);
      if (!t.checked && idx !== -1) list.splice(idx, 1);
      S.build.features = list;
      save();
      renderBrief();
      return;
    }
    if (a === 'content') { S.build.content[t.getAttribute('data-k')] = t.value; save(); renderBrief(); }
  });
  function syncMixSelects() {
    if (!S.build.colours) { var c = $('[data-action="colours"]'); if (c) c.value = baseId(); }
    if (!S.build.type) { var ty = $('[data-action="typeFrom"]'); if (ty) ty.value = baseId(); }
  }

  var noteTimer;
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'who' || t.getAttribute('data-action') === 'name') {
      S.name = t.value.slice(0, 80);
      save();
      renderBrief();
      return;
    }
    if (t.getAttribute('data-action') === 'notes') {
      cs(VIEW.id).notes = t.value.slice(0, 2000);
      clearTimeout(noteTimer);
      noteTimer = setTimeout(function () {
        save();
        var s = $('#savedNote');
        if (s) { s.classList.add('show'); setTimeout(function () { s.classList.remove('show'); }, 1200); }
      }, 400);
      return;
    }
    if (t.getAttribute('data-action') === 'buildNotes') {
      S.build.notes = t.value.slice(0, 3000);
      save();
      renderBrief();
    }
  });

  // Pages inside the preview frame report navigation (links between pages).
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || e.data.type !== 'mg:page' || !VIEW.id) return;
    var at = pageFromLocation(e.data.path, e.data.hash);
    if (at && at.id === VIEW.id && at.file !== VIEW.page) {
      VIEW.page = at.file;
      syncPage(false);
    }
  });

  // Keep in sync if picks change in another tab.
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    S = load();
    updateBadge();
  });

  window.addEventListener('hashchange', route);
  updateBadge();
  route();
})();
