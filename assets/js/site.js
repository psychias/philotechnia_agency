/* Philotechnia — site behaviour. Plain JavaScript, no dependencies.
   Every feature is an enhancement: the pages read and link correctly without it. */
(function () {
  'use strict';

  var doc = document;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header: shadow + compact height once the page is scrolled ---------------- */
  var header = $('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 60); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Language: Greek is the default in the HTML, English is stored in data-en* attributes
     and swapped in by the EN / ΕΛ button. The choice is remembered on this device only. */
  var root = doc.documentElement;
  var STR = {
    el: { openMenu: 'Άνοιγμα μενού', closeMenu: 'Κλείσιμο μενού', subject: 'Αίτημα για ιστοσελίδα', name: 'Όνομα', email: 'Email', property: 'Κατάλυμα', type: 'Τύπος καταλύματος',
          sent: 'Η εφαρμογή email σας θα πρέπει να έχει ανοίξει με το μήνυμα έτοιμο. Αν δεν συνέβη τίποτα, γράψτε μας στο ',
          preview: 'Προεπισκόπηση σχεδίου', close: 'Κλείσιμο προεπισκόπησης', prev: 'Προηγούμενη σελίδα', next: 'Επόμενη σελίδα', toggle: 'EN', toggleLabel: 'Switch to English', toggleLang: 'en' },
    en: { openMenu: 'Open menu', closeMenu: 'Close menu', subject: 'Website enquiry', name: 'Name', email: 'Email', property: 'Property', type: 'Type of property',
          sent: 'Your email app should now be open with the message ready to send. If nothing happened, write to us at ',
          preview: 'Design preview', close: 'Close preview', prev: 'Previous page', next: 'Next page', toggle: 'ΕΛ', toggleLabel: 'Αλλαγή σε Ελληνικά', toggleLang: 'el' }
  };
  var lang = function () { return root.lang === 'en' ? 'en' : 'el'; };
  var S = function (key) { return STR[lang()][key]; };
  var store = function (v) {
    try {
      if (v === undefined) return localStorage.getItem('lang');
      if (v) localStorage.setItem('lang', v); else localStorage.removeItem('lang');
    } catch (e) {}
    return null;
  };
  var ATTRS = ['aria-label', 'alt', 'title', 'content'];
  var swapHTML = function (el, html) {
    var svgs = [];
    var cur = el.innerHTML.replace(/<svg[\s\S]*?<\/svg>/g, function (m) { svgs.push(m); return '{svg}'; });
    if (el.getAttribute('data-el') === null) el.setAttribute('data-el', cur);
    el.innerHTML = html.replace(/\{svg\}/g, function () { return svgs.shift() || ''; });
  };
  var applyLang = function (l) {
    var en = l === 'en';
    root.lang = l;
    $$('[data-en]').forEach(function (el) {
      if (el.tagName === 'TITLE') {
        if (el.getAttribute('data-el') === null) el.setAttribute('data-el', el.textContent);
        doc.title = el.getAttribute(en ? 'data-en' : 'data-el');
        return;
      }
      var v = en ? el.getAttribute('data-en') : el.getAttribute('data-el');
      if (v === null) return;
      swapHTML(el, v);
    });
    $$('[data-en-t]').forEach(function (el) {
      var node = null;
      for (var n = el.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3 && n.nodeValue.trim()) { node = n; break; } }
      if (!node) return;
      if (el.getAttribute('data-el-t') === null) el.setAttribute('data-el-t', node.nodeValue.trim());
      var v = el.getAttribute(en ? 'data-en-t' : 'data-el-t');
      node.nodeValue = node.nodeValue.replace(/\S[\s\S]*\S|\S/, function () { return v; });
    });
    ATTRS.forEach(function (a) {
      $$('[data-en-' + a + ']').forEach(function (el) {
        if (el.getAttribute('data-el-' + a) === null) el.setAttribute('data-el-' + a, el.getAttribute(a));
        el.setAttribute(a, el.getAttribute(en ? 'data-en-' + a : 'data-el-' + a));
      });
    });
    var btn = $('[data-lang-toggle]');
    if (btn) { btn.textContent = S('toggle'); btn.setAttribute('lang', S('toggleLang')); btn.setAttribute('aria-label', S('toggleLabel')); }
    var menuBtn = $('.nav-toggle');
    if (menuBtn) menuBtn.setAttribute('aria-label', header && header.classList.contains('nav-open') ? S('closeMenu') : S('openMenu'));
    $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    doc.dispatchEvent(new CustomEvent('langchange'));
  };

  /* Mobile menu -------------------------------------------------------------- */
  var toggle = $('.nav-toggle');
  if (toggle && header) {
    var setOpen = function (open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? S('closeMenu') : S('openMenu'));
      doc.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', function () { setOpen(!header.classList.contains('nav-open')); });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setOpen(false); });
  }

  /* Reveal on scroll --------------------------------------------------------- */
  var reveals = $$('[data-reveal]');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* "Keep exploring": show the concepts that start hidden -------------------- */
  var more = $('[data-more]');
  if (more) {
    var hidden = $$('.concept[data-extra]');
    if (!hidden.length) { more.hidden = true; }
    else {
      hidden.forEach(function (el) { el.classList.add('is-hidden'); });
      more.hidden = false;
      more.addEventListener('click', function () {
        hidden.forEach(function (el) { el.classList.remove('is-hidden'); el.classList.add('is-in'); });
        more.hidden = true;
        var link = $('a', hidden[0]);
        if (link) link.focus({ preventScroll: true });
        hidden[0].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    }
  }

  /* Step slider: the track is a native horizontal scroller, the arrows move it one step */
  $$('[data-slider]').forEach(function (slider) {
    var track = $('.slider__track', slider), prev = $('[data-prev]', slider), next = $('[data-next]', slider);
    var count = $$('.slide', track).length;
    if (!track || !prev || !next || count < 2) return;
    var index = function () { return Math.round(track.scrollLeft / track.clientWidth); };
    var go = function (i) {
      i = Math.max(0, Math.min(count - 1, i));
      track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    var counter = $('[data-count]', slider);
    var update = function () { var i = index(); prev.disabled = i <= 0; next.disabled = i >= count - 1; if (counter) counter.textContent = (i + 1) + ' / ' + count; };
    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* Rotating word in the enquiry headline ------------------------------------ */
  $$('[data-rotate]').forEach(function (el) {
    var words = function () { return (el.getAttribute(lang() === 'en' ? 'data-rotate-en' : 'data-rotate') || '').split('|').filter(Boolean); };
    var i = 0;
    doc.addEventListener('langchange', function () { i = 0; el.textContent = words()[0] || ''; });
    if (words().length < 2 || reduceMotion) return;
    setInterval(function () {
      el.classList.add('is-out');
      setTimeout(function () {
        var w = words();
        i = (i + 1) % w.length;
        el.textContent = w[i];
        el.classList.remove('is-out');
      }, 450);
    }, 2600);
  });

  /* Enquiry form -------------------------------------------------------------
     GitHub Pages cannot process forms, so the form writes the enquiry into the
     visitor's own email app (a mailto: link). Nothing is sent to or stored on
     this website. To use a form service instead, see README.md → "Enquiry form". */
  $$('form[data-enquiry]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var action = form.getAttribute('action') || '';
      if (action.indexOf('mailto:') !== 0) return;  // a form service is configured: submit normally
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return;   // honeypot
      var to = action.slice(7);
      var get = function (name) { return form.elements[name] ? String(form.elements[name].value).trim() : ''; };
      var property = get('property');
      var subject = S('subject') + (property ? ' — ' + property : '');
      var lines = [
        S('name') + ': ' + (get('first_name') + ' ' + get('last_name')).trim(),
        S('email') + ': ' + get('email'),
        S('property') + ': ' + property,
        S('type') + ': ' + get('type'),
        '',
        get('message')
      ];
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var status = $('.form__status', form);
      if (status) status.textContent = S('sent') + to + '.';
    });
  });

  /* Lightbox for design previews --------------------------------------------- */
  var shots = $$('a[data-lightbox]');
  if (shots.length && typeof HTMLDialogElement !== 'undefined') {
    var icon = function (d) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
    };
    var box = doc.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', S('preview'));
    box.innerHTML =
      '<div class="lightbox__in">' +
        '<div class="lightbox__bar"><span class="lightbox__count"></span>' +
          '<button type="button" class="lightbox__close" aria-label="' + S('close') + '">' + icon('M6 6l12 12M18 6L6 18') + '</button></div>' +
        '<div class="lightbox__stage">' +
          '<button type="button" class="lightbox__prev" aria-label="' + S('prev') + '">' + icon('M15 5l-7 7 7 7') + '</button>' +
          '<img alt="">' +
          '<button type="button" class="lightbox__next" aria-label="' + S('next') + '">' + icon('M9 5l7 7-7 7') + '</button>' +
        '</div>' +
        '<p class="lightbox__cap" aria-live="polite"></p>' +
      '</div>';
    doc.body.appendChild(box);

    var img = $('img', box), cap = $('.lightbox__cap', box), count = $('.lightbox__count', box);
    var current = 0, opener = null, group = shots;
    var show = function (n) {
      current = (n + group.length) % group.length;
      var a = group[current];
      img.src = a.getAttribute('href');
      img.alt = a.getAttribute('data-alt') || '';
      cap.textContent = a.getAttribute('data-caption') || '';
      count.textContent = (current + 1) + ' / ' + group.length;
    };
    shots.forEach(function (a, n) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // allow "open in new tab"
        e.preventDefault();
        opener = a;
        var gallery = a.closest('.shots');           // step through this gallery only
        group = gallery ? $$('a[data-lightbox]', gallery) : shots;
        show(group.indexOf(a));
        box.showModal();
      });
    });
    $('.lightbox__close', box).addEventListener('click', function () { box.close(); });
    $('.lightbox__prev', box).addEventListener('click', function () { show(current - 1); });
    $('.lightbox__next', box).addEventListener('click', function () { show(current + 1); });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lightbox__stage') || e.target.classList.contains('lightbox__in')) box.close();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
    box.addEventListener('close', function () { img.removeAttribute('src'); if (opener) opener.focus(); });
  }

  /* Booking calendar: hidden until a "#book" link is used ------------------------
     The Calendly frame loads only then, so Calendly is not contacted before the
     visitor asks for it. Without JavaScript the section shows the Calendly link. */
  var booking = $('[data-booking]');
  if (booking) {
    var frame = $('iframe[data-src]', booking);
    var openBooking = function (scroll) {
      booking.hidden = false;
      if (frame && !frame.getAttribute('src')) frame.setAttribute('src', frame.getAttribute('data-src'));
      if (scroll) booking.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    };
    booking.hidden = true;
    $$('a[href="#book"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        openBooking(true);
        if (history.replaceState) history.replaceState(null, '', '#book');
      });
    });
    if (location.hash === '#book') openBooking(true);
  }

  /* Language button + saved choice ------------------------------------------- */
  var langBtn = $('[data-lang-toggle]');
  if (langBtn) langBtn.addEventListener('click', function () {
    var next = lang() === 'en' ? 'el' : 'en';
    applyLang(next);
    store(next === 'en' ? 'en' : '');   // Greek is the default, so nothing is kept for it
  });
  if (store() === 'en') applyLang('en');

  /* Footer year -------------------------------------------------------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();
