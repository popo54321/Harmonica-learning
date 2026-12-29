# Project report: Harmonica learning

Everything that has happened in this project: what was asked, decided, added, changed, removed and kept. Newest first.
**Every pull request or push updates this file.** Never guess a reason: write "reason not recorded".

## Where it stands now
28 December 2026: the app is built in `docs/`, with every stage of both harmonicas, goals with three skill levels, and a Music section. Its layout and wording were gone through by three imagined users and changed to what they agreed. It is live at https://popo54321.github.io/Harmonica-learning/ and Po has tried it. Po has chosen the trains: the first diatonic design, and a night express for the chromatic.

## Latest changes

### 2026-12-29: Technical work never waits for Po

- **Asked for (Po):** AIs should do the coding, merging, building and other production work "right ahead instead of pause and wait for me". He asked for this rule in every project.
- **Changed:** the block "Po's rules for every AI" in `CLAUDE.md` is now the newest shared version. It adds this standing permission and a short summary of his design rules.
- **Kept:** the app and this project's own rules. Money, other people and anything that can't be undone still need his yes.
- **Checked:** only `CLAUDE.md` and this report changed.

### 2026-12-28: My harmonicas, and an answer for each kind of harmonica
- **Asked for (Po):** "how will you know what is my harmonica? You don't have section to knows you just remember what I told you. So you need to add section that I can add my harmonica. And it should also say this answer for diatonic or chromatic since we have both".
- **Added:** "My harmonicas" (Tools, Help, the first page and each scale page): tap the keys you own, diatonic and chromatic, as many as you have. The list starts empty, is saved on the device and is in the backup. The key picker lists owned ones first. Scales, songs, chords, "Find key" and jam advice say when you have the right one. Each scale page shows where that scale is easiest on each harmonica you own.
- **Added:** every scale has two answers, "Diatonic:" and "Chromatic:", and a switch between them on its page. Reason: a note between two notes can often be reached on a diatonic by bending halfway, while a chromatic plays only the closest one, so one answer was wrong for the other.
- **Changed:** texts that said "your harmonica" without knowing which one now say "a harmonica", "a diatonic" or "a chromatic". This replaces the reviewers' heading "Some notes fall between your harmonica's notes".
- **Fixed on the way:** the app treated every chromatic as one in C. A chromatic in another key now gets its own holes.
- **Kept:** all earlier pages and saved progress.
- **Checked:** 74 code tests and 42 browser checks, at phone and computer sizes, with computer-made sound. **Not checked:** a real harmonica, a real phone, or a real chromatic in a key other than C.

### 2026-12-28: Plainer words and a simpler layout, agreed by three reviewers
- **Asked for:** "What is note between yours? It confusing to read. I want you to fix the app. The app is already complete feature wise but now I want you to create these sub agent to brainstorm 'where each feature should be' and 'what to say' and 'what can we add more or remove'": a 12-year-old with no knowledge, a 70-year-old who is lost with technology, and the best player in the world giving the app to a student who moves away. "Not just review on their own they need to come up to what they all 3 agree on too. If anything conflicting they need to discuss and find final solution for each point".
- **How it was done:** the three were played by AI, not by real people. Each went through the app alone, then answered the others on 21 points, then signed off one draft (17 points as written, 4 with changed words), then checked the finished screens. Each said yes on condition of a few last fixes. All the fixes were made. They were not shown the screens again after that.
- **Where they disagreed, and what they settled on:**

| Point | Child | Older person | Master | Agreed |
|---|---|---|---|---|
| Bottom bar | Goals in it | Help in it | Goals in it | Today, Stages, Goals, Tools, Learn. Help sits at the top of every screen instead |
| First day | A whole tune, no ear work | Ear work, but not a whole song | Ear work from the start | Mary Had a Little Lamb complete, then find one hidden note by ear. Working out songs starts on the second practice |
| Two holes at once | Lips like whistling | No strong view | Narrow lips give a thin sound | Deep in the mouth, loose and wet, opening a little smaller but soft |
| Goal card on Today | Early | Later | At once | After stage 1. Goals is always in the bar |
| Top of Music | Jam and games | Lesson 1 | Lessons | One red lesson button, then five minutes, then the band, then all lessons |
| "I can already do all of these" | Remove from stage 1 | Bottom of each stage | Bottom | Bottom of each stage, asks first, can be undone |
| Scales with in-between notes | Avoid "tuning" | One short line | Never call the closest note the real one | "Some notes fall between your harmonica’s notes", with "bend halfway" or "closest note" beside the sign |

- **Added:** a "Before you start" page with pictures; Help on every screen (microphone, no sound, lost ticks, bigger text, saving a copy); one whole tune for each stage, 6 for the diatonic and 5 for the chromatic, which the app follows note by note; "How to do it" pages for bending, tongue blocking, vibrato, octaves and overblows; "Last time", "Next" and the first whole tune on Today; a weekly recording reminder; a Music lesson linked from each stage; arrows on the chromatic picture.
- **Changed:** "notes between yours" is gone everywhere. The levels are now Not tried yet, Can do it, Smooth, Without thinking. Tapping a part opens it and only the box ticks it. One red button on a screen at most. Small text is larger. The microphone button says "Let the app hear me", and a refusal stays on the screen with what to do. Learn has a new order.
- **Mistakes fixed:** short puffs could pass the 8-second hold test; a stage ticked by hand said "Passed"; "You have every skill for this" ignored the Music skills; the lesson on finding a key pointed to the wrong note; the high-bend advice said only "very soft breath"; the half-bend notes had the name of the full bend; two notes of the same pitch in a row could be missed when a tune was followed.
- **Moved, not lost:** Tests is inside Stages. Holes is inside Tools. The backup is in Help, with a link in Tools. The Music lessons list is on the first Music page. Strange scales are behind a button.
- **Removed, and why:** the second key picker on Tools, the "sensible guess" line and the empty level boxes, because all three found them to be clutter. Repeated sharps and chords lessons in Learn were cut to what belongs to that harmonica, with a link to Music. The first line of Scarborough Fair was replaced by Greensleeves, because the copyright position of the well-known version is unclear.
- **Kept as it was:** every skill, goal, scale and test, the key moods, travel, the trains, the level bubble, light and cream colours, and all saved progress.
- **Decisions by the AI:** Auld Lang Syne replaced Scarborough Fair as the stage 5 tune, for the same copyright reason and because it is easy to hum. The tunes were written from memory and checked note by note by the master reviewer, also from memory, not against a printed score.
- **Checked:** 72 tests, and 40 browser checks at three screen sizes and with bigger text, using computer-made sound. New checks cover each mistake above that a machine can test. **Not checked:** real people of these ages, a real harmonica, a real phone, the microphone steps in Help on each kind of phone, and the tunes against printed music.
- **Next:** adjust from what Po finds.

### 2026-12-27: Always light
- **Asked for:** Po doesn't like dark mode in apps he only opens for a few minutes; he wants them "warm and gentle to the eyes", not bright. For this app: "yes, just make it always light."
- **Changed:** the app no longer turns dark when the phone is in dark mode. The plain white page behind the text is now a warm cream in Diatonic, Chromatic and Music.
- **Removed, and why:** the dark colours, because Po asked for light only.
- **Kept as it was:** the coloured top bars, the trains, and the big listening display, which stays dark as Po last saw it.
- **Decisions:** cream instead of white is the AI's choice, from Po's words "not bright light". Each section has its own slightly different cream.
- **Checked:** all the tests and browser checks, after joining it with the Scales page, with a new one of each that fails if the app turns dark again; looked at each section on a phone-sized screen set to dark, and one on a computer-sized screen. **Not checked:** a real phone.

### 2026-12-27: Scales of the world, linked to the key pickers
- **Asked for:** "can we teach the scale of each type of music? Not just the normal scale, but also those folk and exotic scale"; "like Arabic, Egyptian scale. I told you I want every kind of exotic or weird scale"; "we add it to the instrument pick that we already made to like which key good for what."
- **Added:** a Scales page in Music with 59 scales, sorted into 23 kinds of music. Each scale can be heard, shows its holes on both harmonicas, says which harmonica to pick up for any home note, and can be played with the app listening. A lesson on what a scale is, and an exercise to tell scales apart by ear. The key picker in both modes now lists the scales that suit each key, and the music guide lists the scales of each music. Eleven new kinds of music in the guide and the travel page: jazz, Arabic and Egyptian, Turkish, Persian, Jewish and klezmer, Eastern European and Balkan, Spanish and flamenco, Indian, Ethiopian, Indonesian, Andean and Brazilian.
- **Changed:** the Thai text no longer says that Thai instruments use seven equal steps. Researchers disagree: https://journal.iftawm.org/previous/vol4no2/garzoli/
- **Removed, and why:** nothing. **Kept as it was:** the key picker's table and the music buttons.
- **Decisions:**
  - Holes are worked out from the notes, not typed in, so each scale is right in all twelve keys and a test can check it.
  - Notes that sit between two harmonica notes are marked. ½ means bend halfway, and ≈ means the nearest note. The real tuning can be heard next to it.
  - The “Egyptian” five-note scale is included, with a note that the name comes from Western scale books and that songs from Egypt mostly use the Arabic scales.
  - Blues scales start from 2↓ first, because players do, even where another hole needs fewer bends.
  - The usual home notes, moods and "used for" lines are the AI's judgement where the sources below don't give them.
- **Sources:** scale lists https://en.wikipedia.org/wiki/List_of_musical_scales_and_modes ; Arabic https://en.wikipedia.org/wiki/Arabic_maqam , https://tuning.ableton.com/arabic-maqam/maqam-guide , https://ftp.maqamworld.com/en/maqam/huzam.php ; Turkish https://en.wikipedia.org/wiki/Turkish_makam ; Persian https://soundbench.net/persian-dastgah-guide/ , https://fis-iran.org/ebook/persian-system-of-modes/ ; Ethiopian https://music-of-ethiopia.pubpub.org/pub/v1v1u0fy ; Japanese https://www.musicnotes.com/blog/japanese-scales-in-music-theory/ ; Okinawan https://en.wikipedia.org/wiki/Okinawan_music ; Isan https://en.wikipedia.org/wiki/Khaen ; Indian https://ragajunglism.org/ragas/ ; klezmer https://klezmershack.com/articles/horowitz/horowitz.klezmodes.html ; Irish https://www.oocities.org/soho/canvas/9199/modes.html ; Indonesian https://en.wikipedia.org/wiki/Pelog ; Brazilian https://en.wikipedia.org/wiki/Escala_nordestina
- **Checked:** 68 tests, including every hole of every scale from every start, and 32 browser checks at phone and computer sizes, with computer-made sound. **Not checked:** a real harmonica, and players of these traditions haven't reviewed it. Pelog, slendro and Istrian are rough, because no fixed tuning exists.
- **Next:** adjust from what Po finds.

### 2026-12-27: Music, a third section beside Diatonic and Chromatic
- **Asked for:** "try to find the key and try to find the chord to jam, or find the key, bass key of the song"; "it deserves another section, not just in chromatic and diatonic, but basically music theory and learn to understand music session with the practice."
- **Added:** a Music button at the top with its own colours, station picture and bottom bar. In it: ten short lessons from zero (sharps and flats, home, major and minor, numbers, chords, bass, finding the key, choosing the harmonica, common chord patterns, joining a song you don't know); "Find the key of a song", which listens to a song and suggests its key, chords and harmonica, and can hide its answer until the player has guessed; the chords in each key, to hear; seven ear exercises with three levels each; a band that plays in a secret key to jam with.
- **Changed:** each diatonic and chromatic goal now also lists the Music exercises it needs. The bottom bar shows the tabs of the section you are in.
- **Removed, and why:** nothing. **Kept as it was:** both harmonica modes and their progress.
- **Decisions:**
  - No five-line music. Notes are taught as names, numbers 1 to 7 and holes, because Po can't read the staff.
  - The app says how sure it is of a key, always names the partner key with the same notes, and lists when it can go wrong. A minor key and its major partner share every note, so sound alone can't always separate them.
  - Two chord patterns were left out of the exercises because their home note can fairly be heard in two places.
  - Which Music level each goal needs, and the pass marks (8 of 10, or 4 of 5 with the harmonica), are the AI's judgement.
- **Checked:** 60 tests, and 28 browser checks at phone and computer sizes, all with computer-made sound. The key's notes were right in all 12 keys for six chord patterns. One older check of the level bubble read it too early; the check was corrected, not the app. **Not checked:** real recordings, a real harmonica, a real phone.
- **Next:** adjust the key finding, levels and speeds from what Po finds with real songs.

### 2026-12-27: Goals, three levels for each skill, fast playing, and a key finder
- **Asked for:** "select the key and then it show the type of music that is fit for, and also the mood and tone of each key"; what you must be able to do before you can jam, play by ear or make up riffs, because "once everyone finished all the whole checklist, they still struggle to play the song because they are not proficient"; and how to "jump into a fast song immediately".
- **Added:** a Goals page with 7 goals in each mode and the level each skill needs; 12 diatonic and 11 chromatic skills with three levels (can do it, smooth, automatic); checks that time the player, count slips and name the change where they hesitate; "Jump into a fast line", which gives a new line every time and one go at it; copying by ear; keeping time; a daily practice built from what the chosen goal still needs; "I can already do all of these" on each stage; a key finder in both modes, which compares a key with C.
- **Changed:** the bottom bar has seven tabs.
- **Removed, and why:** nothing. **Kept as it was:** the checklist, daily practice by stage, and the music-to-key guide, as Po asked.
- **Decisions:**
  - Smooth means three good goes in a row. Automatic means fast on three different days, because one good day can be luck. The speeds are the AI's judgement.
  - Fast lines never repeat, because the second go at a line tests memory. Dropping notes and keeping the beat is taught, and so is seeing groups of notes. A review of 15 small studies, mostly of pianists, found that experts look further ahead and read in groups: https://pmc.ncbi.nlm.nih.gov/articles/PMC8612695
  - What each goal needs is the AI's judgement, with help from a teacher's list for middle-level players: https://www.harmonica.com/are-you-an-intermediate-harmonica-player/
  - The key finder says that a key has no mood of its own. Low and high sound different, and speed and choice of notes carry most of the feeling: https://pmc.ncbi.nlm.nih.gov/articles/PMC4629484
  - Order of keys to own: https://dummies.com/article/academics-the-arts/music/instruments/harmonica/round-out-your-harmonica-collection-with-additional-diatonic-harps-146679
- **Checked:** 48 tests and 24 browser checks with computer-made harmonica sound, up to 160 notes a minute, at phone and computer sizes. **Not checked:** a real harmonica at speed.
- **Next:** the Music section: finding a song's key, home note, bass and chords.

### 2026-12-27: A big listening display with a level bubble
- **Asked for:** "it working but it hard to look espescially when you bend"; "we don't know if bend too far or note how much off. If we can have something like a level bubble to show how off it is that will be nice."
- **Added:** a large dark display at the top while the app listens: the hole in very big figures, a spirit level with a bubble (left is too low or bent too far, right is too high or not far enough), the amount in words, a moving line that draws the bend past each note, buttons to choose which bend to aim for, and the last note kept on screen after playing stops. The screen stays on while listening.
- **Changed:** a bend now has to be within a fifth of a step before the app moves on or fills the hold bar. A bend that is a little off pauses the bar and no longer counts.
- **Removed, and why:** the small message box while listening, because it couldn't be read while playing.
- **Kept as it was:** how notes are found, and how the tests are marked.
- **Decisions:** in tune means within 20% of a step, because harmonicas are not tuned exactly and breath moves the note; this is the AI's judgement. The hole picture lit nothing during a bend, so the hole now stays lit.
- **Checked:** 33 tests and 17 browser checks with computer-made sounds that slide like a bend, at phone and computer sizes. **Not checked:** the new display with a real harmonica.
- **Next:** Po tries it and says if the bubble is too jumpy or too strict.

### 2026-12-27: The chosen trains
- **Asked for:** "Keep original diatonic and use chromatic 2 but make it look more oriental express".
- **Added:** a new chromatic train: a midnight blue and brass night express in the snow, with twelve round holes and the slide button at its right end.
- **Changed:** the diatonic has its first picture and teal pages back. The chromatic's pages and hole picture are midnight blue and brass to match. The home screen icon shows the diatonic train.
- **Removed, and why:** train pair 1 from the app, because Po chose others. It stays in `design/trains.html`.
- **Kept as it was:** everything else.
- **Decisions:** "oriental express" was read as the classic Orient Express sleeping cars: midnight blue, brass lining, cream roof. The lettering says "Night Express", because the real name belongs to a company.
- **Checked:** the automatic tests, and every screen in a browser at phone and computer sizes. **Not checked:** a real phone, a real harmonica, the live address.
- **Next:** Po switches on GitHub Pages and tries the app.

### 2026-12-27: The real app, and three pairs of trains
- **Asked for:** "Okay build it." Then: "Can you change the whole train design? Two train should now look the same with just different holes amount give me some desing prototype first".
- **Added:** the app in `docs/`: daily practice for all 11 stages, listening through the microphone, tests that mark themselves with an undo, progress saved on the device, backup and load, use without internet, home screen icons, automatic updates. Three pairs of train designs in `design/trains.html`, drawn by `design/trains.mjs`. Tests in `tests/`.
- **Changed:** the on-screen chromatic is now gold and burgundy with round holes and a slide button, and each harmonica has its own page colours, because the fault Po saw in the trains was in the hole pictures too.
- **Removed, and why:** the old train picture, because both harmonicas shared it; the preview bar, which was only for the preview.
- **Kept as it was:** lessons, stages, tests and tools from the approved preview.
- **Decisions:** "now look the same" was read as "not look the same", because the two old trains were the same drawing. Pair 1 is in the app until Po chooses, because it is the one recommended. All stages were built together, not stage 1 alone, because their content was already written for the preview. The daily practice plans are the AI's judgement. Clean time only counts while one note sounds. There are no streaks or reminders.
- **Checked:** 28 tests of the note finding, content and saving, and 15 checks of the whole app in a browser with computer-made harmonica sounds, at 360, 390 and 1280 px, light and dark. **Not checked:** a real harmonica, a real phone, Safari, the live address.
- **Next:** Po switches on GitHub Pages and picks the trains, then tries it with his harmonica.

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
