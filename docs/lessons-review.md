# Lessons review: `/learn` and `/kanji/learn`

Reviewed 2026-12-05 against the working tree (HEAD `606918c`). Visuals were judged against the live palette from `45adfa4:src/index.css`. The working tree still holds the rejected darker orange and grey, so the screenshots injected the `45adfa4` variables. This review covers the lessons, not the palette.

**How the evidence was gathered**

- **Engine cross-check:** a throwaway esbuild bundle (`/tmp/claude-0/s/214265747761/scratchpad/check.ts`) ran every Japanese example in `src/content/learner-copy.ts` through `checkAnswer()` in `src/lib/conjugation.ts`. That is 91 assertions plus deliberate negative probes. A second script (`/tmp/claude-0/s/214265747761/scratchpad/unit.ts`) verified every answer in the rewritten unit in section 7.
- **Data checks:** node one-liners over `src/data/words.json`, `src/data/kanji-radicals.json` and `scripts/radical-names.json`.
- **Rendering:** `npm run build`, then `vite preview` on 127.0.0.1:4176. Playwright captured both pages at 320, 390 and 1280 px in light and dark mode and recorded DOM metrics (`/tmp/claude-0/s/214265747761/scratchpad/shots.json`). The server was stopped afterwards.

---

## 1. Executive summary

- **The conjugation tables are correct.** All 91 lesson examples are accepted by the practice engine: the four basic forms, the nine negative swaps, every "Beyond the basics" example (including the 来る readings) and the in-use sentences. None of the cells is wrong.
- **The biggest problem is coverage.** With default filters, `/conjugations` draws about 63% of N5 questions from nouns (328 of 521 eligible words) and 15% from adjectives (80). `/learn` teaches neither: its adjective section is dead code (`Learn.tsx:13-26`). It never explains the polite→plain move that every "basic" question needs (`conjugation.ts:50-59, 874`). It also never teaches the Godan past (ta-form) that its own te-form rule depends on.
- **The most serious factual error sits in the kanji pipeline, and the lesson sends learners there.** `/kanji/learn` teaches 氵 = water and 亻 = person, then says "every answer screen shows the radical breakdown". That breakdown shows KRADFILE stand-ins with the wrong names:
  - 汁 "soup" for 氵 (113 kanji);
  - 化 "change" for 亻 (97 kanji, caused by a duplicate JSON key);
  - 乞 "beg" (120), 扎 "pull" (90), 艾 "mugwort" (80), 込 "crowd" (59), and others.
- **The lessons disagree with the marker in four places:**
  - ある → ない: following the lesson gives あらない, which is marked wrong.
  - Single-kanji する verbs: the lesson teaches する → できる, but practice expects 愛せる / 罰せられる and marks 愛できる wrong.
  - くれる → くれ (not くれろ).
  - Practice's own feedback table prints 「売 → 売れる」 and 「売ば → 売れる」 for the る row (`RuleExplanation.tsx:284, 297`).
- **The kanji page makes three false or stale claims:**
  - "Both cover the same kanji" is false in the app's own data.
  - The JLPT/Grade switch is not "in the header"; it sits in the practice filter popover.
  - The JLPT counts are presented as official, and they disagree with the app's data (N5 has 79 kanji, not about 100).
- **Both pages are reference sheets rather than lessons.** `/learn` is 6,741 px tall at 390 px with 11 tables, and every one of them is clipped on mobile with no scroll cue. There is no table of contents and no section anchors. There is no furigana, no self-check, and no link into practice (`/learn` has zero links in `<main>`).
- **The 100x path is cheap at the start.** The data, the engine, the furigana helper (`pairFurigana`) and the example sentences (`examples.json`) already exist, and no backend is needed. Phase 1 (fix errors, add missing units, TOC, deep links) is mostly S effort. The conjugation explorer and 3-question checks (M) are what turn reference into teaching.

**Error counts (section 2): High 3 · Medium 6 · Low 9.**

---

## 2. Accuracy errors

Severity scale:

- **High:** teaches something wrong, or contradicts the marker, on a path most learners hit.
- **Medium:** factually wrong or contradicts the marker on a smaller path.
- **Low:** imprecise or inconsistent, but unlikely to cause a wrong answer.

| # | Sev | Location | Current text | Correct text | Evidence |
|---|---|---|---|---|---|
| A1 | **High** | `KanjiLearn.tsx:183-186` (claim), `KanjiLearn.tsx:22,27` (table), `scripts/radical-names.json:15,351,631,915,918,919,252,923…`, surfaced by `RadicalBreakdown.tsx:70-90` | The lesson teaches 氵 "water" and 亻 "person", then says every answer screen "shows the radical breakdown — use it to slowly build a mental library." The breakdown shows KRADFILE stand-ins with the stand-in's own meaning (counts are kanji affected): 汁 soup 113 · 化 change 97 · 乞 beg 120 · 扎 pull 90 · 艾 mugwort 80 · 込 crowd 59 · 个 one (counter) 67 · 杰 hero 41 · 刈 mow 41 · 尚 esteem 37 · 忙 busy 26 · 阡 path 25 · 初 first 13 · 邦 country 13 · 礼 ritual 12 | Map each stand-in to its real glyph and name: 汁→氵 water (さんずい) · 化→亻 person (にんべん) · 込→⻌ movement (しんにょう) · 扎→扌 hand (てへん) · 艾→艹 grass (くさかんむり) · 杰→灬 fire (れっか) · 个→𠆢 person roof (ひとやね) · 忙→忄 heart (りっしんべん) · 礼→礻 altar (しめすへん) · 初→衤 clothing (ころもへん) · 刈→刂 sword (りっとう) · 阡→阝 hill, left (こざとへん) · 邦→阝 village, right (おおざと) · 尚→⺌ · 乞→𠂉 (a stroke group with no meaning; better unnamed than "beg") | `kanji-radicals.json`: 海 → `["汁","母","毋","乞"]`, 何 → `["化","口","亅","一"]`. `radicalNames["汁"]="soup"`, `["化"]="change"`. `radical-names.json` defines `"化"` twice (line 15 "person", line 351 "change"), and `JSON.parse` keeps the last. Counts come from a node scan of all 2,012 entries. |
| A2 | **High** | `RuleExplanation.tsx:284` (imperative), `:297` (ば), shown in practice feedback after a Godan answer | Godan imperative table, る row: 「売 → 売れる」. Godan ば table, る row: 「売ば → 売れる」 | 「売る → 売れ」 and 「売る → 売れば」 | `"売る → 売れる".replace("る","")` gives `売 → 売れる`, because `String.replace` hits the first る, in 売る. Verified in node. The other 8 rows are fine. This is not on the lesson page, but it is the teaching shown in practice, and it contradicts both the lesson and the engine. |
| A3 | **High** | `Learn.tsx:117-155`, `learner-copy.ts:91-96` | "The four basic forms" shows only plain forms, and ます never appears on the page. | Practice prompts these four question types with the polite form and wants the plain answer: 飲みませんでした → 飲まなかった, labelled "Polite → plain". The lesson must teach ます ↔ dictionary form (い-row stem → う-row). | `conjugation.ts:50-59` (`POLITE_PROMPT_QS`), `:874`, `:879-882` tooltips. The polite tables already exist in practice feedback (`RuleExplanation.tsx:89-99, 245-256`). |
| A4 | Medium | `learner-copy.ts:119` (potential g3), `:143` (imperative g3) | "する → できる"; "する → しろ" | Add: single-kanji する verbs differ. 愛する → 愛せる (or 愛することができる), 罰する / 達する → 罰せられる / 達せられる, and the command is 愛せよ. | The engine marks 愛できる and 罰できる **wrong**; it expects あいせる and ばっせられる (`conjugation.ts:388-394`). `words.json` has 27 `vs-s` verbs, from N3 up. |
| A5 | Medium | `Learn.tsx:157-180`, `learner-copy.ts:209-219` ("Nine endings, nine swaps") | Applying the る row to ある gives あらない. | ある → ない, なかった: the one Godan verb that breaks the swap. | Engine: `conjugation.ts:491-504`. あらない is marked wrong. ある is N5 and in the default pool. Practice feedback already notes it (`RuleExplanation.tsx:226`); the lesson does not. |
| A6 | Medium | `Learn.tsx:68`, `route-meta.ts:50` | "Verb groups and adjective types — the foundation…" and the meta description "Verb groups, adjective types, and…" | The page has no adjective section: the `adjectives` const at `Learn.tsx:13-26` is never rendered. Either render a real adjective unit (see C2) or stop promising one. | DOM heading outline at 390 px: H1, then 4 H2s (verb groups, basic forms, negative swap, beyond), then 9 H3s. No adjective heading. |
| A7 | Medium | `KanjiLearn.tsx:115` | "Both cover the same kanji. The difference is the order and grouping." | "They mostly overlap." In this app, some JLPT kanji are name-use kanji outside the school list, and some school kanji have no JLPT tag (they fall into N1). | `kanji-radicals.json`: 19 JLPT-tagged kanji are grade 9 (jinmeiyō: 蒔 嵩 霞 叶 冴…), and grades 9-10 are hidden from the Grade chips (`kanji-levels.ts:26`). 92 graded jōyō kanji have no JLPT tag and bucket into N1 (`kanji-levels.ts:51-52`). 106 kanji have no grade, so they never appear under Grade (`kanji-levels.ts:56`). |
| A8 | Medium | `KanjiLearn.tsx:81`, `:115` | "You can switch between them in the header" / "switch anytime in the header toggle" | "Switch with the JLPT / Grade toggle above the level chips on any kanji practice page." | `SchemeToggle` is rendered only inside `LevelPicker.tsx:58`. `SiteHeader.tsx` has only `ThemeToggle`. The comment at `LevelPicker.tsx:26` is stale. |
| A9 | Medium | `KanjiLearn.tsx:74-75`, `:96-98` | "roughly 100 kanji at N5, ~300 by N4, ~650 by N3"; "Based on exam frequency… N5 ≈ 100… N1 ≈ 2,000+", stated as fact | "The JLPT has published no official kanji list since 2010. These levels follow a widely used community list. In this app: N5 79, N4 +166 (245 total), N3 +367 (612), N2 +363 (975), N1 the rest (~2,000)." | `kanji-levels.ts:6-8` ("bundled community list"). JLPT-tag counts in `kanji-radicals.json`: N5 79, N4 166, N3 367, N2 363, N1 766, untagged 271 (counted as N1). Not verified externally: the exact figures in other community lists. |
| A10 | Low | `Learn.tsx:103-104` | "some verbs end in いる/える but are actually Group 1" | "end in an i- or e-sound + る (-iru / -eru)". 走る, 知る, 切る, 限る, 喋る, 滑る, 減る, 蹴る and 焦る do not end in the kana いる/える. | `learner-copy.ts:46-59`. All 12 look-alikes are correctly `godan-r` in `words.json` (check script). |
| A11 | Low | `learner-copy.ts:155` | "した → したら · 来る(くる) → 来たら(きたら)": the two halves start from different forms | "する → したら · 来る(くる) → 来たら(きたら)" | Mixes a past-form start with a dictionary-form start. |
| A12 | Low | `learner-copy.ts:143`, `conjugation.ts:721` | "しろ (written/formal: せよ)" | "せよ is written / literary (exam instructions, signs, legal text), not polite or formal speech." | Calling it "formal" invites learners to use せよ to be polite. |
| A13 | Low | `learner-copy.ts:140` | Ichidan imperative: "Drop る, add ろ." | Add: "くれる → くれ." | The engine expects くれ and marks くれろ wrong (`conjugation.ts:452`). Practice feedback also shows 〜ろ for it (`RuleExplanation.tsx:137`). |
| A14 | Low | `KanjiLearn.tsx:103-104` | "School Grade (G1–G8)… also called kyōiku and jōyō kanji." | "G1–G6 are the kyōiku kanji taught in elementary school. 'G8' is the dictionary code for the rest of the jōyō list, taught in secondary school. There is no G7." | `kanji-levels.ts:26` (`SCHOOL_GRADES = [1..6, 8]`); `kanji-radicals.ts:5-9`. |
| A15 | Low | `KanjiLearn.tsx:184` | "every answer screen shows the radical breakdown" | "The Read and Remember answer screens show…" | `<RadicalBreakdown>` is used only in `KanjiCard.tsx:179` and `RememberCard.tsx:198`, not in Write. |
| A16 | Low | `KanjiLearn.tsx:156`, `:227` | "Most kanji are built from smaller parts called radicals." | "Every kanji has one *radical* (部首) used to file it in dictionaries, plus other *components*. The breakdown lists all components." | The lesson table shows one radical per kanji (correct: 海's radical is 氵). The practice breakdown lists 3-6 "radicals" per kanji (海: 4). |
| A17 | Low | `KanjiLearn.tsx:71` | "Kanji… borrowed from Chinese" | Add: "…plus a few made in Japan (kokuji), e.g. 働, 込, 畑." | 働 is N3/G4 and 込 is N3 in `kanji-radicals.json`. |
| A18 | Low | `KanjiLearn.tsx:71` | "Hiragana and katakana are phonetic — each character is one sound." | "…each character is (mostly) one syllable. Small ゃゅょ combine (きゃ), and small っ doubles the next consonant." | The page later relies on sokuon without naming it: がく + こう → がっこう (`KanjiLearn.tsx:215-216`). |

**Checked and correct** (evidence: `/tmp/claude-0/s/214265747761/scratchpad/check.ts`, 91 passes):

- All `conjRows` cells.
- All 9 `godanNegativeSwaps`.
- Every `extendedForms` example, including the parenthesised 来る readings こられる, こよう, こい, きたら, くれば, こさせる and こさせられる.
- 飲まされる accepted, and 話さされる rejected, matching the す-verb note at `learner-copy.ts:199`.
- 食べれる accepted as colloquial, matching `:117`.
- せよ accepted.
- All 9 in-use sentences use forms the engine produces.
- Every radical-table membership (海河湖/林森校/思想念/話語読/明時曜/何休体) is correct.
- The Kanken mapping in `learner-copy.ts:16-31` is correct (exact, not "roughly").
- 食 = た (kun) in 食べる, and 学 がく + 校 こう = がっこう, are correct.
- "Most kanji have at least two readings" holds: 1,565 of 2,012 kanji in the data have both on and kun.

**Not verified:**

- The 612 reading/anchor entries in `kanji-study.json`, which the Remember quiz uses. They are outside the two lesson pages; spot-reading showed nothing wrong, but there was no full audit.
- The KANJIDIC revision behind the grade numbers. The grade counts (80/160/199/186/193/185) match neither the pre-2020 nor the 2020 kyōiku totals exactly, because the file holds only 1,814 jōyō kanji.

---

## 3. Pedagogy

**Order and undefined terms**

| Term | First used | Defined? | Evidence |
|---|---|---|---|
| ます / masu-stem / polite | Never on `/learn`. Used in a sample (`learner-copy.ts:121` 食べられますか), and practice uses "ます stem" (`RuleExplanation.tsx:249`) | No | Every basic practice question needs it (A3). |
| う-row / あ-row / mora | `Learn.tsx:159`, and every Godan rule | No. No kana chart anywhere in the app. | `learner-copy.ts:115,127,139,163,175`. |
| Past / ta-form | Te-form rule "Same swap as past" (`learner-copy.ts:103`), たら rule "Take the past-affirmative form" (`:151`) | No. Only one past example (飲んだ). | The 9-row past table exists only in practice feedback (`RuleExplanation.tsx:53-63`). |
| dictionary form | `learner-copy.ts:72` | No | |
| godan / ichidan | `Learn.tsx:72-99` | Yes (table), but the page mixes "Group 1/2/3", "Godan/Ichidan" and "う/る-verbs". Practice filters say only "Ichidan / Godan / する / 来る" (`FilterBar.tsx:15-20`). | |
| okurigana | `KanjiLearn.tsx:16` | Inline gloss, then a fuller explanation at `:199-205` | Fine. |
| on / kun | `KanjiLearn.tsx:119-152` | Yes. But it never says on'yomi is written in katakana, or that `あ.う` marks okurigana with a dot, and both appear raw in every breakdown. | `RadicalBreakdown.tsx:30-62` prints `on`/`kun` verbatim, e.g. 会 → カイ, あ.う. |

**Exceptions coverage**

| Exception | In lesson? | In practice data / engine? |
|---|---|---|
| する, 来る | Yes, every form | Yes |
| 行く → 行って | Yes (te-form only) | Yes, also 行った and 行ったら (`conjugation.ts:488-490`). The lesson never shows 行った. |
| ある → ない | **No** | Yes (A5) |
| いい → よくない | **No** (no adjective unit) | Yes, `adj-i-yoi` (`conjugation.ts:342-364`) |
| きれい / 嫌い are な-adjectives | Yes, but placed under "Godan negative swap" (`Learn.tsx:182-194`) with no adjective lesson to attach to | Yes |
| 問う / 請う → 問うて | No | **Not in `words.json`** (scan found none), so it is not tested. The engine would give とって (`GODAN_TE` う → って), so add a guard before such verbs are added. |
| くれる → くれ | No (A13) | Yes |
| 愛する-type (vs-s) | No (A4) | Yes, 27 verbs |
| Honorific -aru verbs (くださる → ください, いらっしゃる → いらっしゃいます) | No | **Not in data** (scan found none). The engine would produce くださります, so add a guard before adding them. |
| Forms that don't exist (ある has no potential, 分かる no passive) | No | Yes, silently skipped (`conjugation.ts:72-215`). A one-line "why some forms never appear" note would stop confusion. |

**Reference versus teaching**

Both pages are almost pure reference. There are:

- no stated goals;
- no worked derivation ("飲む → find the final kana む → move it to the あ-row ま → add ない");
- no "try it" moments or self-checks;
- no spaced reminder;
- no record of what the learner has read.

The one tip on how to choose between forms (たら vs ば, `Learn.tsx:252-257`) is buried after 9 tables.

**Links into practice**

- `/learn` has **0** links in `<main>` (Playwright: `links: []`).
- `/kanji/learn` has one generic link to `/kanji` (`KanjiLearn.tsx:232-236`). There is no link to Remember or Write, and none to a pre-filtered session.
- Going the other way, practice never links to the lesson. `PracticeCard.tsx` and `RuleExplanation.tsx` have no link to `/learn`, and the lesson sections have no `id` to target (Playwright: `sectionIds` all "(no id)").
- Practice understands only `?critical=1` (`Index.tsx:29`), so form-specific deep links need a small parser.

---

## 4. Coverage gaps against what practice quizzes

What practice draws for a default N5 conjugation session (`SessionContext.tsx:102-111` defaults; `:203-210` picks a uniformly random word, then a random supported question):

| Word type | N5 eligible | Share of questions | Taught on `/learn`? |
|---|---|---|---|
| Noun + copula (だ, じゃない, だった, じゃなかった, で, だったら, なら) | 328 | ~63% | **No** |
| い-adjective (including いい → よ-) | 60 | ~12% | **No** (dead code) |
| な-adjective (copula pattern) | 20 | ~4% | **No**, apart from a two-word callout |
| Verb | 113 | ~22% | Partly |

So roughly three in four default questions test material that `/learn` does not teach. Source: node count over `words.json` where `jlptLevel === "N5"`.

| Gap | Severity | Evidence / note |
|---|---|---|
| C1. Polite ⇄ plain (ます/です) | High | A3. |
| C2. Adjective and noun conjugation: いい, ではない accepted (`conjugation.ts:639-649`), なら / であれば, くない / くはない (`:653-660`) | High | Table above. Practice explanations exist as strings (`conjugation.ts:764-781`). |
| C3. Godan past (ta-form) sound changes | High | The te-form and たら rules depend on it (section 3). |
| C4. Single-kanji する, ある, くれる exceptions | Medium | A4, A5, A13. |
| C5. Stroke order and direction | Medium | Write mode grades every stroke in sequence and direction (`WriteCard.tsx:69-70`; `stroke-match.ts:94,102`: "Wrong direction — check where the stroke should start and end"). `/kanji/learn` says nothing about stroke order. |
| C6. Reading the breakdown (katakana on, dotted kun, component vs radical) | Medium | Section 3 table, A1, A16. |
| C7. How the filters work: JLPT vs Grade (Grade follows the hardest kanji in a word, `SessionContext.tsx:38-50`); word types; question groups; "critical" review (`progress.ts:253-262`: seen ≥ 2 and < 60%) | Medium | Only per-chip `HelpHint` tooltips exist (`FilterBar.tsx`). The lesson gives wrong directions (A8). |
| C8. Potential / passive / causative / causative-passive | Low | Already covered with correct tables. They are missing *meaning*: particle changes (を→が for potential; に-marks the agent in passive and causative), and "passive and potential look the same for ichidan" (食べられる). |
| C9. Kana chart | Medium | Prerequisite for every row-based rule (section 3). |
| C10. Politeness levels (plain / polite / honorific) | Low-Medium | Practice is plain-only apart from the prompts. A short "registers" note is enough. Keigo verbs are in the data (`KEIGO_DICTS`, `conjugation.ts:142-146`), so N2/N1 learners will meet 申す, 参る and others. |
| C11. Pitch accent | Low | Neither practice nor the data has pitch information. Skip unless a pitch dataset is added (licensing not verified). |
| C12. On-only vs kun-only kanji; rendaku and sokuon in compounds | Low | 394 of 2,012 kanji in the data are on-only (e.g. 校, which the lesson uses as an example without saying so). |

---

## 5. UX and accessibility

Measured with Playwright on the build, using the live `45adfa4` palette injected. Screenshots are in `/tmp/claude-0/s/214265747761/scratchpad/` (`learn-{light,dark}-{320,390,1280}-{top,full}.png`, `kanji-learn-…`, `crop-basic-dark.png`, `crop-teform-light.png`).

**UX**

| Finding | Evidence |
|---|---|
| Long scroll with no navigation | `/learn` is 6,930 px tall at 320, 6,741 at 390 and 5,719 at 1,280 (about 8 phone screens). `/kanji/learn` is 3,868 / 3,565 / 2,538. There is no TOC, no anchors and no back-to-top. |
| Every `/learn` table is clipped on mobile | At 390 px all 11 table regions overflow (356 px visible against 520-640 px of content). At 320 px it is 286 against 520-640. The Group 3 (する) column of "The four basic forms" is cut off at 390 (`crop-basic-dark.png`). In each "Beyond the basics" card the *Example* column is fully off-screen, so a phone user sees rules without examples (`crop-teform-light.png`). The only cue is a focus ring for keyboard users; touch users get no fade or shadow hint. On `/kanji/learn`, 2 of 3 tables overflow the same way. |
| Wall of near-identical cards | Nine cards with the same 3×3 structure (`Learn.tsx:202-249`). The dark-mode screenshot is legible, but nothing on the page marks progress or priority. |
| No furigana | 0 `<ruby>` elements on either page. Readings are given inconsistently: sometimes `(かえる)`, sometimes romaji `(nomu)`, sometimes `来られる(こられる)` glued on, often not at all (e.g. 刺身, 野菜, 急げば). `pairFurigana()` (`src/lib/furigana.ts:54`) and `annotateFurigana()` (`src/lib/furigana-text.ts:108`) already exist and practice has a "Show furigana" filter, but the lessons don't use either. |
| Uppercase + wide tracking on Japanese table headers | 「GROUP 1 (飲む)」 wraps mid-parenthesis at 390 px (`crop-basic-dark.png`). `uppercase tracking-wider` (`Learn.tsx:78,123`) does nothing useful for kana or kanji. |
| Misplaced callout | The な-adjective "Watch out" sits under the Godan negative section (`Learn.tsx:182-194`). |
| No path out | `/learn` has no next step. `/kanji/learn` ends with one link (`KanjiLearn.tsx:232-236`). |

**Accessibility basics**

| Check | Result | Evidence |
|---|---|---|
| Heading outline | Pass. `/learn`: one H1, then H2s (verb groups, basic forms, negative swap, beyond), then 9 H3s. `/kanji/learn`: one H1 and 6 H2s. `<html lang="en">`. | `shots.json` |
| Table headers | Partial. 38 `<th>` on `/learn` and 11 on `/kanji/learn`. **0** have `scope`, and there are **0** `<caption>` elements and **0** row headers: the first column ("Non-past negative", "Group 1", the radical glyph) is a `<td>`. Screen readers won't announce "Group 2, Past negative: 食べなかった". | `Learn.tsx:139-149, 225-239`; `KanjiLearn.tsx:94-109` |
| Scrollable regions | Good. `tabIndex=0`, `role="region"` and `aria-label` are on every scroller. | `Learn.tsx:76,121,161,215` |
| `lang="ja"` | Gaps: **43** Japanese text nodes on `/learn` and 5 on `/kanji/learn` sit outside any `lang="ja"`. Examples: look-alike readings `(かえる)` (`Learn.tsx:110`), rule cells with kana (`:91`, `:227`, `:233`), On'yomi (音読み) (`KanjiLearn.tsx:136`), (がく) / (こう) (`:214-215`). The reverse error also happens: `<th lang="ja">Group 1 (飲む)</th>` marks English "Group 1" as Japanese (`Learn.tsx:126-134`). | Playwright tree-walk |
| Callouts | They are `<div>`s. `<aside aria-label="Watch out">` or `role="note"` would make them skippable and announced. | `Learn.tsx:51-57` |

---

## 6. The 100x proposal

### 6.1 Principles

1. **One source of truth.** Every Japanese form a lesson shows comes from `buildForms` / `applyKanji` / `checkAnswer`, so the lesson can never disagree with the marker. Hand-written copy holds only explanations; examples are generated. A vitest asserts that every lesson example passes `checkAnswer()`, generalising `/tmp/claude-0/s/214265747761/scratchpad/check.ts`.
2. **Teach what practice tests, in the order it tests it.** Polite→plain and nouns/adjectives come first, because they are 78% of the default N5 session.
3. **Each unit follows the same loop:** goal, rule, worked example, check, then practise this. It is short enough for one phone screen plus a tap to expand the reference table.
4. **Local-only.** Progress goes in localStorage under `tk.lessons.v1` and is included in the existing backup snapshot (`progress.ts:434-476`, `src/features/sync/*`).

### 6.2 Ideas ranked by learner impact ÷ effort

Effort scale: **S** is under a day, **M** is 1-3 days, **L** is more than 3 days.

| Rank | Idea | Impact | Effort | Files touched | Notes |
|---|---|---|---|---|---|
| 1 | **Fix the accuracy errors** (A1-A18): canonical radical glyphs and names, the `RuleExplanation` る-row bug, vs-s / ある / くれる notes, kanji claims | Very high | S | `scripts/radical-names.json` (dedupe 化, add a stand-in → glyph map), `scripts/build-kanji-radicals.ts` (or a display map in `src/data/kanji-radicals.ts`), `src/components/study/RuleExplanation.tsx`, `src/content/learner-copy.ts`, `src/pages/KanjiLearn.tsx`, `src/lib/route-meta.ts` | Add a test that no displayed radical is a KRADFILE stand-in. |
| 2 | **Add the missing units:** Polite ⇄ plain, Godan past, Adjectives, Nouns + copula, Exceptions page | Very high | S-M | `src/content/learner-copy.ts` (or a new `src/content/lessons/*.ts`), `src/pages/Learn.tsx` | Reuse the tables already in `RuleExplanation.tsx:53-99` and the strings in `conjugation.ts:764-781`. Covers about 78% of default questions. |
| 3 | **"Practise this" deep links** (`/conjugations?forms=te-form&classes=godan&types=verb&level=N5`), plus "Read the lesson" links from practice feedback | Very high | S-M | `src/pages/Index.tsx` (parse params next to `?critical=1`, `:28-34`), `src/features/study/SessionContext.tsx` (`setFilters` then start), `src/components/study/PracticeCard.tsx` (link to `/learn#te-form`), `src/pages/Learn.tsx` (section ids). Kanji: `src/pages/Kanji.tsx`, `KanjiRemember.tsx`, `KanjiWrite.tsx` (`?level=`). | Apply params for that session only, so the learner's saved filters (`lovable.filters.verb`) are not overwritten, or restore them after. |
| 4 | **Short units with a goal and a 3-question check** | High | M | New `src/components/lesson/UnitCard.tsx` and `QuickCheck.tsx`, `src/pages/Learn.tsx`, `src/pages/KanjiLearn.tsx` | Questions come from `words.json` and are marked with `checkAnswer()`. The answer box reuses practice's input and IME handling. Seeded per unit so checks are stable but vary on retry. |
| 5 | **Interactive conjugation explorer** (pick any of the 5,500+ words in `words.json` and see every form built step by step) | High | M | New `src/components/lesson/ConjugationExplorer.tsx`. Small exports from `src/lib/conjugation.ts`: export `I_ROW`/`A_ROW`/`E_ROW`/`O_ROW`, `GODAN_PAST_AFF`/`GODAN_TE`, and add a `derivationSteps(verb, q)` that returns `[{label, text}]`, built from the same maps so it cannot drift. Uses `skippedQuestions`, `applyKanji`, `explanation`, `pairFurigana` and `examples.json` (`byVerbId`). | Show "This form isn't used for ある" for skipped forms. Search box with romaji input via `src/lib/romaji.ts`. Lazy-load: the built words chunk is 914 kB, so share the chunk practice already loads. |
| 6 | **Table and page UX:** sticky TOC / jump chips, section anchors, mobile stacked cards instead of 560 px tables, a scroll-shadow hint, furigana toggle, row headers with `scope` and `lang` fixes | High | S-M | `src/pages/Learn.tsx`, `src/pages/KanjiLearn.tsx`, shared `src/components/lesson/RuleTable.tsx` (merge with `RuleExplanation`'s `RuleTable`) | Layout only; palette unchanged. |
| 7 | **Lesson read/passed tracking** (read on scroll-past; passed at 3/3 on the check) with ticks in the TOC and a "next unit" card | Medium-high | S | New `src/lib/lesson-progress.ts` (pattern from `progress.ts`, key `tk.lessons.v1`), `src/features/sync/snapshot.ts`, `src/features/sync/validate.ts`, `src/pages/Progress.tsx` | Include it in the backup and restore. |
| 8 | **Kana chart with row highlighting** (tap く and see the く→か / き / け / こ moves for each form) | Medium-high | S-M | New `src/components/lesson/KanaChart.tsx`, used by the Godan units | Turns "う-row → あ-row" from jargon into something visible. |
| 9 | **Common-mistake callouts from progress stats** ("You're at 40% on Godan te-form; the usual slip is く → いて vs ぐ → いで") | Medium | M | `src/lib/progress.ts` (aggregate `verb` stats by `question` and the `verbClass` looked up from the id `${verbId}::${question}`, `SessionContext.tsx:335-341`), `src/pages/Learn.tsx` | Accuracy per form × class works with today's data. *Which* wrong answer was typed is **not stored** (`progress.ts:193-214`), so specific-slip callouts need an optional `lastWrong` field (plus schema updates in `sync/validate.ts`). Until then, use canned per-form slips. |
| 10 | **Stroke-order mini-unit** (8 rules with animated examples from existing KanjiVG paths) | Medium | M | `src/pages/KanjiLearn.tsx`, `src/data/kanji-strokes.ts` (`getStrokes`), a small animator reusing `WritingCanvas` ghost paths | Write mode already grades order and direction (C5). |
| 11 | **Radical explorer** linked to the kanji being studied (tap 氵 to see every kanji in your current level that contains it, with its cleared/streak state) | Medium | M | New `src/components/kanji/RadicalExplorer.tsx`, `src/data/kanji-radicals.ts` (reverse index), `src/lib/progress.ts` (`getAllKanjiStreaks`, `getClearedKanjiSet`) | Only worth doing **after** A1 is fixed, otherwise it amplifies "soup". |
| 12 | **Web Speech audio (ja-JP)** on examples | Medium-low | S | New `src/lib/speak.ts`, a button in `UnitCard` and the explorer | Feature-detect `speechSynthesis` and the presence of a `ja-JP` voice. Hide the button otherwise; many Android and Linux setups have no Japanese voice (**Not verified** per device). Never use it for pitch teaching: TTS accent is unreliable. |
| 13 | Pitch accent notes | Low | L | Needs a pitch dataset (none in the repo; licence not checked) | Defer. |

### 6.3 Phased plan (cheapest high-value first)

**Phase 0: Correctness, about 1 day (all S)**

- Fix A1-A18.
- Add `src/lib/__tests__/lessons-consistency.test.ts`, which:
  - runs every lesson example through `checkAnswer`;
  - asserts that no `radicalNames` value is used for a KRADFILE stand-in;
  - snapshots `RuleExplanation` rows.
- Delete the dead `adjectives` const, or render it in Phase 1.

**Phase 1: Teach what is tested, about 3 days (S-M)**

Restructure `/learn` into units with anchors and a sticky jump bar:

1. Reading the rules (kana chart, dictionary form, the three verb groups)
2. Polite ⇄ plain (ます / です)
3. Negative (with ある)
4. Past (ta-form)
5. Te-form
6. い-adjectives (with いい)
7. な-adjectives and nouns (copula)
8. Potential
9. Volitional and imperative
10. Conditionals (たら vs ば vs なら)
11. Passive, causative and causative-passive
12. Exceptions at a glance (行く, ある, くれる, 愛する-type, する, 来る; "why some forms never appear")

Other Phase 1 work:

- Each unit gets a "Practise this" deep link (idea 3).
- Practice feedback gets a "Read the lesson" link.
- `/kanji/learn` gains:
  - a "Reading the answer screen" section (katakana on, dotted kun, components);
  - corrected JLPT/Grade copy with the app's real counts, computed from the data at build time rather than hard-coded;
  - a stroke-order rules list (text first, animation in Phase 3);
  - links to Read, Remember and Write.
- Mobile: stacked-card tables, a furigana toggle (reusing `pairFurigana`), and row headers with `scope`.

**Phase 2: Make it interactive, about 4 days (M)**

- `QuickCheck` (3 questions per unit, marked by the engine).
- `lesson-progress.ts` read/passed ticks, included in the backup.
- `ConjugationExplorer` with `derivationSteps()` and example sentences from `examples.json`.
- Kana chart highlighting.

**Phase 3: Personalise, about 3-4 days (M)**

- Mistake callouts from stats, plus optional `lastWrong` capture.
- "Your weakest form" card at the top of `/learn`, linking to a critical or deep-linked session.
- Radical explorer tied to cleared and streak state.
- Stroke-order animations.
- Optional Web Speech.

Nothing in any phase needs a backend. All state is localStorage, and all content is bundled JSON or TS.

---

## 7. Sample unit, fully rewritten: "Unit 5 · The te-form"

*Rendered as a `UnitCard`. Japanese shown here in 漢字(かな) form would render as `<ruby>` via `pairFurigana`. Every form below was checked with `checkAnswer()` (`/tmp/claude-0/s/214265747761/scratchpad/unit.ts`: 23 accepted, 5 deliberate wrong answers rejected).*

> **Goal:** Turn any verb into its te-form, the "and / please / -ing" connector, in under 3 seconds.
> **You'll need:** Unit 4 (past tense). The te-form is the past form with た→て and だ→で. Nothing else changes.
> **Time:** 4 minutes · **Status:** ○ not read → ◐ read → ● passed

**Why it matters**

The te-form is the most reused form in Japanese:

- 待(ま)って**ください** means "please wait".
- 雨(あめ)が降(ふ)って**いる** means "it is raining".
- 起(お)きて、食(た)べて、出(で)かけた means "I got up, ate, and went out".

**The rule in one line**

Make the past (Unit 4), then swap the final た → て, or だ → で.

| If the past ends in… | te-form ends in… | Example |
|---|---|---|
| 〜った | 〜って | 買(か)った → 買って · 待(ま)った → 待って · 帰(かえ)った → 帰って |
| 〜いた / 〜いだ | 〜いて / 〜いで | 書(か)いた → 書いて · 泳(およ)いだ → 泳いで |
| 〜した | 〜して | 話(はな)した → 話して |
| 〜んだ | 〜んで | 飲(の)んだ → 飲んで · 遊(あそ)んだ → 遊んで · 死(し)んだ → 死んで |
| Ichidan 〜た | 〜て | 食(た)べた → 食べて · 見(み)た → 見て |

<details><summary>Show the full Godan table (from the dictionary form)</summary>

| Ending | te-form | Memory hook |
|---|---|---|
| う · つ · る | って | "う-つ-る → small っ" |
| む · ぶ · ぬ | んで | "む-ぶ-ぬ → ん + で" |
| く | いて | |
| ぐ | いで | the ゛ on ぐ moves to で |
| す | して | |

*(These rows are generated from `GODAN_TE` in `conjugation.ts`, not typed by hand.)*
</details>

**Exceptions you must know** (there are only three):

- **行(い)く → 行って**, not ✗行いて. The same applies to its past 行った and to 行ったら.
- **する → して**. This also covers 〜する verbs: 説明(せつめい)する → 説明して.
- **来(く)る → 来(き)て**. The vowel changes to き, so it is ✗くて.

**Watch out: the three most common slips**

| ✗ | ✓ | Why |
|---|---|---|
| 泳いて | 泳いで | ぐ keeps its voicing: いで |
| 話って | 話して | す is its own row: して |
| 帰て | 帰って | 帰る is Godan (see the look-alikes in Unit 1), so it takes って |

*(In Phase 3 this box is replaced by your own weakest rows, e.g. "You've missed ぐ-verbs 3 times".)*

**Worked example (tap to step through, powered by `derivationSteps`)**

急(いそ)ぐ, Godan, ends in ぐ:

1. Ending ぐ → いだ (past): 急いだ.
2. だ → で: **急いで**.

Shown in use: 急いでください, "please hurry". The speaker icon reads it aloud if a ja-JP voice exists.

**Quick check (3 questions, marked by the practice engine)**

1. 読(よ)む → \_\_\_\_ *(expected: 読んで / よんで)*
2. 持(も)つ → \_\_\_\_ *(expected: 持って / もって)*
3. 来(く)る → \_\_\_\_ *(expected: 来て / きて)*

On 3/3 the unit is marked ● passed in `tk.lessons.v1`. On a miss, the box shows that row of the table and offers "Try 3 more". Questions are drawn from `words.json` at the learner's level, so they vary on retry.

**Next**

- **Practise this:** 10 te-form questions, Godan only, N5 → `/conjugations?forms=te-form&classes=godan&types=verb&level=N5`
- **Explore:** open any verb in the Conjugation Explorer.
- **Next unit:** 6 · い-adjectives →

*Why this is better than the current card:* it states the prerequisite, which the current "Same swap as past" assumes without teaching. It gives a one-line rule before the table and puts the reference table behind a disclosure, so mobile users see examples instead of a clipped column. It names the real slips, checks understanding with the same marker as practice, and ends in a pre-filtered session.
