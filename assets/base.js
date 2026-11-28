// Base comuna: menú mòbil, «obert ara», pestanyes, visor de fotos, formularis que obren WhatsApp o el correu.
(function () {
  var d = document, html = d.documentElement, L = html.lang === 'es' ? 'es' : 'ca';
  html.classList.remove('no-js');
  var T = {
    ca: { open: 'Obert ara', closes: 'tanca a les', closed: 'Tancat ara', opens: 'obre', at: 'a les', today: 'avui', tomorrow: 'demà',
      days: ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'], prev: 'Anterior', next: 'Següent', close: 'Tanca' },
    es: { open: 'Abierto ahora', closes: 'cierra a las', closed: 'Cerrado ahora', opens: 'abre', at: 'a las', today: 'hoy', tomorrow: 'mañana',
      days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], prev: 'Anterior', next: 'Siguiente', close: 'Cerrar' }
  }[L];

  // Menú mòbil
  var top = d.querySelector('.top'), burger = d.querySelector('.burger');
  if (top && burger) {
    burger.addEventListener('click', function () { var o = top.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
    top.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { top.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });
  }

  // Hora de Barcelona
  function ara() {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), min: +o.hour * 60 + +o.minute };
  }
  var mins = function (s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; };

  // Horari: <div data-hours="1=09:30-14:00,16:30-20:30; 6=09:30-14:00"> (0 = diumenge) amb .open-now i files .row[data-day]
  d.querySelectorAll('[data-hours]').forEach(function (box) {
    var H = {};
    box.getAttribute('data-hours').split(';').forEach(function (p) {
      var kv = p.trim().split('='); if (kv.length < 2) return;
      H[+kv[0]] = kv[1].split(',').map(function (f) { return f.trim().split('-'); });
    });
    var n = ara(), out = box.querySelector('.open-now');
    box.querySelectorAll('.row[data-day]').forEach(function (r) { if (+r.getAttribute('data-day') === n.dia) r.classList.add('today'); });
    if (!out) return;
    var franges = H[n.dia] || [], txt = '', obert = false;
    franges.forEach(function (f) { if (n.min >= mins(f[0]) && n.min < mins(f[1])) { obert = true; txt = T.open + ' · ' + T.closes + ' ' + f[1]; } });
    if (!obert) {
      for (var i = 0; i < 8 && !txt; i++) {
        var dia = (n.dia + i) % 7, fr = H[dia] || [];
        for (var j = 0; j < fr.length; j++) {
          if (i > 0 || mins(fr[j][0]) > n.min) {
            txt = T.closed + ' · ' + T.opens + ' ' + (i === 0 ? T.today : i === 1 ? T.tomorrow : T.days[dia]) + ' ' + T.at + ' ' + fr[j][0];
            break;
          }
        }
      }
    }
    out.textContent = txt; out.classList.add(obert ? 'is-open' : 'is-closed');
  });

  // Pestanyes
  d.querySelectorAll('[data-tabs]').forEach(function (g) {
    var bs = g.querySelectorAll('[data-tab]');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        bs.forEach(function (x) { x.setAttribute('aria-selected', x === b); });
        g.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== b.getAttribute('data-tab'); });
      });
    });
  });

  // Visor de fotos
  var fotos = [].slice.call(d.querySelectorAll('a[data-lightbox]'));
  if (fotos.length) {
    var lb = d.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<button class="x" aria-label="' + T.close + '">✕</button><button class="pv" aria-label="' + T.prev + '">‹</button><button class="nx" aria-label="' + T.next + '">›</button><div class="c"></div>';
    var img = d.createElement('img');
    lb.insertBefore(img, lb.firstChild);
    d.body.appendChild(lb);
    var cap = lb.querySelector('.c'), k = 0, x0 = null, last = null;
    var mostra = function (i) { k = (i + fotos.length) % fotos.length; img.src = fotos[k].href; img.alt = fotos[k].querySelector('img') ? fotos[k].querySelector('img').alt : ''; cap.textContent = (k + 1) + ' / ' + fotos.length; };
    var tanca = function () { lb.classList.remove('on'); if (last) last.focus(); };
    fotos.forEach(function (a, i) { a.addEventListener('click', function (e) { e.preventDefault(); last = a; mostra(i); lb.classList.add('on'); lb.querySelector('.x').focus(); }); });
    lb.querySelector('.x').onclick = tanca;
    lb.querySelector('.pv').onclick = function () { mostra(k - 1); };
    lb.querySelector('.nx').onclick = function () { mostra(k + 1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) tanca(); });
    d.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') tanca(); if (e.key === 'ArrowLeft') mostra(k - 1); if (e.key === 'ArrowRight') mostra(k + 1); });
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostra(k + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  // Formularis: <form data-to="wa:34600000000" | "mail:hola@x.com" data-subject="..." data-intro="...">
  d.querySelectorAll('form[data-to]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var linies = [f.getAttribute('data-intro') || ''];
      f.querySelectorAll('[data-label]').forEach(function (c) {
        var v = c.type === 'checkbox' ? (c.checked ? '✓' : '') : (c.value || '').trim();
        if (c.type === 'number' && (v === '0' || v === '')) return;
        if (v) linies.push(c.getAttribute('data-label') + ': ' + v);
      });
      var msg = linies.filter(Boolean).join('\n'), to = f.getAttribute('data-to');
      var url = to.indexOf('wa:') === 0 ? 'https://wa.me/' + to.slice(3) + '?text=' + encodeURIComponent(msg)
        : 'mailto:' + to.slice(5) + '?subject=' + encodeURIComponent(f.getAttribute('data-subject') || '') + '&body=' + encodeURIComponent(msg);
      if (to.indexOf('wa:') === 0) window.open(url, '_blank', 'noopener'); else location.href = url;
    });
  });

  // Aparicions suaus
  var rv = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && rv.length) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  d.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
