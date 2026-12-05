# The Tiny Japanese Toolkit: product and flows brief

A brief for redesigning the web app. It explains what the product is, every page and state, the main flows, and the edge cases a design has to cover. It describes what exists and what is required. It does not prescribe a visual style.

**How to read this brief**

- It describes the app as it is on the working branch (`claude/review-fixes`), which has fixes that are not live yet. Where the branch changes something a user can see, the text says **Branch change**. The live site is the `main` branch.
- Colours, fonts and other visual tokens in section 8 come from the **live** site. The branch darkened the orange, darkened grey text and dropped one Japanese font weight. The owner rejected those changes and they will be undone.
- All interface copy is quoted exactly. Japanese is followed by an English gloss where it helps.
- The owner's view of the current UI: "simple, it works, but too AI-generated looking". Earlier visual explorations are at https://claude.ai/artifact/9s1zx8cgzkg7MvsXnWtEiE. They are optional reference only.

---

## 1. Product summary

### What it is

The Tiny Japanese Toolkit is a free, static website for people teaching themselves Japanese. It has four drill modes, a picture diary, and reference pages:

| Area | What the learner does |
|---|---|
| Conjugations | Sees a word (verb, い-adjective, な-adjective or noun) and a target form such as te-form, and types the conjugated form. |
| Kanji: Read | Sees a word written in kanji (always a verb, for example 覚える) and types its reading in kana (おぼえる). |
| Kanji: Remember | A four-option multiple-choice quiz about single kanji. It asks for the meaning, the reading, or the kanji that matches an English meaning. |
| Kanji: Write | Draws a single kanji stroke by stroke on a grid, in the correct order, with live feedback on each stroke. |
| Picture diary (絵日記, "picture diary") | Draws a picture, adds photos and text stickers, and writes a few lines of Japanese, vertical or horizontal, with automatic furigana (small reading aids above kanji). The page can be downloaded as a PNG. |
| Learn pages | Two long reference pages: verb conjugation rules, and kanji basics. |
| Progress | Accuracy, streaks, per-item history, cleared kanji, recent sessions, and backup or restore. |

The site was made by one person, Brian, a learner living in Japan. It is part of his newsletter brand, The Tiny Wisdom. The About page is his personal letter. The footer asks visitors to subscribe to the newsletter.

### Audience

- Self-studying adults preparing for the JLPT (Japanese Language Proficiency Test, levels N5, the easiest, to N1, the hardest), or following a textbook.
- Some learners prefer the Japanese school-grade order for kanji (Grade 1 to 6 for elementary school, then "Grade 8" for the remaining standard kanji). The app supports both level systems through one global switch.
- They practise in short bursts on a phone or laptop. Many can type romaji (Japanese written in Latin letters) but not kana, so romaji is converted to kana as they type.

### Core loop

1. Pick a mode, then set filters (level, word type, question type, session length). Filters are remembered.
2. Answer a fixed-length session, 3 to 30 items. Each answer gets immediate feedback with the correct answer, the rule, a kanji breakdown and example sentences.
3. See a score. Every answer is saved to Progress on this device.
4. Items you keep getting wrong become **critical**: seen at least twice with under 60% correct. They get a "Practice N critical items" shortcut.
5. A kanji answered correctly 5 times in a row, in any kanji mode, becomes **cleared**. Cleared kanji are hidden from quizzes until the learner opts back in.

### What's distinctive

- Covers 13 conjugation forms for verbs, both adjective types and nouns, not just verbs. Each piece of feedback has a rule table specific to the verb class, for example the godan te-form sound changes.
- Checking is lenient where Japanese is: kanji or kana answers both count, and accepted variants (for example ではない for じゃない, or the colloquial ら-dropped potential) are marked "also correct" with a note.
- Stroke-order writing with per-stroke checks (direction, position, shape).
- A picture diary with vertical writing (縦書き, tategaki) and automatic furigana, generated in the browser.
- No signup, no ads, no tracking. Everything stays in the browser.

### Constraints the design must respect

| Constraint | What it means for design |
|---|---|
| Static site on GitHub Pages under `/thetinyjapanese/` | No server, so no accounts, sync, email or push notifications. Each page is a separate URL that can be bookmarked. |
| All data is in the browser's localStorage | Progress, streaks, diary, filters and preferences belong to one browser on one device. Clearing site data erases everything. Storage is small (about 5 MB), and diary images fill it quickly. |
| No login | Never show "Sign in", profile or "sync across devices". Moving data between devices means downloading a backup file and restoring it on the other device (branch). |
| Data loads on demand | The vocabulary list (about 900 KB), stroke shapes, the Japanese font and the furigana dictionary (about 18 MB, cached after first use) load only when a page needs them. Loading states are real. |
| Content is generated from open dictionaries | Meanings can be long, terse, or full of semicolons. See the edge cases. |

---

## 2. Sitemap and navigation

### Routes

**13 distinct pages, reached by 14 URLs** (`/verbs` is an alias of `/conjugations`). There are also two app-wide screens that are not pages: the loading placeholder and the crash screen.

| # | URL | Page (browser title before " · The Tiny Japanese Toolkit") | Purpose | In nav? |
|---|---|---|---|---|
| 1 | `/` | The Tiny Japanese Toolkit | Home. Pitch and five mode cards. | Logo |
| 2 | `/conjugations` (alias `/verbs`) | Conjugations | Conjugation drill: filters, then the session. | Practice › Conjugation › Practice |
| 3 | `/results` | Session results | Score of the conjugation session just finished. Empty if there is none. | No |
| 4 | `/learn` | Learn conjugations | Reference: verb groups and conjugation rules. | Practice › Conjugation › Learn |
| 5 | `/kanji` | Kanji recognition | Kanji Read drill: type the reading. | Practice › Kanji › Read |
| 6 | `/kanji/remember` | Kanji remember | Kanji multiple-choice drill. | Practice › Kanji › Remember |
| 7 | `/kanji/write` | Kanji writing | Stroke-order drawing drill. | Practice › Kanji › Write |
| 8 | `/kanji/learn` | Learn kanji | Reference: scripts, readings, radicals, level systems. | Practice › Kanji › Learn |
| 9 | `/diary` | Diary | List of diary entries and a "New entry" button. | Diary |
| 10 | `/diary/:id` | Diary entry | Editor for one entry. | No (from the list) |
| 11 | `/progress` | Progress | Stats, history, cleared kanji, backup and restore, reset. | Progress |
| 12 | `/about` | About | Creator's letter and acknowledgements. | About |
| 13 | any other URL | Page not found | 404 with ways back. | No |

Notes:
- `/conjugations` and `/results` share one in-memory session. That is why results survive the move to `/results` but not a page reload.
- `/verbs?critical=1`, `/kanji?critical=1` and `/kanji/remember?critical=1` start a critical-items session straight away. Progress links to the first two.
- An unknown diary id (`/diary/abc`) does not show a 404. It quietly redirects to `/diary`.

### Header (every page except the crash screen)

A sticky bar across the top with the logo on the left, which links home. The logo is an orange rounded rectangle with "THE TINY JAPANESE TOOLKIT" and a small illustration.

**Desktop and tablet (640 px and wider)**, left to right on the right-hand side:
- **Practice ▾**: one dropdown with two labelled groups.
  - "Kanji": Read, Remember, Write, Learn
  - a divider
  - "Conjugation": Practice, Learn
- **Diary**, **Progress** and **About** as plain links.
- **Theme toggle**: a round icon button, moon in light mode and sun in dark mode. Its accessible name is "Switch to dark mode" or "Switch to light mode".
- Active state: a muted background behind the current item. Practice is highlighted on any `/kanji…` page, `/conjugations`, `/verbs` and `/learn`, but not on `/results`.

**Mobile (under 640 px)**: the theme toggle and a hamburger button ("Open menu") open one dropdown:
- "Kanji": Read, Remember, Write, Learn
- "Conjugation": Practice, Learn
- Diary, Progress, About

The mobile menu has no active state.

The JLPT/Grade switch is **not** in the header. It sits inside every practice filter panel (see LevelPicker in section 4). The Kanji Learn page wrongly says you can switch "in the header".

### Footer (every page)

A centred block with The Tiny Wisdom logo, which has light and dark versions and links to thetinywisdom.com, and the line "If you enjoy this website and would love to support me, please subscribe to my newsletter at www.thetinywisdom.com."

### Cross-links between pages

| From | Links to |
|---|---|
| Home cards | Diary, Read, Remember, Write, Conjugations. The Learn pages and Progress are not on Home. |
| Kanji Read (filter screen) | "Or practice writing kanji by hand →" (Write), "Or try multiple-choice remember mode →" (Remember) |
| Kanji Remember (filter screen) | "Or type the reading instead →" (Read), "Or learn to write kanji →" (Write) |
| Kanji Write (filter screen) | "Or learn to recognize kanji →" (Read), "Or try multiple-choice remember mode →" (Remember) |
| A finished kanji session (all three modes) | "View progress" |
| Results | "View progress", "New session", "Back to home" |
| Results, empty | "Start conjugations", "Practice kanji", "Back home", "View progress" |
| Progress, Critical filter | "Practice critical verbs" (`/verbs?critical=1`) or "Practice critical kanji" (`/kanji?critical=1`) |
| Kanji Learn | "Ready? Start practicing →" (Kanji Read) |
| Conjugation Learn | None. A designer may want to add links to practice. |
| Diary entry | "All entries" (back to the list) |
| 404 | "Back home", "Practice kanji", "Practice conjugations", "Open diary" |
| Error and storage toasts | Mention "the Progress page" in text, with no link |

---

## 3. Global elements and states

### Loading placeholder

Each page's code loads when it is first opened. While it loads, the whole screen shows the background colour with a centred, small, muted "Loading…". This usually flashes briefly. On a slow connection it can last seconds, for example while the vocabulary list loads on `/conjugations`.

### Crash screen (Branch change: new)

If a page throws an error, a full-screen message replaces the app. There is no header or footer.
- Heading: "This page stopped working"
- Body: "Your progress is saved in this browser and is not affected. Reload the page to try again."
- Buttons: "Reload page" (primary), "Go to the home page" (outlined)

On live, a crash shows a blank page.

### Toasts (notifications)

Toasts appear at the bottom right and follow the theme. Every toast in the app:

| Trigger | Style | Copy | Duration |
|---|---|---|---|
| Storage full or blocked while saving progress or diary (at most once a minute) (branch) | Error, with a close button | "Progress isn't being saved: this browser's storage is full or blocked." Description: "Download a backup from the Progress page, then delete diary entries you no longer need." | Stays until closed |
| Diary entry deleted (branch) | Neutral, with an **Undo** action | "Entry from 2026年 12月 5日（土） deleted" | 8 s |
| Couldn't create diary entry (branch) | Error | "Unable to create an entry: this browser's storage is full or blocked. Delete an old entry, then try again." | 4 s |
| Couldn't delete diary entry (branch) | Error | "Unable to delete the entry. Reload the page and try again." | 4 s |
| Diary autosave failed | Error | "Unable to save: this browser's storage is full. Download a backup from the Progress page, then delete entries you no longer need." (Live: "Couldn't save — this device's storage is full.") | 4 s |
| Image couldn't be added to the diary | Error | "Couldn't add that image." | 4 s |
| Diary PNG download failed | Error | "Couldn't create the image. Please try again." | 4 s |
| Backup restored (branch) | Success | "Backup restored: 12 practice items and 3 diary entries." (singular and plural handled) | 4 s |
| Wrong file chosen for restore (branch) | Error | "“notes.json” isn't a Tiny Japanese backup. Choose the .json file you downloaded here." | 4 s |
| Restore hit full storage (branch) | Error | "Unable to restore: this browser's storage is full. Delete some diary entries, then try again." | 4 s |
| Old-domain data imported automatically | Neutral | "Welcome back — we restored the progress from your earlier visits." | 4 s |

### Screen-reader announcements (Branch change: new)

Every typed or multiple-choice drill has a hidden polite live region that is always in the page. After each answer it says, for example, "Correct." or "Incorrect. The answer is のんで." Kanji Read says "Incorrect. The reading is おぼえる." Remember says "Skipped. The answer is ほん." when skipped. A redesign must keep this region in place before any feedback appears, not mount it together with the message. Write mode has no announcements today.

### Scroll

Opening a new page scrolls to the top. Back and forward keep the browser's scroll position. (Branch change: new.)

---

## 4. Page-by-page spec

### Shared building blocks

Several pages reuse the same pieces. They are described once here.

**Filter chip**: a small pill button that is either on or off. When on it is filled with the foreground colour and the text is inverted; when off it is outlined with muted text; when unavailable it is faded and can't be pressed. Pressing a chip toggles it. The last selected chip in a group can't be turned off: the press is ignored, with no message.

**LevelPicker**: used at the top of every practice filter panel.
- Label "JLPT level" or "School grade".
- On the right, a compact segmented switch "JLPT | Grade" and a "?" help button ("About level systems"). The help popover says:
  - Title "JLPT vs School Grade".
  - Body "JLPT buckets kanji by exam level (N5 ≈ 100, N4 ≈ 300, N3 ≈ 650). School Grade follows the order Japanese children learn them (G1–G6 = elementary, G8 = junior high / high school). Both cover the same kanji — just different grouping."
- Chips: N5 N4 N3 N2 N1, or G1 G2 G3 G4 G5 G6 G8.
  - In Grade mode each chip has a tooltip with the nearest Kanken level (Kanken is a Japanese kanji proficiency test), for example "漢検10級" for G1 and "漢検4級〜2級" for G8.
  - A note under the chips reads "G1–G6 are elementary years 1–6 (roughly 漢検10級〜5級)."
- The JLPT/Grade switch is **global**. Flipping it changes every mode and the Progress page, other open tabs included, and resets every mode's level selection to its default (N5, or G1).

**HelpHint "?"**: a 16 px circled question mark with a 24 px hit area. It opens a popover on tap, click, Enter or Space. (Branch change: on live these were hover-only tooltips, unusable on touch and keyboard.)

**Session header row**: "Question 3 of 10" on the left. On the right, a running clock "⏱ 1:23" that starts at 0:00 when the session starts.

**Under a running session**, on all four drill pages:
- the text link "Need to take a break? End session", which returns to the filter screen immediately, with no confirmation;
- a collapsed "Adjust filters" disclosure that holds the same filter panel. Changes apply to the next question or session.

**Feedback panel**: appears below the question card after each answer. It has a green tint and border when correct, or an orange tint and border when incorrect or skipped. It starts with a small solid badge reading "Correct", "Incorrect" or "Skipped".

**Kanji breakdown** (inside feedback): for each kanji in the word, the large character and its English meaning. A small table follows with rows "On" (Chinese-derived readings), "Kun" (native readings) and "Radicals" (component parts, each with an English name, for example 木 tree). Rows with no data are left out.

**Examples** (inside feedback): up to a few Japanese sentences, each with an English translation under it. The block is hidden when there are none.

**Repetition note** (inside feedback): "You've seen this 4× (50% correct)", shown from the second time an item is seen.

---

### 4.1 Home (`/`)

**Purpose**: explain the site in one line and get the learner into a mode.

**Content, in order**
1. Header.
2. H1 "The Tiny Japanese Toolkit". This H1 uses the sans-serif display weight, unlike every other page, which uses the serif.
3. Tagline: "Master kanji readings and verb conjugations. JLPT N5–N1, no signup, no fluff. 一緒に日本語、上手になろう！" ("Let's get good at Japanese together!").
4. A grid of five cards. On desktop it is two wide cards on the first row and three on the second; on mobile, one column. Each card has a large Japanese word, a title, one line of description and "Start →".

| Japanese | Title | Description | Goes to |
|---|---|---|---|
| 絵日記 | Picture Diary | Illustrate your day & practice your sentences with picture diary. | /diary |
| 読み | Read | See a kanji, type its reading. With radical breakdowns. | /kanji |
| 覚え | Remember | Multiple-choice quiz on meaning, reading, and kanji. | /kanji/remember |
| 書き | Write | Draw kanji stroke by stroke with live feedback. | /kanji/write |
| 活用 | Conjugations | Verbs, い/な-adjectives and nouns — polite ↔ casual, te-form, negatives, and more. | /conjugations |

5. Footer.

**States**: one state. Home shows nothing personal: no streak, no "continue where you left off", no first-visit welcome. The only time-based message is the legacy-import toast, which can appear on any page.

---

### 4.2 Conjugations (`/conjugations`, `/verbs`)

**Purpose**: drill conjugation. The page has two modes, the filter screen and the running session.

#### Filter screen (idle)

1. H1 "Conjugations Practice".
2. Sub-line "Verbs, い/な-adjectives and nouns · JLPT N5–N1. Based on data from EDRDG (JMdict)." The source name is a link.
3. **Filters** card. The heading "Filters" sits on the left, and on the right a live count, for example "521 words available".
   - LevelPicker. Default N5.
   - "Word type": Verb, い-adjective, な-adjective, Noun. All on by default.
   - "Verb class": Ichidan, Godan, する, 来る. Shown only while Verb is selected.
   - "Question type", with two text buttons on the right: "All" and "Basics only". There are four labelled groups. Every chip has a "?" HelpHint beside it.
     - "Basics · tense × polarity": Non-past +, Non-past −, Past +, Past −. The prompt is polite and the answer is plain, for example 飲みます → 飲む.
     - "Connecting & commands": Te-form, Imperative.
     - "Modality & conditionals": Potential, Volitional, たら, ば.
     - "Voice (verbs only)": Passive, Causative, Caus.-passive. Faded and disabled when no selected word type supports them, for example nouns only.
   - "Session length": 5, 10, 15, 20, 30. Default 10.
4. **Start session**: a full-width, tall, orange primary button.
5. If there are critical items: an outlined orange button "Practice 4 critical items" (capped at the session length), with a note under it: "A form becomes “critical” after you’ve seen it at least twice and got it right less than 60% of the time."

Filters are saved and restored on the next visit.

#### Running session

1. Session header row: "Question 1 of 10" and the clock.
2. **Question card**
   - Top row: two toggle chips, "Furigana" and "English" (both off by default and remembered), and on the right a pill with the target form and a "?" HelpHint, for example "Te-form", "Past negative · Polite → plain", or "Conditional (ば/なら)" for nouns and な-adjectives.
   - **Prompt**: large Japanese text.
     - For the four basic forms it is the polite form, for example 飲みました.
     - For every other form it is the dictionary form, for example 飲む.
     - Furigana on adds the reading above each kanji as ruby (small reading text).
     - When two words share a spelling but have different readings (辛い is からい or つらい), the reading always shows under the prompt.
     - When two words share both spelling and reading, the English meaning always shows. Otherwise "English" toggles it.
   - **Answer input**: one large centred field.
     - Placeholder "type romaji or kana…". Accessible name "Your answer". Marked as Japanese.
     - Romaji converts to hiragana as you type: "nonde" becomes のんで. Unfinished letters stay as Latin until they resolve, so "ky" stays "ky" until a vowel arrives.
     - A Japanese keyboard (IME) works too. Kanji answers are accepted.
   - **Buttons**: "Check answer" (orange, wide, disabled while the field is empty) and "Skip" (ghost, accessible name "Skip question").
3. "Need to take a break? End session" and "Adjust filters".

#### Feedback state (after Check or Skip)

- The input locks, showing what was typed. The buttons are replaced by one full-width dark button, "Next question", or "See results" on the last item. Enter also advances.
- The live region announces the result.
- **Feedback panel**, in order:
  1. Badge "Correct" or "Incorrect". Skipped answers show "Incorrect" here, with an empty "Yours" row.
  2. When an accepted variant matched, a line with the bold label "colloquial / also correct" followed by the note, for example "also correct" or "colloquial; written: 食べられる".
  3. Three aligned rows:
     - "Question": the prompt in kana.
     - "Answer" (when correct) or "Correct" (when wrong): the expected form, with the changed ending highlighted. For example, for 飲む and te-form the ending んで is highlighted.
     - "Yours": the learner's answer, struck through. Shown only when wrong.
  4. Two columns: "Dictionary" (headword with the reading in brackets, for example "忘れる (わすれる)") and "Class" (for example "Ichidan (る-verb)", "Godan (-む)", "Noun").
  5. "Meaning": the full dictionary gloss, which can be long.
  6. "Rule": a sentence, or a three-column table. For godan te-form, for example, it is a nine-row table of Ending / Becomes / Example, with a footnote "Exception: 行く → 行って."
  7. Examples, when available.
  8. Repetition note.

#### Finished

The page moves to `/results` by itself. This replaces the history entry, so Back skips the finished session (Branch change: on live, coming back to `/conjugations` bounced straight to results again).

#### States table

| State | What shows |
|---|---|
| First visit | Filter screen with defaults (N5, all types, all questions, 10). No critical button. |
| Returning learner with weak items | Filter screen plus the "Practice N critical items" button. |
| No words match the filters | The count reads "0 words available". **Start session stays enabled and does nothing when pressed.** There is no message. Design needs a proper empty state. |
| Answering | Question card, empty input, Check disabled until something is typed. |
| Correct | Green panel. Announced "Correct." |
| Correct with variant | Green panel plus the "colloquial / also correct" line. |
| Incorrect | Orange panel with the Correct and Yours rows. |
| Skipped | Orange panel, empty Yours, badge "Incorrect". |
| Last item in feedback | Button reads "See results". |
| Loading | "Loading…" placeholder while the vocabulary list (about 900 KB) downloads. Japanese text shows in the system font until Noto Sans JP arrives. |

---

### 4.3 Results (`/results`)

**Purpose**: summary of the conjugation session just finished. Kanji modes do not use this page.

**With a finished session**
1. H1 "Session complete".
2. Very large percentage, for example "80%".
3. "Score: 8 / 10".
4. "All-time: 72% across 140 answers · View progress". This counts all modes, not only conjugations.
5. "By question type" card: one row per form that appeared, for example "Te-form 1/2" or "Past negative · Polite → plain 0/2".
6. Two buttons: "New session" (orange; starts another session with the same filters and returns to `/conjugations`) and "Back to home" (outlined; also clears the session).

There is no list of the items you got wrong, though the data exists in memory.

**Empty state** (opened directly, after a reload, or in a new tab):
- H1 "No session yet".
- Body "Results show up after you finish a conjugation session. Nothing is saved here until then — your other practice still lives on this device."
- Buttons "Start conjugations" (orange), "Practice kanji", "Back home", "View progress".

---

### 4.4 Kanji Read (`/kanji`)

**Purpose**: read vocabulary written in kanji. The cards are verbs that contain kanji, for example 覚える → おぼえる. There are 101 cards at N5 and about 2,000 in total.

#### Filter screen

1. H1 "Kanji recognition", sub-line "See a kanji, type its reading. JLPT N5–N1."
2. Two accent text links to Write and Remember (see cross-links).
3. **Finished only**: a small card with "Score: 7 / 10" and "View progress".
4. A count line, for example "101 kanji in selected levels".
5. Filter card:
   - LevelPicker.
   - "Session length": 5, 10, 20, 30. Default 10.
   - "Cleared kanji": one toggle chip reading "Hiding cleared" or "Including cleared", plus "12 hidden" when some are hidden.
6. "Start session", or "Start another session" after a finished one. Orange. Disabled when the count is 0.
7. Either "Practice N critical items" (outlined orange) or the line "No critical kanji items — nice work."
8. Note: "A kanji becomes “critical” after you’ve seen it at least twice and got the reading right less than 60% of the time."

#### Running session

- Session header row.
- Question card:
  - Top row: an "English" toggle chip (shows the meaning under the word) and on the right a level pill ("N5" or "Grade 2").
  - The word in very large type.
  - Input with placeholder "type the reading…", converting romaji live. Katakana answers also count.
  - "Check answer" and "Skip".
- Feedback panel:
  - Badge "Correct" or "Incorrect". A skip shows "Incorrect".
  - Two columns, "Kanji" and "Reading".
  - "Meaning".
  - Kanji breakdown for each character.
  - Examples and the repetition note.
- Button "Next question" or "See results". Enter advances.

#### Finished

There is no separate page. The filter screen returns with the score card on top.

#### States

| State | Notes |
|---|---|
| First visit | Count, filters, "No critical kanji items — nice work." |
| Pool empty (every kanji cleared and hidden) | "0 kanji in selected levels", Start disabled. No other explanation. |
| Correct, incorrect, skipped | As described. Only the single reading stored for that word is accepted. |
| Finished | Score card above the filters. The button reads "Start another session". |
| Counter quirk (current bug) | During feedback the header reads "Question 1 of 11" instead of "of 10". The total briefly counts one extra. Remember and Write have the same bug. A redesign should show a stable total. |

---

### 4.5 Kanji Remember (`/kanji/remember`)

**Purpose**: a quick multiple-choice check on single kanji, 79 at N5. Each kanji has a meaning, a main reading and a few common readings tied to example words.

#### Filter screen

The same layout as Kanji Read, with these differences:
- H1 "Kanji remember", sub-line "Multiple choice — meaning, reading, or kanji. JLPT N5–N1."
- Links "Or type the reading instead →" and "Or learn to write kanji →".
- An extra filter, "Question types": Meaning, Reading, Kanji. All on by default.
- The critical note reads "A kanji becomes “critical” after you've seen it at least twice and got it right less than 60% of the time."
- No link elsewhere in the app leads to its critical session.

#### Running session

- Session header row.
- Question card:
  - Top row: a level pill ("N5", "Grade 1", or "Grade —" when a kanji has no school grade) and a type pill with a "?" HelpHint. The type pills read:
    - "Meaning: You see a kanji. Pick its English meaning."
    - "Reading: You see a kanji. Pick how it's read in kana."
    - "Kanji: You see an English meaning. Pick the matching kanji."
  - Prompt: a huge kanji, or for the Kanji type a medium-size English meaning.
  - A 2×2 grid of choice buttons. Kanji choices are large and the others medium.
  - "Skip" (ghost, full width).
- Picking a choice answers immediately. There is no confirm step and no number-key shortcut.
  - The correct choice turns green.
  - A wrong pick turns orange.
  - The other choices fade to 60%.
  - All choices lock.
- Then an orange "Next question" or "See results" button appears. Enter also advances.
- Feedback panel:
  - Badge "Correct", "Incorrect" or "Skipped".
  - "Kanji" (large).
  - "Reading" with the main reading, plus a small list of taught readings, for example "ほん on · 本（ほん）". The list can include a 熟字訓 marker (a special whole-word reading) or a note.
  - "Meaning".
  - Kanji breakdown, Examples, and the repetition note.

#### Finished

The filter screen with the score card.

#### States

The same as Kanji Read, plus a Skipped badge that differs from Incorrect.

---

### 4.6 Kanji Write (`/kanji/write`)

**Purpose**: learn stroke order by drawing. The pool is the single kanji found in the level's verbs that have stroke data, 89 at N5.

#### Filter screen

- H1 "Kanji writing", sub-line "Draw each kanji stroke-by-stroke with your mouse or finger."
- Links "Or learn to recognize kanji →" and "Or try multiple-choice remember mode →".
- Finished: score card "Score: 4 / 5" and "View progress". This counts cards completed, even with retries.
- Count line: "Loading stroke data…" at first, then "89 kanji available in selected levels".
- Filter card:
  - LevelPicker.
  - "Session length": 3, 5, 10, 20. Default 5.
  - "Cleared kanji" chip.
- "Start session". Disabled while stroke data is loading or the pool is empty.
- There is no critical-items button in this mode.
- Credit line: "Stroke data from KanjiVG (CC-BY-SA 3.0)." The name is a link.

#### Running session

- Header row: "Kanji 1 of 5" on the left, "Stroke 1 of 9" on the right. There is **no timer** in this mode.
- Card:
  1. The kanji (medium), its meaning, and its reading in small type.
  2. **Writing area**: a square of at most 320 px with a faint dashed cross guide. It fills narrow screens (Branch change: on live it was a fixed 320 px and overflowed at 320 px wide).
     - Accessible name: "Writing area. Draw the strokes in order with a mouse, pen or finger."
     - Accepted strokes stay drawn.
     - Only one finger draws; a second touch is ignored.
  3. A message line under the canvas:
     - "Nice stroke ✓" in green for about 0.6 s, or
     - an orange hint for about 1.4 s, with a short shake of the canvas. The hints are "Wrong direction — check where the stroke should start and end.", "Wrong position — try drawing it closer to where it belongs.", "Shape doesn't quite match — show hint to see the stroke." and "Stroke too short."
  4. While drawing, four buttons:
     - "Show next stroke" / "Hide hint": a translucent orange guide for the next stroke, with a start dot.
     - "Show full outline" / "Hide outline": a grey outline of every stroke.
     - "Clear": erases the drawn strokes and starts again. Mistakes still count.
     - "Skip".
  5. When the card is over, the canvas locks and shows:
     - "Completed! No mistakes." or "Completed! 2 retries." in green, or "Skipped." in muted grey (Branch change: on live a skipped card had no way forward);
     - buttons "Replay animation" (draws the strokes in order) and "Next kanji" (orange; "See results" on the last card).
- "Need to take a break? End session" and "Adjust filters".

#### States

| State | What shows |
|---|---|
| Stroke index loading (filter screen) | "Loading stroke data…", Start disabled. |
| Card loading | "Loading strokes…" in the canvas area (announced). |
| Stroke data failed to download (branch) | "Unable to load the stroke data. Check your connection and try again." and a "Try again" button. |
| Kanji has no stroke data (branch) | "No stroke data for this kanji. Skip it to continue." |
| Drawing | Canvas live, hint buttons. |
| Good stroke or bad stroke | Flash messages as above. |
| Completed or skipped | Summary line, Replay, Next. |
| Finished | Filter screen with the score card. |

Scoring quirk: the on-screen score counts every completed card. Progress counts a card as correct only if it was completed with no mistakes.

---

### 4.7 Learn conjugations (`/learn`)

**Purpose**: a long reference page. There is no interaction apart from scrolling tables.

**Content, in order**
1. H1 "Learn the basics", sub-line "Verb groups and adjective types — the foundation behind every transformation."
2. "Verb groups":
   - Intro.
   - A 4-column table (Group / Common name / How to identify / Examples) with three rows: Godan, Ichidan, Irregular.
   - An orange callout listing 12 look-alike godan verbs, for example "帰る (かえる) — to return home".
3. "The four basic forms": a table of Form × Group 1 (飲む) / Group 2 (食べる) / Group 3 (する).
4. "The Godan negative swap": a 9-row table (Ending / Becomes / Example), and a callout about な-adjectives that end in い (きれい, 嫌い).
5. "Beyond the basics": nine cards, one per form (Te-form, Potential, Volitional, Imperative, Conditional たら, Provisional ば, Passive, Causative, Causative-passive). Each card has:
   - a header with the form, its meaning and its use;
   - a 3-row table (Group 1, 2, 3 × Rule / Example);
   - an "In use" sample sentence with its English translation.
6. A final callout comparing たら and ば.

Wide tables scroll sideways inside their box. They have a minimum width of 520 to 640 px. Each scroll box is focusable by keyboard and labelled (Branch change: new).

States: one state.

---

### 4.8 Learn kanji (`/kanji/learn`)

**Purpose**: an introduction to kanji for beginners.

**Content, in order**
1. H1 "Learn the basics of kanji", sub-line "What kanji are, how they're read, and how to start recognizing them."
2. "What is kanji?": intro and a callout on how many kanji each JLPT level needs.
3. "JLPT vs School Grade": a 4-column comparison table and a callout, "Both cover the same kanji…". The intro wrongly says the switch is "in the header".
4. "On'yomi vs Kun'yomi": a table and the callout "Don't try to memorize every reading."
5. "Radicals — the building blocks": a table of six radicals with a large glyph, meaning and example kanji, and a note that every answer screen shows a radical breakdown.
6. "How to read a word with kanji": two worked examples, 食べる and 学校.
7. "Tips for getting started": four bullets and the link "Ready? Start practicing →".

States: one state.

---

### 4.9 Diary list (`/diary`)

**Purpose**: list the learner's picture-diary pages and start a new one.

**Content**
1. H1 "Diary".
2. Sub-line "Illustrate your day, practice your sentences." and "Traditional Japanese picture diary (絵日記) with Furigana support."
3. "New entry" button (dark primary with a plus icon). It creates an entry dated today and opens it.
4. A grid of entry cards: one column on mobile, two from 640 px, three from 1024 px. Newest date first. Each card has:
   - a 4:3 thumbnail on the diary-paper colour. It shows only the pen drawing, not photos or text stickers. An entry that was never edited shows "No drawing yet"; once anything has been edited, the thumbnail is the pen layer, which is blank if nothing was drawn;
   - the date in Japanese, for example "2026年 12月 5日（土）";
   - the first line of the written text, cut off with an ellipsis, or "…" when there is none;
   - a delete button (trash icon) in the corner. On devices with a mouse it appears on hover or keyboard focus; on touch devices it is always visible, at 44 px. Its accessible name is "Delete entry from 2026年 12月 5日（土）".

**States**

| State | What shows |
|---|---|
| Empty | A notebook icon and "No entries yet. Your diary is saved on this device only." |
| With entries | The grid. |
| After deleting (branch) | The card disappears at once and a toast offers Undo for 8 seconds. On live, deletion was immediate and final. |
| Storage full when creating | Error toast. No navigation. |
| Unreadable diary data | The list appears empty. The broken data is set aside, and a new entry starts a fresh diary. |
| Changed in another tab | The list refreshes by itself. |

---

### 4.10 Diary entry (`/diary/:id`)

**Purpose**: compose one picture-diary page. It is the richest screen in the app.

**Layout, top to bottom**

1. **Top bar**: "← All entries" on the left. On the right, a small "Saved" label that fades in for about 1.2 s after each autosave, and an outlined "Download" button with an icon.
2. **Date field**: the label "Date" and a native date picker. Changing it updates the Japanese date heading.
3. **The paper**: a card in the diary-paper colour, and the part that gets exported.
   1. Japanese date heading, for example "2026年 12月 5日（土）".
   2. **Drawing toolbar**, attached to the top of the canvas and scrolling sideways if it is narrow. The drawing tools are on the left and the edit actions on the right.

      | Control | Accessible name | Behaviour |
      |---|---|---|
      | Arrow | Select | Default tool. Move, select or marquee-select stickers and pen strokes. |
      | Pencil ▾ | Pen settings | Selects the pen and opens a popover with 7 crayon colours and 3 sizes. |
      | Eraser | Eraser | Erases pen strokes. |
      | Image+ | Add image | Opens a file picker for one or more images. Pasting an image from the clipboard also works. |
      | T | Add text | Adds a text sticker. Its default text is 今日はどんな一日だった？ ("How was your day?"). |
      | Copy | Duplicate selected item | Disabled with nothing selected. Ctrl/Cmd+C or D also duplicate. |
      | Undo / Redo | Undo drawing / Redo drawing | Up to 50 steps. Covers strokes and stickers. |
      | Trash | Clear drawing | Clears all strokes, photos and stickers. There is no confirmation; Undo restores. |

      The crayon colours, each a swatch with its name as the accessible name, are Ink #3A2A24, Blue #2F6FB5, Sky #7EC1E0, Pink #EF4C7C, Yellow #F2CF3F, Teal #37B3A3 and Brown #8A5A3B. The sizes are S, M and L.

   3. **Canvas**: 4:3, holding pen strokes, photos and text stickers.
      - Selected items get an orange outline. A single selection also gets a 16 px round resize handle at its bottom-right corner.
      - Double-click a text sticker to edit it. An empty sticker shows テキスト ("text").
      - Delete or Backspace removes the selection. Ctrl/Cmd+A selects everything.
      - Pen strokes are drawn over photos.
   4. **Text toolbar**:
      - Input mode on the left: あ (hiragana: romaji converts to hiragana), ア (katakana) or A (no conversion). The choice is remembered.
      - Writing direction on the right: 縦書き (vertical, the default) or 横書き (horizontal).
   5. **Writing area**: a ruled box with a fixed height of about 27rem.
      - Vertical mode: columns run right to left, with the number of columns fitted to the width (about 36 px each).
      - Horizontal mode: exactly 12 ruled lines.
      - Placeholder: ここに日記を書きましょう… ("Let's write your diary here…").
      - **Furigana**: while the box is not focused and the text contains kanji, readings appear above the kanji. They are generated automatically, and there is no on/off control. While typing, furigana is hidden.
      - **Overflow**: text that would go past the last line or column is silently refused, so the box keeps its previous text.
   6. **Export-only footer**: "The Tiny Japanese Toolkit" and "www.thetinyjapanese.com". It appears only in the downloaded PNG, where the toolbars are hidden.

**Autosave**: about 0.8 s after the last change. Pending changes are also saved when leaving the page, switching tabs or closing it (Branch change: on live, changes made in the last moment before leaving could be lost, and merely opening an entry counted as an edit). There is no manual Save button.

**Download**: renders the paper (without toolbars) to a PNG named `enikki-2026-12-05.png`.

**States**

| State | What shows |
|---|---|
| New entry | Today's date, an empty canvas, placeholder text, vertical mode, the select tool. |
| Unknown id | Redirects to `/diary`. No message. |
| Drawing, selecting, editing text | As above. |
| Furigana dictionary loading | Text shows without ruby. Ruby appears about 1 s later on first use, or after the 18 MB dictionary downloads on a slow line. It is cached after that, so a later visit works offline. |
| Furigana unavailable (offline on first use, or a download error) | Text stays without ruby. No message. |
| Saved | The "Saved" label flashes. |
| Save failed (storage full) | Error toast. The edits stay on screen but are not stored. |
| Large image added | Downscaled to 900 px on the long edge and compressed: JPEG for photos, WebP for others (Branch change: live stores PNG, which is much larger). |
| Image failed | "Couldn't add that image." |
| Export failed | "Couldn't create the image. Please try again." |

---

### 4.11 Progress (`/progress`)

**Purpose**: show what the learner has done on this device, help them review weak items, and protect their data.

**Content, in order**

1. H1 "Your progress", sub-line "Saved on this device. You won't see this on your other devices."
2. **Four summary tiles**, in two columns on mobile and four on desktop:
   - "Accuracy", for example 72%. This counts every answer in every mode.
   - "Answered", for example 140.
   - "Sessions", for example 12. Only the last 20 sessions are stored, so this tile never goes above 20.
   - "Day streak", for example 3, with "best 9" under it when the best is higher.
3. **Per-item section**
   - Two tabs: "Verbs (34)" and "Kanji (21)". The numbers are items seen. Despite its name, the Verbs tab also holds adjectives and nouns.
   - Level filter chips: "All levels", N5…N1 (or G1…G8), and "Critical" (styled in orange).
   - With Critical selected, a note "Seen 2+ times with under 60% accuracy." and, when there are items, a link "Practice critical verbs" or "Practice critical kanji".
   - **Verbs tab**: a scrolling list, at most about 384 px tall and sorted by most seen. Each row has:
     - the item, for example "食べる · Te-form";
     - the meaning, for example "to eat";
     - the accuracy on the right: green from 80%, plain from 60%, orange below 60%;
     - "5× seen".
   - **Kanji tab**: every kanji in the catalogue, not just the ones practised, in groups per level ("N5", with "3 / 79 cleared" on the right). Each group is a grid of 3 to 8 columns. Each tile has:
     - the kanji;
     - a short meaning, cut off if long;
     - "4× seen" when seen;
     - a 5-segment streak bar: orange segments for the current run of correct answers, all green with a check mark once cleared.

     Tiles are ordered cleared first, then by streak, then by times seen.
   - **Kanji detail dialog** (opens when a tile is clicked):
     - the large kanji and its JLPT level (always JLPT, even in Grade mode), with a check mark if cleared;
     - the full meaning;
     - "Kun" and "On" readings;
     - radical chips;
     - "Streak" bar and "3/5". If cleared: "Cleared — hidden from quizzes. Put back in rotation";
     - a stats table: "Read mode", "Write mode", "Remember mode", "Total", each with a percentage (or "—") and correct/seen.
4. **Cleared kanji** (only when there are some):
   - Heading, and "6 hidden from quizzes".
   - Note "Mastered after 5 correct answers in a row. Tap the × to put one back in rotation."
   - Chips of each kanji with "×". Tapping one un-clears it immediately, with no undo.
5. **Recent sessions** (only when there are some): up to 20 rows like "Dec 5 · kanji-remember   8/10 (80%)". The mode shows as its raw internal name: verb, kanji, kanji-remember or kanji-write. A designer should give these proper labels.
6. **Back up your progress** (branch, new):
   - Text: "Progress and diary entries live only in this browser. Download a backup to keep them safe, or to move them to another device. Restoring adds the backup to what's here; nothing is deleted."
   - Buttons "Download backup", which saves `tiny-japanese-backup-2026-12-05.json`, and "Restore from file", which opens a file picker and is disabled while working.
7. **Reset progress**: a small underlined text link, shown only when something has been answered. It opens a confirmation dialog:
   - Title "Reset all progress?".
   - Body "This permanently clears every stat, session, and streak stored in this browser. Diary entries are kept. Download a backup first if you might want them back." (Branch change: live said "…stored on this device. There's no undo.")
   - Buttons "Cancel" and a red "Reset progress" (live: a neutral "Reset").

**States**

| State | What shows |
|---|---|
| First visit | Tiles at 0% / 0 / 0 / 0. Verbs tab: "You haven't answered any questions yet." The Kanji tab still shows the full catalogue grid, all unseen. No Cleared, Recent or Reset. Backup is shown. |
| Some practice | As described. |
| Verbs filter with nothing at that level | "No verb progress for N3 yet." |
| Critical, nothing critical | "No critical verbs — nice work." or "No critical kanji — nice work." |
| Kanji filter with no match | "No kanji match this filter." |
| Corrupt stored data | The broken part is copied aside and treated as empty. The page renders. There is no message. |
| Changed in another tab | Updates live. |

---

### 4.12 About (`/about`)

1. H1 "About", sub-line "Why this tool exists."
2. A personal letter of eight short paragraphs. It begins "Hey there, thanks for trying out this tool. I've been living in Japan for a while…", ends with "Let's get good at Japanese together. 一緒に日本語、上手になろう！", and is signed "Your friend, Brian."
3. "Acknowledgements": three people, two with Instagram links, and the six open data sources (JMdict, KRADFILE / KRADFILE2, jlpt-vocab API, KANJIDIC2, Tanaka Corpus, KanjiVG), each with one line. A licence note follows with a link to CC BY-SA 4.0.

States: one state. The text sets the tone: warm, first-person and modest ("this tool won't make you magically good at Japanese").

---

### 4.13 Page not found (any unknown URL)

- A small orange "404" label.
- H1 "This page isn’t here".
- Body "That address isn’t part of the practice tool. Head home, or jump straight into a session."
- Buttons "Back home" (orange), "Practice kanji", "Practice conjugations", "Open diary".
- Header and footer as normal.

---

## 5. Happy-path flows

### 5.1 Conjugation practice through to results

1. Home → the **活用 Conjugations** card, or Practice › Conjugation › Practice.
2. The filter screen shows "521 words available" at N5. The learner taps **N4** as well, so the count updates, and taps **Basics only**.
3. Taps **Start session**. The question card shows "Question 1 of 10", the clock starts, and the input is focused.
4. The prompt is 飲みました with the pill "Past affirmative · Polite → plain". The learner types `nonda`, which becomes のんだ live.
5. **Check answer**. The green panel shows Correct, Question のみました, Answer のんだ (ending highlighted), Dictionary 飲む (のむ), Class Godan (-む), Meaning, a Rule table, and examples. The screen reader hears "Correct."
6. Enter, or **Next question**. The next item is 食べません → the learner types たべる by mistake, then Check. The orange panel shows Correct たべない and Yours たべる struck through, plus the ichidan rule.
7. Repeat until item 10. The button reads **See results**.
8. `/results` shows "Session complete", "80%", "Score: 8 / 10", the all-time line, and the per-form breakdown.
9. **New session** starts again with the same filters. **Back to home** clears the session and goes home. **View progress** opens Progress.

Alternative paths:
- **Skip** records the item as wrong and shows the answer.
- **End session** returns to the filters. Items already answered stay recorded, but no session is added to Recent sessions.
- From Progress › Verbs › Critical › **Practice critical verbs**, the page opens and starts a critical session at once.

### 5.2 Kanji Read

1. Practice › Kanji › **Read**. The count reads "101 kanji in selected levels".
2. **Start session**. The card shows 覚える with the pill "N5".
3. The learner types `oboeru`, which becomes おぼえる, then **Check answer**.
4. The green panel shows Kanji 覚える, Reading おぼえる, Meaning "to memorize; to memorise", and a breakdown of 覚 (On カク, Kun おぼ.える / さ.める, Radicals 見 see, 尚 esteem, 冖 cover).
5. After the last card, **See results** returns to the filter screen with "Score: 7 / 10" and "View progress".
6. Each correct answer adds to the streak of every kanji in the word. Five in a row clears a kanji.

### 5.3 Kanji Remember

1. Practice › Kanji › **Remember**. Optionally untick "Kanji" under Question types.
2. **Start session**. The card shows 本 with the pill "Reading ?". The choices are ほん / あと / よん / せい.
3. The learner taps **ほん**. It turns green, the others fade, and the green panel shows the taught readings and an example: この本を読みました。 "I read this book."
4. **Next question**, or Enter. At the end, the filter screen shows the score card.

### 5.4 Kanji Write

1. Practice › Kanji › **Write**. "Loading stroke data…" changes to "89 kanji available in selected levels", and Start becomes active.
2. **Start session**. The card shows 洗 "to wash; to cleanse" あらう, "Kanji 1 of 5", "Stroke 1 of 9".
3. The learner draws stroke 1. If it is wrong: "Wrong position — try drawing it closer to where it belongs." and the canvas shakes. They tap **Show next stroke**, see the orange guide with a start dot, and redraw: "Nice stroke ✓".
4. They continue through stroke 9. The canvas locks: "Completed! 1 retry."
5. **Replay animation** (optional), then **Next kanji**. After the last card, **See results** returns to the filter screen with the score.

### 5.5 Writing a diary entry

1. Header **Diary** → **New entry**. This creates today's entry and opens the editor.
2. Pick **Pen**: the popover opens. Choose Pink and M, then draw a picture on the canvas.
3. **Add image**: choose a photo. It appears selected and can be dragged or resized from the corner handle.
4. **Add text**: a sticker appears saying 今日はどんな一日だった？. Double-click to edit it.
5. In the writing area, with あ mode and 縦書き, type `kyouhagakkouniikimashita`. It converts to hiragana live. Use the computer's IME to turn it into kanji: 今日は学校に行きました。
6. Click outside. Furigana appears: きょう over 今日, がっこう over 学校, い over 行. "Saved" flashes.
7. **Download** saves `enikki-2026-12-05.png`, the paper without toolbars and with the small footer credit.
8. "← All entries": the new card is at the top of the grid.
9. Delete from the list: the card disappears and a toast says "Entry from … deleted" with **Undo** for 8 seconds (branch).

### 5.6 Checking progress

1. Header **Progress**. The tiles show Accuracy, Answered, Sessions and Day streak.
2. **Verbs** tab, then **Critical**. The list shows weak forms, with the link **Practice critical verbs**.
3. **Kanji** tab. Browse the N5 grid and click 本: the dialog shows the per-mode stats and the streak bar.
4. In "Cleared kanji", tap × on a kanji to put it back into quizzes.
5. Scroll to **Recent sessions** for the last 20 sessions.

### 5.7 Backup and restore (branch)

1. On device A: Progress → **Download backup**. The browser saves `tiny-japanese-backup-2026-12-05.json`.
2. Move the file to device B: email, cloud drive, AirDrop and so on. The app does not help with this step.
3. On device B: Progress → **Restore from file** → choose the file.
4. Toast: "Backup restored: 34 practice items and 3 diary entries." Data is merged, not replaced:
   - for each practice item, the record with more answers wins;
   - diary entries from both devices are kept, the most recently edited version winning;
   - preferences (filters, level system, kana mode) are taken from the backup.
5. Wrong file: "“notes.json” isn't a Tiny Japanese backup. Choose the .json file you downloaded here."

### 5.8 Switching level system

1. On any practice filter screen, tap **Grade** in the JLPT | Grade switch beside the level label.
2. The label changes to "School grade", the chips become G1…G8 with G1 selected, and the help note appears. The count updates.
3. Every other mode and the Progress level chips also switch to Grade. Each mode's level selection resets to G1, and Progress resets to "All levels".
4. Tap the **?** beside the switch to read "JLPT vs School Grade".

### 5.9 Switching theme

1. Tap the moon icon in the header. The page switches to dark at once, with transitions suppressed so it doesn't flicker. The icon becomes a sun.
2. The choice is remembered and applied before the page draws on the next visit.
3. The default is always light. The operating system's dark-mode setting is ignored. The choice does not sync to other open tabs until they reload.

---

## 6. Edge cases

### Storage and data

| Case | Current behaviour | Design needs |
|---|---|---|
| Storage full or blocked (private mode, quota) | Practice still works, but saving fails. One persistent error toast, at most once a minute, says progress isn't being saved and suggests a backup. The diary shows its own error toasts. Filters and preferences silently fail to save. | A clear, calm persistent warning. Consider a banner instead of a toast, and a route to Backup and Diary clean-up. |
| Huge diary images | Downscaled to 900 px and compressed, but each still takes tens to hundreds of KB. Every entry also stores a 1200×900 PNG of the pen layer. A few photo-heavy entries can fill the roughly 5 MB quota, after which autosave fails. | Show a storage meter or warn about size, and make "delete old entries" and "download backup" easy to find. |
| Corrupt stored data | Unreadable progress or diary data is copied aside (kept, not deleted) and the app continues as if empty. No message. | Optional: a gentle notice that some data couldn't be read, with a backup suggestion. |
| Restore of a wrong file | Error toast naming the file. | Keep the error specific. |
| Restore merges, never replaces | Items deleted on this device can come back from a backup. Diary entries deleted here reappear after restoring an older backup. | Say "adds to" clearly; "nothing is deleted" is the current wording. |
| Reset progress | Clears stats, sessions, streaks and cleared kanji. Keeps the diary. Confirmation dialog. No undo. | Destructive styling, and suggest a backup first. |
| Clearing site data or switching browser | Everything is gone. | Repeat the "only in this browser" message where people invest effort: Diary, Progress. |

### Filters and sessions

| Case | Current behaviour | Design needs |
|---|---|---|
| No questions match the filters (conjugations) | "0 words available". Start session stays clickable and does nothing. | A disabled Start button with an explanation and a "reset filters" action. |
| Last chip in a group | Can't be deselected. Taps are ignored silently. | Make the rule visible, or give feedback. |
| Voice forms with no verbs selected | The Passive, Causative and Caus.-passive chips are faded and disabled. | Explain why (a "verbs only" label exists). |
| Kanji pool empty (all cleared and hidden) | Count "0 kanji in selected levels", Start disabled. | Suggest "Include cleared" or another level. |
| Fewer items than the session length | The session is shorter, for example the critical session uses min(critical count, length). Kanji modes take what the pool has. | The header total must match. |
| Counter jumps to N+1 during feedback | Bug in all three kanji modes: "Question 1 of 11". | Use a stable "x of N". |
| Session timer | Starts at 0:00 on the first question and counts up in real time, including feedback time and time with the tab hidden. There is no pause, and it isn't saved or shown on results. Write mode has no timer. Screen readers get the label "Session time 1:23". | Decide whether the timer is needed and whether it can be hidden. It must not cause layout shift: digits are tabular. |
| Leaving mid-session (nav link, Back, reload, closing the tab) | The session is lost with no warning. Answers already given stay in Progress; no session is recorded. The filter screen shows on return. | Decide whether to warn or resume. At least, don't imply the session was saved. |
| Back button after results | Returns to the page before the session, not to the finished session (branch fix). From the filter screen, Back simply leaves. | Consistent. |
| "End session" | Immediate, no confirmation. The learner is back on filters. | A low-emphasis action; maybe confirm when many answers were given. |
| Critical deep link with nothing critical | `/kanji?critical=1` shows the normal filter screen. Progress computes "critical kanji" per character across all modes, while Kanji Read uses its own per-word stats, so the link can land on "No critical kanji items — nice work." | Avoid promising a session the destination can't start. |
| Changing filters during a session | "Adjust filters" changes apply to later questions (conjugations) or the next session (kanji). Switching the level system mid-session resets levels. | Make the effect clear. |

### Input

| Case | Current behaviour | Design needs |
|---|---|---|
| Partial romaji | Unfinished letters stay Latin until they resolve. For example "ky", or "n", which waits because it could become ん or な. On Check, a trailing n becomes ん. | The input must show mixed Latin and kana gracefully. |
| Double consonants | "kk", "tt" and so on become っ. Mistyping "zzz" shows "っっz". | Nothing extra; the feedback shows the answer as typed. |
| Unconvertible letters ("q", "x" alone) | Stay Latin and are marked wrong. | Optional hint. |
| IME (Japanese keyboard) input | Kana and kanji pass through untouched. Enter while the IME is composing may submit the form in some browsers. | Test Enter handling with IME composition. |
| Katakana answer | Counted the same as hiragana. | None. |
| Accepted variants | Correct, with the label "colloquial / also correct" and a note, for example "colloquial; written: 食べられる", "also correct (愛す)", or ではない for じゃない. | A distinct "correct, but…" treatment, not an error. |
| Enter key | In feedback, Enter goes to the next question. Holding Enter doesn't skip several (branch fix). | Keep a clear focus target, the Next button. |
| Mobile keyboards | Inputs turn off autocorrect, autocapitalise and spellcheck. | Leave room for the on-screen keyboard: input and Check must stay visible. |

### Content length and language

| Case | Example | Design needs |
|---|---|---|
| Long meanings | 下町 = "low-lying part of a city (usu. containing shops, factories, etc.); Shitamachi (low-lying area of eastern Tokyo near Tokyo Bay, incl. Asakusa, Shitaya, …)", over 200 characters. | Feedback "Meaning" must wrap. Remember choices with meanings can be long and must not overflow the 2×2 grid. Progress kanji tiles cut meanings off. |
| Long prompts | Causative-passive answers such as わすれさせられる (8 kana), or longer for compound する verbs. Prompt type is 36–48 px. | Must fit 320 px. Prompts are set not to break inside words. |
| Ambiguous spellings | 辛い (からい / つらい): the reading shows under the prompt. 付ける / 点ける (both つける): the English meaning shows. | Space for an optional sub-line under the prompt. |
| Kanji with no grade | Remember pill "Grade —". | None. |
| Mixed scripts | UI copy is English. Japanese is always tagged as Japanese so it gets the Japanese font. | Every Japanese string needs the language tag (see section 8). |
| Long diary text | Hard limit of the visible lines or columns. Extra input is refused silently. | Show that the page is full. |

### Loading, network and deploys

| Case | Current behaviour | Design needs |
|---|---|---|
| First load of a page | "Loading…" text while its code loads. | A designed loading state, ideally per page. |
| Fonts | Latin fonts load with the page. Japanese text first renders in the system Japanese font and swaps to Noto Sans JP when it arrives. | The layout must not jump when the font swaps. |
| Stroke data | Index: "Loading stroke data…". Per card: "Loading strokes…". Failure: message and "Try again". Missing: "Skip it to continue". If the index itself fails, the pool is 0 with no message. | Loading, error and missing states for the canvas. |
| Furigana dictionary | First use downloads about 18 MB in the background. Text shows without ruby until ready. Cached afterwards. A failure shows text without ruby, with no message. | Optional subtle "adding furigana…" indicator. Handle the no-ruby fallback. |
| Offline | No offline mode. Pages already loaded keep working, and saving works. Opening a page not visited yet fails. | Optional offline notice. |
| Stale deploy | If a new version is deployed while a tab is open, the next page change may ask for files that no longer exist. The app reloads itself once to pick up the new version. If that also fails within 10 seconds, the crash screen appears. | The crash screen needs design. |
| Crash | "This page stopped working" with Reload and Home. | Design it as part of the system, not a raw fallback. |

### Multiple tabs and devices

| Case | Current behaviour |
|---|---|
| Two tabs practising | Each answer is read-modify-written fresh, and Progress pages in other tabs update live. Sessions themselves are per tab. |
| Same diary entry open in two tabs | The last autosave wins. The list in other tabs refreshes. |
| Level system | Syncs across tabs immediately. |
| Theme, filters | Do not sync until reload. |
| Other devices | Never sync. A backup file is the only route. |

### Legacy import

There is no prompt. The site used to live at other addresses (japanese.thetinywisdom.com, thetinyjapanese.com, tinyjapanese.com, with and without www). When the app loads, it quietly checks those addresses in hidden frames, for up to 6 seconds, for old progress and diary data. It stops checking once every address has answered. If it finds some, it merges it in and shows the toast "Welcome back — we restored the progress from your earlier visits." On the branch, addresses that didn't answer are retried on up to three visits; on live the check ran only once, even if everything timed out. A designer may want to give this moment more presence, or let people see what was imported.

### Not found

- Unknown URL: the 404 page with four ways out.
- Unknown diary id: a silent redirect to the diary list. Consider a short "That entry no longer exists" message.
- Results with no session: the "No session yet" empty state.

### Other behaviour found in the code

- **Streak display**: "Day streak" updates only when an answer is recorded. If the learner skips days, the tile still shows the old streak until they next answer, and only then drops to 1.
- **Sessions tile** maxes out at 20 because only the last 20 sessions are stored.
- **Write mode score versus stats**: the on-screen score counts completed cards. Progress counts only cards with no mistakes.
- **The diary thumbnail** omits photos and text stickers.
- **The diary "Clear drawing"** (trash) wipes photos and stickers too, with no confirmation. Undo restores.
- **A diary text sticker** can only be edited by double-click, so there is no touch or keyboard path. Its resize handle is 16 px, below the 24 px target.
- **The Progress dialog** shows the JLPT level even in Grade mode.
- **Recent sessions** show internal mode names.
- **Copy mismatch**: Kanji Learn tells people the JLPT/Grade switch is "in the header". It isn't.

---

## 7. Data the UI shows

### A question

| Mode | What the learner sees | Example |
|---|---|---|
| Conjugation, basic form | A polite form plus the target "Past affirmative · Polite → plain" | Prompt 飲みました, answer 飲んだ / のんだ |
| Conjugation, other form | The dictionary form plus the target form | Prompt 飲む with "Te-form", answer 飲んで / のんで |
| Conjugation, noun or な-adjective | The word plus the copula form | Prompt 元気 with "Conditional (ば/なら)", answer 元気なら (であれば also correct) |
| Kanji Read | A verb in kanji plus the level | 覚える (N5), answer おぼえる |
| Remember, Meaning | A kanji, then 4 English options | 本 → "book; origin" / "after" / "four" / "life" |
| Remember, Reading | A kanji, then 4 kana options | 本 → ほん / あと / よん / せい |
| Remember, Kanji | An English meaning, then 4 kanji | "river" → 川 / 山 / 木 / 口 |
| Write | A kanji with its meaning and reading, plus the stroke count | 洗 "to wash; to cleanse" あらう, 9 strokes |

Each word has a dictionary form, a reading, an English meaning (semicolon-separated senses), a word type, a class (for example Godan -む, Ichidan, い-adjective, Noun) and a JLPT level.

### Feedback

A verdict (Correct, Incorrect or Skipped; and "also correct" with a note), the expected answer with the changed part highlighted, what the learner typed, the dictionary form and reading, the class, the full meaning, a rule (a sentence or a small table), a kanji breakdown (meaning, on and kun readings, named radicals), up to a few example sentences with translations, and "You've seen this 4× (50% correct)".

### A session result

- Conjugations: percentage (80%), "Score: 8 / 10", "All-time: 72% across 140 answers", and a breakdown by form ("Te-form 1/2").
- Kanji modes: "Score: 7 / 10" only.
- Every finished session is stored as: mode, date, correct, total. The last 20 are kept.

### Progress stats and streaks

| Data | Meaning | Example |
|---|---|---|
| Accuracy | All correct answers ÷ all answers, all modes | 72% |
| Answered | Total answers | 140 |
| Sessions | Finished sessions, max 20 | 12 |
| Day streak | Consecutive calendar days with at least one answer, plus the best ever | 3 (best 9) |
| Item stat | Per conjugation form or per kanji: times seen, times correct, last seen | "食べる · Te-form — to eat — 60% — 5× seen" |
| Critical | Seen 2 or more times and under 60% correct | — |
| Kanji streak | Correct answers in a row for one character, across Read, Write and Remember | 3/5 |
| Cleared | Streak reached 5. Hidden from quizzes until put back | 本 ✓ |

### A diary entry

A date (shown as 2026年 12月 5日（土）, meaning 5 December 2026, Saturday), a writing direction (vertical or horizontal), up to about 12 lines or columns of Japanese text, pen strokes (colour, size, eraser), and placed items. Images are stored as compressed pictures with a position and size; text stickers have text, size and colour. Each entry also has a last-edited time. Example: "今日は友だちと公園に行きました。さくらがきれいでした。" ("Today I went to the park with a friend. The cherry blossoms were beautiful."), with a crayon drawing of a tree and one photo.

### Preferences

Per-mode filters, the level system (JLPT or Grade), the diary kana mode, and the theme. All are remembered in the browser. All except the theme travel inside a backup.

---

## 8. Today's design system (from the live site)

These are the **live** values. The branch's darker orange, darker grey text and dropped Japanese weight are rejected and not listed. The hex codes are converted from the HSL tokens. Feedback backgrounds and borders are used with transparency (shown as a percentage).

### Colour tokens: light (default)

| Token | Hex | Used for |
|---|---|---|
| background | #EFEEEB | Page ("warm stone"; brand #EFEEEA) |
| foreground | #1A1A1A | Body text |
| card / popover | #F6F6F3 | Cards, dialogs, popovers, menus |
| primary | #1A1A1A | Dark buttons (Next question, New entry) |
| primary-foreground | #EFEEEB | Text on dark buttons |
| secondary | #E3E2DD | Secondary surfaces, the selected diary tool |
| muted | #DEDDD8 | Pills, table headers, active nav background |
| muted-foreground | #6B6B6B | Secondary text, labels |
| accent / orange / ring | #EB692D | Brand orange (brand reference #ED612B): main CTAs, links, focus ring, critical, ghost stroke guide |
| accent-foreground | #EFEEEB | Text on orange buttons |
| orange-light | #FCE8DE | Learn-page callouts |
| destructive | #DC2828 | Reset confirmation (branch) |
| border / input | #D9D8D3 | Borders, input outlines |
| feedback-correct-bg | #EFFBF5 at 85% | Correct panel |
| feedback-correct-border | #339966 at 45% | Correct panel border |
| feedback-correct-text | #1D7247 | Correct text, "Nice stroke ✓" |
| feedback-incorrect-bg | #FDF0E7 at 90% | Incorrect panel |
| feedback-incorrect-border | #EB692D at 55% | Incorrect panel border |
| feedback-incorrect-text | #A13F12 | Incorrect text, stroke hints, diff highlight |
| feedback-badge-correct | #2D8659 with #FFFFFF text | "Correct" badge |
| feedback-badge-incorrect | #EB692D with #FFFFFF text | "Incorrect" badge |
| diary-paper | #F8F6F2 | Diary paper |
| diary-rule | #C2BFB7 | Diary ruled lines |
| (not a token) | Tailwind emerald 500 / 600 / 700 | Cleared kanji, high-accuracy text on Progress |

Shadows: "card", a soft 12 px blur at 8% black, and "float", a 32 px blur at 14%.

### Colour tokens: dark

| Token | Hex |
|---|---|
| background | #181716 |
| foreground | #EDECE8 |
| card / popover | #201F1D |
| primary | #EDECE8 (primary-foreground #181716) |
| secondary / muted | #2B2927 |
| muted-foreground | #ABA8A0 |
| accent / orange / ring | #ED733B |
| accent-foreground | #FFFFFF |
| orange-light | #4F3022 |
| destructive | #CF3030 |
| border | #363330 (input #3B3835) |
| feedback-correct-bg / border / text | #1C4A33 at 55% / #39AC73 at 50% / #99E6BF |
| feedback-incorrect-bg / border / text | #623118 at 60% / #ED733B at 50% / #F5B689 |
| feedback-badge-correct | #2A6F4D with #FFFFFF |
| feedback-badge-incorrect | #C35522 with #FFFFFF |
| diary-paper / diary-rule | #23211F / #4B4744 |

### Contrast problems in the live palette

These must be solved in the redesign without simply darkening the brand orange; the owner rejected that.

| Pair | Ratio | Where it shows |
|---|---|---|
| Orange #EB692D as text on the page | 2.75:1 | Links ("Or try…", "Start →", "Critical", 404 label) |
| Stone #EFEEEB text on orange | 2.75:1 | Every orange button (Start session, Check answer) |
| White on orange badge | 3.19:1 | "Incorrect" badge |
| Muted grey #6B6B6B on muted #DEDDD8 | 3.92:1 | Table headers, pills |
| Dark mode: white on orange #ED733B | 2.95:1 | Orange buttons in dark mode |
| Destructive button text | 4.13:1 (light) / 4.31:1 (dark) | Reset confirmation |

Pairs that pass: body text (15:1), muted grey on page or card (4.6–4.9:1), feedback text on card (5.5–6:1), and all dark-mode text on surfaces (6:1 or more).

### Typography

| Family | Weights loaded | Where it's used |
|---|---|---|
| **DM Sans** (variable) | 100–1000, normal and italic | Body text, UI, buttons, labels, inputs, toasts. Home H1 at weight 800. |
| **DM Serif Display** | 400, normal and italic | H1–H3 on every page, the large percentage on Results, Progress tile numbers, Latin text inside prompts and answers |
| **Noto Sans JP** | 400, 500, 700 | Every Japanese string. Japanese inside a "serif" context (prompts, answers, kanji) switches to Noto Sans JP 500 so it doesn't fall back to a mismatched serif. Diary text uses Noto Sans JP throughout. |

Styling conventions today:
- Small uppercase, letter-spaced labels for section names ("SESSION LENGTH", "MEANING").
- Prompts at 36–72 px. Body text at 14 px. Microcopy at 10–12 px.
- Furigana is rendered as real ruby: 14 px sans in muted grey in practice, half size in the diary.

Branch change: Noto Sans JP is now split by character range and loaded without blocking the first paint, so a page downloads only the glyphs it shows. The 500 weight was dropped there; that drop is rejected and 500 will return.

### Shape, spacing and layout

- Radius token 0.5 rem (8 px). Medium is 6 px and small 4 px. Home cards use 12 px. Chips, pills and the theme toggle are fully rounded.
- Content widths: about 1152 px for standard pages (Home, Learn, Progress, Diary list, About) and about 896 px for practice and diary-entry pages. Side padding is 16 px, or 24 px from 640 px.
- Breakpoints (Tailwind defaults): 640 (sm), 768 (md), 1024 (lg).
- Motion:
  - colour transitions on hover;
  - Home cards lift 2 px on hover;
  - the stroke canvas shakes for 0.35 s on a bad stroke;
  - the stroke replay animation;
  - fades on menus and dialogs.

### Components in use

- **shadcn/ui (Radix)** components used by pages: Button (default, outline, ghost, secondary; sizes default, sm, icon), Input, Dropdown Menu (nav), Popover (help hints, level help, pen settings), Dialog (kanji detail), Alert Dialog (reset), Tooltip (provider only), and Sonner toasts. Many other shadcn components are installed but unused.
- **Native elements**: date input (diary), file inputs (image, restore), and `<details>` ("Adjust filters").
- Custom: filter chips, segmented JLPT/Grade switch, practice cards, feedback panel, kanji tiles with streak bars, writing canvas, diary canvas and stage, ruled diary text area.
- **lucide icons**: ChevronDown, Menu, Moon, Sun, ArrowRight, ArrowLeft, Download, Upload, Plus, Trash2, NotebookPen, HelpCircle, MousePointer2, Pencil, Eraser, ImagePlus, Type, Copy, Undo2, Redo2, and X (dialog close).
- Two text glyphs act as icons: "⏱" for the timer and "?" in help buttons. A custom inline SVG check mark marks cleared kanji.
- **Brand assets**: the app logo (orange badge), The Tiny Wisdom logo (light and dark versions), favicon, social share image.

---

## 9. Hard requirements

### Accessibility

| Requirement | Detail |
|---|---|
| Text contrast 4.5:1 or more | All text, including text on orange buttons, orange links, pills, badges, table headers and placeholder text, in both themes. Large display text (24 px+, or 19 px+ bold) needs 3:1. Non-text UI such as chip borders and focus rings needs 3:1. |
| Live feedback announcements | A polite live region present at all times announces "Correct." or "Incorrect. The answer is …" for each answer, in every drill. Write mode should gain this. |
| Labelled inputs | Answer fields named "Your answer". Every icon-only button has an accessible name (as listed in section 4). |
| Help works by tap and keyboard | "?" hints are buttons that open popovers. No hover-only tooltips for important information. Kanken tooltips on Grade chips are currently hover-only. |
| Toggle state exposed | Every on/off chip and segmented control exposes its pressed state. Today the conjugation filter chips, the JLPT/Grade switch, the diary kana and direction switches, and the pen colours and sizes do. The kanji-mode filter chips, the level chips, the Furigana and English toggles, and the Progress filter chips and tabs do not yet. |
| Reduced motion | When the OS asks for reduced motion, remove travel, zoom and shake (card lift, stroke shake, stroke replay should be instant or optional), keeping simple fades. Added on the branch. |
| Keyboard-scrollable tables | Any table that scrolls sideways sits in a labelled, focusable region with a visible focus ring. The feedback rule tables and the Progress verb list don't do this yet. |
| Targets of 24 px or more | All tap targets at least 24×24 px, including chips, help buttons (24 px hit area), text links and diary handles. Today the conjugation chips are 28 px tall, the kanji-mode and Progress chips about 24 px, and the diary resize handle 16 px. |
| Works at 320 px | No horizontal page scroll at 320 px wide (checked: Conjugations, Write, Diary entry and Progress all fit today). Prompts, the 2×2 choices, the writing canvas and the diary toolbars must fit. |
| Focus | Visible focus on every control. After an answer, focus moves to Next. On a new question, focus returns to the input. |
| Language tagging | The page language is English. Every Japanese string is tagged as Japanese, so screen readers switch voice and the Japanese font applies. |
| Drawing alternatives | Canvas drawing can't be done by keyboard. Write mode is inherently pointer-based, so the rest of the app must not depend on it. |

### Breakpoints and layout

- The header switches between full nav and a hamburger menu at 640 px.
- Home cards: one column below 768 px, a two-plus-three layout above.
- The Diary list grid has 1, 2 or 3 columns. The Progress kanji grid has 3, 4, 6 or 8 columns.
- Practice pages are centred, at most about 896 px wide.
- Design at least 320, 375, 768 and 1280 widths. The mobile on-screen keyboard must not hide the answer input or Check button.

### Dark mode

- Full parity: every surface, the feedback states, the diary paper, the canvas grid, the logo variants and toasts.
- A manual toggle in the header, remembered, applied before the first paint so there is no flash. Today it defaults to light; whether to follow the OS setting is an open question.

### Japanese typography

- **Ruby / furigana**: real ruby markup above kanji, in conjugation prompts (optional) and diary text (automatic). Leave enough line height for ruby (prompts use 1.6). Ruby must align with its kanji, including in vertical text.
- **Vertical diary text**: right-to-left columns with ruled column lines, the column count fitted to the width, and ruby to the right of vertical text. Punctuation must rotate or position correctly, as the browser does natively.
- **Kana input**: answer fields are tagged Japanese, accept romaji with live conversion, and work with IMEs. Keep the font size at least 16 px on mobile so iOS doesn't zoom (today it is 20 px).
- Japanese words must not break mid-word in prompts.
- Japanese display text (kanji prompts, 4-character kana card titles) uses Noto Sans JP medium; avoid synthetic bold or italic on Japanese.

### Performance

- Fonts are self-hosted and subset-loaded. Noto Sans JP is split by character range so each page downloads only the glyphs it uses, and it never blocks the first paint (branch). Avoid adding new Japanese font families or weights casually, since each costs hundreds of KB.
- Heavy data loads only when needed: the vocabulary (about 900 KB) on practice, progress and diary-entry pages; stroke data, split into 64 small files so a session downloads only the files for its kanji; and the 18 MB furigana dictionary on first diary use, cached afterwards. Designs should not require that data on Home.
- No external CDNs, analytics or third-party embeds, apart from the hidden legacy-import frames. Everything is static.
- Avoid layout shift: timer digits are tabular, and loading states should reserve the space of the content they replace (the canvas square, the card height).

---

## 10. What the branch changes that users can see (summary)

| Area | Live (`main`) | Branch |
|---|---|---|
| Site name in tab titles | "The Tiny Japanese Practice Tool" | "The Tiny Japanese Toolkit" (matches the on-page H1) |
| Help "?" hints | Hover tooltips, nested inside chips | Tap and keyboard popovers beside the chips |
| Screen-reader result announcements | None | Polite live region in Conjugations, Read and Remember |
| Crash | Blank page | "This page stopped working" screen |
| Storage full | Silent loss of progress | Persistent warning toast |
| Backup and restore | None | Panel on Progress |
| Reset dialog | "There's no undo.", neutral "Reset" | Mentions diary kept and backup, red "Reset progress" |
| Diary delete | Immediate | Undo toast, 8 s |
| Diary autosave | Could drop the last edit; opening counted as an edit | Flushes on leave, and opening doesn't save |
| Diary images | Stored as PNG | JPEG or WebP, much smaller |
| Write mode | Fixed 320 px canvas; Skip could leave you stuck; no load error | Fluid canvas, "Skipped." state with Next, load error and missing-data states |
| Results and Back | Back to Conjugations bounced to Results | Back works normally |
| Romaji | "hon" submitted as ほn (marked wrong) | Trailing n becomes ほん on submit; more spellings convert (matcha, shimbun, v-sounds) |
| More accepted answers | — | More variants accepted (よい for いい, 愛さない and similar) |
| Legacy import | One attempt only | Retries unanswered old addresses on up to 3 visits |
| Learn tables | Scroll by mouse or touch only | Focusable, labelled scroll regions |
| Scroll position | Kept from the previous page | Each new page opens at the top |
| Reduced motion | Not handled | Animations and transitions cut to near zero |
| Visual tokens | As in section 8 | Darker orange, darker grey, no Noto Sans JP 500, near-black text on dark-mode orange. **Rejected; will be reverted.** |

---

## 11. Open questions for the designer

1. **Orange and contrast.** The brand orange fails 4.5:1 as text and behind light text, and darkening it was rejected. How should orange be used: large or bold only, dark text on orange, orange as a non-text accent? And what carries links and primary actions?
2. **The dark-mode accent.** The branch also changed the text on orange buttons in dark mode to near-black (6:1) instead of white (2.95:1). Is that kept, or solved another way?
3. **Should Home become personal?** Show a streak, critical items or "continue" for returning learners, and a short "how it works" for first-time visitors?
4. **One results pattern for all modes?** Conjugations has a results page; the kanji modes show a small score card on the filter screen. Unify them, and show the items the learner missed?
5. **Filter density.** The conjugation filter panel has 4 groups and 13 question chips with help. Should it be progressive, for example presets plus "Customise"? Where should the global JLPT/Grade switch live: header, settings, or each panel as now?
6. **Leaving a session.** Warn before leaving, auto-resume, or keep it disposable?
7. **The timer.** Keep it, make it optional, or drop it? Should Write mode have one?
8. **Theme default.** Follow the OS setting, and offer a "System" option?
9. **Storage visibility.** Show how full storage is, and nudge backups (for example after a number of diary entries or a long streak)?
10. **Legacy import moment.** Keep it as a quiet toast, or make it a visible "We found your old progress" screen with details?
11. **Diary on touch.** How should text stickers be edited and deleted without double-click and the Delete key? Should there be a delete control for the selection, distinct from "Clear all"?
12. **Diary furigana control.** Furigana is automatic and appears only when not typing. Add a toggle, or show a loading state while the dictionary downloads?
13. **Progress naming.** "Verbs" tab really means all conjugation items; "Recent sessions" shows internal names. What should these be called?
14. **Learn pages.** Should they link into practice, for example "Practise te-form" from its rule card, and be reachable from the feedback panel?
15. **Kanji Read content.** It only uses verbs. Is the "Read" name, and the "See a kanji, type its reading" description, right for word-level cards?
16. **Branding.** How prominent should The Tiny Wisdom (newsletter) and Brian's personal voice be across the app, beyond About and the footer?
