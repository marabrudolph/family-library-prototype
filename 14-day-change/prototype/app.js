/*
  app.js — the screens and how they connect.

  No words live here: every visible line comes from words.js, and every
  number or date from rules.js. To change what a family reads, edit words.js.
  To change a rule, edit rules.js. Then refresh.
*/
(function () {
  'use strict';

  var R = window.RULES;
  var W = window.WORDS;
  var C14 = window.CHANGE;   // the 14-day change: C14.on is true in the "After" version
  var STORE = 'lb-work-sample-14-day-state';

  /* ───────────────────────── State ───────────────────────── */

  function sampleFamily() {
    var s = W.familyList.sample;
    return [{ name: s.name, relation: s.relation, contact: s.contact }];
  }

  function blankInvitee() { return { name: '', contact: '', level: R.preselectedLevel() }; }
  function sampleInvitees() {
    var P = R.people;
    return [{ name: P.invitee.first, contact: P.invitee.contact, level: R.preselectedLevel() }];
  }

  function pathOneDefaults() {
    var P = R.people;
    return {
      level: R.preselectedLevel(), inviteeName: P.invitee.first, inviteeContact: P.invitee.contact,
      invitees: sampleInvitees(), sent: [],
      invited: false, joined: false, removed: false, named: false, namingDismissed: false, dianeWelcomed: false
    };
  }

  function pathTwoDefaults() {
    var P = R.people;
    return {
      situation: 'unnamed', ownerFull: P.owner.full, ownerContact: P.owner.phone,
      claimantName: P.claimant.full, claimantEmail: P.claimant.email, claimantPhone: P.claimant.phone,
      relation: P.claimant.relation, service: true, serviceDate: R.takeover.serviceOn, proof: 'funeral',
      funeralHome: P.funeralHome.name, funeralTown: P.funeralHome.town, permission: false,
      certificateAdded: false, idPassed: false, submitted: false, time: 0,
      family: sampleFamily(), familyComplete: false, familySent: false
    };
  }

  function defaults() {
    return assign(assign({ memoryFrom: 'linda', helpFrom: '#/' }, pathOneDefaults()), pathTwoDefaults());
  }

  function assign(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  var state = (function () {
    var s = defaults();
    try { var saved = JSON.parse(sessionStorage.getItem(STORE) || 'null'); if (saved) assign(s, saved); } catch (e) { /* keep defaults */ }
    // A role saved under an older name falls back to the preselected one.
    if (!R.level(s.level)) s.level = R.preselectedLevel();
    if (!Array.isArray(s.invitees) || !s.invitees.length) s.invitees = sampleInvitees();
    s.invitees.forEach(function (p) { if (!R.level(p.level)) p.level = R.preselectedLevel(); });
    if (!Array.isArray(s.sent)) s.sent = [];
    return s;
  })();

  function save() { try { sessionStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* private mode: state lives in memory */ } }
  function set(patch) { assign(state, patch); save(); }

  // Things typed but not kept (a code, a note to support, a new family row).
  var draft = {};
  var errors = {};
  var chip = 'all';

  /* ───────────────────────── Words ───────────────────────── */

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function ctx(extra) { return assign(R.context(state), extra || {}); }
  function get(path) {
    var v = W;
    path.split('.').forEach(function (k) { v = v == null ? undefined : v[k]; });
    return v;
  }
  // A line of words, filled and escaped.
  function f(text, extra) { return esc(R.fill(text, ctx(extra))); }
  function t(path, extra) { return f(get(path), extra); }
  function list(path, extra) { return (get(path) || []).map(function (line) { return f(line, extra); }); }

  /* ───────────────────────── Small pieces of markup ───────────────────────── */

  var ICONS = {
    cloud: '<path d="M7 18.5h10.2a4.1 4.1 0 0 0 .4-8.2 6 6 0 0 0-11.5-.9A4.6 4.6 0 0 0 7 18.5z"/><path d="M9.4 13.6l2 2 3.6-3.7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    film: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14M3.5 9.5h4M3.5 14.5h4M16.5 9.5h4M16.5 14.5h4"/>',
    photo: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8.5 8"/>',
    phone: '<path d="M6 3.5h3l1.6 4.4-2 1.3a11.5 11.5 0 0 0 6.2 6.2l1.3-2 4.4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.7a2 2 0 0 1 2-2.2z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7.5l8 5.5 8-5.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.6 14.2c2.4.2 4 2 4 4.8"/>',
    invite: '<circle cx="10" cy="8.5" r="3.2"/><path d="M4 19.5c0-3.2 2.7-5.5 6-5.5 1.6 0 3 .5 4 1.4"/><path d="M18 13v6M15 16h6"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.4"/><path d="M12 16.8v.2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    chevron: '<path d="M9.5 6l6 6-6 6"/>',
    shield: '<path d="M12 3.5l7 2.8v5.4c0 4.3-3 7.6-7 8.8-4-1.2-7-4.5-7-8.8V6.3z"/><path d="M9 12l2.2 2.2L15.3 10"/>',
    download: '<path d="M12 4.5v10M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    pencil: '<path d="M4.5 19.5l1-4.2L15.8 5a1.8 1.8 0 0 1 2.6 0l.6.6a1.8 1.8 0 0 1 0 2.6L8.7 18.5z"/>',
    play: '<path d="M9 7.5v9l7.5-4.5z"/>',
    chat: '<path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 17h-8.5L6 20.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>';
  }

  function attrs(o) {
    var out = '';
    for (var k in o) if (o[k] !== undefined && o[k] !== null && o[k] !== false) out += ' ' + k + (o[k] === true ? '' : '="' + esc(o[k]) + '"');
    return out;
  }
  // kind: primary | secondary | quiet | link
  function button(label, a, kind, ic) {
    return '<button type="button" class="btn btn-' + (kind || 'primary') + '"' + attrs(a || {}) + '>' + (ic ? icon(ic) : '') + '<span>' + label + '</span></button>';
  }
  function go(hash) { return { 'data-go': hash }; }
  function act(name, arg) { return { 'data-act': name, 'data-arg': arg }; }

  function initials(name) {
    return String(name).split(/\s+/).filter(Boolean).map(function (p) { return p.charAt(0).toUpperCase(); }).slice(0, 2).join('');
  }

  function field(o) {
    var id = 'f-' + o.bind.replace(/\./g, '-');
    var err = errors[o.bind];
    var errText = err && String(err).trim();
    var val = o.value !== undefined ? o.value : getVal(o.bind);
    var common = {
      id: id, 'data-bind': o.bind, name: o.bind, inputmode: o.inputmode, autocomplete: o.autocomplete || 'off',
      placeholder: o.placeholder || (o.hideLabel ? o.label : undefined), maxlength: o.maxlength, min: o.min, 'aria-invalid': err ? 'true' : null,
      'aria-describedby': errText ? id + '-err' : (err ? o.describedBy : null)
    };
    var input = o.textarea
      ? '<textarea' + attrs(common) + ' rows="4">' + esc(val || '') + '</textarea>'
      : '<input' + attrs(assign(common, { type: o.type || 'text', value: val == null ? '' : val })) + '>';
    return '<div class="field' + (err ? ' has-error' : '') + (o.cls ? ' ' + o.cls : '') + '">' +
      '<label for="' + id + '"' + (o.hideLabel ? ' class="visually-hidden"' : '') + '>' + o.label + '</label>' + input +
      (errText ? '<p class="error" id="' + id + '-err">' + errText + '</p>' : '') + '</div>';
  }

  function checkbox(o) {
    var id = 'f-' + o.bind;
    var err = errors[o.bind];
    return '<div class="check-field' + (err ? ' has-error' : '') + '"><label class="check" for="' + id + '">' +
      '<input type="checkbox" id="' + id + '" data-bind="' + o.bind + '"' + (getVal(o.bind) ? ' checked' : '') +
      (err ? ' aria-invalid="true" aria-describedby="' + id + '-err"' : '') + '>' +
      '<span' + (o.fill ? ' data-fill="' + o.fill + '"' : '') + '>' + o.label + '</span></label>' +
      (err ? '<p class="error" id="' + id + '-err">' + err + '</p>' : '') + '</div>';
  }

  function radioCard(o) {
    // o: name, value, checked, title, body, extra (shown when checked), rerender
    var id = 'r-' + o.name + '-' + o.value;
    return '<div class="radio-card' + (o.checked ? ' is-checked' : '') + '">' +
      '<label for="' + id + '"><input type="radio" id="' + id + '" name="' + o.name + '" value="' + esc(o.value) + '" data-bind="' + o.name + '"' +
      (o.type ? ' data-type="' + o.type + '"' : '') + ' data-rerender' + (o.checked ? ' checked' : '') + '>' +
      '<span class="radio-dot" aria-hidden="true"></span><span class="radio-text"><span class="radio-title">' + o.title + '</span>' +
      (o.body ? '<span class="radio-body">' + o.body + '</span>' : '') + '</span></label>' +
      (o.checked && o.extra ? '<div class="radio-extra">' + o.extra + '</div>' : '') + '</div>';
  }

  function sampleNote(html, cls) { return '<div class="sample-inline ' + (cls || '') + '">' + html + '</div>'; }

  // A thin progress bar and "Step 2 of 5" for Daniel's form.
  function stepLabel(n, of) {
    return '<div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax="' + of + '" aria-valuenow="' + n + '" aria-label="' + f(W.common.step, { n: n, of: of }) + '">' +
      '<span style="width:' + Math.round(n / of * 100) + '%"></span></div><p class="step-label">' + f(W.common.step, { n: n, of: of }) + '</p>';
  }

  // The iOS back chevron. The word is read out, not shown.
  function backLink(hash, label) {
    return '<button type="button" class="back-link" data-go="' + hash + '" aria-label="' + (label || t('common.back')) + '">' + icon('back') + '</button>';
  }

  function talkLink() {
    return '<button type="button" class="talk-link" data-act="talk">' + icon('chat') + '<span>' + t('contact.link') + '</span></button>';
  }

  // The bar at the top of an app screen: back on the left, a short title in the middle, one action on the right.
  function appBar(left, right, title) {
    return '<div class="app-bar"><div class="app-bar-left">' + (left || '') + '</div>' +
      (title ? '<p class="app-bar-title">' + title + '</p>' : '') +
      '<div class="app-bar-right">' + (right || '') + '</div></div>';
  }

  // A status pill: owner, invited, joined, legacy.
  function pill(kind, extra) { return '<span class="pill pill-' + kind + '">' + t('pills.' + kind, extra) + '</span>'; }
  function rolePill(levelId) { return '<span class="pill pill-role">' + t('levels.' + levelId + '.name') + '</span>'; }

  // A grouped list cell: avatar or icon, title and subtitle, and something on the right.
  function cell(o) {
    var lead = o.avatar ? '<span class="avatar ' + (o.avatarCls || '') + '" aria-hidden="true">' + esc(initials(o.avatar)) + '</span>'
      : (o.icon ? '<span class="cell-icon" aria-hidden="true">' + icon(o.icon) + '</span>' : '');
    var inner = lead + '<span class="cell-text"><span class="cell-title">' + o.title + '</span>' + (o.sub ? '<span class="cell-sub">' + o.sub + '</span>' : '') + '</span>' +
      (o.right ? '<span class="cell-right">' + o.right + '</span>' : '') + (o.a ? icon('chevron', 'cell-chevron') : '');
    return o.a ? '<li><button type="button" class="cell"' + attrs(o.a) + '>' + inner + '</button></li>' : '<li><div class="cell">' + inner + '</div></li>';
  }
  function cells(items, cls) { return '<ul class="cells ' + (cls || '') + '">' + items.join('') + '</ul>'; }

  function footer(html) { return '<div class="footer">' + html + '</div>'; }

  function h1(text, cls) { return '<h1 class="title ' + (cls || '') + '" tabindex="-1">' + text + '</h1>'; }

  function paras(lines, cls) { return lines.map(function (l) { return '<p class="' + (cls || 'body') + '">' + l + '</p>'; }).join(''); }

  function checks(lines) {
    return '<ul class="checks">' + lines.map(function (l) { return '<li>' + icon('check') + '<span>' + l + '</span></li>'; }).join('') + '</ul>';
  }

  function cream(html, cls) { return '<div class="cream ' + (cls || '') + '">' + html + '</div>'; }

  /* ───────────────────────── The library ───────────────────────── */

  var TONES = ['#c9b597', '#a9b7c2', '#b4c0a2', '#c3bcb1', '#d0b6a9', '#cfc29c'];

  function tile(i, from, big) {
    var m = W.memories[i];
    var detail = f(m.detail);
    var dur = m.kind === 'tape' ? detail.split(' · ').slice(-1)[0] : '';
    var face = '<span class="tile-face" style="background:' + TONES[i % TONES.length] + '">' +
      icon(m.kind === 'tape' ? 'film' : 'photo', 'tile-glyph') +
      (dur ? '<span class="tile-dur">' + dur + '</span>' : '') + '</span>';
    if (big) return '<div class="tile tile-big">' + face + '</div>';
    return '<button type="button" class="tile" data-act="openMemory" data-arg="' + i + '" data-from="' + from + '">' + face +
      '<span class="tile-title">' + f(m.title) + '</span></button>';
  }

  function library(from) {
    var c = ctx();
    var chips = [['all', c.all], ['videos', c.tapes], ['photos', c.photos]];
    var html = '<div class="chips" role="group">' + chips.map(function (ch) {
      return '<button type="button" class="chip' + (chip === ch[0] ? ' is-on' : '') + '" aria-pressed="' + (chip === ch[0]) + '" data-act="chip" data-arg="' + ch[0] + '">' +
        t('lindaHome.chips.' + ch[0]) + ' <span class="chip-count">' + ch[1] + '</span></button>';
    }).join('') + '</div><div class="grid">';
    W.memories.forEach(function (m, i) {
      if (chip === 'videos' && m.kind !== 'tape') return;
      if (chip === 'photos' && m.kind !== 'photo') return;
      html += tile(i, from);
    });
    return html + '</div>';
  }

  function safeLine() { return '<p class="safe-line">' + icon('cloud') + '<span>' + t('lindaHome.safe') + '</span></p>'; }

  /* ───────────────────────── Message cards ───────────────────────── */

  // o: from, subject, body[], button {label, a} | pills [labels], small, text (render as a text bubble)
  function message(o) {
    var head = '<div class="msg-head"><span class="msg-avatar" aria-hidden="true">' + (o.person ? esc(initials(o.person)) : icon(o.text ? 'phone' : 'mail')) + '</span><span class="msg-from">' + o.from + '</span></div>';
    var html = '<div class="msg' + (o.text ? ' msg-text' : '') + '">' + head +
      (o.subject ? '<p class="msg-subject">' + o.subject + '</p>' : '') +
      '<div class="msg-body">' + o.body.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div>';
    if (o.button) html += '<div class="msg-actions">' + button(o.button.label, o.button.a, 'primary') + '</div>';
    if (o.pills) html += '<div class="msg-actions" aria-hidden="false">' + o.pills.map(function (p, i) {
      return '<span class="pill-preview' + (i === 0 ? ' is-primary' : '') + '">' + p + '</span>';
    }).join('') + '</div>';
    if (o.small) html += '<p class="msg-small">' + o.small + '</p>';
    return html + '</div>';
  }

  /* ───────────────────────── Timeline ───────────────────────── */

  // steps: [{when,whenDone,title,body,button}], marks: ['done'|'current'|'next']
  // past: the day shown is after the report, so a finished step shows its plain date (whenDone).
  function timeline(steps, marks, past) {
    return '<ol class="timeline">' + steps.map(function (s, i) {
      var m = marks[i] || 'next';
      return '<li class="tl tl-' + m + '"><span class="tl-dot" aria-hidden="true">' + (m === 'done' ? icon('check') : '') + '</span>' +
        '<div class="tl-text"><p class="tl-when">' + (m === 'current' ? '<span class="tl-now">' + t('common.now') + '</span>' : '') + (past && m === 'done' && s.whenDone ? s.whenDone : s.when) + '</p><p class="tl-title">' + s.title + '</p><p class="tl-body">' + s.body + '</p>' +
        (s.button ? '<div class="tl-action">' + s.button + '</div>' : '') + '</div></li>';
    }).join('') + '</ol>';
  }

  function stepsFrom(path) {
    return get(path).map(function (s) { return { when: f(s.when), whenDone: s.whenDone ? f(s.whenDone) : '', whenLater: s.whenLater ? f(s.whenLater) : '', titleLater: s.titleLater ? f(s.titleLater) : '', bodyLater: s.bodyLater ? f(s.bodyLater) : '', title: f(s.title), body: f(s.body) }; });
  }
  // No funeral home or certificate yet: the steps that wait on it lose their dates.
  function waitOnProof(steps, s) {
    steps[1] = laterStep(s);
    steps.forEach(function (st) {
      if (st.whenLater) st.when = st.whenLater;
      if (st.titleLater) st.title = st.titleLater;
      if (st.bodyLater) st.body = st.bodyLater;
    });
  }

  /* ───────────────────────── Shared pieces of path two ───────────────────────── */

  function personCard() {
    var c = ctx();
    return '<section class="person-card"><div class="person-top"><span class="avatar avatar-person" aria-hidden="true">' + esc(initials(c.person)) + '</span>' +
      '<div><h2 class="person-title">' + t('status.personCard.title') + '</h2><p class="muted small">' + t('status.personCard.sub') + '</p></div></div>' +
      '<div class="btn-row">' +
      button(t('status.personCard.email'), act('sheet', 'emailAfter'), 'secondary', 'mail') +
      button(t('status.personCard.call'), act('sheet', 'callAfter'), 'secondary', 'phone') + '</div></section>';
  }

  function reportSteps() {
    return state.situation === 'named' ? ['you', 'proof', 'review'] : ['her', 'you', 'proof', 'id', 'review'];
  }
  function stepNav(id) {
    var s = reportSteps(), i = s.indexOf(id);
    return {
      n: i + 1, of: s.length,
      prev: i <= 0 ? '#/report/start' : '#/report/' + s[i - 1],
      next: '#/report/' + s[i + 1]
    };
  }
  function firstStep() { return '#/report/' + reportSteps()[0]; }

  // A framed family photo with a heart, beside the reason for the wait.
  var WHY_ART = '<svg class="why-art" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="8" y="12" width="48" height="40" rx="6" fill="#fff" stroke="#0a3b36" stroke-width="2.5"/><rect x="14" y="18" width="36" height="28" rx="3" fill="#c3e1e0"/><path d="M32 41s-9-5.4-9-11.2A4.9 4.9 0 0 1 32 27a4.9 4.9 0 0 1 9 2.8C41 35.6 32 41 32 41z" fill="#0a3b36"/></svg>';

  function time() { return state.proof === 'later' ? 0 : state.time; }

  /* ───────────────────────── Screens ───────────────────────── */
  // Each returns { html, role, note, two, next: [{label, a}], redirect }

  var V = {};

  V.start = function () {
    var S = W.sample.start;
    var targets = { invite: 'startInvite', report: 'startReport', alive: 'startAlive' };
    return {
      html: '<div class="screen-start">' + h1(t('sample.start.title')) + '<p class="lead">' + t('sample.start.sub') + '</p>' +
        S.paths.map(function (p, i) {
          return '<section class="start-card"><p class="start-num">' + (i + 1) + '</p><h2>' + f(p.title) + '</h2><p>' + f(p.body) + '</p>' +
            button(f(p.button), act(targets[p.id]), i === 0 || i === 1 ? 'primary' : 'secondary') + '</section>';
        }).join('') + '<p class="start-separate">' + t('sample.start.separate') + '</p></div>',
      sampleScreen: true
    };
  };

  /* Path one */

  function namingCard() {
    if (!(state.joined && !state.removed) || state.named || state.namingDismissed) return '';
    return '<section class="card card-naming">' + icon('shield', 'card-icon') + '<h2>' + t('naming.card.title') + '</h2><p class="body">' + t('naming.card.body') + '</p>' +
      '<div class="btn-row">' + button(t('naming.card.button'), go('#/linda/name')) + button(t('naming.card.later'), act('namingLater'), 'quiet') + '</div></section>';
  }

  V.lindaHome = function () {
    var c = ctx();
    var joined = state.joined && !state.removed;
    var html = '<div class="lib-head"><div>' + h1(t('lindaHome.title'), 'title-lib') + safeLine() + '</div>' +
      '<span class="avatar" aria-hidden="true">' + esc(initials(c.ownerFull)) + '</span></div>' +
      '<div class="lib-links">' + button(t('lindaHome.people'), go('#/linda/people'), 'link', 'people') + button(t('help.link'), act('help'), 'link', 'help') + '</div>';
    if (joined) {
      html += '<section class="notice">' + icon('check', 'notice-icon') + '<div><p class="label-strong">' + t('lindaJoined.notice') + '</p><div class="btn-row">' +
        button(t('lindaJoined.seePeople'), go('#/linda/people'), 'secondary') + button(t('lindaJoined.remove'), act('sheet', 'remove'), 'quiet') + '</div></div></section>';
      html += namingCard();
    } else {
      html += '<section class="card card-invite"><h2>' + t('lindaHome.card.title') + '</h2><p class="body">' + t('lindaHome.card.body') + '</p>' +
        button(t('lindaHome.card.button'), go('#/invite/who'), 'primary', 'invite') + '</section>';
    }
    html += library('linda');
    var res = { html: html, role: 'linda', note: 'lindaHome' };
    // Once Diane is in, path one is done: offer the way into path two.
    if (joined) res.next = [{ label: t('sample.next.toDaniel'), a: go('#/report/start') }];
    return res;
  };

  // One screen: a row per person, each with a role. Sending goes straight to the confirmation.
  function roleSelect(i, levelId) {
    var id = 'f-inv-' + i + '-level';
    return '<label class="role-select" for="' + id + '"><span class="visually-hidden">' + t('invite.role') + '</span>' +
      '<select id="' + id + '" data-bind="inv.' + i + '.level">' + R.levels.map(function (l) {
        return '<option value="' + l.id + '"' + (l.id === levelId ? ' selected' : '') + '>' + t('levels.' + l.id + '.name') + '</option>';
      }).join('') + '</select></label>';
  }

  // Sample contacts Linda hasn't put on the invite yet.
  function freeContacts() {
    var have = state.invitees.map(function (p) { return String(p.contact).trim().toLowerCase(); });
    return R.people.contacts.filter(function (c) { return have.indexOf(c.contact.toLowerCase()) < 0; });
  }

  V.inviteWho = function () {
    var rows = state.invitees;
    var html = appBar(backLink('#/linda/home')) + h1(t('invite.title')) +
      '<p class="sub">' + t('invite.sees') + '</p>';
    if (errors.none) html += '<p class="error" id="none-err">' + errors.none + '</p>';
    html += '<ol class="invite-rows">' + rows.map(function (p, i) {
      var who = String(p.name || '').trim();
      return '<li class="invite-row"><div class="invite-row-line"><span class="avatar avatar-alt" aria-hidden="true">' + (who ? esc(initials(who)) : icon('invite')) + '</span>' +
        field({ bind: 'inv.' + i + '.name', label: t('invite.name'), cls: 'field-compact', hideLabel: true }) + roleSelect(i, p.level) + '</div>' +
        '<div class="invite-row-line invite-row-second">' + field({ bind: 'inv.' + i + '.contact', label: t('invite.contact'), inputmode: 'email', cls: 'field-compact', hideLabel: true }) +
        (rows.length > 1 ? '<button type="button" class="icon-btn row-remove" data-act="removeRow" data-arg="' + i + '" aria-label="' + (who ? t('invite.removeRow', { name: who }) : t('invite.removeRowBlank')) + '">' + icon('close') + '</button>' : '') + '</div></li>';
    }).join('') + '</ol>';
    html += '<div class="invite-add">' + button(t('invite.add'), act('addRow'), 'secondary', 'plus') +
      button(t('invite.fromContacts'), act('sheet', 'contacts'), 'secondary', 'people') + '</div>';
    html += '<p>' + button(t('invite.rolesLink'), act('sheet', 'roles'), 'link', 'help') + '</p>';
    var n = rows.length;
    html += footer('<p class="footer-note">' + t('invite.small') + '</p>' + button(n > 1 ? t('invite.buttonMany', { count: n }) : t('invite.button'), act('sendInvites')));
    return { html: html, role: 'linda', note: 'inviteWho' };
  };

  V.inviteSent = function () {
    var sent = state.sent && state.sent.length ? state.sent : state.invitees;
    var html = '<div class="done-mark">' + icon('check') + '</div>' + h1(sent.length > 1 ? t('inviteSent.titleMany') : t('inviteSent.title')) +
      '<p class="sub">' + t('inviteSent.body') + '</p>' +
      cells(sent.map(function (p) {
        return cell({ avatar: p.name, avatarCls: 'avatar-alt', title: esc(p.name), sub: t('levels.' + p.level + '.name') + ' · ' + esc(p.contact), right: pill('invited') });
      })) +
      footer(button(t('inviteSent.button'), go('#/linda/home')));
    return {
      html: html, role: 'linda', note: 'inviteSent',
      next: [{ label: t('sample.next.toDiane'), a: go('#/diane/message') }]
    };
  };

  // A read-only row on a review screen, with an optional Edit.
  function row(label, value, changeHash, changeLabel) {
    return '<div class="row"><div><p class="row-label">' + label + '</p><p class="row-value">' + value + '</p></div>' +
      (changeHash ? '<button type="button" class="change" data-go="' + changeHash + '">' + (changeLabel || '') + '</button>' : '') + '</div>';
  }

  V.dianeMessage = function () {
    return {
      html: sampleNote(t('sample.textOrEmail'), 'sample-label') +
        message({ from: t('dianeMessage.from'), subject: t('dianeMessage.subject'), body: list('dianeMessage.body'),
          button: { label: t('dianeMessage.button'), a: go('#/diane/invite') } }),
      role: 'diane', note: 'dianeMessage', bare: true
    };
  };

  V.dianeInvite = function () {
    var lv = R.level(state.level);
    var can = ['view', 'download', 'add', 'invite'].filter(function (k) { return lv.can[k]; });
    return {
      html: '<div class="invite-from"><span class="avatar avatar-lg" aria-hidden="true">' + esc(initials(ctx().ownerFull)) + '</span></div>' +
        h1(t('dianeInvite.title'), 'title-center') +
        '<p class="label-strong">' + t('dianeInvite.role') + '</p>' + checks(can.map(function (k) { return t('abilities.' + k); })) +
        '<p class="muted">' + t('dianeInvite.free') + '</p>' +
        footer(button(t('dianeInvite.button'), go('#/diane/code')) + button(t('dianeInvite.decline'), go('#/diane/declined'), 'quiet')),
      role: 'diane', note: 'dianeInvite'
    };
  };

  V.dianeDeclined = function () {
    return {
      html: h1(t('dianeDeclined.title')) + '<p class="body">' + t('dianeDeclined.body') + '</p>' + footer(button(t('dianeDeclined.button'), go('#/diane/invite'), 'secondary')),
      role: 'diane', note: 'dianeInvite'
    };
  };

  V.dianeCode = function () {
    return {
      html: appBar(backLink('#/diane/invite')) + h1(t('dianeCode.title')) + '<p class="sub">' + t('dianeCode.sub') + '</p>' +
        field({ bind: 'draft.code', label: t('dianeCode.label'), inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: R.invitation.codeDigits, cls: 'field-code' }) +
        button(t('dianeCode.resend'), act('resendCode'), 'link') +
        sampleNote(t('sample.anyCode')) +
        footer(button(t('dianeCode.button'), act('joinLibrary'))),
      role: 'diane', note: 'dianeCode'
    };
  };

  V.dianeLibrary = function () {
    if (!state.joined || state.removed) set({ joined: true, removed: false });
    var c = ctx();
    var lv = R.level(state.level);
    var welcome = !state.dianeWelcomed;
    if (welcome) set({ dianeWelcomed: true });
    var tools = (lv.can.add ? button(t('dianeLibrary.add'), act('sheet', 'add'), 'secondary', 'plus') : '') +
      (lv.can.invite ? button(t('dianeLibrary.invite'), act('sheet', 'invite'), 'secondary', 'invite') : '');
    return {
      html: '<div class="lib-head"><div>' + h1(t('dianeLibrary.title'), 'title-lib') + safeLine() + '</div><span class="avatar" aria-hidden="true">' + esc(initials(c.invitee)) + '</span></div>' +
        '<p class="shared-by">' + t('dianeLibrary.sharedBy') + ' ' + rolePill(c.level) + '</p>' +
        (welcome ? '<section class="notice">' + icon('check', 'notice-icon') + '<p>' + t('dianeLibrary.welcome') + '</p></section>' : '') +
        (tools ? '<div class="btn-row lib-tools">' + tools + '</div>' : '') + library('diane'),
      role: 'diane', note: 'dianeLibrary',
      next: [{ label: t('sample.next.toLinda'), a: go('#/linda/home') }]
    };
  };

  function canAdd(from) {
    if (from === 'linda') return true;
    if (from === 'diane') return R.level(state.level).can.add;
    return false;
  }
  var LIBRARY_OF = { linda: '#/linda/home', diane: '#/diane/library', daniel: '#/daniel/library' };
  var ROLE_OF = { linda: 'linda', diane: 'diane', daniel: 'daniel' };

  V.memory = function (p) {
    var i = parseInt(p.i, 10);
    var from = state.memoryFrom || 'linda';
    if (isNaN(i) || i < 0 || i >= W.memories.length) return { redirect: LIBRARY_OF[from] };
    var m = W.memories[i];
    var html = appBar(backLink(LIBRARY_OF[from], t('memory.back')), from === 'daniel' ? talkLink() : '') + tile(i, from, true) +
      h1(f(m.title), 'title-memory') + '<p class="muted">' + f(m.detail) + '</p><div class="btn-row">' +
      button(t('memory.download'), act('download'), 'primary', 'download');
    if (canAdd(from)) html += button(t('memory.addLabel'), act('showLabel'), 'secondary', 'pencil');
    html += '</div>';
    if (canAdd(from) && draft.labelOpen) {
      html += '<div class="label-form">' + field({ bind: 'draft.label', label: t('memory.addLabel'), placeholder: get('memory.labelPlaceholder') }) +
        button(t('memory.labelSave'), act('saveLabel')) + '</div>';
    }
    return { html: html, role: ROLE_OF[from], note: from === 'daniel' ? null : (from === 'diane' ? 'dianeLibrary' : 'lindaHome'), two: from === 'daniel' };
  };

  V.people = function () {
    var c = ctx();
    var joined = state.joined && !state.removed;
    var items = [cell({ avatar: c.ownerFull, title: esc(c.ownerFull) + ' <span class="muted">(' + t('people.you') + ')</span>', sub: esc(c.ownerContact || R.people.owner.email), right: pill('owner') })];
    var list = state.invited ? (state.sent && state.sent.length ? state.sent : state.invitees) : [];
    list.forEach(function (p, i) {
      var isDiane = i === 0;
      if (isDiane && state.removed) return;
      var status = isDiane && joined ? 'joined' : 'invited';
      var levelId = isDiane ? state.level : p.level;
      var right = (isDiane && state.named ? pill('legacy') : '') + pill(status);
      items.push(cell({
        avatar: p.name, avatarCls: 'avatar-alt', title: esc(p.name),
        sub: t('levels.' + levelId + '.name'), right: right,
        a: isDiane && joined ? assign(act('sheet', 'level'), { 'aria-label': t('people.manage') })
          : assign(act('pendingInvite', i), { 'aria-label': t('people.pendingLabel', { name: p.name }) })
      }));
    });
    // Diane joined in the sample even if the invite screen was skipped.
    if (!state.invited && joined) {
      items.push(cell({ avatar: c.invitee, avatarCls: 'avatar-alt', title: esc(c.invitee), sub: esc(c.levelName),
        right: (state.named ? pill('legacy') : '') + pill('joined'), a: assign(act('sheet', 'level'), { 'aria-label': t('people.manage') }) }));
    }
    var html = appBar(backLink('#/linda/home')) + h1(t('people.title')) + cells(items);
    if (items.length === 1) html += '<p class="empty">' + t('people.empty') + '</p>';
    html += namingCard();
    html += footer(button(t('people.inviteAnother'), act('inviteMore'), 'secondary', 'invite'));
    return { html: html, role: 'linda', note: 'people' };
  };

  V.lindaName = function () {
    return {
      html: appBar(backLink('#/linda/home')) + h1(t('naming.confirm.title')) + checks(list('naming.confirm.body')) +
        footer(button(t('naming.confirm.button'), act('askNamed')) + button(t('naming.confirm.cancel'), act('namingLater'), 'quiet')),
      role: 'linda', note: 'naming'
    };
  };

  V.lindaNameSent = function () {
    if (!state.named) set({ named: true });
    return {
      html: '<div class="done-mark">' + icon('check') + '</div>' + h1(t('naming.sent.title')) + '<p class="body">' + t('naming.sent.body') + '</p>' +
        footer(button(t('naming.sent.button'), go('#/linda/home'))),
      role: 'linda', note: 'naming',
      next: [{ label: t('sample.next.toDaniel'), a: go('#/report/start') }]
    };
  };

  /* Path two */

  // Daniel's screens: back, a short title, and "Talk to someone" always one tap away.
  function twoBar(left, title) { return appBar(left || '', talkLink(), title || ''); }

  V.reportStart = function () {
    var body = list('reportStart.body');
    if (state.situation === 'named') body.unshift(t('reportStart.signedIn'));
    return {
      html: appBar(button(t('help.link'), act('help'), 'link', 'help'), talkLink()) + '<div class="hero-icon">' + icon('shield') + '</div>' + h1(t('reportStart.title')) + paras(body) +
        '<p>' + button(t('reportStart.alive'), go('#/report/alive'), 'link') + '</p>' +
        footer(button(t('reportStart.button'), go(firstStep())) + button(t('reportStart.talk'), act('talk'), 'quiet')),
      role: 'daniel', note: 'reportStart', two: true
    };
  };

  V.aliveHelp = function () {
    return {
      html: twoBar(backLink('#/report/start', t('aliveHelp.back')), t('aliveHelp.nav')) + h1(t('aliveHelp.title')) + paras(list('aliveHelp.body')) +
        footer(button(t('aliveHelp.button'), act('talk')) + button(t('aliveHelp.back'), go('#/report/start'), 'quiet')),
      role: 'daniel', note: 'reportStart', two: true
    };
  };

  V.reportHer = function () {
    if (state.situation === 'named') return { redirect: firstStep() };
    var n = stepNav('her');
    var unknown = state.situation === 'notfound';
    return {
      html: twoBar(backLink(n.prev), t('reportHer.nav')) + stepLabel(n.n, n.of) + h1(t('reportHer.title')) + '<p class="sub">' + t('reportHer.sub') + '</p>' +
        field({ bind: 'ownerFull', label: t('reportHer.name') }) +
        field({ bind: 'ownerContact', label: t('reportHer.contact') }) +
        '<div id="unknown-note"' + (unknown ? '' : ' hidden') + '>' + cream('<p>' + t('reportHer.unknownNote') + '</p>') + '</div>' +
        (unknown ? '' : '<p>' + button(t('reportHer.unknown'), act('unknown'), 'link') + '</p>') +
        footer(button(t('reportHer.button'), act('herNext'))),
      role: 'daniel', note: 'reportHer', two: true
    };
  };

  V.reportYou = function () {
    var n = stepNav('you');
    var c = ctx();
    var rel = W.reportYou.relations;
    var select = '<div class="field"><label for="f-relation" data-fill="reportYou.relation">' + t('reportYou.relation') + '</label>' +
      '<select id="f-relation" data-bind="relation" data-rerender>' + Object.keys(rel).map(function (k) {
        return '<option value="' + k + '"' + (state.relation === k ? ' selected' : '') + '>' + f(rel[k]) + '</option>';
      }).join('') + '</select></div>';
    var note = c.closeFamily ? '' : cream('<p>' + t('reportYou.relationNote') + '</p>');
    var service = '<fieldset class="fieldset"><legend>' + t('reportYou.serviceTitle') + '</legend><p class="sub">' + t('reportYou.serviceSub') + '</p>' +
      radioCard({ name: 'service', value: 'yes', type: 'bool', checked: state.service !== false, title: t('reportYou.serviceYes') + (C14.on ? '' : ' ' + t('reportReview.values.service')),
        extra: C14.on ? field({ bind: 'serviceDate', label: t('reportYou.serviceDate'), type: 'date', min: R.takeover.reportedOn }) : '' }) +
      radioCard({ name: 'service', value: 'no', type: 'bool', checked: state.service === false, title: t('reportYou.serviceNo') }) + '</fieldset>';
    return {
      html: twoBar(backLink(n.prev), t('reportYou.nav')) + stepLabel(n.n, n.of) + h1(t('reportYou.title')) +
        field({ bind: 'claimantName', label: t('reportYou.name') }) + select + note +
        field({ bind: 'claimantEmail', label: t('reportYou.email'), type: 'email', inputmode: 'email', describedBy: 'contact-err' }) +
        field({ bind: 'claimantPhone', label: t('reportYou.phone'), type: 'tel', inputmode: 'tel', describedBy: 'contact-err' }) +
        (errors.contact ? '<p class="error" id="contact-err">' + errors.contact + '</p>' : '') + service +
        footer(button(t('reportYou.button'), act('youNext'))),
      role: 'daniel', note: 'reportYou', two: true
    };
  };

  V.reportProof = function () {
    var n = stepNav('proof');
    var P = W.reportProof;
    var funeralExtra = field({ bind: 'funeralHome', label: t('reportProof.funeral.name') }) +
      field({ bind: 'funeralTown', label: t('reportProof.funeral.town') }) +
      checkbox({ bind: 'permission', label: t('reportProof.funeral.permission'), fill: 'reportProof.funeral.permission' });
    var certExtra = (state.certificateAdded
      ? '<p class="added">' + icon('check') + '<span>' + t('reportProof.certificate.added') + '</span></p>' + sampleNote(t('sample.certificateAdded'))
      : button(t('reportProof.certificate.add'), act('addCertificate'), 'secondary', 'photo')) +
      (errors.certificate ? '<p class="error">' + errors.certificate + '</p>' : '') +
      '<p class="muted small">' + t('reportProof.certificate.privacy') + '</p>';
    return {
      html: twoBar(backLink(n.prev), t('reportProof.nav')) + stepLabel(n.n, n.of) + h1(t('reportProof.title')) + '<p class="sub">' + t('reportProof.sub') + '</p>' +
        '<div class="radio-group" role="radiogroup">' +
        radioCard({ name: 'proof', value: 'funeral', checked: state.proof === 'funeral', title: f(P.funeral.title), body: f(P.funeral.body), extra: funeralExtra }) +
        radioCard({ name: 'proof', value: 'certificate', checked: state.proof === 'certificate', title: f(P.certificate.title), body: f(P.certificate.body), extra: certExtra }) +
        radioCard({ name: 'proof', value: 'later', checked: state.proof === 'later', title: f(P.later.title), body: f(P.later.body) }) + '</div>' +
        footer(button(t('reportProof.button'), act('proofNext'))),
      role: 'daniel', note: 'reportProof', two: true
    };
  };

  V.reportId = function () {
    if (state.situation === 'named') return { redirect: '#/report/review' };
    var n = stepNav('id');
    var html = twoBar(backLink(n.prev), t('reportId.nav')) + stepLabel(n.n, n.of) + h1(t('reportId.title'));
    if (state.idPassed) {
      html += '<p class="added big">' + icon('check') + '<span>' + t('reportId.passed') + '</span></p>' + footer(button(t('reportId.next'), go(n.next)));
    } else {
      html += paras(list('reportId.body')) + cream('<p>' + t('reportId.ifFails') + '</p>') + footer(button(t('reportId.button'), go('#/report/id-check')));
    }
    return { html: html, role: 'daniel', note: 'reportId', two: true };
  };

  V.idCheck = function () {
    return {
      html: twoBar(backLink('#/report/id')) + '<div class="sample-screen">' + h1(t('sample.idVendor.title')) + '<p>' + t('sample.idVendor.body') + '</p>' +
        button(t('sample.idVendor.button'), act('passId'), 'sample') + '</div>',
      role: 'daniel', note: 'reportId', two: true
    };
  };

  V.reportReview = function () {
    var n = stepNav('review');
    var c = ctx();
    var Vv = 'reportReview.values.';
    var ch = t('reportReview.change');
    var named = state.situation === 'named';
    var rows = '';
    if (!named) rows += row(t('reportReview.rows.her'), esc(c.ownerFull) + (state.ownerContact ? '<br><span class="muted">' + esc(state.ownerContact) + '</span>' : ''), '#/report/her', ch);
    rows += row(t('reportReview.rows.you'), t(state.relation === 'other' ? Vv + 'youOther' : Vv + 'you'), '#/report/you', ch);
    rows += row(t('reportReview.rows.service'), state.service === false ? t(Vv + 'noService') : (C14.on && !c.dService ? t(Vv + 'serviceNoDate') : t(Vv + 'service')), '#/report/you', ch);
    rows += row(t('reportReview.rows.proof'), t(Vv + state.proof), '#/report/proof', ch);
    if (named) rows += row(t('reportReview.rows.id'), t(Vv + 'idNamed'));
    else if (state.idPassed) rows += row(t('reportReview.rows.id'), t(Vv + 'idPassed'), '#/report/id', ch);
    else rows += row(t('reportReview.rows.id'), '', '#/report/id', t('reportId.button'));
    return {
      html: twoBar(backLink(n.prev), t('reportReview.nav')) + stepLabel(n.n, n.of) + h1(t('reportReview.title')) + '<div class="rows">' + rows + '</div>' +
        '<h2 class="section">' + t('reportReview.whenTitle') + '</h2>' + checks(list('reportReview.when')) +
        cream('<p class="label-strong">' + t('reportReview.noticeTitle') + '</p><p>' + t('reportReview.notice') + '</p>') +
        footer(button(t('reportReview.button'), act('submitReport'))),
      role: 'daniel', note: 'reportReview', two: true,
      next: [{ label: t('sample.next.toLindaNotice'), a: go('#/alive/notice') }]
    };
  };

  function statusNote() {
    var s = state.situation, tm = time();
    if (s === 'notfound') return 'statusNotfound';
    if (s === 'paused') return 'statusPaused';
    if (s === 'unnamed' && !ctx().closeFamily) return 'statusReview';
    if (tm === 3) return 'statusT3';
    if (s === 'named') return 'statusNamed';
    return ['statusT0', 'statusT1', 'statusT2'][tm];
  }

  V.status = function () {
    if (!state.submitted) set({ submitted: true });
    var s = state.situation, tm = time();
    var html = twoBar();
    var out = { role: 'daniel', two: true, status: true, note: statusNote() };

    if (s === 'notfound') {
      html += h1(t('status.notfound.title')) + '<p class="lead">' + t('status.notfound.lead') + '</p>' + paras(list('status.notfound.body')) +
        button(t('status.notfound.retry'), go('#/report/her'), 'secondary') + personCard();
      out.html = html; return out;
    }
    if (s === 'paused') {
      html += h1(t('status.paused.title')) + '<p class="lead">' + t('status.paused.lead') + '</p>' + checks(list('status.paused.body')) + personCard();
      out.html = html; return out;
    }
    // A partner, friend or other relation: a person handles it, and nothing opens by itself.
    if (s === 'unnamed' && !ctx().closeFamily) {
      html += h1(t('status.review.title')) + '<p class="lead">' + t('status.review.lead') + '</p>' + checks(list('status.review.body')) + personCard() +
        '<p class="muted small">' + t('status.emailed') + '</p>';
      out.status = false; out.html = html; return out;
    }
    if (tm === 3) {
      var C = W.careEmail;
      var body = list('careEmail.body');
      if (state.service !== false && (!C14.on || ctx().serviceInTime)) body.push(t('careEmail.serviceLine'));
      body = body.concat(list('careEmail.close'));
      html += sampleNote(t('sample.careNote'), 'sample-label') +
        message({ from: f(C.from), person: ctx().person, subject: t('careEmail.subject'), body: body });
      out.html = html; return out;
    }

    var B = 'status.' + s + '.t' + tm;
    var openBtn = function (key) { return '<div class="primary-action">' + button(t(B + '.' + key), go('#/daniel/library'), 'primary', 'play') + '</div>'; };

    if (s === 'named') {
      var nsteps = stepsFrom('status.named.t0.steps');
      if (tm === 0 && state.proof === 'later') waitOnProof(nsteps, 'named');
      var nmarks = [['done', 'current', 'next', 'next'], ['done', 'done', 'current', 'next'], ['done', 'done', 'done', 'current']][tm];
      html += h1(t(B + '.title')) + '<p class="lead">' + t(B + '.lead') + '</p>' + openBtn('open');
      if (tm === 2) html += '<h2 class="section">' + t(B + '.factsTitle') + '</h2>' + checks(list(B + '.facts'));
      html += '<h2 class="section">' + t('status.nextTitle') + '</h2>' + timeline(nsteps, nmarks, tm > 0);
      if (tm === 0) html += '<h2 class="section">' + t('status.meanwhileTitle') + '</h2>' + checks(list(B + '.meanwhile'));
      html += personCard();
      if (tm === 0) html += '<p class="muted small">' + t('status.emailed') + '</p>';
      out.html = html; return out;
    }

    // unnamed
    var steps = stepsFrom('status.unnamed.t0.steps');
    if (tm === 0 && state.proof === 'later') waitOnProof(steps, 'unnamed');
    if (state.familySent && !(state.family || []).length) {
      steps[2].title = t('status.unnamed.t0.stepNobody.title'); steps[2].body = t('status.unnamed.t0.stepNobody.body');
    }
    var marks = [
      ['done', 'current', 'next', 'next', 'next'],
      ['done', 'done', state.familySent ? 'done' : 'current', 'next', 'next'],
      ['done', 'done', 'done', 'done', 'current']
    ][tm];
    // He listed nobody: don't say the family was written to, or that nobody asked us to wait.
    var nobody = tm === 2 && !(state.family || []).length;
    var leadKey = nobody ? '.leadNobody' : (C14.on && tm === 0 && state.proof === 'later' ? '.leadLater' : '.lead');
    html += h1(t(B + '.title')) + '<p class="lead">' + t(B + leadKey) + '</p>';
    // A service before day 14: a person takes it from here.
    var serviceCard = C14.on && tm < 2 && ctx().serviceSoon
      ? '<section class="card"><h2>' + t('status.unnamed.service.title') + '</h2><p class="body">' + t('status.unnamed.service.body') + '</p>' + button(t('status.unnamed.service.button'), act('sheet', 'talkAfter'), 'secondary', 'chat') + '</section>' : '';
    var why = C14.on ? '<section class="why">' + WHY_ART + '<div><h2>' + t('status.unnamed.why.title') + '</h2><p>' + t('status.unnamed.why.body') + '</p></div></section>' : '';
    if (tm === 0) {
      html += '<h2 class="section">' + t('status.nextTitle') + '</h2>' + timeline(steps, marks, false) +
        why + serviceCard +
        '<h2 class="section">' + t('status.meanwhileTitle') + '</h2>' + checks(list(B + '.meanwhile')) + (C14.on ? '' : cream('<p>' + t(B + '.notYet') + '</p>')) + personCard() +
        '<p class="muted small">' + t('status.emailed') + '</p>';
      out.html = html; return out;
    } else if (tm === 1) {
      if (!C14.on) html += openBtn('open');   // with the change, the library stays closed until day 14
      if (!state.familySent) {
        html += '<section class="card card-next"><h2>' + t(B + '.next.title') + '</h2><p class="body">' + t(B + '.next.body') + '</p>' +
          button(t(B + '.next.button'), go('#/family/list')) + '</section>';
      } else {
        var k = state.family.length ? 'sent' : 'sentNobody';
        html += '<section class="notice">' + icon('check', 'notice-icon') + '<div><p class="label-strong">' + t(B + '.' + k + '.title') + '</p><p>' + t(B + '.' + k + '.body') + '</p></div></section>';
      }
      html += why + serviceCard;
    } else {
      var facts = list(B + '.facts'); if (nobody) facts = facts.slice(0, -1);
      html += openBtn('open') + '<h2 class="section">' + t(B + '.factsTitle') + '</h2>' + checks(facts);
    }
    html += '<h2 class="section">' + t('status.nextTitle') + '</h2>' + timeline(steps, marks, tm > 0) + personCard();
    out.html = html; return out;
  };

  function laterStep(s) {
    var L = W.status[s].t0.stepLater;
    return { when: f(L.when), title: f(L.title), body: f(L.body), button: button(f(L.button), go('#/report/proof'), 'secondary') };
  }

  V.familyList = function () {
    var fam = state.family || [];
    var html = twoBar(backLink('#/status'), t('familyList.nav')) + h1(t('familyList.title')) + '<p class="sub">' + t('familyList.sub') + '</p><ul class="family">';
    fam.forEach(function (p, i) {
      html += '<li class="family-row"><div><p class="person-name">' + esc(p.name) + '</p><p class="muted">' + f(p.relation) + (p.contact ? ' · ' + esc(p.contact) : '') + '</p></div>' +
        button(t('familyList.remove'), act('removeFamily', i), 'quiet') + '</li>';
    });
    html += '</ul>';
    if (!fam.length) html += cream('<p>' + t('familyList.emptyNote') + '</p>');
    if (draft.addOpen) {
      html += '<div class="add-form">' + field({ bind: 'draft.fname', label: t('familyList.name') }) +
        field({ bind: 'draft.frel', label: t('familyList.relation') }) +
        field({ bind: 'draft.fcontact', label: t('familyList.contact') }) +
        button(t('familyList.save'), act('addFamily'), 'secondary') + '</div>';
    } else {
      html += button(t('familyList.add'), act('openAddFamily'), 'secondary', 'plus');
    }
    html += checkbox({ bind: 'familyComplete', label: t('familyList.complete') }) +
      footer(button(fam.length ? t('familyList.button') : t('familyList.buttonNobody'), act('familyNext')));
    return { html: html, role: 'daniel', note: 'familyList', two: true };
  };

  V.familyPreview = function () {
    var P = W.familyPreview;
    var html = twoBar(backLink('#/family/list', t('familyPreview.back')), t('familyPreview.nav')) + h1(t('familyPreview.title')) + '<p class="sub">' + t('familyPreview.sub') + '</p>';
    (state.family || []).forEach(function (p) {
      var ex = { relative: p.name };
      html += message({ from: f(P.message.from), body: list('familyPreview.message.body', ex), pills: [t('familyPreview.message.fine'), t('familyPreview.message.talk')] });
    });
    html += cream('<p>' + t('familyPreview.note') + '</p>') +
      footer(button(t('familyPreview.button'), act('sendFamily')) + button(t('familyPreview.back'), go('#/family/list'), 'quiet'));
    return { html: html, role: 'daniel', note: 'familyList', two: true };
  };

  V.danielLibrary = function () {
    var s = state.situation, tm = time();
    var allowed = (s === 'unnamed' && tm >= (C14.on ? 2 : 1) && ctx().closeFamily) || (s === 'named');
    if (!allowed) return { redirect: '#/status' };
    var banner = tm >= 2 ? t('claimantLibrary.owning') : t('claimantLibrary.watching');
    return {
      html: twoBar(backLink('#/status', t('claimantLibrary.back'))) + '<div class="lib-head"><div>' + h1(t('claimantLibrary.title'), 'title-lib') + safeLine() + '</div>' +
        '<span class="avatar" aria-hidden="true">' + esc(initials(ctx().claimantFull)) + '</span></div>' +
        '<section class="notice">' + icon('shield', 'notice-icon') + '<p>' + banner + '</p></section>' + library('daniel'),
      role: 'daniel', note: tm >= 2 ? 'statusT2' : 'statusT1', two: true
    };
  };

  /* Linda, alive */

  V.lindaNotice = function () {
    var N = W.lindaNotice;
    return {
      html: sampleNote(t('sample.channel'), 'sample-label') +
        message({ text: !C14.on, from: f(N.from), subject: C14.on ? t('lindaNotice.subject') : '', body: [t('lindaNotice.body')], button: { label: t('lindaNotice.button'), a: act('stopClaim') }, small: t('lindaNotice.small') }) +
        sampleNote(t('sample.noticeFollowUp')),
      role: 'lindaAlive', note: 'lindaNotice', bare: true
    };
  };

  V.lindaStopped = function () {
    return {
      html: '<div class="done-mark">' + icon('check') + '</div>' + h1(t('lindaStopped.title')) + paras(list('lindaStopped.body')) +
        footer(button(t('lindaStopped.button'), go('#/linda/home'))),
      role: 'lindaAlive', note: 'lindaStopped',
      next: [{ label: t('sample.next.toDanielPaused'), a: act('toPaused') }]
    };
  };

  /* Help */

  V.help = function () {
    return {
      html: appBar(backLink(state.helpFrom || '#/')) + h1(t('help.title')) + '<ul class="article-list">' + W.help.articles.map(function (a) {
        return '<li><button type="button" class="article-link" data-go="#/help/' + a.id + '"><span><span class="article-title">' + f(a.title) + '</span>' +
          '<span class="muted small">' + f(a.live) + '</span></span>' + icon('chevron') + '</button></li>';
      }).join('') + '</ul>',
      note: 'help'
    };
  };

  V.article = function (p) {
    var a = W.help.articles.filter(function (x) { return x.id === p.id; })[0];
    if (!a) return { redirect: '#/help' };
    return {
      html: appBar(backLink('#/help', t('help.back'))) + h1(f(a.title)) + '<p class="muted small">' + f(a.live) + '</p>' +
        a.sections.map(function (s) { return '<section class="qa"><h2>' + f(s.q) + '</h2><p>' + f(s.a) + '</p></section>'; }).join(''),
      note: 'help'
    };
  };

  /* ───────────────────────── Routes ───────────────────────── */

  var ROUTES = [
    ['', V.start],
    ['linda/home', V.lindaHome],
    ['linda/people', V.people],
    ['linda/name', V.lindaName],
    ['linda/name-sent', V.lindaNameSent],
    ['invite/who', V.inviteWho],
    // The old role and review screens are now part of "Invite family". Old links land there.
    ['invite/level', function () { return { redirect: '#/invite/who' }; }],
    ['invite/review', function () { return { redirect: '#/invite/who' }; }],
    ['invite/sent', V.inviteSent],
    ['diane/message', V.dianeMessage],
    ['diane/invite', V.dianeInvite],
    ['diane/declined', V.dianeDeclined],
    ['diane/code', V.dianeCode],
    ['diane/library', V.dianeLibrary],
    ['memory/:i', V.memory],
    ['report/start', V.reportStart],
    ['report/alive', V.aliveHelp],
    ['report/her', V.reportHer],
    ['report/you', V.reportYou],
    ['report/proof', V.reportProof],
    ['report/id', V.reportId],
    ['report/id-check', V.idCheck],
    ['report/review', V.reportReview],
    ['status', V.status],
    ['family/list', V.familyList],
    ['family/preview', V.familyPreview],
    ['daniel/library', V.danielLibrary],
    ['alive/notice', V.lindaNotice],
    ['alive/stopped', V.lindaStopped],
    ['help', V.help],
    ['help/:id', V.article]
  ];

  // The address bar holds a plain name (#report-proof). Inside the code a route reads as a path (#/report/proof).
  // Some hosts pass only plain names between their own address and the page, so we translate at the edge.
  function toHash(route) { var p = route.replace(/^#\/?/, ''); return p ? '#' + p.replace('/', '-') : '#home'; }
  function here() {
    var p = (location.hash || '').replace(/^#\/?/, '');
    if (!p || p === 'home') return '#/';
    return '#/' + (p.indexOf('/') >= 0 ? p : p.replace('-', '/'));
  }

  function match(hash) {
    var path = hash.replace(/^#\/?/, '').replace(/\/$/, '');
    var parts = path ? path.split('/') : [];
    for (var i = 0; i < ROUTES.length; i++) {
      var pat = ROUTES[i][0] ? ROUTES[i][0].split('/') : [];
      if (pat.length !== parts.length) continue;
      var params = {}, ok = true;
      for (var j = 0; j < pat.length; j++) {
        if (pat[j].charAt(0) === ':') params[pat[j].slice(1)] = decodeURIComponent(parts[j]);
        else if (pat[j] !== parts[j]) { ok = false; break; }
      }
      if (ok) return { view: ROUTES[i][1], params: params, path: path };
    }
    return null;
  }

  /* ───────────────────────── Rendering ───────────────────────── */

  var $ = function (id) { return document.getElementById(id); };
  var lastPath = null;
  var current = null;
  var pendingSheet = null;   // a sheet to open once the next screen has drawn ("All screens" uses it)

  // From 520px wide the app sits in an iPhone frame and scrolls inside it. Narrower (a real phone) it fills the page.
  function scroller() { return window.innerWidth >= 520 ? $('scroller') : document.scrollingElement; }

  function render(opts) {
    opts = opts || {};
    var m = match(here());
    if (!m) { location.replace(toHash('#/')); return; }
    var changed = m.path !== lastPath;
    if (changed) {
      errors = {}; if (!/^memory\//.test(m.path)) draft = {}; closeSheet(true);
      // A toast belongs to the screen it was shown on, unless it came with this move.
      if (Date.now() - toastAt > 400) { clearTimeout(toastTimer); $('toasts').innerHTML = ''; }
    }
    var out = m.view(m.params);
    if (out.redirect) { location.replace(toHash(out.redirect)); return; }
    current = out;

    var keepY = changed ? 0 : scroller().scrollTop;
    var focusId = !changed && document.activeElement && document.activeElement.id;

    var screen = $('screen');
    screen.className = 'screen' + (out.sampleScreen ? ' is-sample' : '') + (out.bare ? ' is-bare' : '');
    screen.innerHTML = out.html;
    C14.mark(screen, state);
    renderPanel(out);
    save();
    lastPath = m.path;

    scroller().scrollTop = keepY;
    if (pendingSheet) { var ps = pendingSheet; pendingSheet = null; openSheet(ps); return; }
    if (changed) {
      var h = screen.querySelector('h1');
      if (h && !opts.noFocus) h.focus({ preventScroll: true });
    } else if (opts.focusError && screen.querySelector('[aria-invalid="true"], #none-err')) {
      var bad = screen.querySelector('[aria-invalid="true"]');
      if (bad) bad.focus();
    } else if (focusId && $(focusId)) {
      $(focusId).focus({ preventScroll: true });
    }
  }

  function renderTopbar() {
    $('topbar').innerHTML = '<p class="banner">' + t('sample.banner') + '</p><div class="topbar-actions">' +
      '<button type="button" class="tb-btn tb-wide" data-act="startOver">' + t('sample.startOver') + '</button>' +
      '<button type="button" class="tb-btn" data-act="menu" aria-haspopup="dialog">' + icon('menu') + '<span>' + t('sample.allScreens') + '</span></button>' +
      '<button type="button" class="tb-btn tb-wide" data-act="help">' + t('sample.helpArticles') + '</button></div>';
  }

  function renderPanel(out) {
    var S = W.sample;
    var html = '';
    if (out.role) html += '<p class="panel-role">' + t('sample.roles.' + out.role) + '</p>';
    if (out.note && S.notes[out.note]) html += '<p class="panel-note">' + t('sample.notes.' + out.note) + '</p>';
    if (out.two) {
      html += '<fieldset class="panel-group"><legend>' + t('sample.situation.label') + '</legend>' +
        ['unnamed', 'named', 'notfound', 'paused'].map(function (k) {
          return '<label class="panel-radio"><input type="radio" name="situation" value="' + k + '" data-act-change="situation"' + (state.situation === k ? ' checked' : '') + '><span>' + t('sample.situation.' + k) + '</span></label>';
        }).join('') + '</fieldset>';
    }
    if (out.status && (state.situation === 'unnamed' || state.situation === 'named')) {
      var tm = time();
      var needsFamily = state.situation === 'unnamed' && tm === 1 && !state.familySent;
      var locked = state.proof === 'later' || needsFamily;
      html += '<div class="panel-group"><p class="panel-legend">' + t('sample.time.label') + '</p><p class="panel-time" aria-live="polite">' + t('sample.time.t' + tm) + '</p>' +
        '<div class="panel-steps">' +
        '<button type="button" class="tb-btn"' + (tm === 0 ? ' hidden' : '') + ' data-act="timeBack">' + t('sample.time.back') + '</button>' +
        (locked ? '' : '<button type="button" class="tb-btn"' + (tm === 3 ? ' hidden' : '') + ' data-act="timeForward">' + t('sample.time.forward') + '</button>') +
        '</div>' + (locked ? '<p class="panel-note">' + t(needsFamily ? 'sample.time.needsFamily' : 'sample.time.needsProof') + '</p>' : '') +
        '<ol class="panel-dots" aria-hidden="true">' + [0, 1, 2, 3].map(function (i) { return '<li class="' + (i <= tm ? 'on' : '') + '"></li>'; }).join('') + '</ol></div>';
    }
    if (out.next) {
      html += out.next.map(function (n) { return '<button type="button" class="panel-next"' + attrs(n.a) + '>' + n.label + icon('chevron') + '</button>'; }).join('');
    }
    $('panel').innerHTML = html;
    $('panel').hidden = !html;
  }

  /* ───────────────────────── Menu of all screens ───────────────────────── */

  var GROUPS = {
    invite: ['lindaHome', 'inviteWho', 'inviteSent', 'dianeMessage', 'dianeInvite', 'dianeCode', 'dianeLibrary', 'lindaJoined', 'people', 'naming'],
    report: ['reportStart', 'talkBefore', 'reportHer', 'reportYou', 'reportProof', 'reportId', 'reportReview', 'statusT0', 'talkAfter', 'statusT1', 'familyList', 'familyPreview', 'statusT2', 'statusT3', 'statusNamed', 'statusNotfound', 'statusPaused'],
    alive: ['lindaNotice', 'lindaStopped'],
    help: ['helpSharing', 'helpDeath']
  };

  function notLater() { return state.proof === 'later' ? { proof: 'funeral' } : {}; }
  function unnamedIfNamed() { return state.situation === 'named' ? { situation: 'unnamed' } : {}; }
  var P2 = function (patch) { return assign(assign({ submitted: true }, notLater()), patch); };

  var PRESETS = {
    start: ['#/', {}],
    lindaHome: ['#/linda/home', { joined: false, removed: false }],
    inviteWho: ['#/invite/who', {}],
    inviteSent: ['#/invite/sent', function () { return { invited: true, sent: state.sent && state.sent.length ? state.sent : state.invitees }; }],
    dianeMessage: ['#/diane/message', { invited: true }],
    dianeInvite: ['#/diane/invite', { invited: true }],
    dianeCode: ['#/diane/code', { invited: true }],
    dianeLibrary: ['#/diane/library', { joined: true, removed: false }],
    lindaJoined: ['#/linda/home', { joined: true, removed: false }],
    people: ['#/linda/people', { joined: true, removed: false }],
    naming: ['#/linda/name', { joined: true, removed: false, named: false }],
    reportStart: ['#/report/start', function () { return { submitted: false }; }],
    talkBefore: ['#/report/start', function () { return { submitted: false }; }, 'talkBefore'],
    talkAfter: ['#/status', function () { return { submitted: true, situation: 'unnamed', time: 0 }; }, 'talkAfter'],
    reportHer: ['#/report/her', function () { return assign({ submitted: false }, unnamedIfNamed()); }],
    reportYou: ['#/report/you', { submitted: false }],
    reportProof: ['#/report/proof', { submitted: false }],
    reportId: ['#/report/id', function () { return assign({ submitted: false, idPassed: false }, unnamedIfNamed()); }],
    reportReview: ['#/report/review', { submitted: false }],
    statusT0: ['#/status', function () { return assign({ submitted: true, situation: 'unnamed', time: 0 }, {}); }],
    statusT1: ['#/status', function () { return P2({ situation: 'unnamed', time: 1, familySent: false }); }],
    familyList: ['#/family/list', function () { return P2({ situation: 'unnamed', time: 1, familySent: false }); }],
    familyPreview: ['#/family/preview', function () { return P2({ situation: 'unnamed', time: 1, familySent: false, family: state.family && state.family.length ? state.family : sampleFamily() }); }],
    statusT2: ['#/status', function () { return P2({ situation: 'unnamed', time: 2, familySent: true }); }],
    statusT3: ['#/status', function () { return P2({ situation: state.situation === 'named' ? 'named' : 'unnamed', time: 3 }); }],
    statusNamed: ['#/status', function () { return { submitted: true, situation: 'named', time: 0 }; }],
    statusNotfound: ['#/status', { submitted: true, situation: 'notfound' }],
    statusPaused: ['#/status', { submitted: true, situation: 'paused' }],
    lindaNotice: ['#/alive/notice', {}],
    lindaStopped: ['#/alive/stopped', {}],
    helpSharing: ['#/help/sharing', {}],
    helpDeath: ['#/help/death', {}]
  };

  function openMenu() {
    var S = W.sample;
    var item = function (id) { return '<li><button type="button" class="menu-item" data-act="jump" data-arg="' + id + '">' + t('sample.screens.' + id) + (C14.screens.indexOf(id) >= 0 ? ' <mark class="changed">Changed</mark>' : '') + '</button></li>'; };
    var html = '<div class="menu-backdrop" data-act="closeMenu"></div><div class="menu" role="dialog" aria-modal="true" aria-labelledby="menu-title">' +
      '<div class="menu-head"><h2 id="menu-title">' + t('sample.allScreens') + '</h2><button type="button" class="icon-btn" data-act="closeMenu" aria-label="' + t('common.close') + '">' + icon('close') + '</button></div>' +
      '<div class="menu-top">' + button(t('sample.startOver'), act('startOver'), 'sample') + button(t('sample.helpArticles'), act('help'), 'sample') + '</div>' +
      '<ul class="menu-list">' + item('start') + '</ul>' +
      Object.keys(GROUPS).map(function (g) {
        return '<h3>' + t('sample.groups.' + g) + '</h3><ul class="menu-list">' + GROUPS[g].map(item).join('') + '</ul>';
      }).join('') + '</div>';
    var m = $('menu');
    m.innerHTML = html;
    m.hidden = false;
    menuReturn = document.activeElement;
    m.querySelector('.menu .icon-btn').focus();
    void S;
  }
  var menuReturn = null;
  function closeMenu(noFocus) {
    var m = $('menu');
    if (m.hidden) return;
    m.hidden = true; m.innerHTML = '';
    if (!noFocus && menuReturn && document.body.contains(menuReturn)) menuReturn.focus();
  }

  /* ───────────────────────── Sheets ───────────────────────── */

  var sheetReturn = null;
  var pendingIdx = 0;
  function sentList() { return state.sent && state.sent.length ? state.sent : state.invitees; }
  var SHEETS = {
    // Talk to someone: email first, then a call back, then the number to call (the Waymo "Get help" sheet).
    talkBefore: function () { return talkSheet('before'); },
    talkAfter: function () { return talkSheet('after'); },
    emailBefore: function () { return emailSheet('before'); },
    emailAfter: function () { return emailSheet('after'); },
    callBefore: function () { return callSheet('before'); },
    callAfter: function () { return callSheet('after'); },
    roles: function () {
      return '<h2 id="sheet-title">' + t('rolesSheet.title') + '</h2>' +
        cells(R.levels.map(function (l) { return cell({ title: t('levels.' + l.id + '.name'), sub: t('levels.' + l.id + '.does') }); }), 'cells-tight') +
        '<p class="muted small">' + t('rolesSheet.onlyYou') + '</p>' + button(t('common.done'), act('closeSheet'), 'secondary');
    },
    add: function () {
      var A = 'dianeLibrary.addSheet.';
      return '<h2 id="sheet-title">' + t(A + 'title') + '</h2><div class="sheet-choices">' +
        button(t(A + 'photo'), act('added'), 'secondary', 'photo') + button(t(A + 'label'), act('added'), 'secondary', 'pencil') + '</div>' +
        '<p class="muted small">' + t(A + 'note') + '</p>' + button(t('common.close'), act('closeSheet'), 'quiet');
    },
    invite: function () {
      var I = 'dianeLibrary.inviteSheet.';
      return '<h2 id="sheet-title">' + t(I + 'title') + '</h2><p class="body">' + t(I + 'body') + '</p>' + button(t(I + 'close'), act('closeSheet'), 'secondary');
    },
    level: function () {
      return '<h2 id="sheet-title">' + t('people.roleTitle') + '</h2><div class="sheet-choices">' + R.levels.map(function (l) {
        var on = state.level === l.id;
        return '<button type="button" class="level-choice' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-act="setLevel" data-arg="' + l.id + '">' +
          '<span class="radio-dot" aria-hidden="true"></span><span class="radio-text"><span class="radio-title">' + t('levels.' + l.id + '.name') + '</span><span class="radio-body">' + t('levels.' + l.id + '.does') + '</span></span></button>';
      }).join('') + '</div>' + button(t('people.remove'), act('sheet', 'remove'), 'secondary', 'trash') + button(t('common.close'), act('closeSheet'), 'quiet');
    },
    contacts: function () {
      var list = freeContacts();
      return '<h2 id="sheet-title">' + t('contactsSheet.title') + '</h2>' +
        (list.length ? cells(list.map(function (c, i) {
          return cell({ avatar: c.name, avatarCls: 'avatar-alt', title: esc(c.name), sub: esc(c.contact), a: { 'data-act': 'addContact', 'data-arg': i } });
        }), 'cells-sheet') : '<p class="body">' + t('contactsSheet.empty') + '</p>') +
        '<p class="muted small">' + t('contactsSheet.sample') + '</p>' + button(t('common.close'), act('closeSheet'), 'quiet');
    },
    pending: function () {
      var p = sentList()[pendingIdx] || {};
      return '<h2 id="sheet-title">' + t('people.pendingTitle', { name: p.name }) + '</h2><p class="body">' + t('people.pendingBody', { contact: p.contact }) + '</p>' +
        button(t('people.cancelInvite'), act('cancelInvite'), 'secondary', 'trash') + button(t('common.close'), act('closeSheet'), 'quiet');
    },
    remove: function () {
      var Rm = 'people.removeSheet.';
      return '<h2 id="sheet-title">' + t(Rm + 'title') + '</h2><p class="body">' + t(Rm + 'body') + '</p>' +
        button(t(Rm + 'confirm'), act('removeInvitee'), 'danger') + button(t(Rm + 'cancel'), act('closeSheet'), 'quiet');
    }
  };
  var openSheetName = null;

  function sheetBack(to) {
    return '<button type="button" class="sheet-back" data-act="sheet" data-arg="' + to + '">' + icon('back') + '<span>' + t('contact.back') + '</span></button>';
  }
  function talkSheet(when) {
    var C = 'contact.' + when + '.';
    var up = when === 'before' ? 'Before' : 'After';
    return '<h2 id="sheet-title">' + t(C + 'title') + '</h2>' + cells([
      cell({ icon: 'mail', title: t(C + 'email'), sub: t(C + 'emailSub'), a: act('sheet', 'email' + up) }),
      cell({ icon: 'phone', title: t(C + 'call'), sub: t(C + 'callSub'), a: act('sheet', 'call' + up) }),
      cell({ icon: 'clock', title: t(C + 'phone'), sub: t(C + 'phoneSub') })
    ], 'cells-sheet') + button(t('contact.close'), act('closeSheet'), 'quiet');
  }
  function emailSheet(when) {
    var E = 'contact.emailSheet.';
    var up = when === 'before' ? 'Before' : 'After';
    return sheetBack('talk' + up) + '<h2 id="sheet-title">' + t(E + 'title' + up) + '</h2>' +
      '<div class="to-row"><span class="muted">' + t(E + 'to') + '</span><span>' + t(E + 'to' + up) + '</span></div>' +
      (when === 'before' ? field({ bind: 'claimantEmail', label: t(E + 'from'), type: 'email', inputmode: 'email' }) : '') +
      field({ bind: 'draft.write', label: t(E + 'label'), textarea: true, placeholder: get(E + 'placeholder') }) +
      button(t(E + 'button'), act('sendEmail', when)) + button(t('contact.close'), act('closeSheet'), 'quiet');
  }
  function callSheet(when) {
    var up = when === 'before' ? 'Before' : 'After';
    return sheetBack('talk' + up) + '<h2 id="sheet-title">' + t('contact.callSheet.title') + '</h2>' +
      field({ bind: 'claimantPhone', label: t('contact.callSheet.phone'), type: 'tel', inputmode: 'tel' }) +
      button(t('contact.callSheet.button'), act('callMe', when), 'primary', 'phone') + button(t('contact.close'), act('closeSheet'), 'quiet');
  }

  function openSheet(name) {
    openSheetName = name;
    sheetReturn = sheetReturn || document.activeElement;
    var o = $('overlay');
    o.innerHTML = '<div class="sheet-backdrop" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div class="sheet-grip" aria-hidden="true"></div>' + SHEETS[name]() + '</div>';
    o.hidden = false;
    var first = o.querySelector('.sheet input, .sheet textarea, .sheet button');
    if (first) first.focus();
  }
  function closeSheet(silent) {
    var o = $('overlay');
    if (!o || o.hidden) return;
    o.hidden = true; o.innerHTML = ''; openSheetName = null;
    if (!silent && sheetReturn && document.body.contains(sheetReturn)) sheetReturn.focus();
    sheetReturn = null;
  }

  /* ───────────────────────── Toasts ───────────────────────── */

  var toastTimer = null, toastAt = 0;
  function toast(main, sample) {
    toastAt = Date.now();
    var box = $('toasts');
    box.innerHTML = '<div class="toast">' + icon('check') + '<div><p>' + main + '</p>' + (sample ? '<p class="toast-sample">' + sample + '</p>' : '') + '</div></div>';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.innerHTML = ''; }, 6000);
  }

  /* ───────────────────────── Fields ───────────────────────── */

  // "inv.1.name" is a field on the invite screen's second row.
  function invPath(path) { var m = /^inv\.(\d+)\.(\w+)$/.exec(path); return m ? { i: +m[1], k: m[2] } : null; }
  function getVal(path) {
    if (path.indexOf('draft.') === 0) return draft[path.slice(6)];
    var ip = invPath(path); if (ip) return (state.invitees[ip.i] || {})[ip.k];
    return state[path];
  }
  function setVal(path, v) {
    if (path.indexOf('draft.') === 0) { draft[path.slice(6)] = v; return; }
    var ip = invPath(path); if (ip) { if (state.invitees[ip.i]) state.invitees[ip.i][ip.k] = v; save(); return; }
    state[path] = v; save();
  }

  function refill() {
    var nodes = document.querySelectorAll('[data-fill]');
    for (var i = 0; i < nodes.length; i++) nodes[i].innerHTML = t(nodes[i].getAttribute('data-fill'));
  }

  function onField(e) {
    var el = e.target;
    if (el.getAttribute('data-act-change') === 'situation') {
      if (e.type !== 'change') return;
      setSituation(el.value);
      return;
    }
    var bind = el.getAttribute('data-bind');
    if (!bind) return;
    var v;
    if (el.type === 'checkbox') v = el.checked;
    else if (el.type === 'radio') { if (!el.checked) return; v = el.getAttribute('data-type') === 'bool' ? el.value === 'yes' : el.value; }
    else v = el.value;
    setVal(bind, v);
    if (errors[bind]) { delete errors[bind]; }
    if (bind === 'ownerContact' && current) {
      var known = String(v).trim() !== '';
      if (known && state.situation === 'notfound') { set({ situation: 'unnamed' }); renderPanel(current); }
      var note = $('unknown-note'); if (note) note.hidden = known || state.situation !== 'notfound';
    }
    if (el.hasAttribute('data-rerender') && e.type === 'change') { render(); return; }
    if (e.type === 'change' && (el.type === 'checkbox')) {
      var err = el.closest('.check-field');
      if (err && err.classList.contains('has-error')) render();
    }
    refill();
  }

  function setSituation(s) {
    var patch = { situation: s };
    set(patch);
    render();
  }

  /* ───────────────────────── Actions ───────────────────────── */

  function need(key, ok, path) { if (!ok) errors[key] = t(path); return ok; }
  function blank(v) { return !v || !String(v).trim(); }

  var A = {
    startOver: function () { closeMenu(true); try { sessionStorage.removeItem(STORE); } catch (e) { /* nothing was saved */ } state = defaults(); draft = {}; chip = 'all'; lastPath = null; navigate('#/'); },
    menu: openMenu,
    closeMenu: function () { closeMenu(); },
    jump: function (el) {
      var p = PRESETS[el.getAttribute('data-arg')];
      var patch = typeof p[1] === 'function' ? p[1]() : p[1];
      set(patch);
      closeMenu(true);
      lastPath = null;
      pendingSheet = p[2] || null;
      navigate(p[0]);
    },
    help: function () {
      closeMenu(true);
      if (!/^#\/help/.test(here())) set({ helpFrom: here() });
      navigate('#/help');
    },
    startInvite: function () { set(pathOneDefaults()); chip = 'all'; navigate('#/linda/home'); },
    startReport: function () { set(pathTwoDefaults()); navigate('#/report/start'); },
    startAlive: function () { navigate('#/alive/notice'); },

    chip: function (el) { chip = el.getAttribute('data-arg'); render(); },
    openMemory: function (el) { set({ memoryFrom: el.getAttribute('data-from') }); navigate('#/memory/' + el.getAttribute('data-arg')); },
    download: function () { toast(t('memory.downloaded'), t('sample.nothingSaved')); },
    showLabel: function () { draft.labelOpen = true; render(); var i = $('f-draft-label'); if (i) i.focus(); },
    saveLabel: function () {
      if (blank(draft.label)) { var i = $('f-draft-label'); if (i) i.focus(); return; }
      draft.labelOpen = false; draft.label = ''; render(); toast(t('memory.labelSaved'), t('sample.nothingSaved'));
    },

    addRow: function () {
      state.invitees.push(blankInvitee()); save(); render();
      var i = $('f-inv-' + (state.invitees.length - 1) + '-name'); if (i) i.focus();
    },
    addContact: function (el) {
      var c = freeContacts()[+el.getAttribute('data-arg')];
      if (!c) return;
      var rows = state.invitees;
      var last = rows[rows.length - 1];
      var row = { name: c.name, contact: c.contact, level: R.preselectedLevel() };
      if (last && blank(last.name) && blank(last.contact)) rows[rows.length - 1] = row; else rows.push(row);
      errors = {}; save(); closeSheet(true); render();
    },
    removeRow: function (el) {
      var i = +el.getAttribute('data-arg');
      if (state.invitees.length <= 1) return;
      state.invitees.splice(i, 1); errors = {}; save(); render();
    },
    inviteMore: function () { set({ invitees: [blankInvitee()] }); navigate('#/invite/who'); },
    sendInvites: function () {
      // A row left completely empty is ignored, as long as another row is filled in.
      var rows = state.invitees.filter(function (p) { return !(blank(p.name) && blank(p.contact)); });
      if (!rows.length) { errors.none = t('invite.errorNone'); render({ focusError: true }); return; }
      var ok = true;
      state.invitees = rows;
      rows.forEach(function (p, i) {
        if (blank(p.name)) { errors['inv.' + i + '.name'] = t('invite.errorName'); ok = false; }
        if (blank(p.contact)) { errors['inv.' + i + '.contact'] = t('invite.errorContact'); ok = false; }
      });
      if (!ok) { save(); render({ focusError: true }); return; }
      var sent = rows.map(function (p) { return { name: String(p.name).trim(), contact: String(p.contact).trim(), level: p.level }; });
      // The first person on the list is the one whose acceptance the sample follows.
      set({ sent: sent, invited: true, joined: false, removed: false, named: false, namingDismissed: false, dianeWelcomed: false,
        inviteeName: sent[0].name, inviteeContact: sent[0].contact, level: sent[0].level, invitees: sampleInvitees() });
      navigate('#/invite/sent');
    },
    resendCode: function () { toast(t('dianeCode.resent')); },
    joinLibrary: function () {
      var re = new RegExp('^\\d{' + R.invitation.codeDigits + '}$');
      if (!re.test(String(draft.code || '').trim())) { errors['draft.code'] = t('dianeCode.error'); render({ focusError: true }); return; }
      set({ joined: true, removed: false, dianeWelcomed: false });
      navigate('#/diane/library');
    },
    namingLater: function () {
      set({ namingDismissed: true });
      if (/linda\/name/.test(here())) navigate('#/linda/home'); else render();
      toast(t('naming.later'));
    },
    askNamed: function () { set({ named: true }); navigate('#/linda/name-sent'); },
    setLevel: function (el) {
      var lv = el.getAttribute('data-arg');
      if (state.sent && state.sent[0]) state.sent[0].level = lv;
      set({ level: lv }); closeSheet(); render(); toast(t('people.levelChanged'));
    },
    pendingInvite: function (el) { pendingIdx = +el.getAttribute('data-arg'); openSheet('pending'); },
    cancelInvite: function () {
      var l = sentList(), p = l[pendingIdx] || {};
      var msg = t('people.inviteCancelled', { name: p.name });
      if (pendingIdx === 0) set({ removed: true }); else { l.splice(pendingIdx, 1); save(); }
      closeSheet(true); render(); toast(msg);
    },
    removeInvitee: function () { var msg = t('people.removed'); set({ removed: true }); closeSheet(true); render(); toast(msg); },
    added: function () { closeSheet(); toast(t('dianeLibrary.addSheet.done'), t('sample.nothingSaved')); },

    sheet: function (el) { openSheet(el.getAttribute('data-arg')); },
    closeSheet: function () { closeSheet(); },
    talk: function () { openSheet(state.submitted ? 'talkAfter' : 'talkBefore'); },
    callMe: function (el) {
      var which = el.getAttribute('data-arg');
      closeSheet();
      toast(t('contact.callSheet.done' + (which === 'before' ? 'Before' : 'After')), t('sample.nothingSent'));
    },
    sendEmail: function (el) {
      var which = el.getAttribute('data-arg');
      if (which === 'before' && blank(state.claimantEmail)) { var e = $('f-claimantEmail'); if (e) e.focus(); return; }
      if (blank(draft.write)) { var i = $('f-draft-write'); if (i) i.focus(); return; }
      draft.write = ''; closeSheet(); toast(t('contact.emailSheet.done' + (which === 'before' ? 'Before' : 'After')), t('sample.nothingSent'));
    },

    unknown: function () {
      set({ situation: 'notfound', ownerContact: '' });
      render();
      var n = $('unknown-note'); if (n) n.hidden = false;
    },
    herNext: function () {
      if (!need('ownerFull', !blank(state.ownerFull), 'reportHer.errorName')) { render({ focusError: true }); return; }
      if (blank(state.ownerContact)) set({ situation: 'notfound' });
      else if (state.situation === 'notfound') set({ situation: 'unnamed' });
      navigate(stepNav('her').next);
    },
    youNext: function () {
      var ok = need('claimantName', !blank(state.claimantName), 'reportYou.errorName');
      if (blank(state.claimantEmail) && blank(state.claimantPhone)) { errors.contact = t('reportYou.errorContact'); errors.claimantEmail = ' '; errors.claimantPhone = ' '; ok = false; }
      if (ok) navigate(stepNav('you').next); else render({ focusError: true });
    },
    addCertificate: function () { delete errors.certificate; set({ certificateAdded: true }); render(); },
    proofNext: function () {
      var ok = true;
      if (state.proof === 'funeral') {
        ok = need('funeralHome', !blank(state.funeralHome), 'reportProof.errorFuneral') & need('permission', !!state.permission, 'reportProof.errorPermission');
      } else if (state.proof === 'certificate') {
        ok = need('certificate', !!state.certificateAdded, 'reportProof.errorCertificate');
      }
      if (ok) navigate(stepNav('proof').next); else render({ focusError: true });
    },
    passId: function () { set({ idPassed: true }); navigate('#/report/id'); },
    submitReport: function () { set({ submitted: true, time: 0 }); navigate('#/status'); },

    timeBack: function () { set({ time: Math.max(0, state.time - 1) }); render(); },
    timeForward: function () {
      var nt = Math.min(3, state.time + 1);
      var patch = { time: nt };
      if (state.situation === 'unnamed' && state.time === 1 && !state.familySent) return;
      set(patch); render();
    },

    removeFamily: function (el) { var fam = state.family.slice(); fam.splice(+el.getAttribute('data-arg'), 1); set({ family: fam }); render(); },
    openAddFamily: function () { draft.addOpen = true; render(); var i = $('f-draft-fname'); if (i) i.focus(); },
    addFamily: function () {
      if (blank(draft.fname)) { errors['draft.fname'] = t('invite.errorName'); render({ focusError: true }); return; }
      var fam = (state.family || []).concat([{ name: draft.fname.trim(), relation: (draft.frel || '').trim(), contact: (draft.fcontact || '').trim() }]);
      draft = {};
      set({ family: fam }); render();
    },
    familyNext: function () {
      if (!need('familyComplete', !!state.familyComplete, 'familyList.errorComplete')) { render({ focusError: true }); return; }
      if (state.family.length) navigate('#/family/preview');
      else { set({ familySent: true }); navigate('#/status'); }
    },
    sendFamily: function () { set({ familySent: true }); navigate('#/status'); },

    stopClaim: function () { navigate('#/alive/stopped'); },
    toPaused: function () { set({ situation: 'paused', submitted: true }); navigate('#/status'); }
  };

  function navigate(hash) {
    if (here() === hash) { lastPath = null; render(); }
    else location.hash = toHash(hash);
  }

  /* ───────────────────────── Wiring ───────────────────────── */

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-go], [data-act]');
    if (!el) return;
    if (el.hasAttribute('data-go')) { e.preventDefault(); closeSheet(true); navigate(el.getAttribute('data-go')); return; }
    var name = el.getAttribute('data-act');
    if (A[name]) { e.preventDefault(); A[name](el); }
  });
  document.addEventListener('input', onField);
  document.addEventListener('change', onField);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!$('overlay').hidden) closeSheet(); else closeMenu(); }
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'radio') {
      var foot = document.querySelector('#overlay:not([hidden]) .sheet .btn-primary') || $('screen').querySelector('.footer .btn-primary');
      if (foot && !e.target.closest('.add-form, .label-form')) { e.preventDefault(); foot.click(); }
    }
    // Keep focus inside an open sheet or menu.
    if (e.key === 'Tab') {
      var box = !$('overlay').hidden ? $('overlay').querySelector('.sheet') : (!$('menu').hidden ? $('menu').querySelector('.menu') : null);
      if (!box) return;
      var els = box.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('hashchange', function () { closeMenu(true); render(); });
  window.addEventListener('resize', function () { /* layout is CSS-only */ });

  // The note links straight to a screen: ?screen=statusT0
  function openFromLink() {
    var q = /[?&]screen=(\w+)/.exec(location.search), p = q && PRESETS[q[1]];
    if (!p) return;
    set(typeof p[1] === 'function' ? p[1]() : p[1]);
    history.replaceState(null, '', location.pathname + (C14.on ? '' : '?version=before') + toHash(p[0]));
  }

  renderTopbar();
  openFromLink();
  render();
})();
