/* mock.js — tiny runtime for HTML mocks. No framework, no build step.
   - theme: ?theme=light|dark, localStorage, the mock bar toggle, or the `t` key
   - chrome: ?chrome=0 hides the mock bar and notes (used for screenshots)
   - data-state links: elements with [data-set-state] swap data-state on a target
   Everything degrades gracefully when JavaScript is off. */
(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);

  function readStored(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }

  function currentTheme() {
    if (root.dataset.theme === 'dark' || root.dataset.theme === 'light') return root.dataset.theme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) store('mock-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      button.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  var requested = params.get('theme');
  if (requested === 'light' || requested === 'dark') applyTheme(requested, false);
  else if (readStored('mock-theme')) applyTheme(readStored('mock-theme'), false);
  else applyTheme(currentTheme(), false);

  if (params.get('chrome') === '0') root.dataset.chrome = 'off';

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('[data-theme-toggle]');
    if (toggle) { applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true); return; }
    var chrome = event.target.closest('[data-chrome-toggle]');
    if (chrome) { root.dataset.chrome = root.dataset.chrome === 'off' ? 'on' : 'off'; return; }
    var setter = event.target.closest('[data-set-state]');
    if (setter) {
      var target = document.querySelector(setter.getAttribute('data-target') || 'body');
      if (target) target.dataset.state = setter.getAttribute('data-set-state');
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.target.matches('input, textarea, select, [contenteditable]')) return;
    if (event.key === 't' && !event.metaKey && !event.ctrlKey && !event.altKey) applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    if (event.key === 'Escape') {
      var open = document.querySelector('[data-dismiss-on-escape]');
      if (open) open.hidden = true;
    }
  });

  // Carry the current theme across sibling-state links so a review stays consistent.
  document.querySelectorAll('.mock-bar a[href]').forEach(function (link) {
    link.addEventListener('click', function () {
      try {
        var url = new URL(link.href);
        url.searchParams.set('theme', currentTheme());
        if (root.dataset.chrome === 'off') url.searchParams.set('chrome', '0');
        link.href = url.toString();
      } catch (e) { /* relative file URLs in some viewers */ }
    });
  });
})();

/* filet product behaviour the static files cannot show: the theme control, the unit radio
   group, dialogs (Escape, focus trap, return focus) and focus carried between state files. */
(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);

  function carried(href, extra) {
    var url = new URL(href, location.href);
    ['theme', 'chrome'].forEach(function (key) { if (params.get(key) && !url.searchParams.has(key)) url.searchParams.set(key, params.get(key)); });
    if (root.dataset.themeChosen) url.searchParams.set('theme', root.dataset.theme);
    Object.keys(extra || {}).forEach(function (key) { url.searchParams.set(key, extra[key]); });
    return url.href;
  }

  // Bring older, individually archived mock pages into the five-link shell.
  document.querySelectorAll('.header__nav, .tabbar').forEach(function (nav) {
    if (nav.querySelector('a[href*="/chat/"]')) return;
    var chat = document.createElement('a');
    chat.href = '../../pages/chat/empty.html';
    if (nav.classList.contains('tabbar')) {
      chat.className = 'tabbar__link';
      var icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      var path = document.createElementNS(icon.namespaceURI, 'path');
      path.setAttribute('d', 'M20 14a4 4 0 0 1-4 4H9l-5 4V7a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4ZM9 10h.1m3 0h.1m3 0h.1');
      icon.setAttribute('width', '20');
      icon.setAttribute('height', '20');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '2');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('aria-hidden', 'true');
      icon.appendChild(path);
      chat.appendChild(icon);
    } else {
      chat.className = 'header__link';
    }
    chat.append('Chat');
    nav.appendChild(chat);
  });

  var composer = document.querySelector('[data-composer]');
  if (composer) {
    var question = composer.querySelector('textarea');
    var send = composer.querySelector('button[type="submit"]');
    question.addEventListener('input', function () {
      if (send) send.disabled = !question.value.trim();
    });
    question.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && send && !send.disabled) {
        event.preventDefault();
        composer.requestSubmit();
      }
    });
    composer.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!send || send.disabled) return;
      var draft = question.value.toLowerCase();
      var example = /compare/.test(draft) ? 'compare' : /sockeye|taste/.test(draft) ? 'guide'
        : /fresh|fillet/.test(draft) ? 'fresh' : /coho|salmon/.test(draft) ? 'default' : 'scope';
      location.href = carried(example + '.html');
    });
  }

  var themeControl = document.querySelector('[data-app-theme]');
  function nameTheme() {
    if (!themeControl) return;
    var now = root.dataset.theme;
    themeControl.setAttribute('aria-label', 'Theme: ' + now + '. Switch to ' + (now === 'dark' ? 'light' : 'dark'));
  }
  nameTheme();
  new MutationObserver(nameTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  if (themeControl) themeControl.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.themeChosen = 'true';
    try { localStorage.setItem('mock-theme', root.dataset.theme); } catch (e) { /* private mode */ }
  });

  var dialog = document.querySelector('[data-dialog]');
  var from = params.get('from');

  function closeHref(close) {
    var back = params.get('back');
    return back && /^(pages|notifications)\/[a-z-]+\/[a-z0-9-]+\.html$/.test(back) ? '../../' + back : close.getAttribute('href');
  }
  // The page a dialog was opened from, so that closing it returns there.
  function here() {
    var match = location.pathname.match(/\/((?:pages|notifications)\/[a-z-]+\/[a-z0-9-]+\.html)$/);
    return match ? { back: match[1] } : {};
  }

  /* Controls the app answers in place open the state file that shows the answer. A file is a
     representative example of its state: its figures are not those of the row that opened it. */
  var dossiers = { 'Loblaws': 'default', 'T&T Supermarket': 'expired', 'Sobeys': 'starting-soon', 'Montanha Fish Store': 'hours-not-published',
    'Food World Plus': 'closure-note', 'FreshCo': 'no-price', "Angelo's Waterfront Seafood Market": 'no-weekly-flyer' };
  function dossier(text) {
    var name = Object.keys(dossiers).filter(function (store) { return text.indexOf(store) !== -1; })[0];
    return 'dialogs/dossier/' + (name ? dossiers[name] : /No current price/.test(text) ? 'no-price' : 'default') + '.html';
  }
  function answer(button) {
    var text = button.textContent.trim();
    var name = button.getAttribute('aria-label') || text;
    var is = function (list) { return list.split(' ').some(function (c) { return button.classList.contains(c); }); };
    var dialogDrawn = !!button.closest('[data-dialog]');
    if (is('header__link tabbar__link')) return { Compare: 'pages/compare/default.html', 'La Mia Lista': 'pages/lista/default.html', Guide: 'pages/guide/default.html' }[text];
    if (is('verified__proof') || text === 'Proof') return 'dialogs/price-source/default.html';
    if (text === 'Deal card') return 'pages/deal/default.html';
    if (text === 'Add to La Mia Lista') return 'notifications/toast/success.html';
    if (text === 'Compare') return 'notifications/toast/compare-added.html';
    if (text === 'Store dossier' || is('ledger__store banco__store deal__store radar__item')) return dossier(name);
    if (is('ledger__more')) return 'pages/leaderboard/row-open.html';
    if (is('dock__opt')) return 'pages/leaderboard/' + ({ Priciest: 'sort-high', 'Il Taglio': 'sort-value', Closest: 'sort-drive' }[text] || 'default') + '.html';
    if (/from comparison$/.test(name)) return 'pages/compare/' + ({ 3: 'two', 2: 'one' }[document.querySelectorAll('[aria-label$="from comparison"]').length] || 'empty') + '.html';
    if (/from La Mia Lista$/.test(name)) return 'pages/lista/removed-undo.html';
    if (/^\+ /.test(text)) return 'pages/compare/' + (document.querySelector('[aria-label$="from comparison"]') ? 'two' : 'one') + '.html';
    if (/^Check a sticker price/.test(text)) return 'pages/calculator/default.html';
    if (text === 'Change filters') return 'dialogs/filter-sheet/default.html';
    if (text === 'Clear filters' || /^Remove filter/.test(name) || is('nomatch__way')) return dialogDrawn ? 'dialogs/filter-sheet/default.html' : 'pages/leaderboard/default.html';
    if (is('chip')) return dialogDrawn ? 'dialogs/filter-sheet/selected.html' : 'pages/leaderboard/filtered.html';
    if (button.closest('.closed, .nomatch') || is('btn--quiet')) return dossier(name);
    return null;
  }
  Array.prototype.forEach.call(document.querySelectorAll('button'), function (button, index) {
    var own = Array.prototype.some.call(button.attributes, function (a) { return a.name.indexOf('data-') === 0; });
    if (own || button.disabled || button.type === 'submit' && button.form || button.closest('.mock-bar, [inert]')) return;
    var target = answer(button);
    if (!target) return;
    if (!button.id) button.id = 'act-' + index;
    button.setAttribute('data-answers', target);
    button.addEventListener('click', function () {
      var extra = here();
      // Filtering inside the open sheet keeps the way back to the page the sheet came from.
      if (button.closest('[data-dialog]') && params.get('back')) extra.back = params.get('back');
      if (/^dialogs\//.test(target)) extra.from = button.id;
      location.href = carried('../../' + target, extra);
    });
  });

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link || link.closest('.mock-bar')) return;
    var href = link.getAttribute('href');
    if (/^(https?:|#)/.test(href)) return;
    var extra = {};
    if (link.hasAttribute('data-opens')) {
      extra.from = link.id;
      // A dialog closes back to the page it was opened from, not to the one drawn behind it.
      Object.assign(extra, here());
    }
    if (link.hasAttribute('data-dialog-close')) {
      if (from) extra.focus = from;
      href = closeHref(link);
    }
    // An SVG link's href is read-only as a property, so set the attribute.
    link.setAttribute('href', carried(href, extra));
  });

  document.addEventListener('keydown', function (event) {
    var radio = event.target.closest('[role="radio"]');
    if (radio) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (step) {
        event.preventDefault();
        var all = Array.prototype.slice.call(radio.parentElement.querySelectorAll('[role="radio"]'));
        location.href = carried(all[(all.indexOf(radio) + step + all.length) % all.length].getAttribute('href'));
      } else if (event.key === ' ') { event.preventDefault(); radio.click(); }
      return;
    }
    if (!dialog) return;
    if (event.key === 'Escape') {
      var close = dialog.querySelector('[data-dialog-close]');
      if (close) location.href = carried(closeHref(close), from ? { focus: from } : {});
    }
    if (event.key === 'Tab') {
      var items = Array.prototype.filter.call(dialog.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]'),
        function (el) { return el.getClientRects().length > 0; });
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    }
  });

  // The sort select: the static file for that order stands in for re-sorting in place.
  var sort = document.querySelector('[data-sort]');
  if (sort) sort.addEventListener('change', function () {
    location.href = carried(sort.options[sort.selectedIndex].getAttribute('data-href'));
  });

  // Links that act as buttons (the phone sort dock) also answer to Space.
  document.addEventListener('keydown', function (event) {
    var button = event.target.closest('a[role="button"]');
    if (button && event.key === ' ') { event.preventDefault(); button.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }
  });

  // The sticker sum on the failed load. Only the worked example has a result file.
  var sum = document.querySelector('[data-sum]');
  if (sum) sum.addEventListener('submit', function (event) {
    event.preventDefault();
    var price = sum.querySelector('input').value.trim();
    var valid = /^\d{1,4}(\.\d{1,2})?$/.test(price) && Number(price) > 0;
    if (!price) return;
    // The offline and version pages have no result files, so the sum is worked out in place.
    if (sum.getAttribute('data-sum') === 'live') return showSum(valid, Number(price));
    if (!valid) location.href = carried('invalid.html?focus=sticker');
    else if (price === '8.88' && sum.querySelector('select').value === 'lb') location.href = carried('success.html?focus=sticker');
  });

  function showSum(valid, price) {
    var out = sum.querySelector('.closed__out');
    sum.querySelector('input').setAttribute('aria-invalid', String(!valid));
    var span = function (name, text) { var el = document.createElement('span'); el.className = name; el.textContent = text; return el; };
    if (!valid) return out.replaceChildren(span('closed__hint', 'Use digits and a point, such as 8.88.'));
    var kg = price / (sum.querySelector('select').value === 'lb' ? 0.45359237 : 0.1);
    var money = function (x) { return '$' + (Math.round((x + 1e-9) * 100) / 100).toFixed(2); };
    var detail = span('', 'per kg');
    detail.append(document.createElement('br'), money(kg * 0.17) + ' for 170 g');
    out.replaceChildren(span('closed__figure', money(kg)), detail);
  }

  // The focus frames force a ring to show it; the keyboard takes over on its first Tab.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Tab') document.querySelectorAll('[data-state="focus"]').forEach(function (el) { el.removeAttribute('data-state'); });
  });

  // Notices and toasts that can be dismissed; Escape clears the toasts (L2-047).
  function dismiss(notice) {
    notice.remove();
    var heading = document.querySelector('h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
  }
  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-dismiss]');
    if (button) dismiss(button.closest(button.getAttribute('data-dismiss') || '.notice'));
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !dialog) document.querySelectorAll('.toasts .notice').forEach(function (n) { n.remove(); });
  });

  // The backdrop closes a dialog (L2-020.2).
  document.addEventListener('click', function (event) {
    if (!dialog || !event.target.classList || !event.target.classList.contains('scrim')) return;
    var close = dialog.querySelector('[data-dialog-close]');
    if (close) location.href = carried(closeHref(close), from ? { focus: from } : {});
  });

  document.querySelectorAll('[data-select]').forEach(function (field) {
    field.addEventListener('focus', function () { field.select(); });
  });

  // The calculator: the basis shows its own fields, and Enter opens the worked example that matches.
  var calc = document.querySelector('[data-calc]');
  if (calc) {
    var basis = calc.querySelector('[data-calc-basis]');
    var field = function (name) { return calc.querySelector('[data-calc-field="' + name + '"]'); };
    var read = function (name) { return field(name).hidden ? '' : field(name).querySelector('input').value.trim().replace(/^\$/, ''); };
    basis.addEventListener('change', function () {
      field('grams').hidden = basis.value !== 'pack' && basis.value !== 'fillets';
      field('count').hidden = basis.value !== 'fillets';
      field('grams').firstChild.textContent = basis.value === 'fillets' ? 'Weight of each fillet (g)' : 'Pack weight (g)';
    });
    calc.addEventListener('submit', function (event) {
      event.preventDefault();
      var typed = [basis.value, read('price'), read('count'), read('grams'), read('yld')].join('|');
      var example = { 'pack|4.99||113|': 'result-pack', 'lb|4.79|||62': 'result-yield', 'fillets|12.00|2|170|': 'result-fillets', 'pack|9,99||0|': 'invalid' }[typed];
      // The home page carries the same calculator, so the path is spelled out.
      if (example) location.href = carried('../../pages/calculator/' + example + '.html?focus=price');
    });
  }

  // Share: the platform sheet, else the clipboard, else the text selected to copy by hand (L2-027).
  var share = document.querySelector('[data-share]');
  if (share) share.addEventListener('click', function () {
    var card = share.closest('section').querySelector('.dealcard');
    var text = card.getAttribute('data-share-text');
    var byHand = function () { location.href = carried('../../dialogs/manual-copy/default.html', { from: 'share' }); };
    var copy = function () {
      if (!navigator.clipboard) return byHand();
      navigator.clipboard.writeText(text).then(function () { location.href = carried('copied.html?focus=share'); }, byHand);
    };
    if (!navigator.share) return copy();
    navigator.share({ text: text }).catch(function (error) { if (error.name !== 'AbortError') copy(); });
  });

  var wanted = params.get('focus');
  var target = wanted && document.getElementById(wanted);
  if (!target && dialog) target = dialog.querySelector('[autofocus]');
  // A control hidden at this width (the sheet's opener on a wide screen) cannot take focus.
  if (target) target.focus({ preventScroll: !!dialog });
  // Autofocus lands before this script listens, so select what it already holds.
  if (document.activeElement && document.activeElement.hasAttribute('data-select')) document.activeElement.select();
})();
