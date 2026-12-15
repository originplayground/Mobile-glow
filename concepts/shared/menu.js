/* Shared menu + helpers for the phone-first concepts (batch 2). Prices from mobileglow.ca. */
window.MG = (function () {
  var services = [
    { id: 'mani', cat: 'nails', name: 'Manicure', price: 70, photo: 'nails', line: 'Shape, cuticle care and polish.' },
    { id: 'pedi', cat: 'nails', name: 'Pedicure', price: 80, photo: 'nails', line: 'Soak, exfoliate and polish.' },
    { id: 'manipedi', cat: 'nails', name: 'Mani + Pedi', price: 120, photo: 'nails', line: 'Hands and feet together, $30 less than booking both.' },
    { id: 'blowout', cat: 'hair', name: 'Blowout', price: 90, photo: 'blowout-robe', line: 'A smooth, bouncy finish without leaving the house.' },
    { id: 'cut', cat: 'hair', name: 'Haircut & blow', price: 110, photo: 'hair-waves', line: 'A fresh cut, finished with a blowout.' },
    { id: 'updo', cat: 'hair', name: 'Updo / bridal styling', price: 140, photo: 'hair-and-makeup-duo', line: 'Event-ready styling that lasts the night.' },
    { id: 'trialglam', cat: 'makeup', name: 'Trial glam', price: 120, photo: 'makeup-at-home', line: 'Try your look before the big day.' },
    { id: 'occasion', cat: 'makeup', name: 'Special occasion makeup', price: 130, photo: 'glam-lashes', line: 'Birthdays, galas, shoots and nights out.' },
    { id: 'bridalglam', cat: 'makeup', name: 'Bridal glam', price: 150, photo: 'bride-soft-glam', line: 'Long-wear makeup made for photos and tears.' },
    { id: 'relax', cat: 'massage', name: 'Relaxing massage', price: 125, photo: 'massage', line: 'Slow, full-body. Nowhere to drive after.' },
    { id: 'deep', cat: 'massage', name: 'Deep tissue massage', price: 135, photo: 'massage', line: 'Firm, focused pressure where you hold tension.' },
    { id: 'scalp', cat: 'massage', name: 'Scalp massage', price: 20, photo: 'scalp-treatment', line: 'A small add-on with a big exhale.' },
    { id: 'lashlift', cat: 'brows', name: 'Lash lift', price: 120, photo: 'lash-treatment', line: 'Your own lashes, lifted and curled.' },
    { id: 'powder', cat: 'brows', name: 'Powder brows', price: 650, photo: 'brow-pmu-artist', line: 'Soft, filled-in brows that last.' },
    { id: 'lipblush', cat: 'brows', name: 'Lip blush', price: 700, photo: 'lip-blush-procedure', line: 'A subtle wash of lasting colour.' },
    { id: 'peel', cat: 'facials', name: 'Chemical peel', price: 140, photo: 'facial-cleanse', line: 'Brighter, smoother-looking skin.' },
    { id: 'facial', cat: 'facials', name: 'Classic facial', price: 190, photo: 'facial', line: 'Cleanse, treat and hydrate, lying down at home.' },
    { id: 'microneedling', cat: 'facials', name: 'Microneedling', price: 350, photo: 'skin-device', line: 'A collagen-boosting skin treatment.' },
    { id: 'styletrial', cat: 'bridal', name: 'Bridal styling trial', price: 115, photo: 'bridal-party-styling', line: 'A hair trial before the wedding.' },
    { id: 'bridalpkg', cat: 'bridal', name: 'Bridal styling + glam', price: 250, photo: 'bridal-red', line: 'Hair and makeup on the morning. $40 less than separately.' }
  ];
  var cats = [
    { id: 'nails', name: 'Nails' }, { id: 'hair', name: 'Hair' }, { id: 'makeup', name: 'Makeup' },
    { id: 'massage', name: 'Massage' }, { id: 'brows', name: 'Brows & PMU' }, { id: 'facials', name: 'Facials' }, { id: 'bridal', name: 'Bridal' }
  ];
  var addons = {
    nails: [['shellac', 'Shellac', 10], ['gelremoval', 'Gel removal', 7], ['nailart', 'Nail design', 10], ['handmassage', 'Hand massage', 10], ['footmassage', 'Foot massage', 15]],
    hair: [['longhair', 'Long hair', 15], ['hottool', 'Hot tool styling', 25]],
    makeup: [['lashes', 'False lashes', 25]],
    massage: [['plus15', '+15 minutes', 30], ['plus30', '+30 minutes', 40]],
    bridal: [['lashes', 'False lashes', 25]]
  };
  var byId = {};
  services.forEach(function (s) { byId[s.id] = s; });

  function pad(n) { return String(n).padStart(2, '0'); }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  return {
    services: services, cats: cats, addons: addons,
    svc: function (id) { return byId[id]; },
    photo: function (name) { return '../../assets/photos/' + name + '.jpg'; },
    money: function (n) { return '$' + Number(n || 0).toLocaleString('en-CA'); },
    minDate: function () { return iso(new Date(Date.now() + 48 * 3600e3)); },
    today: function () { return iso(new Date()); },
    iso: iso,
    nice: function (isoDate) {
      if (!isoDate) return '';
      var p = isoDate.split('-');
      var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      return d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });
    },
    daysUntil: function (isoDate) {
      if (!isoDate) return null;
      var p = isoDate.split('-');
      var t = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      var n = new Date(); n.setHours(0, 0, 0, 0);
      return Math.round((t - n) / 864e5);
    },
    addDays: function (isoDate, days) {
      var p = isoDate.split('-');
      var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + days);
      return iso(d);
    },
    emailOk: function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || '').trim()); },
    greeting: function () { var h = new Date().getHours(); return h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; },
    load: function (key, fallback) {
      try { var v = localStorage.getItem('mg2-' + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    save: function (key, value) {
      try { localStorage.setItem('mg2-' + key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
    },
    /* Download a calendar hold for a requested (not yet confirmed) appointment. */
    ics: function (title, isoDate, details) {
      if (!isoDate) return;
      var d = isoDate.replace(/-/g, '');
      var end = this.addDays(isoDate, 1).replace(/-/g, '');
      var body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mobile Glow//Concept//EN', 'BEGIN:VEVENT',
        'UID:' + Date.now() + '@mobileglow.ca', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
        'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + end, 'SUMMARY:' + title, 'DESCRIPTION:' + String(details || '').replace(/\n/g, '\\n'),
        'STATUS:TENTATIVE', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
      a.download = 'mobile-glow.ics';
      document.body.appendChild(a); a.click(); a.remove();
    },
    copy: function (text) {
      if (navigator.share && /Mobi|iPhone|Android/i.test(navigator.userAgent)) {
        return navigator.share({ text: text }).then(function () { return 'shared'; }, function () { return 'cancelled'; });
      }
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(function () { return 'copied'; }, function () { return 'failed'; });
      return Promise.resolve('failed');
    },
    /* Drag a .sheet down by its grabber to dismiss it. Follows the finger 1:1, keeps release velocity,
       snaps back if the throw is short. One call per page. */
    dragToClose: function (close) {
      var el = null, y0 = 0, lastY = 0, lastT = 0, vel = 0;
      document.addEventListener('pointerdown', function (e) {
        var g = e.target.closest && e.target.closest('.grabber');
        if (!g) return;
        el = g.closest('.sheet'); if (!el) return;
        y0 = lastY = e.clientY; lastT = performance.now(); vel = 0;
        el.style.transition = 'none'; el.style.animation = 'none';
        try { g.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ }
      });
      document.addEventListener('pointermove', function (e) {
        if (!el) return;
        var now = performance.now(), dy = e.clientY - y0;
        vel = (e.clientY - lastY) / Math.max(1, now - lastT); lastY = e.clientY; lastT = now;
        var y = dy > 0 ? dy : dy / 6; // rubber-band upward
        el.style.transform = 'translate(-50%,' + y + 'px)';
      });
      function end(e) {
        if (!el) return;
        var dy = e.clientY - y0, s = el; el = null;
        s.style.transition = 'transform .32s cubic-bezier(.32,.72,0,1)';
        if (dy > 110 || vel > 0.55) {
          s.style.transform = 'translate(-50%,110%)';
          setTimeout(function () { close(); s.style.transform = ''; s.style.transition = ''; s.style.animation = ''; }, 260);
        } else { s.style.transform = 'translate(-50%,0)'; }
      }
      document.addEventListener('pointerup', end);
      document.addEventListener('pointercancel', end);
    },
    /* Swipeable top card: drag sideways, fling or pass the threshold to decide. onDecide(+1 | -1). */
    swipeDeck: function (selector, onDecide) {
      var el = null, x0 = 0, y0 = 0, lastX = 0, lastT = 0, vel = 0;
      document.addEventListener('pointerdown', function (e) {
        var c = e.target.closest && e.target.closest(selector);
        if (!c || e.target.closest('button')) return;
        el = c; x0 = lastX = e.clientX; y0 = e.clientY; lastT = performance.now(); vel = 0;
        el.style.transition = 'none';
        try { c.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
      });
      document.addEventListener('pointermove', function (e) {
        if (!el) return;
        var now = performance.now(), dx = e.clientX - x0, dy = (e.clientY - y0) * .25;
        vel = (e.clientX - lastX) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + dx / 18 + 'deg)';
        el.setAttribute('data-lean', dx > 40 ? 'yes' : dx < -40 ? 'no' : '');
      });
      function end(e) {
        if (!el) return;
        var dx = e.clientX - x0, c = el; el = null;
        var dir = dx > 110 || vel > .6 ? 1 : dx < -110 || vel < -.6 ? -1 : 0;
        c.style.transition = 'transform .35s cubic-bezier(.23,1,.32,1)';
        if (dir) {
          c.style.transform = 'translate(' + dir * 520 + 'px,40px) rotate(' + dir * 24 + 'deg)';
          setTimeout(function () { c.style.transition = 'none'; c.style.transform = ''; c.removeAttribute('data-lean'); onDecide(dir); }, 220);
        } else { c.style.transform = ''; c.removeAttribute('data-lean'); }
      }
      document.addEventListener('pointerup', end);
      document.addEventListener('pointercancel', end);
    }
  };
})();
