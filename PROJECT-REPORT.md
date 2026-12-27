# Project report: Harmonica learning

Everything that has happened in this project: what was asked, decided, added, changed, removed and kept. Newest first.
**Every pull request or push updates this file.** Never guess a reason: write "reason not recorded".

## Where it stands now
27 December 2026: a clickable preview of the look is in `design/look.html`, waiting for Po's yes. The app itself is not built.

## Latest changes

### 2026-12-27: Two separate modes, a key guide and music by country
- **Asked for:** how each key differs and which to bring for each kind of music; folk split into Celtic, Irish, Thai, Chinese, Japanese and so on; diatonic and chromatic as separate modes, "each one have it own whole stuff".
- **Added:** a switch between Diatonic and Chromatic at the top of every screen, each with its own daily practice, stages, tests, holes, tools, lessons, key and progress; "Which key does what"; "Kinds of music", with 11 kinds; travel advice by kind of music.
- **Added after two more messages:** a key guide written for the chromatic (keys to play in, keys to own, and a key for each kind of music); "Common problems and questions" in both modes, starting with Po's own: the chromatic is harder to slide along and needs more breath. Teachers confirm that this is common: https://www.bluesharmonica.com/chromatic_embouchurebreathing and https://www.bluesharmonica.com/chromatic_air
- **Changed:** Learn is now a list of short lessons, because one page had become too long.
- **Removed, and why:** the harmonica buttons inside each screen, replaced by the switch at the top.
- **Kept as it was:** the stages and tests.
- **Decisions:** which key sounds best for quiet Asian tunes is the AI's judgement. Facts came from these pages:
  - Irish keys: https://www.brendan-power.com/play-irish-music-blues.html
  - Keys to own: https://www.dummies.com/article/round-out-your-harmonica-collection-with-additional-diatonic-harps-146679
  - Thai notes and tuning: https://seasite.niu.edu/Thai/music/classical/thaitheory/scale.htm
  - Japanese scales: https://en.wikipedia.org/wiki/In_scale and https://neirocca.pages.dev/en/articles/scale/yonanuki
  - Chromatic in C: https://www.bluesharmonica.com/what_key_should_i_get_my_first_chromatic
- **Checked:** both modes, every screen, lesson and tool in a browser; both versions of each printed tune give the same notes. **Not checked:** a real phone or real harmonica; the printed tune openings against a published score.
- **Next:** Po's yes to the look.

### 2026-12-27: Tests section with its own tools, and a first-song lesson
- **Asked for:** "Any test that need external tools made toold for it and have test section"; a place to write song names; teaching on what to play for a song and how to pick one.
- **Added:** a Tests tab with one test for each stage; tools inside the app that call notes, name notes, play phrases and tracks, keep the beat and the time, and hold a song list; a Practise button on checklist steps that need a tool; the lesson "Your first song".
- **Changed:** the Harmonica tab is now called Holes, so six tabs fit on a phone. Joining a jam became its own checklist step, because the app can't test it.
- **Removed, and why:** nothing. **Kept as it was:** the look and the stages.
- **Decisions:** what counts as knowing a song (the tune once through from memory) is the AI's judgement.
- **Checked:** every tool opened and run in a browser. **Not checked:** a real phone or real harmonica. Notes are marked by hand until listening is built.
- **Next:** Po's yes to the look.

### 2026-12-27: Any key, and songs that get harder
- **Asked for:** "Generic name and key and on the song that practice did it slowly change as level climb?"
- **Added:** a choice of 12 harmonica keys that changes the note names, sounds, chords, backing tracks and song check; songs for every stage, with their holes and speed.
- **Changed:** the working name is now "Harmonica Practice". Stage steps use hole numbers and no longer name C.
- **Removed, and why:** the name "Harmonica Line", because Po asked for generic names. **Kept as it was:** the look and the stages.
- **Decisions:** the song order and speeds are the AI's judgement.
- **Checked:** note names against known layouts for G, A, D and B♭; every screen at 390, 1280 and 360 pixels wide. **Not checked:** a real phone or real harmonica.
- **Next:** Po's yes to the look.

### 2026-12-27: General names for the harmonicas
- **Asked for:** "Should be generic name?", with a screenshot of the Harmonica screen.
- **Changed:** model names became "Diatonic" and "Chromatic" on every screen, with a one-line explanation. Chosen buttons now stand out in the dark theme, where they were hard to tell apart.
- **Removed, and why:** model names, for the reason above. **Kept as it was:** everything else.
- **Checked:** every screen again at 390, 1280 and 360 pixels wide. **Not checked:** whether Po meant the app's name as well.
- **Next:** Po's yes to the look.

### 2026-12-27: Clickable preview of the look
- **Asked for:** a checklist and training guide for a Special 20 harmonica in C, as a web app, with a plan first.
- **Added:** `design/look.html`, showing a first day, a half-way point and a practice in progress, on phone and computer; this report; `CLAUDE.md`.
- **Changed:** the plan moved away from mainly blues, because Po wants Thai songs, folk, pop and classical.
- **Added after more requests the same day:** a note and a checker for songs that don't work on a C harmonica; five stages and a hole map for the Discovery 48; a guide to taking a harmonica on a trip. Ear work now starts with real songs, because Po can already work songs out slowly.
- **Removed, and why:** nothing.
- **Kept as it was:** the six stages.
- **Decisions:** see the table below.
- **Checked:** every screen at 390 and 1280 pixels wide in light, and at 360 in dark, in a real browser: no sideways scrolling, no cut button text, no script errors. **Not checked:** a real phone, how the sounds seem to the ear, or anything with a real harmonica. The preview does not save ticks or listen.
- **Next:** Po's yes to the look, then stage 1 live.

## Decisions
| Date | Decision | Who | Why | Source | Still in force? |
|---|---|---|---|---|---|
| 2026-12-27 | Special 20 first, with its own learning section for the Discovery 48 | Po | Wants to learn the Special 20 first, and to play chromatic too | "also build a learning section for chromatic too" | Yes |
| 2026-12-27 | A web app, planned before building | Po | Reason not recorded | "I want it as web app by the way. Aslo plan first" | Yes |
| 2026-12-27 | Six stages, each passed by a test and none locked | Po said yes to the plan; order and pass marks proposed by the AI | Clean notes must come before tricks | Project chat | Yes |
| 2026-12-27 | Practice length is the AI's choice: 20 minutes a day | Po left it open | Reason not recorded | "Up to you" | Yes |
| 2026-12-27 | Music: Thai, folk, pop and classical | Po | His taste | "Everything from thai song to folk to pop to even classical" | Yes |
| 2026-12-27 | The app listens and shows which hole was played | Po | Wrong holes are his main problem | Project chat | Yes |
| 2026-12-27 | Buy harmonicas in A, D and G from stage 4 | Po | One harmonica can't comfortably cover every key | Project chat | Yes |
| 2026-12-27 | Public hosting on GitHub Pages; progress stays on the device, with a backup button | Po | Free, and progress stays private | Project chat | Yes |

| 2026-12-27 | A travel guide for quiet playing, not for travelling musicians | Po | For quiet time on trips | "This is just to bring on travel to play on a quiet time" | Yes |

## Removed or reverted
| What | When | Why | Source |
|---|---|---|---|
