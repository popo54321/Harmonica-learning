# Harmonica learning

## Po's rules for every AI (updated 29 December 2026)

The full guide is `PO-WORKING-GUIDE.md` in the private repository `popo54321/central-working-memory-for-ai`. Read it first if you can open it. If you can't, these are the core rules. This project's own rules win where they differ.

- **Keep `PROJECT-REPORT.md` up to date** in the same pull request or push as the work: what was asked, added, changed, removed and kept, each decision with its reason, what was checked and what wasn't. Newest first. Never guess a reason.
- **Don't wait for permission on technical work.** Po gave it for every project on 29 December 2026: code, commit, pull, push, open and merge pull requests, build the Android APK, put the new version live and check it. "They should just do it right ahead instead of pause and wait for me." Fix failing tests before you merge. Talk to him about the design, the look, what gets built and how it works, and ask before anything that costs money, affects other people or can't be undone. If only he can do a step, finish the rest and put that step at the top of your last message. This replaces older notes here that say to wait for his word before merging or building.
- Po is he/him.
- Finish the whole job. Look things up before asking. Ask in one numbered list, each with your suggestion.
- Show a big design and wait for a yes. Do fixes and small changes straight away.
- Done means a new person can use it, live, on a phone and a computer. Say what you didn't check.
- Before designing or moving anything, read `DESIGN-PRINCIPLES.md` in the same repository. In short: what is used most stays whole and near the top; what people look for always shows; controls go by the thumb and beside what they change; the answer comes first; it looks like its subject, not like software; warm, soft light colours and no dark mode, unless people stare at it for a long time; a redesign loses no feature; a complex app is made shorter by arranging it, never by thinning it out.
- When one fault is found, look for every fault like it and add a test.
- Everyday words, no jargon on its own. British English, metric, no praise or filler.
- No secrets, emails, real money amounts, birth details or health details in the repository. No AI model names.

## This project

- Use hole numbers with arrows (4↑ blow, 4↓ draw), never five-line music.
- Do not print the tune or words of a song that is still in copyright. Teach it by ear.
- The app is `docs/`, plain files with no build step. `content.js` holds all the teaching; `app.js` the screens; `listen.js` the note finding; `meter.js` the big listening display; `fluency.js` the skills, goals and how a go is judged; `goals.js` their screens; `keys.js` the key finder; `theory.js` chords, keys and how a song's key is found; `music.js` the Music section; `scales.js` every scale, the music it belongs to and where it sits on each harmonica; `scaleui.js` the Scales pages and the scale lists in the key picker; `tunes.js` the whole tune for each stage; `guide.js` the first page, Help and "How to do it"; `store.js` the saved progress.
- Checklist ids in `content.js` (`IDS`), skill and goal ids in `fluency.js` and exercise ids in `theory.js` (`DRILLS`) and scale ids in `scales.js` (`SCALES`) are what saved progress points at. Never rename, reuse or reorder them. A new step gets a new id.
- Agreed wording (28 December 2026): never say "yours" for a note; say "a diatonic" or "a chromatic", and answer for each. Say "your" harmonica only for one on the player's own list (`own` in `store.js`), which starts empty. One red button (`.go`) on a screen. "Passed" only for what the app heard. Explain ↑ as breathe out and ↓ as breathe in.
- After any change in `docs/`, run `npm run release`, then `npm test`, and `npm run browser` (needs Playwright). Without the first, people keep the old offline copy.
