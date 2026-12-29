/*
  rules.js — every rule and number the prototype uses, in one place.

  Source: DECISIONS.md. Change a rule there first, then here.
  The screens never hold a number or a date of their own: they ask this file.
  To see a change, edit a value below, save, and refresh the browser.

  (A) marks a number that is our assumption, not the exercise's.
*/

window.RULES = {

  // ── The exercise's own figures ─────────────────────────────────────────
  library: { tapes: 14, photos: 300 },
  plans: { monthly: 10, yearly: 96 },

  // ── Sample people. All made up. ────────────────────────────────────────
  people: {
    owner:    { first: 'Linda',  full: 'Linda Hayes',  phone: '(423) 555-0118', email: 'linda.hayes@example.com', noticeChannel: 'text' },
    invitee:  { first: 'Diane',  contact: 'diane@example.com', relation: 'her sister' },
    // Linda's brother. She adds him from her contacts on the invite screen.
    invitee2: { first: 'Mark',   contact: 'mark@example.com',  relation: 'brother' },
    // Sample contacts for "Add from contacts". In the app this is the phone's own contact picker.
    contacts: [
      { name: 'Diane', contact: 'diane@example.com' },
      { name: 'Mark',  contact: 'mark@example.com' },
      { name: 'Carol', contact: '(423) 555-0127' },
      { name: 'Tom',   contact: 'tom@example.com' }
    ],
    claimant: { first: 'Daniel', full: 'Daniel Hayes', phone: '(423) 555-0164', email: 'daniel.hayes@example.com', relation: 'mother' },
    support:  { first: 'Renee',  phone: '1-800-555-0142', hours: 'Mon to Fri, 9 am to 6 pm Eastern',
                email: 'support@example.com', personEmail: 'renee@example.com' },
    funeralHome: { name: 'Maple Grove Funeral Home', town: 'Chattanooga, TN' }
  },

  // ── Rule 1: the roles invited family can have ──────────────────────────
  // View only, Editor, Admin. Each includes the one before. Only the owner makes an Admin.
  levels: [
    { id: 'view',  can: { view: true, download: true, add: false, invite: false } },
    { id: 'edit',  can: { view: true, download: true, add: true,  invite: false }, preselected: true },
    { id: 'admin', can: { view: true, download: true, add: true,  invite: true  } }
  ],

  // ── Rule 2: how an invitation works ────────────────────────────────────
  invitation: {
    codeDigits: 6,        // sent to the same address, so a forwarded link doesn't work
    expiresDays: 30,
    reminderAfterDays: 7,
    minimumAge: 13        // (A)
  },

  // ── Rules 5, 8, 9, 12: when a member has died ──────────────────────────
  takeover: {
    reportedOn: '2027-02-18',      // sample day he tells us: a Thursday, 9:40 pm
    serviceOn: '2027-02-23',       // sample: the service he tells us about
    confirmBusinessDays: 1,        // (A) we aim to confirm by the next business day
    funeralHomeAnswerHours: 4,     // (A) business hours before a person calls
    waitDays: 7,                   // days before the library changes hands
    undoDays: 90,                  // after a handover: nothing deleted, nobody removed
    nothingOwedDays: 90,           // nobody is asked for money before this
    careEmailDays: 7,              // the email from his person at support
    certificateDeletedDays: 90,    // a certificate photo is deleted this long after handover
    pausedReplyBusinessDays: 1,    // when a claim pauses, his person writes by then
    paidThrough: '2027-02-28',     // sample: Linda's last paid month
    closeFamily: ['mother', 'father', 'wife', 'husband', 'daughter', 'son', 'sister', 'brother'] // (A) these go through without a person
  },

  // ── Rule 9: her chance to stop it ──────────────────────────────────────
  notice: { messagesAtMost: 3 },

  // ── Rules 13 and 15: when a payment fails ──────────────────────────────
  payment: { fullAccessDays: 30, warnFamilyDaysBefore: 7, safekeepingDays: 365 },

  // Sample day Linda sends her invitation (path one).
  invitedOn: '2027-02-11'
};


/* ── Dates. Nothing below needs editing to change a rule. ─────────────── */

(function () {
  var R = window.RULES;
  var DAY = 24 * 60 * 60 * 1000;
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function parse(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function addDays(d, n) { return new Date(d.getTime() + n * DAY); }
  function isWeekend(d) { var w = d.getUTCDay(); return w === 0 || w === 6; }
  // A date that lands on a weekend moves to the next business day (rule 8).
  function toBusinessDay(d) { while (isWeekend(d)) d = addDays(d, 1); return d; }
  function addBusinessDays(d, n) { while (n > 0) { d = addDays(d, 1); if (!isWeekend(d)) n--; } return d; }
  function later(a, b) { return a.getTime() > b.getTime() ? a : b; }

  // "Fri, Feb 26"
  function short(d) { return DAYS[d.getUTCDay()].slice(0, 3) + ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate(); }
  // "Friday, Feb 26"
  function long(d) { return DAYS[d.getUTCDay()] + ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate(); }
  function weekday(d) { return DAYS[d.getUTCDay()]; }

  /*
    The dates of a claim.
    named = true  : Linda had named him. The library is his on day 7 from the report (rule 8).
    named = false : nobody was named. It is his 7 days after we write to the close family,
                    which happens the day the death is confirmed.
  */
  R.claimDates = function (named) {
    var t = R.takeover;
    var reported = parse(t.reportedOn);
    var confirmed = addBusinessDays(reported, t.confirmBusinessDays);
    var familyWritten = confirmed;
    var own = toBusinessDay(addDays(named ? reported : familyWritten, t.waitDays));
    var undoUntil = addDays(own, t.undoDays);
    var owedFrom = later(addDays(own, t.nothingOwedDays), parse(t.paidThrough));
    var care = toBusinessDay(addDays(own, t.careEmailDays));
    var pausedReply = addBusinessDays(confirmed, t.pausedReplyBusinessDays);
    return {
      reported: reported, confirmed: confirmed, familyWritten: familyWritten, own: own,
      undoUntil: undoUntil, owedFrom: owedFrom, care: care, pausedReply: pausedReply,
      service: parse(t.serviceOn)
    };
  };

  /*
    Everything the words can mention, ready to drop into a sentence.
    A line in words.js that says {dOwn} shows whatever this returns for dOwn.
    "state" is what the person using the prototype has typed or chosen so far.
  */
  R.context = function (state) {
    state = state || {};
    var P = R.people, t = R.takeover;
    var named = state.situation === 'named';
    var d = R.claimDates(named);
    var invited = parse(R.invitedOn);
    var ownerFull = state.ownerFull || P.owner.full;
    var relation = state.relation || P.claimant.relation;
    var closeFamily = t.closeFamily.indexOf(relation) !== -1;
    var W = window.WORDS || { levels: {}, phrases: {} };
    var levelId = R.level(state.level) ? state.level : R.preselectedLevel();
    var levelWords = W.levels[levelId] || { name: '', short: '', does: '' };
    var funeralHome = state.funeralHome || P.funeralHome.name;
    var confirmer = state.proof === 'certificate' ? W.phrases.confirmerCertificate : funeralHome;
    var inTime = state.service !== false && d.confirmed.getTime() < d.service.getTime();

    return {
      // the role Linda picked for Diane
      level: levelId,
      levelName: levelWords.name,                                 // "Editor"
      levelShort: levelWords.short,                               // "view, download and add photos and videos"
      levelDoes: levelWords.does,                                 // "Also add photos and videos."

      // who confirms the death, as it reads inside and at the start of a sentence
      confirmer: confirmer,
      Confirmer: confirmer.charAt(0).toUpperCase() + confirmer.slice(1),
      inTime: inTime ? R.fill(W.phrases.inTime, { serviceDay: weekday(d.service) }) : '',
      saysRelation: (closeFamily || relation === 'partner') && W.phrases.saysRelation ? R.fill(W.phrases.saysRelation, { owner: ownerFull.split(' ')[0], claimant: (state.claimantName || P.claimant.full).split(' ')[0], relation: relation }) : '',
      ownerLast: ownerFull.split(' ').slice(-1)[0],

      // the library
      tapes: R.library.tapes,
      photos: R.library.photos,
      all: R.library.tapes + R.library.photos,
      monthly: '$' + R.plans.monthly,
      yearly: '$' + R.plans.yearly,

      // people
      owner: ownerFull.split(' ')[0],
      ownerFull: ownerFull,
      ownerContact: state.ownerContact || P.owner.phone,
      invitee: state.inviteeName || P.invitee.first,
      inviteeContact: state.inviteeContact || P.invitee.contact,
      claimant: (state.claimantName || P.claimant.full).split(' ')[0],
      claimantFull: state.claimantName || P.claimant.full,
      claimantEmail: state.claimantEmail || P.claimant.email,
      claimantPhone: state.claimantPhone || P.claimant.phone,
      relation: relation,                                        // "mother"
      lovedOne: closeFamily ? 'your ' + relation : ownerFull.split(' ')[0],   // "your mother", or "Linda"
      closeFamily: closeFamily,
      person: P.support.first,
      supportPhone: P.support.phone,
      supportHours: P.support.hours,
      supportEmail: P.support.email,
      personEmail: P.support.personEmail,
      funeralHome: funeralHome,
      funeralTown: state.funeralTown || P.funeralHome.town,

      // invitations
      codeDigits: R.invitation.codeDigits,
      inviteDays: R.invitation.expiresDays,
      reminderDays: R.invitation.reminderAfterDays,
      minimumAge: R.invitation.minimumAge,
      dInviteEnds: short(addDays(invited, R.invitation.expiresDays)),

      // a claim
      waitDays: t.waitDays,
      undoDays: t.undoDays,
      owedDays: t.nothingOwedDays,
      certificateDays: t.certificateDeletedDays,
      messagesAtMost: R.notice.messagesAtMost,
      dToday: short(d.reported),
      dTodayLong: long(d.reported),
      dConfirm: short(d.confirmed),
      dConfirmLong: long(d.confirmed),
      dOwn: short(d.own),
      dOwnLong: long(d.own),
      dUndo: short(d.undoUntil),
      dOwed: short(d.owedFrom),
      dCare: short(d.care),
      dCareLong: long(d.care),
      dPausedReply: long(d.pausedReply),
      dService: short(d.service),
      serviceDay: weekday(d.service),
      serviceInTime: inTime,

      // payments
      fullAccessDays: R.payment.fullAccessDays,
      warnDays: R.payment.warnFamilyDaysBefore
    };
  };

  // Replace {name} in a line of words with its value. Unknown names are left visible on purpose.
  R.fill = function (text, ctx) {
    return String(text).replace(/\{(\w+)\}/g, function (whole, key) {
      return ctx[key] !== undefined ? ctx[key] : whole;
    });
  };

  R.level = function (id) { return R.levels.filter(function (l) { return l.id === id; })[0]; };
  R.preselectedLevel = function () { return R.levels.filter(function (l) { return l.preselected; })[0].id; };
})();
