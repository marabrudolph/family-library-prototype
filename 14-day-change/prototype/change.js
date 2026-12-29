/*
  change.js — the 14-day change, all of it, in one place.

  The rule from the call: ownership waits 14 days, viewing and downloading wait
  too for anyone who didn't already have access, and the member is emailed first,
  at the address on her account.

  rules.js and words.js are exact copies of the prototype as sent. This file changes
  them when the switch says "After" and leaves them alone when it says "Before".
  app.js asks CHANGE.on wherever a screen behaves differently.

  Source: DECISIONS.md, "After the call: the 14-day change".
*/
(function () {
  'use strict';

  var R = window.RULES;
  var AFTER = window.WORDS;
  var BEFORE = JSON.parse(JSON.stringify(AFTER));
  var on = !/[?&]version=before(&|$)/.test(location.search);

  /* ── The rules ─────────────────────────────────────────────────────── */

  var NEW = {
    waitDays: 14,    // from the email to the member, for everyone
    familyDays: 7    // the family always has at least this long to speak up
  };

  /* ── The words ─────────────────────────────────────────────────────── */

  var WORDS = {
    'reportYou.serviceSub': "If you need photos or videos for it, tell us the date and we'll do what we can to help.",
    'reportYou.serviceYes': "Yes",
    'reportYou.serviceDate': "Date, if you know it",
    'reportReview.values.serviceNoDate': "Yes, date not set yet",

    'reportReview.notice': "A short notice also goes to the email address on {owner}'s account, as it does for every report, in case one is made by mistake. You can ignore it.",

    'status.unnamed.t0.lead': "{owner}'s library is safe. Once everything is confirmed, it opens to you on {dOwnLong}.",
    'status.unnamed.t0.leadLater': "{owner}'s library is safe. Here's what happens next.",
    'status.unnamed.t0.steps.1.body': "If they're slow, {person} calls them.",
    'status.unnamed.t0.steps.2.body': "No legacy contact was chosen, so the family has time to raise a concern. You see our note first.",
    'status.unnamed.t0.steps.3.title': "The library opens and becomes yours",
    'status.unnamed.t0.steps.3.body': "You can view and download everything. If the date moves, {person} tells you that day.",
    'status.unnamed.t0.steps.3.whenLater': "Once that's confirmed · {dOwn} at the earliest",

    'status.unnamed.why.title': "Why there's a wait",
    'status.unnamed.why.body': "For legal reasons, every family waits {waitDays} days before we can open a library or transfer it. It protects {owner}'s memories in case a report is ever made by mistake.",

    'status.unnamed.service.title': "About your service",
    'status.unnamed.service.body': "{person} has been informed a service is coming up{serviceWhen}. If there are photos or videos you're hoping to have, tell {person} and you'll work out together what's possible.",
    'status.unnamed.service.button': "Talk to {person}",

    'status.unnamed.t1.title': "All the checks have passed, {claimant}.",
    'status.unnamed.t1.lead': "On {dOwnLong}, {owner}'s library opens to you and ownership transfers. If you need anything before then, {person} is here.",
    'status.unnamed.t2.lead': "Nobody raised a concern, so ownership transferred today. You can now view and download everything.",
    'status.unnamed.t2.leadNobody': "Ownership transferred to you today, as planned. You can now view and download everything.",

    'status.review.body.2': "You can view the library once {owner}'s close family says yes, on {dOwn} at the earliest. {person} asks them for you. This protects {owner}'s library.",
    'status.paused.body.1': "The dates we gave you are on hold for now.",

    'familyPreview.message.body.1': "{claimantFull} has asked to view it and take it over.{saysRelation}",

    'lindaNotice.subject': "A request to take over your Legacybox library",
    'lindaNotice.body': "{owner}, we received a request to take over your Legacybox library. If you didn't expect this, tap below and we'll stop it right away. Nothing in your library has changed. We won't open it to the person who asked before {dOwnLong}, so please tell us by then.",

    'sample.channel': "Email to {ownerEmail}, the address on Linda's account. As in the original plan, Linda hears before anyone else.",
    'sample.noticeFollowUp': "If Linda doesn't respond, the same message goes to her phone the next day, and to both the day before anything changes. That's {messagesAtMost} times at most. Nobody phones her.",
    'sample.time.t2': "{dOwnLong}: day {waitDays}, ownership transfers",
    'sample.screens.statusT1': "All the checks have passed",
    'sample.screens.statusT2': "Day {waitDays}: the library opens and transfers",

    'sample.notes.reportYou': "The service is optional, and he picks the date. A date inside the {waitDays} days sends him to Renee on the next screen.",
    'sample.notes.statusT0': "One date to remember. The {waitDays} days start with the email to Linda, and every check runs inside them.",
    'sample.notes.statusT1': "Before the change, viewing opened here. Now he hears that the checks passed, the date, and who to reach until then.",
    'sample.notes.statusT2': "Viewing, downloading and ownership now arrive together. A transfer can still be undone for {undoDays} days.",
    'sample.notes.statusNamed': "A legacy contact was already invited, so he can view and download the whole time. Only ownership waits {waitDays} days. No ID, and nobody else is asked.",
    'sample.notes.statusPaused': "One tap paused the request. Daniel isn't told who answered.",
    'sample.notes.lindaNotice': "Linda was always told first. What changes: the first message is always an email, even if Linda chose texts, and there are {waitDays} days to answer it."
  };

  // The help article on a death: these answers are matched by their question.
  var HELP = {
    "When can I view the photos and videos?":
      "If you were already invited, nothing changes. If not, {waitDays} days after you tell us, once the checks are done. The wait is for legal reasons, and it's the same for every family.",
    "When does ownership transfer to me?":
      "{waitDays} days after you tell us, once the checks are done. If you aren't the legacy contact, we tell the close family first, so they have time to raise a concern.",
    "What if the family doesn't agree?":
      "We don't choose between relatives. The library stays protected and free while the family settles it. Close relatives who've passed the checks can still view and download after the {waitDays} days."
  };
  var HELP_NEW = {
    after: "When can I view the photos and videos?",
    q: "What if I need photos for a service?",
    a: "Tell us the date on the form, or email or call us. Someone on our team will talk through what's possible."
  };

  // Screens to mark in the "All screens" menu, and why each one changed is in the side note.
  var SCREENS = ['reportYou', 'reportReview', 'statusT0', 'statusT1', 'familyPreview', 'statusT2', 'statusNamed', 'statusPaused', 'lindaNotice', 'helpDeath'];

  /* ── Applying it. Nothing below needs editing to change a rule. ─────── */

  function put(obj, path, value) {
    var keys = path.split('.'), last = keys.pop();
    keys.forEach(function (k) { if (obj[k] === undefined) obj[k] = {}; obj = obj[k]; });
    obj[last] = value;
  }

  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY = 24 * 60 * 60 * 1000;
  function addDays(d, n) { return new Date(d.getTime() + n * DAY); }
  function toBusinessDay(d) { while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d = addDays(d, 1); return d; }
  function later(a, b) { return a.getTime() > b.getTime() ? a : b; }

  // "Tue, Feb 23", written the way rules.js writes dates.
  function short(d) { return d.toUTCString().replace(/^(\w+), 0?(\d+) (\w+) .*/, '$1, $3 $2'); }

  var oldDates = R.claimDates, oldContext = R.context, oldWait = R.takeover.waitDays;

  // Day 14 from the report. For someone who isn't the legacy contact, never less than 7 days after we write to the family.
  function newDates(named) {
    var d = oldDates(named), t = R.takeover;
    var own = addDays(d.reported, NEW.waitDays);
    if (!named) own = later(own, addDays(d.familyWritten, NEW.familyDays));
    own = toBusinessDay(own);
    d.own = own;
    d.undoUntil = addDays(own, t.undoDays);
    d.owedFrom = later(addDays(own, t.nothingOwedDays), new Date(t.paidThrough + 'T00:00:00Z'));
    d.care = toBusinessDay(addDays(own, t.careEmailDays));
    return d;
  }
  function newContext(state) {
    var c = oldContext(state), named = !!state && state.situation === 'named';
    var d = R.claimDates(named);
    c.familyDays = NEW.familyDays;
    c.ownerEmail = R.people.owner.email;
    c.inTime = '';
    // The service date is the one he picked, not a sample. It can be left empty.
    var iso = state && state.serviceDate, day = iso ? new Date(iso + 'T00:00:00Z') : null;
    if (day && isNaN(day.getTime())) day = null;
    var coming = !!state && state.service !== false;
    c.dService = day ? short(day) : '';
    c.serviceWhen = day ? ' on ' + DAYS[day.getUTCDay()] + ', ' + short(day).split(', ')[1] : '';
    // Before day 14, or no date yet: his next screen points him to his person at support.
    c.serviceSoon = coming && (!day || (day >= d.reported && day <= d.own));
    // The last email mentions the service only if it has happened, and he had the library for it.
    c.serviceInTime = coming && !!day && day < d.care && (named || day >= d.own);
    return c;
  }

  function use(after) {
    window.WORDS = after ? AFTER : BEFORE;
    R.takeover.waitDays = after ? NEW.waitDays : oldWait;
    R.claimDates = after ? newDates : oldDates;
    R.context = after ? newContext : oldContext;
  }

  if (on) {
    Object.keys(WORDS).forEach(function (p) { put(AFTER, p, WORDS[p]); });
    var secs = AFTER.help.articles.filter(function (a) { return a.id === 'death'; })[0].sections;
    secs.forEach(function (s) { if (HELP[s.q]) s.a = HELP[s.q]; });
    var at = secs.map(function (s) { return s.q; }).indexOf(HELP_NEW.after) + 1;
    secs.splice(at, 0, { q: HELP_NEW.q, a: HELP_NEW.a });
  }
  use(on);

  /* ── Highlighting. Only the words that differ from the version as sent. ── */

  // BEFORE with a gap where the new help question sits, so the other answers line up.
  var TWIN = JSON.parse(JSON.stringify(BEFORE));
  if (on) TWIN.help.articles.filter(function (a) { return a.id === 'death'; })[0].sections.splice(at, 0, {});

  function clean(s) { return s.replace(/\s+/g, ' ').trim(); }
  function lines(node, ctx, path, out) {
    if (typeof node === 'string') out[path] = clean(R.fill(node, ctx));
    else if (node && typeof node === 'object') Object.keys(node).forEach(function (k) { lines(node[k], ctx, path + '.' + k, out); });
    return out;
  }

  // Splits a line into runs of [text, isNew], comparing word by word. A line that is mostly new is marked whole.
  function compare(was, now) {
    if (!was) return [[now, true]];
    var a = was.split(' '), b = now.split(' '), i, j, L = [];
    for (i = a.length; i >= 0; i--) {
      L[i] = [];
      for (j = b.length; j >= 0; j--) L[i][j] = i === a.length || j === b.length ? 0 : (a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]));
    }
    if (L[0][0] < b.length * 0.3) return [[now, true]];
    var runs = [];
    var add = function (word, isNew) {
      var last = runs[runs.length - 1];
      if (last && last[1] === isNew) last[0] += ' ' + word; else runs.push([word, isNew]);
    };
    for (i = 0, j = 0; j < b.length;) {
      if (i < a.length && a[i] === b[j]) { add(b[j], false); i++; j++; }
      else if (i < a.length && L[i + 1][j] >= L[i][j + 1]) i++;
      else { add(b[j], true); j++; }
    }
    // One or two matching words between two changed parts are chance, so they are marked too.
    return runs.reduce(function (out, r, k) {
      var isNew = r[1] || (k > 0 && k < runs.length - 1 && r[0].split(' ').length < 3), last = out[out.length - 1];
      if (last && last[1] === isNew) last[0] += ' ' + r[0]; else out.push([r[0], isNew]);
      return out;
    }, []);
  }

  function mark(root, state) {
    if (!on) return;
    var pairs = {}, same = {};
    [{}].concat((state.family || []).map(function (p) { return { relative: p.name }; })).forEach(function (extra) {
      use(false); var a = R.context(state); a.relative = extra.relative; var was = lines(TWIN, a, '', {});
      use(true); var b = R.context(state); b.relative = extra.relative; var now = lines(AFTER, b, '', {});
      Object.keys(was).forEach(function (p) { same[was[p]] = true; });
      Object.keys(now).forEach(function (p) { if (now[p] !== was[p]) pairs[now[p]] = was[p] || ''; });
    });
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hits = [], n;
    while ((n = walker.nextNode())) {
      var text = clean(n.nodeValue);
      if (text && pairs[text] !== undefined && !same[text]) hits.push([n, compare(pairs[text], text)]);
    }
    hits.forEach(function (h) {
      var frag = document.createDocumentFragment();
      h[1].forEach(function (run, i) {
        if (i) frag.appendChild(document.createTextNode(' '));
        var t = document.createTextNode(run[0]);
        if (run[1]) { var m = document.createElement('mark'); m.className = 'changed'; m.appendChild(t); t = m; }
        frag.appendChild(t);
      });
      h[0].parentNode.replaceChild(frag, h[0]);
    });
  }

  /* ── The Before / After switch ─────────────────────────────────────── */

  function strip() {
    var el = document.getElementById('change-strip');
    var link = function (label, version, here) {
      return '<a href="?version=' + version + '" data-version="' + version + '"' + (here ? ' aria-current="true"' : '') + '>' + label + '</a>';
    };
    el.innerHTML = '<span class="cs-title">The 14-day change</span>' +
      '<span class="cs-switch" role="group" aria-label="Version">' + link('Before', 'before', !on) + link('After', 'after', on) + '</span>' +
      '<span class="cs-key">' + (on ? '<mark class="changed">Highlighted</mark> words are new or different' : 'The prototype as first sent') + '</span>' +
      '<a class="cs-note" href="../index.html">Read the note</a>';
    // Switching keeps the same screen, so the two versions can be compared line by line.
    el.addEventListener('click', function (e) {
      var a = e.target.closest('[data-version]');
      if (!a) return;
      e.preventDefault();
      location.href = location.pathname + '?version=' + a.getAttribute('data-version') + location.hash;
    });
  }
  strip();

  window.CHANGE = { on: on, screens: on ? SCREENS : [], mark: mark };
})();
