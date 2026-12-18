/*
  words.js — every word a person reads, in one place.

  To change a line: edit it here, save, refresh the browser.
  Anything in {curly brackets} is filled in from rules.js, so dates, names and
  numbers are never typed into a sentence by hand. {dOwn}, for example, is the
  day ownership transfers. The full list is in RULES.context in rules.js.

  The names on every screen follow DECISIONS.md, "Words families and the panel see":
  Owner, View only, Editor, Admin, legacy contact, view, grace period,
  download-only, archived, report a death, transfer of ownership.

  How these are written (CLAUDE.md, "Words for families"):
  read each line as the son, the week his mother died. Then read it as the
  mother, alive, finding out that someone has asked to take over her library.
*/

window.WORDS = {

  /* ───────────────────────── Small phrases reused in sentences ───────── */
  phrases: {
    confirmerCertificate: "the funeral home on the certificate",
    inTime: ", in time for the service on {serviceDay}",
    // In the note to the family: who is asking, in the words he gave us. Left out when he chose "someone else".
    saysRelation: " {owner} was {claimant}'s {relation}."
  },

  common: {
    back: "Back",
    close: "Close",
    done: "Done",
    now: "Now",
    optional: "optional",
    step: "Step {n} of {of}"
  },

  /* ───────────────────────── The three roles (rule 1) ───────────────── */
  levels: {
    view:  { name: "View only", short: "view and download everything",             does: "View and download." },
    edit:  { name: "Editor",    short: "view, download and add photos and videos", does: "Also add photos and videos." },
    admin: { name: "Admin",     short: "view, download, add, and invite family",   does: "Also invite and remove people." }
  },

  // What Diane is told she can do, on the invitation.
  abilities: {
    view:     "View every tape and photo",
    download: "Download anything to keep",
    add:      "Add photos and videos",
    invite:   "Invite and remove family"
  },

  // Status pills beside a person's name.
  pills: {
    owner: "Owner",
    invited: "Invited",
    joined: "Joined",
    legacy: "Legacy contact (asked)",
    you: "You"
  },

  /* ═════════════════════════ PATH ONE: Linda invites family ═════════════ */

  lindaHome: {
    title: "Memories",
    safe: "Your memories are safe",
    chips: { all: "All", videos: "Videos", photos: "Photos" },
    card: {
      title: "Only you can open this library",
      body: "Invite family to view, download and add memories. Free for family.",
      button: "Invite family"
    },
    people: "People"
  },

  invite: {
    title: "Invite family",
    nav: "Invite",
    sees: "They'll see all {tapes} tapes and {photos} photos.",
    name: "Name",
    contact: "Email or mobile number",
    role: "Role",
    removeRow: "Remove {name}",
    removeRowBlank: "Remove this person",
    add: "Add person",
    fromContacts: "From contacts",
    rolesLink: "What can each role do?",
    small: "Free for family. Remove anyone any time; what they downloaded stays with them.",
    button: "Send invite",
    buttonMany: "Send {count} invites",
    errorName: "Add a name.",
    errorContact: "Add an email or mobile number.",
    errorNone: "Add at least one person."
  },

  contactsSheet: {
    title: "Add from contacts",
    sample: "Sample contacts. In the app, this opens the contacts on your phone.",
    empty: "Everyone here is already added."
  },

  rolesSheet: {
    title: "What each role can do",
    onlyYou: "Only you, the owner, can delete memories, choose a legacy contact and see billing."
  },

  inviteSent: {
    title: "Invite sent",
    titleMany: "Invites sent",
    body: "We'll tell you when each person joins. Invites last {inviteDays} days.",
    button: "Done"
  },

  // The email or text Diane receives.
  dianeMessage: {
    from: "Legacybox",
    subject: "{ownerFull} invited you to the family library",
    body: [
      "Hi {invitee}, {ownerFull} invited you to the family's photos and videos on Legacybox.",
      "You can {levelShort}. It's free.",
      "This invite is only for you. It expires {dInviteEnds}."
    ],
    button: "View invite"
  },

  dianeInvite: {
    title: "{ownerFull} invited you to the family library",
    role: "Your role: {levelName}",
    free: "Free. No card needed.",
    button: "Accept",
    decline: "Decline"
  },

  dianeDeclined: {
    title: "You declined",
    body: "Nothing from the library was shared with you.",
    button: "Back to the invite"
  },

  dianeCode: {
    nav: "Confirm",
    title: "Enter your code",
    sub: "We sent a {codeDigits}-digit code to {inviteeContact}.",
    label: "{codeDigits}-digit code",
    resend: "Send a new code",
    resent: "New code sent to {inviteeContact}.",
    error: "The code has {codeDigits} digits. Check and try again.",
    button: "Join"
  },

  dianeLibrary: {
    title: "The {ownerLast} family",
    sharedBy: "Shared by {ownerFull}",
    welcome: "You're in, {invitee}. We've told {owner}.",
    add: "Add",
    invite: "Invite",
    addSheet: {
      title: "Add to the library",
      photo: "Add photos or videos",
      label: "Add a name or a date",
      done: "Added. The family can see it now.",
      note: "You can remove what you added. Only {owner} can delete the rest."
    },
    inviteSheet: {
      title: "Invite family",
      body: "As an Admin you can invite family as View only or Editor. {owner} sees everyone you invite.",
      close: "Close"
    }
  },

  memory: {
    download: "Download",
    downloaded: "Saved. It's yours to keep.",
    addLabel: "Add a name or a date",
    labelPlaceholder: "For example: Aunt Ruth, summer 1988",
    labelSave: "Save",
    labelSaved: "Saved. The family can see it.",
    back: "Library"
  },

  // Sample memories. Titles only; the pictures are plain coloured tiles.
  memories: [
    { kind: "tape",  title: "Christmas morning, 1987",      detail: "Tape 3 of {tapes} · 1 hr 42 min" },
    { kind: "photo", title: "Linda and Diane, 1962",        detail: "Photo · both sides scanned" },
    { kind: "tape",  title: "Lake week, summer 1991",       detail: "Tape 7 of {tapes} · 58 min" },
    { kind: "photo", title: "The house on Maple Street",    detail: "Photo" },
    { kind: "tape",  title: "Mom and Dad's 40th, 1989",     detail: "Tape 5 of {tapes} · 1 hr 10 min" },
    { kind: "photo", title: "First day of school, 1978",    detail: "Photo" }
  ],

  // What Linda is told when Diane joins.
  lindaJoined: {
    notice: "{invitee} joined as {levelName}.",
    seePeople: "See people",
    remove: "Remove {invitee}"
  },

  people: {
    title: "People",
    you: "You",
    invitedByYou: "Invited by you",
    manage: "Manage {invitee}",
    inviteAnother: "Invite family",
    empty: "Nobody else can open your library yet.",
    roleTitle: "{invitee}'s role",
    remove: "Remove {invitee}",
    removeSheet: {
      title: "Remove {invitee}?",
      body: "Access ends now. Anything {invitee} downloaded stays with {invitee}.",
      confirm: "Remove",
      cancel: "Cancel"
    },
    removed: "{invitee} was removed.",
    pendingLabel: "Invite for {name}",
    pendingTitle: "{name}'s invite",
    pendingBody: "Sent to {contact}. Not accepted yet.",
    cancelInvite: "Cancel invite",
    inviteCancelled: "{name}'s invite was cancelled.",
    levelChanged: "{invitee}'s role is now {levelName}."
  },

  // Rule 4: we ask right after her first relative joins. Never at checkout.
  naming: {
    card: {
      title: "Choose a legacy contact",
      body: "The person who takes over your library if you can't. Nothing changes for them today.",
      button: "Choose {invitee}",
      later: "Not now"
    },
    confirm: {
      nav: "Legacy contact",
      title: "Make {invitee} your legacy contact?",
      body: [
        "{invitee} is asked to accept.",
        "Nothing changes for {invitee} today.",
        "You can change this any time. We confirm every change with you."
      ],
      button: "Ask {invitee}",
      cancel: "Not now"
    },
    sent: {
      title: "We've asked {invitee}",
      body: "We'll tell you when {invitee} answers.",
      button: "Done"
    },
    later: "You can choose a legacy contact any time in People."
  },

  /* ═════════════════════════ PATH TWO: Daniel reports a death ═══════════ */

  reportStart: {
    title: "Report the loss of a loved one",
    body: [
      "We'll take care of their library from here. Nothing can be deleted, and nothing more is charged.",
      "This takes about 5 minutes, and you don't need any documents to start."
    ],
    button: "Start",
    talk: "Talk to someone instead",
    alive: "The member is alive but can't manage the library",
    // Shown first when Linda had made him her legacy contact.
    signedIn: "You're signed in as {claimantFull}, so we know which library this is."
  },

  aliveHelp: {
    nav: "Help",
    title: "When a member can't manage their library",
    body: [
      "Our support team does this with you. It isn't done through a form.",
      "If the member wants to hand the library over, we speak to the member first.",
      "If the member can't manage it, we ask for power of attorney or guardianship papers, and the member gets 30 days' notice."
    ],
    button: "Talk to someone",
    back: "Back"
  },

  reportHer: {
    nav: "Report a loss",
    title: "Whose library is it?",
    sub: "Their name, plus the mobile number or email they used with us.",
    name: "Their full name",
    contact: "Their mobile number or email",
    button: "Continue",
    unknown: "I don't know either",
    unknownNote: "That's all right. Continue, and someone on our team will help find the library.",
    errorName: "Add their full name."
  },

  reportYou: {
    nav: "Report a loss",
    title: "About you",
    name: "Your name",
    relation: "{owner} was my",
    relations: {
      mother: "mother", father: "father", wife: "wife", husband: "husband",
      daughter: "daughter", son: "son", sister: "sister", brother: "brother",
      partner: "partner", other: "someone else to me"
    },
    relationNote: "Thank you. Someone on our team will go through this with you. It may take a little longer.",
    email: "Your email",
    phone: "Your mobile number",
    serviceTitle: "Is a service coming up?",
    serviceSub: "If you need photos or videos for it, we'll put your request first.",
    serviceYes: "Yes, on",
    serviceNo: "No, or not yet",
    button: "Continue",
    errorName: "Add your name.",
    errorContact: "Add an email or a mobile number so we can reach you."
  },

  reportProof: {
    nav: "Report a loss",
    title: "How should we confirm the death?",
    sub: "This protects {owner}'s library. Choose whichever is easier.",
    funeral: {
      title: "Ask the funeral home",
      body: "No documents. We contact them and aim to hear back by the next business day.",
      name: "Funeral home",
      town: "Town or city",
      permission: "I give {funeralHome} permission to confirm to Legacybox that {owner} died, the date, and how they know me."
    },
    certificate: {
      title: "Send the death certificate",
      body: "A photo is fine. We confirm it with the funeral home on it.",
      add: "Add a photo",
      added: "Photo added",
      privacy: "Only the people handling your request see it. We delete it {certificateDays} days after the transfer or after your request closes."
    },
    later: {
      title: "I don't have either yet",
      body: "That's all right. The library is protected either way. Add this when you're ready."
    },
    button: "Continue",
    errorPermission: "Tick the box so the funeral home can answer us.",
    errorFuneral: "Add the funeral home's name.",
    errorCertificate: "Add a photo, or choose another way."
  },

  reportId: {
    nav: "Report a loss",
    title: "Confirm it's you",
    body: [
      "You haven't used {owner}'s library before, so we ask for a photo of your ID and a selfie. It takes a few minutes.",
      "A specialist company checks it and tells us only whether it passed. We don't keep your ID."
    ],
    ifFails: "If it doesn't work, nothing is lost. Someone on our team will do it with you on a short video call.",
    button: "Start the check",
    passed: "Check passed. Thank you.",
    next: "Continue",
    named: "You're {owner}'s legacy contact, so your sign-in is enough. No ID needed."
  },

  reportReview: {
    nav: "Report a loss",
    title: "Check and send",
    rows: {
      her: "Whose library",
      you: "You",
      service: "Service",
      proof: "Confirming with",
      id: "ID check"
    },
    values: {
      you: "{claimantFull} · {owner} was my {relation}",
      youOther: "{claimantFull}",
      service: "{dService}",
      noService: "None yet",
      funeral: "{funeralHome}, with your permission",
      certificate: "Death certificate photo",
      later: "To be added",
      idPassed: "Passed",
      idNamed: "Not needed. You're the legacy contact."
    },
    change: "Edit",
    whenTitle: "When you send this",
    when: [
      "{owner}'s library is protected. Nothing can be deleted.",
      "Nothing more is charged to {owner}'s card.",
      "Promotional emails stop, to {owner} and to you.",
      "One person on our team handles your request."
    ],
    noticeTitle: "Good to know",
    notice: "A short notice also goes to {owner}'s phone, as it does for every report, in case one is made by mistake. You can ignore it.",
    button: "Send"
  },

  // The page he lands on, and comes back to. One set of words per situation.
  status: {

    personCard: {
      title: "{person} is handling your request",
      sub: "Support team · your replies go to {person}",
      email: "Email {person}",
      call: "Request a call"
    },

    nextTitle: "What happens next",
    meanwhileTitle: "Meanwhile",
    emailed: "We emailed this page to {claimantEmail}.",

    /* ── No legacy contact, never invited: every family on launch day ── */
    unnamed: {
      t0: {
        title: "We're sorry about {lovedOne}, {claimant}.",
        lead: "{owner}'s library is safe. Here's what happens next.",
        meanwhile: [
          "Nothing in {owner}'s library can be deleted.",
          "Nothing more is charged to {owner}'s card.",
          "Anyone {owner} shared with keeps their access.",
          "{owner}'s original tapes and photos were sent back to {owner}'s home."
        ],
        notYet: "You can view the library once {confirmer} confirms. This check protects {owner}'s library.",
        steps: [
          { when: "{dToday} · today", whenDone: "{dToday}",
            title: "Library protected",
            body: "Done. No proof needed." },
          { when: "We aim for {dConfirm}", whenDone: "{dConfirm}",
            title: "{Confirmer} confirms",
            body: "Then you can view and download everything{inTime}. If they're slow, {person} calls them." },
          // whenLater: shown instead while he hasn't yet given a funeral home or a certificate.
          { when: "The same day", whenDone: "{dConfirm}", whenLater: "Once that's confirmed",
            title: "We tell {owner}'s close family",
            body: "No legacy contact was chosen, so the family has {waitDays} days to raise a concern. You see our note first." },
          { when: "{dOwn}", whenDone: "{dOwn}", whenLater: "{waitDays} days after that",
            title: "Ownership transfers to you",
            body: "No approval needed. If the date moves, {person} tells you that day." },
          { when: "After that",
            title: "Nothing to pay for {owedDays} days",
            body: "We never charge {owner}'s card again." }
        ],
        // Replaces step three once he has told us there is no other close family.
        stepNobody: {
          title: "No other close family to tell",
          body: "You told us there's nobody else. The transfer keeps its date."
        },
        // Replaces step two when he had no funeral home or certificate to give yet.
        stepLater: {
          when: "When you're ready",
          title: "Add the funeral home or the certificate",
          body: "No deadline. The library stays protected, and {person} checks in each week.",
          button: "Add it now"
        }
      },

      t1: {
        title: "You can now view and download {owner}'s library.",
        lead: "{Confirmer} confirmed today: {tapes} tapes and {photos} photos.",
        open: "Open {owner}'s library",
        next: {
          title: "Next: tell us who to write to",
          body: "Before ownership transfers, we let {owner}'s close family know. You see the note before it goes.",
          button: "Add close family"
        },
        sent: {
          title: "We've written to the family",
          body: "Ownership transfers to you on {dOwnLong} unless someone raises a concern."
        },
        sentNobody: {
          title: "Nobody else to write to",
          body: "Ownership transfers to you on {dOwnLong}."
        }
      },

      t2: {
        title: "{owner}'s library is now yours.",
        lead: "Nobody raised a concern, so ownership transferred today.",
        factsTitle: "Good to know",
        facts: [
          "Until {dUndo}, nothing can be deleted and nobody can be removed. A {undoDays}-day safeguard on every transfer.",
          "Nothing is owed until {dOwed}. To keep it going: {monthly} a month or {yearly} a year, on your own card.",
          "If nobody pays, everyone hears at least {warnDays} days before viewing pauses. Then it's download-only for a year.",
          "We told the family you listed: “{claimant} now owns {owner}'s library.”"
        ],
        // Used instead when he listed nobody: the lead, and the last fact is left out.
        leadNobody: "Ownership transferred to you today, as planned.",
        open: "Open the library"
      }
    },

    /* ── A partner, friend or other relation: a person handles it, nothing opens by itself ── */
    review: {
      title: "We're sorry about {lovedOne}, {claimant}.",
      lead: "{owner}'s library is safe. {person} will go through your request with you.",
      body: [
        "Nothing in {owner}'s library can be deleted, and nothing more is charged to {owner}'s card.",
        "{person} will write to you by {dConfirm}.",
        "You can view the library once {owner}'s close family says yes. {person} asks them for you. This protects {owner}'s library."
      ]
    },

    /* ── Linda had made him her legacy contact ── */
    named: {
      t0: {
        title: "We're sorry about {lovedOne}, {claimant}.",
        lead: "You're {owner}'s legacy contact. Here's what happens next.",
        meanwhile: [
          "Nothing in {owner}'s library can be deleted.",
          "Nothing more is charged to {owner}'s card.",
          "You and everyone {owner} invited can still view and download.",
          "{owner}'s original tapes and photos were sent back to {owner}'s home."
        ],
        open: "Open {owner}'s library",
        steps: [
          { when: "{dToday} · today", whenDone: "{dToday}",
            title: "Library protected",
            body: "Done. No proof needed." },
          { when: "We aim for {dConfirm}", whenDone: "{dConfirm}",
            title: "{Confirmer} confirms",
            body: "If they're slow, {person} calls them." },
          { when: "{dOwn}", whenDone: "{dOwn}", whenLater: "Once that's confirmed · {dOwn} at the earliest",
            title: "Ownership transfers to you",
            body: "{owner} chose you, so nobody else is asked and no ID is needed." },
          { when: "After that",
            title: "Nothing to pay for {owedDays} days",
            body: "We never charge {owner}'s card again." }
        ],
        stepLater: {
          when: "When you're ready",
          title: "Add the funeral home or the certificate",
          body: "No deadline. The library stays protected, and {person} checks in each week.",
          button: "Add it now"
        }
      },

      t1: {
        title: "{Confirmer} has confirmed.",
        lead: "Ownership transfers to you on {dOwnLong}. Until then you can view and download.",
        open: "Open {owner}'s library"
      },

      t2: {
        title: "{owner}'s library is now yours.",
        lead: "{owner} chose you, and ownership transferred today.",
        factsTitle: "Good to know",
        facts: [
          "Until {dUndo}, nothing can be deleted and nobody can be removed. A {undoDays}-day safeguard on every transfer.",
          "Nothing is owed until {dOwed}. To keep it going: {monthly} a month or {yearly} a year, on your own card.",
          "If nobody pays, everyone hears at least {warnDays} days before viewing pauses. Then it's download-only for a year.",
          "We told everyone {owner} invited: “{claimant} now owns {owner}'s library. Your access hasn't changed.”"
        ],
        open: "Open the library"
      }
    },

    /* ── The details didn't lead to a library ── */
    notfound: {
      title: "Thank you, {claimant}. We're sorry about {lovedOne}.",
      lead: "We couldn't find {owner}'s library from those details. {person} is looking now and will write by {dConfirmLong}.",
      body: [
        "Usually a phone number or email has changed. {person} can search by the address we returned the originals to, or the order number on the box.",
        "You don't need to do anything. The moment we find it, it's protected."
      ],
      retry: "Try different details"
    },

    /* ── Someone answered the notice as Linda (rule 9). We don't say who. ── */
    paused: {
      title: "We've paused your request, {claimant}.",
      lead: "Something needs a closer check, and {person} is on it.",
      body: [
        "The library is still protected, and nothing is charged.",
        "Viewing and downloading are paused for now.",
        "{person} will write by {dPausedReply}. We're sorry to add a wait."
      ]
    }
  },

  familyList: {
    nav: "Close family",
    title: "{owner}'s close family",
    sub: "Spouse, children, parents, brothers and sisters. We write to each once.",
    sample: { name: "Diane", relation: "{owner}'s sister", contact: "diane@example.com" },
    add: "Add someone",
    name: "Name",
    relation: "Relationship to {owner}",
    contact: "Email or mobile number",
    save: "Add",
    remove: "Remove",
    emptyNote: "If there's nobody else, leave the list empty and tick the box.",
    complete: "This is everyone in {owner}'s close family, as far as I know.",
    button: "Preview the note",
    buttonNobody: "Continue",
    errorComplete: "Tick the box to confirm the list."
  },

  familyPreview: {
    nav: "Preview",
    title: "Here's the note",
    sub: "One each. Nothing goes until you send it.",
    message: {
      from: "Legacybox",
      body: [
        "{relative}, we're writing about {ownerFull}'s Legacybox library: the family tapes and photos {owner} had digitized.",
        "{claimantFull} has asked to take it over.{saysRelation}",
        "If that's fine, there's nothing to do. If you'd like to talk first, tell us before {dOwn} and {person} from our support team will call you."
      ],
      fine: "That's fine",
      talk: "I'd like to talk first"
    },
    note: "This note is for family who already know {owner} has died. Please tell anyone who hasn't heard yourself first.",
    button: "Send",
    back: "Edit the list"
  },

  // About a week after the transfer. The one message a person sends themselves.
  careEmail: {
    from: "{person} at Legacybox",
    subject: "{owner}'s library",
    body: [
      "{claimant},",
      "It's {person} at Legacybox. I handled your request these past weeks, and I wanted to write once more.",
      "{owner}'s library is yours now, and everything in it is just as it was left. There's nothing you need to do."
    ],
    serviceLine: "I hope the service was what you wanted for {lovedOne}.",
    close: [
      "If you ever need anything, reply here and it comes straight to me.",
      "{person}"
    ]
  },

  // What Daniel sees in the library, by stage.
  claimantLibrary: {
    title: "{owner}'s library",
    watching: "You can view and download. Nothing changes until ownership transfers to you.",
    owning: "You're the owner. Until {dUndo}, nothing can be deleted and nobody removed.",
    back: "Back"
  },

  /* ═════════════════════════ LINDA, IF SHE IS ALIVE (rule 9) ═══════════ */

  lindaNotice: {
    from: "Legacybox",
    body: "{owner}, we received a request to take over your Legacybox library. If you didn't expect this, tap below and we'll stop it right away. Nothing in your library has changed.",
    button: "I'm here. Stop this.",
    small: "We'll never ask for a password or a code to stop this. You can also stop it in the Legacybox app."
  },

  lindaStopped: {
    title: "Thank you, {owner}. We've stopped it.",
    body: [
      "Nothing in your library has changed, and there's nothing else to do. Nobody will phone you unless you ask.",
      "To ask what happened, call {supportPhone} or email {supportEmail}."
    ],
    button: "Open your library"
  },

  /* ═════════════════════════ TALK TO SOMEONE ═══════════════════════════ */

  contact: {
    link: "Talk to someone",
    // Before he has sent the form: nobody is assigned yet.
    before: {
      title: "Talk to someone",
      email: "Email us",
      emailSub: "We reply by the next business day",
      call: "Request a call",
      callSub: "We call you by the next business day",
      phone: "{supportPhone}",
      phoneSub: "{supportHours}"
    },
    // After: one support person, by name.
    after: {
      title: "Talk to {person}",
      email: "Email {person}",
      emailSub: "{person} replies by the next business day",
      call: "Request a call",
      callSub: "{person} calls you by the next business day",
      phone: "{supportPhone}",
      phoneSub: "Ask for {person} · {supportHours}"
    },
    emailSheet: {
      titleBefore: "Email us",
      titleAfter: "Email {person}",
      to: "To",
      from: "Your email",
      toBefore: "{supportEmail}",
      toAfter: "{person} · {personEmail}",
      label: "Message",
      placeholder: "How can we help?",
      button: "Send",
      doneBefore: "Sent. We'll reply to {claimantEmail} by the next business day.",
      doneAfter: "Sent. {person} will reply by the next business day."
    },
    callSheet: {
      title: "Request a call",
      phone: "Your mobile number",
      button: "Call me",
      doneBefore: "Thanks. We'll call you by the next business day.",
      doneAfter: "{person} will call you at {claimantPhone} by the next business day, sooner if a service is coming up."
    },
    back: "Back",
    close: "Close"
  },

  /* ═════════════════════════ HELP ARTICLES, LIVE ON LAUNCH DAY ═════════ */

  help: {
    link: "Help",
    title: "Help",
    back: "Help",
    articles: [
      {
        id: "sharing",
        title: "Share your library with family",
        live: "Live the day sharing opens",
        sections: [
          { q: "Who can I invite?",
            a: "Anyone in your family aged {minimumAge} or over. Each person gets their own invite by email or text and confirms it with a code. Free on both plans." },
          { q: "What can they do?",
            a: "You pick a role for each person. View only: view and download. Editor: also add photos and videos. Admin: also invite and remove people. Only you, the owner, can delete memories, choose a legacy contact and see billing." },
          { q: "What will they see?",
            a: "Everything in the library. An invite opens all of it." },
          { q: "How do I remove someone?",
            a: "Open People, tap their name and choose Remove. Access ends at once. Anything they downloaded stays with them." },
          { q: "What's a legacy contact?",
            a: "The one person who takes over your library if you can't. Choose them from the people you've invited. Nothing changes for them today, and you can change it any time." },
          { q: "What if a payment fails?",
            a: "A {fullAccessDays}-day grace period: nothing changes. After that, anyone you invited can start paying, and everyone hears at least {warnDays} days before anything changes. Then the library is download-only for a year, and after that archived, not deleted." }
        ]
      },
      {
        id: "death",
        title: "When a loved one has died",
        live: "Live the day the form opens",
        sections: [
          { q: "What should I do?",
            a: "Use the form, any time. It takes about 5 minutes and needs no documents to start. Or email or call us." },
          { q: "What happens right away?",
            a: "The library is protected: nothing can be deleted, and nothing more is charged. One person on our support team handles your request." },
          { q: "How do you confirm it?",
            a: "Give us the funeral home and your permission, or send a photo of the death certificate. If you haven't used the library before, we also check your ID on your phone." },
          { q: "When can I view the photos and videos?",
            a: "As soon as the death is confirmed. We aim for the next business day." },
          { q: "When does ownership transfer to me?",
            a: "If you're the legacy contact, {waitDays} days after you tell us. If not, we tell the close family first, and it transfers {waitDays} days later unless someone raises a concern." },
          { q: "What about money?",
            a: "Nothing is owed for at least {owedDays} days after the transfer. Anything charged after the date of death is refunded." },
          { q: "What if the family doesn't agree?",
            a: "We don't choose between relatives. The library stays protected and free while the family settles it, and close relatives can still view and download." },
          { q: "I'm the member, and I'm alive.",
            a: "We're sorry. Tap “I'm here. Stop this.” in our message or in the app, and it stops at once. Nothing in your library has changed." }
        ]
      }
    ]
  },

  /* ═════════════════════════ THE WORK SAMPLE'S OWN LABELS ══════════════
     Not family words. These explain the sample to the panel.            */

  sample: {
    banner: "Work sample by Mara Rudolph. Sample people and data. Not a Legacybox product.",
    startOver: "Start over",
    allScreens: "All screens",
    helpArticles: "Help articles",

    start: {
      title: "Keeping the library in the family",
      sub: "A clickable work sample. The people are made up, nothing is sent or stored, and no real document or ID is collected.",
      paths: [
        { id: "invite",
          title: "Linda invites family",
          body: "Linda Hayes owns a library of {tapes} tapes and {photos} photos. She invites her sister Diane and her brother, and picks a role for each. Diane accepts and opens it.",
          button: "Start as Linda" },
        { id: "report",
          title: "Daniel reports his mother's death",
          body: "Linda has died. Her son Daniel was never invited and isn't her legacy contact, which is where every family is on launch day. He asks to take over her library.",
          button: "Start as Daniel" },
        { id: "alive",
          title: "What Linda sees, if she is alive",
          body: "Anyone can report a death. This is the message Linda gets, and what one tap does.",
          button: "See Linda's message" }
      ],
      separate: "The paths are separate stories: in the second, Linda never invited anyone."
    },

    roles: {
      linda: "You are Linda, the owner",
      diane: "You are Diane, Linda's sister",
      daniel: "You are Daniel, Linda's son",
      lindaAlive: "You are Linda, and you are alive"
    },

    next: {
      toDiane: "Next: see what Diane receives",
      toDaniel: "Next, a separate story: Daniel reports his mother's death",
      toLinda: "Next: see what Linda is told",
      toLindaNotice: "See the notice that goes to Linda",
      toDanielPaused: "See what Daniel is told"
    },

    anyCode: "Work sample: any {codeDigits} digits work.",
    channel: "Text message to Linda, the channel she chose for account notices",
    noticeFollowUp: "If Linda doesn't respond, the same message goes to her email the next day, and to both the day before a transfer. {messagesAtMost} messages at most. Nobody phones her.",
    email: "Email",
    textOrEmail: "Email or text",
    idVendor: {
      title: "Sample ID check",
      body: "In the real flow, a specialist's secure page opens here and asks for a photo of an ID and a selfie. This work sample collects nothing.",
      button: "Finish the sample check"
    },
    certificateAdded: "Sample only: no file was chosen or uploaded.",
    nothingSaved: "Sample only: nothing was downloaded or uploaded.",
    nothingSent: "Sample only: nothing left this page.",
    careNote: "About a week after the transfer. The one message a person sends themselves, from a draft they can change. It asks for nothing and sells nothing.",

    situation: {
      label: "Situation",
      unnamed: "No legacy contact (launch day)",
      named: "Daniel is Linda's legacy contact",
      notfound: "Her details don't match",
      paused: "Linda taps “I'm here”"
    },

    time: {
      label: "Move through time",
      back: "Earlier",
      forward: "Later",
      t0: "{dTodayLong}: the evening he reports it",
      t1: "{dConfirmLong}: the funeral home has confirmed",
      t2: "{dOwnLong}: ownership transfers",
      t3: "{dCareLong}: a week later",
      needsProof: "Time waits here until he adds the funeral home or the certificate.",
      needsFamily: "Time waits here until he lists the close family. Use the button on his screen."
    },

    // Names for the "All screens" menu.
    groups: { invite: "Linda invites family", report: "Daniel reports his mother's death", alive: "Linda, if she is alive", help: "Help articles" },
    screens: {
      start: "Start",
      lindaHome: "Linda's library",
      inviteWho: "Invite family",
      inviteSent: "Invites sent",
      dianeMessage: "The message Diane gets",
      dianeInvite: "Diane opens the invite",
      dianeCode: "Diane enters the code",
      dianeLibrary: "Diane in the library",
      lindaJoined: "Linda hears Diane joined",
      people: "People",
      naming: "Choosing a legacy contact",
      reportStart: "Report the loss of a loved one",
      reportHer: "Whose library",
      reportYou: "About him",
      reportProof: "Confirming the death",
      reportId: "ID check",
      reportReview: "Check and send",
      statusT0: "What happens next (the day he reports it)",
      statusT1: "He can view and download",
      familyList: "The close family",
      familyPreview: "The note to the family",
      statusT2: "Ownership transfers",
      statusT3: "A week later: one email",
      statusNamed: "If he is the legacy contact",
      statusNotfound: "If her details don't match",
      statusPaused: "If the request is paused",
      talkBefore: "Talk to someone (before sending)",
      talkAfter: "Talk to Renee (after sending)",
      lindaNotice: "The notice Linda gets",
      lindaStopped: "After she taps",
      helpSharing: "Share your library",
      helpDeath: "When a loved one has died"
    },

    // One line per screen on why it works this way. Shown beside the phone.
    notes: {
      lindaHome: "The library is the exercise's typical one: {tapes} tapes and {photos} photos.",
      inviteWho: "One screen: add several people by typing or from contacts, a role each, Editor preselected. The address shows on the row, and the screen says what they'll see. No review step: it's family photos, and Linda can remove anyone at once.",
      inviteSent: "Each person shows as Invited until they join. Linda hears when anyone joins, whoever invited them.",
      dianeMessage: "The message names Linda and Diane's role, and shows nothing from the library.",
      dianeInvite: "Before accepting, Diane sees Linda's name and her role, and nothing from the library.",
      dianeCode: "The code goes to the address Linda typed, so a forwarded invite doesn't work.",
      dianeLibrary: "What Diane can do follows her role. Change it in People and come back.",
      people: "Linda sees everyone, their role and status. Tap a person to change their role, remove them or cancel an invite.",
      naming: "We ask about a legacy contact right after the first relative joins, never at checkout. They must accept.",
      reportStart: "No sign-in and no documents to start. Protecting a library can be undone, so it needs no proof.",
      reportHer: "A name alone never matches: two women can share one. Phone or email finds the right library.",
      reportYou: "The service date is optional. Families with a service coming go first whenever a person is needed.",
      reportProof: "A certificate can take weeks; a funeral home can confirm in a day. A photo alone opens nothing.",
      reportId: "ID only for someone the library has never met. A failed check goes to a person, never a no.",
      reportReview: "This form keeps its review step: a report protects a library and notifies Linda, so he checks it once.",
      statusT0: "Protect, then view, then own. A simple timeline: done, now, next, each with a date.",
      statusT1: "Viewing opens with no approval, because nobody was invited or chosen. Ownership still waits a week, for Linda and the family.",
      familyList: "He confirms the list is complete and sees the note first. We never announce a death.",
      statusT2: "The rules said yes on the date. A transfer can be undone for {undoDays} days, and paying never decides who owns the library.",
      statusT3: "This isn't a death product. Care shows in one plain email from a real person.",
      statusNamed: "If Linda chose him as legacy contact: no ID, nobody asked, ownership on day {waitDays}. That's the reason to choose one.",
      statusNotfound: "Nothing matched, so nothing opens. Software never turns a family away: a person takes it from here.",
      statusReview: "A partner or friend isn't close family under the rules, so a person handles it and nothing opens by itself.",
      statusPaused: "One tap paused it and closed any viewing. A person at support works out what the tap means. Daniel isn't told who answered.",
      lindaNotice: "Modelled on a bank's “was this you?” One message, one button, no password, no form. It says what was asked, not that she was reported dead.",
      lindaStopped: "The tap pauses the request at once. Nobody phones her unless she asks.",
      help: "Both articles go live on the day their half opens."
    }
  }
};
