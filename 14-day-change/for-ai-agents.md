# The 14-day change, in one text file

A follow-up to Mara Rudolph's work sample, for AI agents and anyone who prefers plain text. It holds the same content as the pages, and nothing extra.

- Note: https://marabrudolph.github.io/family-library-prototype/14-day-change/
- Brief: https://marabrudolph.github.io/family-library-prototype/14-day-change/brief.pdf
- Prototype with a Before/After switch: https://marabrudolph.github.io/family-library-prototype/14-day-change/prototype/index.html
- Original prototype, unchanged: https://marabrudolph.github.io/family-library-prototype/

**The change:** ownership waits 14 days instead of 7, anyone who didn't already have access waits those 14 days to view and download too, and the member is emailed first.

People and data are made up. This is a work sample, not a Legacybox product. In the note and the brief, `[changed: …]` marks text that differs from the original.

Contents: 1. The note, with the rules before and after. 2. The revised brief. 3. Changed wording. 4. Every prototype screen, after the change.

---

## 1. The note

Mara Rudolph · Legacybox work sample · a follow-up to our call

The lawyer's rule: ownership waits 14 days, not 7. Anyone who didn't already have access waits those 14 days to view and download too. And we email the member's own address first.

### How it fits the plan

The 14 days start when we email Linda, the member, on the day her son Daniel reports her death. Every check runs inside them, so he waits 14 days, not 14 plus 7.

|  | Original plan | With the change |
| --- | --- | --- |
| [Death reported](https://marabrudolph.github.io/family-library-prototype/14-day-change/prototype/index.html?screen=lindaNotice), Thu, Feb 18 | Library protected. Linda is told first, by the contact method she chose. | Same. The only difference: [changed: the first message is always an email, even if she chose text.] |
| [Checks passed](https://marabrudolph.github.io/family-library-prototype/14-day-change/prototype/index.html?screen=statusT1), Fri, Feb 19 | Daniel can view and download. | [changed: Daniel hears that every check has passed, and the date the library opens and becomes his.] Until then he sees a short reason for the wait and can reach Renee, his support agent, any time. |
| [Ownership transfers](https://marabrudolph.github.io/family-library-prototype/14-day-change/prototype/index.html?screen=statusT2) | Fri, Feb 26 | [changed: Thu, Mar 4. Daniel becomes the owner, with full access from that day.] |
| Family Linda, already invited | Keep their access and roles. | Same. |

### What it affects

- **A headline metric.** "2 weeks → 2 days" can't hold, because a relative without access is back to today's wait. I'd replace it with 95% of death reports getting a first reply within 2 business days.
- **Photos for a service.** Daniel can add a service date if there is one. If it falls inside the 14 days, [his next screen](https://marabrudolph.github.io/family-library-prototype/14-day-change/prototype/index.html?screen=statusT0) brings in Renee, because that needs a person.
- **Possibly the ticket target.** Families who wait may write in more. I'd keep 150 → 75 and watch the after-a-death tickets on their own.

### Why inviting family early matters even more

This was already the number to move, and the app already prompts new members to do it. The change raises the stakes, because family who are already in can keep viewing and downloading. Only ownership takes the 14 days. At the target of 6,000 shared libraries, 15% of members, about 11 of the 75 families who report a death each month would have someone in already. The other 64 would wait to see anything.

### What I'd ask the lawyer, by Jan 13

1. Does the law require the wait on viewing and downloading, or is it a precaution?
2. Could a relative who has passed every check have a few photos for a service? He'd describe what he's looking for, and Renee would find and send up to 10. He wouldn't browse the library.
3. Do the 14 days start when the email is sent, even if it bounces? I've assumed a bounced email doesn't count.
4. Could a legacy contact take ownership sooner, since the member chose them? I've assumed they wait 14 days too.

Dates, the 95%, the 10 photos and the 11 of 75 are my assumptions. The 11 assumes deaths are spread evenly across libraries.

---

## 2. The revised brief

**Keeping the library in the family**

Launch brief · Mara Rudolph · [changed: 14-day change marked]

**Goal:** members share their library with family and choose who takes over. No family loses its memories to a failed payment or a death, and nobody gets access who shouldn't.

Why, and what we build

### Problem, and who it's for

**150 access tickets a month. Half follow a death.**

- How to give a relative access: 60
- From family, after a death: 45
- Card on file, after a death: 30
- Other: 15
- **Today:** one login. If the owner stops paying or dies, family emails support and waits about 2 weeks.
- **For:** owners who want family in now, and families who lose the owner.

### Scope: what we build first

#### Family sharing, free · owner picks each role

| **View only** | View and download |
| --- | --- |
| **Editor** | Also add photos and videos |
| **Admin** | Also invite and remove people |

#### Legacy contact

Owner chooses who takes over. They must accept.

#### Failed payment

30-day grace period, then 1 year free and download-only, then archived, never deleted. Family can take over billing.

**Fast-follow:** private items, comments. **Out of scope:** per-album access, backup cards.

When an owner dies

### Report a death

No documents to start. One named support agent. Open to everyone at once: nobody grieving waits.

#### Step 1: Immediately · no proof

**Library protected.** Billing and marketing paused. Deletion blocked. Owner alerted [changed: by email first], can tap “I'm here. Stop this.”

#### Step 2: Next business day · verified

[changed: **Checks passed: requester gets the date.**] Funeral home, or a death certificate, confirms the death and the relationship. Photo ID.

#### Step 3: [changed: Day 14]

[changed: **Verified relative can view and download.**] **Ownership transfers** to them unless family objects, or to the legacy contact. Can be undone, and no charge, for 90 days.

**Who decides:** auto-approved when every check passes. Only a support agent can decline. Disputes: the family or a court decides.

### Risks · who I'd check with

| **Law may require court documents** | Outside counsel |
| --- | --- |
| **False report on a living owner** | Support lead |
| **ID check or funeral home fails** | Product lead |

How we launch

### Rollout · build from Jan 4, 2027 · assumed dates

Jan 20 **Support trained** on 5 test cases

Jan 25 **Internal:** staff, once both flows work

Feb 9 **10%:** sharing, payment rules, after QA

Feb 16 **100%:** report a death, once terms apply

Feb 23 **100%:** everything, if no stop in 2 weeks

Mar 11 **Check:** grace periods, [changed: first takeovers]

**Stop the same hour if** the wrong person gets access, a memory is lost without warning, or a card is charged after a death is reported. Product or Support lead can call it.

### Support

- **Jan 20:** walkthrough and support guide.
- **Help articles live on launch day:** sharing (Feb 9), when a member has died (Feb 16).

### Notifications · event, who, channel

| **Invite sent** | Invitee · email or text |
| --- | --- |
| **Payment failed** | Owner, then family · email, text |
| **Death reported** | Owner [changed: by email first], then requester |
| **Death verified** | Requester, then invited family and the family they list · email |
| **Access change** | All, 7 days before · email, text |

### Decisions needed · my recommendation, owner, due date

| Transfer ownership without court papers? | **Yes** | Outside counsel | Jan 13 |
| --- | --- | --- | --- |
| [changed: Photos for a service before day 14?] | [changed: **Yes**] | [changed: Outside counsel] | [changed: Jan 13] |
| Legacy contact overrides a will? | **Yes** | Outside counsel | Jan 13 |
| Keep unpaid libraries free for a year? | **Yes** | Product, Finance | Jan 8 |
| Can billing pause, refund, change payer? | **Confirm** | Engineering | Jan 15 |

### Success metrics · by May 24, 90 days after 100% · my targets

0 → 6,000 of 40,000 libraries shared with family: the number to move

150 → 75 access tickets a month

[changed: 95%] [changed: of death reports get a first reply within 2 business days]

**Business:** memberships kept by a new payer after a death or failed payment; target after a baseline. Estimate: up to 900 a year at risk from deaths, $86,400 at $96 each.

**Guardrails:** wrong-person access 0 · abandoned takeovers <10% · cancellations flat

---

## 3. Changed wording in the prototype

Words in {braces} are filled in on screen, such as {owner} for Linda.

| Where | Before | After |
| --- | --- | --- |
| `reportYou.serviceSub` | If you need photos or videos for it, we'll put your request first. | If you need photos or videos for it, tell us the date and we'll do what we can to help. |
| `reportYou.serviceYes` | Yes, on | Yes |
| `reportYou.serviceDate` | (new) | Date, if you know it |
| `reportReview.values.serviceNoDate` | (new) | Yes, date not set yet |
| `reportReview.notice` | A short notice also goes to {owner}'s phone, as it does for every report, in case one is made by mistake. You can ignore it. | A short notice also goes to the email address on {owner}'s account, as it does for every report, in case one is made by mistake. You can ignore it. |
| `status.unnamed.t0.lead` | {owner}'s library is safe. Here's what happens next. | {owner}'s library is safe. Once everything is confirmed, it opens to you on {dOwnLong}. |
| `status.unnamed.t0.steps.1.body` | Then you can view and download everything{inTime}. If they're slow, {person} calls them. | If they're slow, {person} calls them. |
| `status.unnamed.t0.steps.2.body` | No legacy contact was chosen, so the family has 7 days to raise a concern. You see our note first. | No legacy contact was chosen, so the family has time to raise a concern. You see our note first. |
| `status.unnamed.t0.steps.3.whenLater` | 7 days after that | Once that's confirmed · {dOwn} at the earliest |
| `status.unnamed.t0.steps.3.title` | Ownership transfers to you | The library opens and becomes yours |
| `status.unnamed.t0.steps.3.body` | No approval needed. If the date moves, {person} tells you that day. | You can view and download everything. If the date moves, {person} tells you that day. |
| `status.unnamed.t0.leadLater` | (new) | {owner}'s library is safe. Here's what happens next. |
| `status.unnamed.t1.title` | You can now view and download {owner}'s library. | All the checks have passed, {claimant}. |
| `status.unnamed.t1.lead` | {Confirmer} confirmed today: {tapes} tapes and {photos} photos. | On {dOwnLong}, {owner}'s library opens to you and ownership transfers. If you need anything before then, {person} is here. |
| `status.unnamed.t2.lead` | Nobody raised a concern, so ownership transferred today. | Nobody raised a concern, so ownership transferred today. You can now view and download everything. |
| `status.unnamed.t2.leadNobody` | Ownership transferred to you today, as planned. | Ownership transferred to you today, as planned. You can now view and download everything. |
| `status.unnamed.why.title` | (new) | Why there's a wait |
| `status.unnamed.why.body` | (new) | For legal reasons, every family waits 14 days before we can open a library or transfer it. It protects {owner}'s memories in case a report is ever made by mistake. |
| `status.unnamed.service.title` | (new) | About your service |
| `status.unnamed.service.body` | (new) | {person} has been informed a service is coming up{serviceWhen}. If there are photos or videos you're hoping to have, tell {person} and you'll work out together what's possible. |
| `status.unnamed.service.button` | (new) | Talk to {person} |
| `status.review.body.2` | You can view the library once {owner}'s close family says yes. {person} asks them for you. This protects {owner}'s library. | You can view the library once {owner}'s close family says yes, on {dOwn} at the earliest. {person} asks them for you. This protects {owner}'s library. |
| `status.paused.body.1` | Viewing and downloading are paused for now. | The dates we gave you are on hold for now. |
| `familyPreview.message.body.1` | {claimantFull} has asked to take it over.{saysRelation} | {claimantFull} has asked to view it and take it over.{saysRelation} |
| `lindaNotice.body` | {owner}, we received a request to take over your Legacybox library. If you didn't expect this, tap below and we'll stop it right away. Nothing in your library has changed. | {owner}, we received a request to take over your Legacybox library. If you didn't expect this, tap below and we'll stop it right away. Nothing in your library has changed. We won't open it to the person who asked before {dOwnLong}, so please tell us by then. |
| `lindaNotice.subject` | (new) | A request to take over your Legacybox library |
| Help article: When can I view the photos and videos? | As soon as the death is confirmed. We aim for the next business day. | If you were already invited, nothing changes. If not, 14 days after you tell us, once the checks are done. The wait is for legal reasons, and it's the same for every family. |
| Help article: What if I need photos for a service? | (new) | Tell us the date on the form, or email or call us. Someone on our team will talk through what's possible. |
| Help article: When does ownership transfer to me? | If you're the legacy contact, 7 days after you tell us. If not, we tell the close family first, and it transfers 7 days later unless someone raises a concern. | 14 days after you tell us, once the checks are done. If you aren't the legacy contact, we tell the close family first, so they have time to raise a concern. |
| Help article: What if the family doesn't agree? | We don't choose between relatives. The library stays protected and free while the family settles it, and close relatives can still view and download. | We don't choose between relatives. The library stays protected and free while the family settles it. Close relatives who've passed the checks can still view and download after the 14 days. |

---

## 4. Every prototype screen, after the change

### Linda invites family

#### 2. Linda's library

Address: index.html#linda-home · You are Linda, the owner

**Memories**

Your memories are safe

[Button] People

[Button] Help

**Only you can open this library**

Invite family to view, download and add memories. Free for family.

[Button] Invite family

[Button] All 314

[Button] Videos 14

[Button] Photos 300

[Button] 1 hr 42 min Christmas morning, 1987

[Button] Linda and Diane, 1962

[Button] 58 min Lake week, summer 1991

[Button] The house on Maple Street

[Button] 1 hr 10 min Mom and Dad's 40th, 1989

[Button] First day of school, 1978

Why it works this way (a note for reviewers, not on the screen): The library is the exercise's typical one: 14 tapes and 300 photos.

#### 3. Invite family

Address: index.html#invite-who · You are Linda, the owner

[Button] Back

**Invite family**

They'll see all 14 tapes and 300 photos.

[Field] Name: Diane

[Field] Role: Editor (choices: View only, Editor, Admin)

[Field] Email or mobile number: diane@example.com

[Button] Add person

[Button] From contacts

[Button] What can each role do?

Free for family. Remove anyone any time; what they downloaded stays with them.

[Button] Send invite

After tapping "What can each role do?", this sheet slides up:

**What each role can do**

View only

View and download.

Editor

Also add photos and videos.

Admin

Also invite and remove people.

Only you, the owner, can delete memories, choose a legacy contact and see billing.

[Button] Done

After tapping "From contacts", this sheet slides up:

**Add from contacts**

[Button] M Mark mark@example.com

[Button] C Carol (423) 555-0127

[Button] T Tom tom@example.com

Sample contacts. In the app, this opens the contacts on your phone.

[Button] Close

Why it works this way (a note for reviewers, not on the screen): One screen: add several people by typing or from contacts, a role each, Editor preselected. The address shows on the row, and the screen says what they'll see. No review step: it's family photos, and Linda can remove anyone at once.

#### 4. Invites sent

Address: index.html#invite-sent · You are Linda, the owner

**Invite sent**

We'll tell you when each person joins. Invites last 30 days.

Diane

Editor · diane@example.com

Invited

[Button] Done

Why it works this way (a note for reviewers, not on the screen): Each person shows as Invited until they join. Linda hears when anyone joins, whoever invited them.

#### 5. The message Diane gets

Address: index.html#diane-message · You are Diane, Linda's sister

Email or text

Legacybox

Linda Hayes invited you to the family library

Hi Diane, Linda Hayes invited you to the family's photos and videos on Legacybox.

You can view, download and add photos and videos. It's free.

This invite is only for you. It expires Sat, Mar 13.

[Button] View invite

Why it works this way (a note for reviewers, not on the screen): The message names Linda and Diane's role, and shows nothing from the library.

#### 6. Diane opens the invite

Address: index.html#diane-invite · You are Diane, Linda's sister

**Linda Hayes invited you to the family library**

Your role: Editor

View every tape and photo

Download anything to keep

Add photos and videos

Free. No card needed.

[Button] Accept

[Button] Decline

Why it works this way (a note for reviewers, not on the screen): Before accepting, Diane sees Linda's name and her role, and nothing from the library.

#### 7. Diane enters the code

Address: index.html#diane-code · You are Diane, Linda's sister

[Button] Back

**Enter your code**

We sent a 6-digit code to diane@example.com.

[Field] 6-digit code (empty)

[Button] Send a new code

Work sample: any 6 digits work.

[Button] Join

Why it works this way (a note for reviewers, not on the screen): The code goes to the address Linda typed, so a forwarded invite doesn't work.

#### 8. Diane in the library

Address: index.html#diane-library · You are Diane, Linda's sister

**The Hayes family**

Your memories are safe

Shared by Linda Hayes Editor

You're in, Diane. We've told Linda.

[Button] Add

[Button] All 314

[Button] Videos 14

[Button] Photos 300

[Button] 1 hr 42 min Christmas morning, 1987

[Button] Linda and Diane, 1962

[Button] 58 min Lake week, summer 1991

[Button] The house on Maple Street

[Button] 1 hr 10 min Mom and Dad's 40th, 1989

[Button] First day of school, 1978

Why it works this way (a note for reviewers, not on the screen): What Diane can do follows her role. Change it in People and come back.

#### 9. Linda hears Diane joined

Address: index.html#linda-home · You are Linda, the owner

**Memories**

Your memories are safe

[Button] People

[Button] Help

Diane joined as Editor.

[Button] See people

[Button] Remove Diane

**Choose a legacy contact**

The person who takes over your library if you can't. Nothing changes for them today.

[Button] Choose Diane

[Button] Not now

[Button] All 314

[Button] Videos 14

[Button] Photos 300

[Button] 1 hr 42 min Christmas morning, 1987

[Button] Linda and Diane, 1962

[Button] 58 min Lake week, summer 1991

[Button] The house on Maple Street

[Button] 1 hr 10 min Mom and Dad's 40th, 1989

[Button] First day of school, 1978

Why it works this way (a note for reviewers, not on the screen): The library is the exercise's typical one: 14 tapes and 300 photos.

#### 10. People

Address: index.html#linda-people · You are Linda, the owner

[Button] Back

**People**

Linda Hayes (You)

(423) 555-0118

Owner

[Button] D Diane Editor Joined

**Choose a legacy contact**

The person who takes over your library if you can't. Nothing changes for them today.

[Button] Choose Diane

[Button] Not now

[Button] Invite family

Why it works this way (a note for reviewers, not on the screen): Linda sees everyone, their role and status. Tap a person to change their role, remove them or cancel an invite.

#### 11. Choosing a legacy contact

Address: index.html#linda-name · You are Linda, the owner

[Button] Back

**Make Diane your legacy contact?**

Diane is asked to accept.

Nothing changes for Diane today.

You can change this any time. We confirm every change with you.

[Button] Ask Diane

[Button] Not now

Why it works this way (a note for reviewers, not on the screen): We ask about a legacy contact right after the first relative joins, never at checkout. They must accept.

### Daniel reports his mother's death

#### 12. Report the loss of a loved one

Address: index.html#report-start · You are Daniel, Linda's son

[Button] Help

[Button] Talk to someone

**Report the loss of a loved one**

We'll take care of their library from here. Nothing can be deleted, and nothing more is charged.

This takes about 5 minutes, and you don't need any documents to start.

[Button] The member is alive but can't manage the library

[Button] Start

[Button] Talk to someone instead

Why it works this way (a note for reviewers, not on the screen): No sign-in and no documents to start. Protecting a library can be undone, so it needs no proof.

#### 13. Talk to someone (before sending)

Address: index.html#report-start · You are Daniel, Linda's son

[Button] Help

[Button] Talk to someone

**Report the loss of a loved one**

We'll take care of their library from here. Nothing can be deleted, and nothing more is charged.

This takes about 5 minutes, and you don't need any documents to start.

[Button] The member is alive but can't manage the library

[Button] Start

[Button] Talk to someone instead

The sheet that slides up:

**Talk to someone**

[Button] Email us We reply by the next business day

[Button] Request a call We call you by the next business day

1-800-555-0142

Mon to Fri, 9 am to 6 pm Eastern

[Button] Close

Why it works this way (a note for reviewers, not on the screen): No sign-in and no documents to start. Protecting a library can be undone, so it needs no proof.

#### 14. Whose library

Address: index.html#report-her · You are Daniel, Linda's son

[Button] Back

Report a loss

[Button] Talk to someone

Step 1 of 5

**Whose library is it?**

Their name, plus the mobile number or email they used with us.

[Field] Their full name: Linda Hayes

[Field] Their mobile number or email: (423) 555-0118

[Button] I don't know either

[Button] Continue

Why it works this way (a note for reviewers, not on the screen): A name alone never matches: two women can share one. Phone or email finds the right library.

#### 15. About him Changed

Address: index.html#report-you · You are Daniel, Linda's son

[Button] Back

Report a loss

[Button] Talk to someone

Step 2 of 5

**About you**

[Field] Your name: Daniel Hayes

[Field] Linda was my: mother (choices: mother, father, wife, husband, daughter, son, sister, brother, partner, someone else to me)

[Field] Your email: daniel.hayes@example.com

[Field] Your mobile number: (423) 555-0164

Is a service coming up?

If you need photos or videos for it, tell us the date and we'll do what we can to help.

[Field] Ticked: Yes

[Field] Date, if you know it: 2027-02-23

[Field] Not ticked: No, or not yet

[Button] Continue

Why it works this way (a note for reviewers, not on the screen): The service is optional, and he picks the date. A date inside the 14 days sends him to Renee on the next screen.

#### 16. Confirming the death

Address: index.html#report-proof · You are Daniel, Linda's son

[Button] Back

Report a loss

[Button] Talk to someone

Step 3 of 5

**How should we confirm the death?**

This protects Linda's library. Choose whichever is easier.

[Field] Ticked: Ask the funeral home No documents. We contact them and aim to hear back by the next business day.

[Field] Funeral home: Maple Grove Funeral Home

[Field] Town or city: Chattanooga, TN

[Field] Not ticked: I give Maple Grove Funeral Home permission to confirm to Legacybox that Linda died, the date, and how they know me.

[Field] Not ticked: Send the death certificate A photo is fine. We confirm it with the funeral home on it.

[Field] Not ticked: I don't have either yet That's all right. The library is protected either way. Add this when you're ready.

[Button] Continue

Why it works this way (a note for reviewers, not on the screen): A certificate can take weeks; a funeral home can confirm in a day. A photo alone opens nothing.

#### 17. ID check

Address: index.html#report-id · You are Daniel, Linda's son

[Button] Back

Report a loss

[Button] Talk to someone

Step 4 of 5

**Confirm it's you**

You haven't used Linda's library before, so we ask for a photo of your ID and a selfie. It takes a few minutes.

A specialist company checks it and tells us only whether it passed. We don't keep your ID.

If it doesn't work, nothing is lost. Someone on our team will do it with you on a short video call.

[Button] Start the check

Why it works this way (a note for reviewers, not on the screen): ID only for someone the library has never met. A failed check goes to a person, never a no.

#### 18. Check and send Changed

Address: index.html#report-review · You are Daniel, Linda's son

[Button] Back

Report a loss

[Button] Talk to someone

Step 5 of 5

**Check and send**

Whose library

Linda Hayes(423) 555-0118

[Button] Edit

You

Daniel Hayes · Linda was my mother

[Button] Edit

Service

Tue, Feb 23

[Button] Edit

Confirming with

Maple Grove Funeral Home, with your permission

[Button] Edit

ID check

[Button] Start the check

**When you send this**

Linda's library is protected. Nothing can be deleted.

Nothing more is charged to Linda's card.

Promotional emails stop, to Linda and to you.

One person on our team handles your request.

Good to know

A short notice also goes to the email address on Linda's account, as it does for every report, in case one is made by mistake. You can ignore it.

[Button] Send

Why it works this way (a note for reviewers, not on the screen): This form keeps its review step: a report protects a library and notifies Linda, so he checks it once.

#### 19. What happens next (the day he reports it) Changed

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**We're sorry about your mother, Daniel.**

Linda's library is safe. Once everything is confirmed, it opens to you on Thursday, Mar 4.

**What happens next**

Thu, Feb 18 · today

Library protected

Done. No proof needed.

Now We aim for Fri, Feb 19

Maple Grove Funeral Home confirms

If they're slow, Renee calls them.

The same day

We tell Linda's close family

No legacy contact was chosen, so the family has time to raise a concern. You see our note first.

Thu, Mar 4

The library opens and becomes yours

You can view and download everything. If the date moves, Renee tells you that day.

After that

Nothing to pay for 90 days

We never charge Linda's card again.

**Why there's a wait**

For legal reasons, every family waits 14 days before we can open a library or transfer it. It protects Linda's memories in case a report is ever made by mistake.

**About your service**

Renee has been informed a service is coming up on Tuesday, Feb 23. If there are photos or videos you're hoping to have, tell Renee and you'll work out together what's possible.

[Button] Talk to Renee

**Meanwhile**

Nothing in Linda's library can be deleted.

Nothing more is charged to Linda's card.

Anyone Linda shared with keeps their access.

Linda's original tapes and photos were sent back to Linda's home.

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

We emailed this page to daniel.hayes@example.com.

Why it works this way (a note for reviewers, not on the screen): One date to remember. The 14 days start with the email to Linda, and every check runs inside them.

#### 20. Talk to Renee (after sending)

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**We're sorry about your mother, Daniel.**

Linda's library is safe. Once everything is confirmed, it opens to you on Thursday, Mar 4.

**What happens next**

Thu, Feb 18 · today

Library protected

Done. No proof needed.

Now We aim for Fri, Feb 19

Maple Grove Funeral Home confirms

If they're slow, Renee calls them.

The same day

We tell Linda's close family

No legacy contact was chosen, so the family has time to raise a concern. You see our note first.

Thu, Mar 4

The library opens and becomes yours

You can view and download everything. If the date moves, Renee tells you that day.

After that

Nothing to pay for 90 days

We never charge Linda's card again.

**Why there's a wait**

For legal reasons, every family waits 14 days before we can open a library or transfer it. It protects Linda's memories in case a report is ever made by mistake.

**About your service**

Renee has been informed a service is coming up on Tuesday, Feb 23. If there are photos or videos you're hoping to have, tell Renee and you'll work out together what's possible.

[Button] Talk to Renee

**Meanwhile**

Nothing in Linda's library can be deleted.

Nothing more is charged to Linda's card.

Anyone Linda shared with keeps their access.

Linda's original tapes and photos were sent back to Linda's home.

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

We emailed this page to daniel.hayes@example.com.

The sheet that slides up:

**Talk to Renee**

[Button] Email Renee Renee replies by the next business day

[Button] Request a call Renee calls you by the next business day

1-800-555-0142

Ask for Renee · Mon to Fri, 9 am to 6 pm Eastern

[Button] Close

Why it works this way (a note for reviewers, not on the screen): One date to remember. The 14 days start with the email to Linda, and every check runs inside them.

#### 21. All the checks have passed Changed

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**All the checks have passed, Daniel.**

On Thursday, Mar 4, Linda's library opens to you and ownership transfers. If you need anything before then, Renee is here.

**Next: tell us who to write to**

Before ownership transfers, we let Linda's close family know. You see the note before it goes.

[Button] Add close family

**Why there's a wait**

For legal reasons, every family waits 14 days before we can open a library or transfer it. It protects Linda's memories in case a report is ever made by mistake.

**About your service**

Renee has been informed a service is coming up on Tuesday, Feb 23. If there are photos or videos you're hoping to have, tell Renee and you'll work out together what's possible.

[Button] Talk to Renee

**What happens next**

Thu, Feb 18

Library protected

Done. No proof needed.

Fri, Feb 19

Maple Grove Funeral Home confirms

If they're slow, Renee calls them.

Now The same day

We tell Linda's close family

No legacy contact was chosen, so the family has time to raise a concern. You see our note first.

Thu, Mar 4

The library opens and becomes yours

You can view and download everything. If the date moves, Renee tells you that day.

After that

Nothing to pay for 90 days

We never charge Linda's card again.

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

Why it works this way (a note for reviewers, not on the screen): Before the change, viewing opened here. Now he hears that the checks passed, the date, and who to reach until then.

#### 22. The close family

Address: index.html#family-list · You are Daniel, Linda's son

[Button] Back

Close family

[Button] Talk to someone

**Linda's close family**

Spouse, children, parents, brothers and sisters. We write to each once.

Diane

Linda's sister · diane@example.com

[Button] Remove

[Button] Add someone

[Field] Not ticked: This is everyone in Linda's close family, as far as I know.

[Button] Preview the note

Why it works this way (a note for reviewers, not on the screen): He confirms the list is complete and sees the note first. We never announce a death.

#### 23. The note to the family Changed

Address: index.html#family-preview · You are Daniel, Linda's son

[Button] Edit the list

Preview

[Button] Talk to someone

**Here's the note**

One each. Nothing goes until you send it.

Legacybox

Diane, we're writing about Linda Hayes's Legacybox library: the family tapes and photos Linda had digitized.

Daniel Hayes has asked to view it and take it over. Linda was Daniel's mother.

If that's fine, there's nothing to do. If you'd like to talk first, tell us before Thu, Mar 4 and Renee from our support team will call you.

That's fine

I'd like to talk first

This note is for family who already know Linda has died. Please tell anyone who hasn't heard yourself first.

[Button] Send

[Button] Edit the list

Why it works this way (a note for reviewers, not on the screen): He confirms the list is complete and sees the note first. We never announce a death.

#### 24. Day 14: the library opens and transfers Changed

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**Linda's library is now yours.**

Nobody raised a concern, so ownership transferred today. You can now view and download everything.

[Button] Open the library

**Good to know**

Until Wed, Jun 2, nothing can be deleted and nobody can be removed. A 90-day safeguard on every transfer.

Nothing is owed until Wed, Jun 2. To keep it going: $10 a month or $96 a year, on your own card.

If nobody pays, everyone hears at least 7 days before viewing pauses. Then it's download-only for a year.

We told the family you listed: “Daniel now owns Linda's library.”

**What happens next**

Thu, Feb 18

Library protected

Done. No proof needed.

Fri, Feb 19

Maple Grove Funeral Home confirms

If they're slow, Renee calls them.

Fri, Feb 19

We tell Linda's close family

No legacy contact was chosen, so the family has time to raise a concern. You see our note first.

Thu, Mar 4

The library opens and becomes yours

You can view and download everything. If the date moves, Renee tells you that day.

Now After that

Nothing to pay for 90 days

We never charge Linda's card again.

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

Why it works this way (a note for reviewers, not on the screen): Viewing, downloading and ownership now arrive together. A transfer can still be undone for 90 days.

#### 25. A week later: one email

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

About a week after the transfer. The one message a person sends themselves, from a draft they can change. It asks for nothing and sells nothing.

Renee at Legacybox

Linda's library

Daniel,

It's Renee at Legacybox. I handled your request these past weeks, and I wanted to write once more.

Linda's library is yours now, and everything in it is just as it was left. There's nothing you need to do.

If you ever need anything, reply here and it comes straight to me.

Renee

Why it works this way (a note for reviewers, not on the screen): This isn't a death product. Care shows in one plain email from a real person.

#### 26. If he is the legacy contact Changed

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**We're sorry about your mother, Daniel.**

You're Linda's legacy contact. Here's what happens next.

[Button] Open Linda's library

**What happens next**

Thu, Feb 18 · today

Library protected

Done. No proof needed.

Now We aim for Fri, Feb 19

Maple Grove Funeral Home confirms

If they're slow, Renee calls them.

Thu, Mar 4

Ownership transfers to you

Linda chose you, so nobody else is asked and no ID is needed.

After that

Nothing to pay for 90 days

We never charge Linda's card again.

**Meanwhile**

Nothing in Linda's library can be deleted.

Nothing more is charged to Linda's card.

You and everyone Linda invited can still view and download.

Linda's original tapes and photos were sent back to Linda's home.

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

We emailed this page to daniel.hayes@example.com.

Why it works this way (a note for reviewers, not on the screen): A legacy contact was already invited, so he can view and download the whole time. Only ownership waits 14 days. No ID, and nobody else is asked.

#### 27. If her details don't match

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**Thank you, Daniel. We're sorry about your mother.**

We couldn't find Linda's library from those details. Renee is looking now and will write by Friday, Feb 19.

Usually a phone number or email has changed. Renee can search by the address we returned the originals to, or the order number on the box.

You don't need to do anything. The moment we find it, it's protected.

[Button] Try different details

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

Why it works this way (a note for reviewers, not on the screen): Nothing matched, so nothing opens. Software never turns a family away: a person takes it from here.

#### 28. If the request is paused Changed

Address: index.html#status · You are Daniel, Linda's son

[Button] Talk to someone

**We've paused your request, Daniel.**

Something needs a closer check, and Renee is on it.

The library is still protected, and nothing is charged.

The dates we gave you are on hold for now.

Renee will write by Monday, Feb 22. We're sorry to add a wait.

**Renee is handling your request**

Support team · your replies go to Renee

[Button] Email Renee

[Button] Request a call

Why it works this way (a note for reviewers, not on the screen): One tap paused the request. Daniel isn't told who answered.

### Linda, if she is alive

#### 29. The notice Linda gets Changed

Address: index.html#alive-notice · You are Linda, and you are alive

Email to linda.hayes@example.com, the address on Linda's account. As in the original plan, Linda hears before anyone else.

Legacybox

A request to take over your Legacybox library

Linda, we received a request to take over your Legacybox library. If you didn't expect this, tap below and we'll stop it right away. Nothing in your library has changed. We won't open it to the person who asked before Thursday, Mar 4, so please tell us by then.

[Button] I'm here. Stop this.

We'll never ask for a password or a code to stop this. You can also stop it in the Legacybox app.

If Linda doesn't respond, the same message goes to her phone the next day, and to both the day before anything changes. That's 3 times at most. Nobody phones her.

Why it works this way (a note for reviewers, not on the screen): Linda was always told first. What changes: the first message is always an email, even if Linda chose texts, and there are 14 days to answer it.

#### 30. After she taps

Address: index.html#alive-stopped · You are Linda, and you are alive

**Thank you, Linda. We've stopped it.**

Nothing in your library has changed, and there's nothing else to do. Nobody will phone you unless you ask.

To ask what happened, call 1-800-555-0142 or email support@example.com.

[Button] Open your library

Why it works this way (a note for reviewers, not on the screen): The tap pauses the request at once. Nobody phones her unless she asks.

### Help articles

#### 31. Share your library

Address: index.html#help-sharing

[Button] Help

**Share your library with family**

Live the day sharing opens

**Who can I invite?**

Anyone in your family aged 13 or over. Each person gets their own invite by email or text and confirms it with a code. Free on both plans.

**What can they do?**

You pick a role for each person. View only: view and download. Editor: also add photos and videos. Admin: also invite and remove people. Only you, the owner, can delete memories, choose a legacy contact and see billing.

**What will they see?**

Everything in the library. An invite opens all of it.

**How do I remove someone?**

Open People, tap their name and choose Remove. Access ends at once. Anything they downloaded stays with them.

**What's a legacy contact?**

The one person who takes over your library if you can't. Choose them from the people you've invited. Nothing changes for them today, and you can change it any time.

**What if a payment fails?**

A 30-day grace period: nothing changes. After that, anyone you invited can start paying, and everyone hears at least 7 days before anything changes. Then the library is download-only for a year, and after that archived, not deleted.

Why it works this way (a note for reviewers, not on the screen): Both articles go live on the day their half opens.

#### 32. When a loved one has died Changed

Address: index.html#help-death

[Button] Help

**When a loved one has died**

Live the day the form opens

**What should I do?**

Use the form, any time. It takes about 5 minutes and needs no documents to start. Or email or call us.

**What happens right away?**

The library is protected: nothing can be deleted, and nothing more is charged. One person on our support team handles your request.

**How do you confirm it?**

Give us the funeral home and your permission, or send a photo of the death certificate. If you haven't used the library before, we also check your ID on your phone.

**When can I view the photos and videos?**

If you were already invited, nothing changes. If not, 14 days after you tell us, once the checks are done. The wait is for legal reasons, and it's the same for every family.

**What if I need photos for a service?**

Tell us the date on the form, or email or call us. Someone on our team will talk through what's possible.

**When does ownership transfer to me?**

14 days after you tell us, once the checks are done. If you aren't the legacy contact, we tell the close family first, so they have time to raise a concern.

**What about money?**

Nothing is owed for at least 90 days after the transfer. Anything charged after the date of death is refunded.

**What if the family doesn't agree?**

We don't choose between relatives. The library stays protected and free while the family settles it. Close relatives who've passed the checks can still view and download after the 14 days.

**I'm the member, and I'm alive.**

We're sorry. Tap “I'm here. Stop this.” in our message or in the app, and it stops at once. Nothing in your library has changed.

Why it works this way (a note for reviewers, not on the screen): Both articles go live on the day their half opens.
