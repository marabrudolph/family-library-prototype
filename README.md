# The prototype

A clickable work sample for the Legacybox product manager exercise. Sample people and data only. Nothing is sent, stored or uploaded, and it is not a Legacybox product.

## Open it

**The link:** https://marabrudolph.github.io/family-library-prototype/ It opens with no login. Every screen as plain text: https://marabrudolph.github.io/family-library-prototype/text.html

Or open `index.html` in a browser, or serve the folder from any static host. There is no build step.

On a computer the app sits in an iPhone frame, with the grey work-sample notes beside or under it. On a real phone it fills the screen.

To serve it on this computer:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory deliverables/prototype
```

Then open http://localhost:8765. After changing a file, reload with Cmd+Shift+R so the browser doesn't show an older copy.

## The files

| File | What is in it |
| --- | --- |
| `rules.js` | Every rule and number: the three roles (View only, Editor, Admin), the waiting days, the sample dates, the prices, the sample people and the support contacts. |
| `words.js` | Every word on every screen, including the two help articles and the grey work-sample notes. |
| `app.js` | The screens and the clicking. No words and no numbers. |
| `styles.css` | The look. |
| `index.html` | Loads the four files above. |
| `text.html` | Every screen as plain text, for anyone or any tool that can't run the clickable version. It is copied from the running prototype by `tools/build-text-version.mjs`, so regenerate it after changing words or rules. |

## Change one rule

Open `rules.js` and change the number. Every screen that mentions it follows, dates included.

- The wait before the library changes hands: `takeover.waitDays: 7`. Change it to 14 and the timeline, the note to the family and the handover date all move.
- The undo window after a handover: `takeover.undoDays: 90`.
- Which role is preselected on the invite screen: move `preselected: true` to another entry in `levels`.
- How long an invitation lasts: `invitation.expiresDays: 30`.
- The day Daniel tells us: `takeover.reportedOn: '2027-02-18'`. Weekends roll to the next business day.

## Change one line

Open `words.js`, find the line and edit it. The file is ordered the way the screens appear: Linda's path first, then Diane's, then Daniel's, then the notice to Linda, then "Talk to someone", then the help articles. The role names are in `levels`.

Words in `{curly brackets}` are filled in from `rules.js`: `{owner}` is Linda, `{claimant}` is Daniel, `{person}` is the support person, `{waitDays}` is the wait, `{dOwn}` is the handover date. Leave the brackets in place and the names and dates stay right.

- The notice to a living member: `lindaNotice.body` and `lindaNotice.button`.
- The first thing Daniel reads after sending: `status.unnamed.t0.title`.
- What Linda is told her family will see: `invite.sees`.
- The role names and their one-line descriptions: `levels`.
- The three ways to reach support: `contact.before` (before he sends the report) and `contact.after` (his one named support person).

## Add a rule that needs a new line

Add the number to `rules.js`, add it to the list in `RULES.context` at the bottom of that file so the words can use it, then use it in `words.js` as `{yourName}`.

## Check it still works

```bash
node --check deliverables/prototype/rules.js && node --check deliverables/prototype/words.js && node --check deliverables/prototype/app.js
```

Then click "All screens" in the top bar and open the screen you changed.

## After a change, update the link

The link serves a copy of these files from GitHub. After changing one, run this in the `deliverables/prototype` folder, and the link follows within a minute or two:

```bash
git add -A && git commit -m "Update the prototype" && git push
```

If the words or rules changed, regenerate `text.html` first (see the top of `tools/build-text-version.mjs`).

## The screens

- **Linda invites family:** one "Invite family" screen (a row per person, a role each, "Add person", "From contacts" with sample contacts, and a "What can each role do?" sheet), then "Invites sent" with each person marked Invited. There is no separate review screen; old links to the role or review screen open "Invite family". Diane gets the message, accepts, enters the code and opens the library. Linda sees People with Owner, Joined and Invited pills.
- **Daniel reports a death:** five steps with a progress bar, ending in "Check and send", then a timeline of what happens next. "Talk to someone" is on every one of his screens: email, request a call, or the phone number.

## Screen addresses

Each screen has a plain name after the `#`, such as `#report-proof` or `#status`, so a link to one screen can be sent. Inside `app.js` the same screen is written `#/report/proof`.
