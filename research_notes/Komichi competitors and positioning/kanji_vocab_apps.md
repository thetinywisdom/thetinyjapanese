# Kanji and vocabulary study apps (WaniKani, Anki ecosystem, jpdb, MaruMori, Renshuu, Kanji Study, Kitsun)

All pages read 2026-12-09 unless noted. Many official pages show no "last updated" date; where a page has none, the date given is the date read. Prices are USD unless noted. Prices found only on secondary or store-aggregator pages are flagged.

## 1. Current pricing, free tiers and recent price changes

### Takeaway
The paid kanji and vocab tools sit in a tight band: about $8–9/month, $65–89/year, $200–350 lifetime (WaniKani $9 / $89 / $299; MaruMori $8.99 / $83.88 / $349.99; Kitsun $8 / $64.99 / $199.99). Renshuu is cheaper ($49.99–59.99/yr, $109.99–129.99 lifetime). Anki is free except AnkiMobile ($24.99 one-time), and jpdb is free with optional Patreon perks. Free tiers stop early (WaniKani after Level 3, about 55% of N5 kanji) or at a time-limited trial (MaruMori and Kitsun: 14 days). I found no 2025–2026 list-price increase for any of these.

### Cited Findings
**WaniKani (Tofugu LLC)**
- $9/month, $89/year, $299 lifetime (one-time). "Additional tax or VAT may be applied at checkout." No regional tiers: everything is charged in USD and converted. The page shows no update date (footer "© Tofugu LLC 2026") — [WaniKani Premium Membership](https://knowledge.wanikani.com/getting-started/account-and-membership/payment-and-billing/wanikani-premium-membership/)
- Free until Level 4. Levels 1–3 stay free indefinitely and cover "around 55% of the kanji you need to know for the JLPT N5" plus about 200 vocabulary words. After Level 3 you can keep reviewing but cannot unlock new lessons — [Is WaniKani Free?](https://knowledge.wanikani.com/getting-started/payment-and-billing/wanikani/wanikani-free/)
- The API exposes the cap as `max_level_granted` (3 for free users, 60 for paid) and subscription `type` (free / recurring / lifetime / unknown) — [WaniKani API docs](https://docs.api.wanikani.com/20170710/)
- One sale a year, typically around the holidays. The sale page says it takes $100 off lifetime; the 2022 winter sale was 33% off, taking lifetime from $299 to $199 — [wanikani.com/sale](https://wanikani.com/sale); [Tofugu News 2022](https://tofugu.com/news/wanikani-sale-2022) (2022, older)
- An undated community thread "WaniKani Pricing Changes" gives the same $9 / $89 / $299 — [community.wanikani.com](https://community.wanikani.com/t/wanikani-pricing-changes/19148) (date not visible, probably years old). EU users have reported higher charges, which commenters attributed to VAT handling rather than a list-price change — [community thread](https://community.wanikani.com/t/increased-price-charged-to-wanikani-subscription/65370)

**Anki (Anki Software LLC, now stewarded by AnkiHub)**
- Desktop (Windows, macOS, Linux), AnkiWeb sync and AnkiDroid are free. AnkiMobile (iOS) is a paid one-time purchase that funds development. Apple sets local prices per country, so regional prices differ — [Anki FAQ: why AnkiMobile costs more](https://docs.ankiweb.net/faqs/why-does-ankimobile-cost-more-than-a-typical-mobile-app)
- AnkiMobile is $24.99 on the US App Store; seller Anki Software LLC; rated 3.9/5 from about 2.5K ratings; version 26.10.2 released about 3 days before the read date — [App Store US](https://apps.apple.com/us/app/ankimobile-flashcards/id373493387)
- There are recurring forum complaints about the iOS price, e.g. "Why $33 for UK users and free to Android users" and a 2026 thread "I do not like your ios pricing strategy" — [forum](https://forums.ankiweb.net/t/why-33-for-uk-users-and-free-to-android-users/48645.md?page=2); [forum](https://forums.ankiweb.net/t/i-do-not-like-your-ios-pricing-strategy-and-i-do-not-accept-any-excuse/71040)
- AnkiHub's FAQ in the Feb 2026 transition post, on whether prices will rise: "No. We are committed to fair pricing that supports users rather than exploiting them." Damien Elmes: zero planned changes to the revenue model; desktop stays free and open source; sync stays free, funded by the iOS app — [Anki's Growing Up, 2026-02-02](https://forums.ankiweb.net/t/ankis-growing-up/68610)
- The decks are free: Kaishi 1.5k is an open-source deck on GitHub (v2.0 adds illustrations, a writing variant and community translations) — [donkuri/Kaishi](https://github.com/donkuri/Kaishi)

**jpdb.io**
- The site says it is "in beta". The homepage lists no pricing — [jpdb.io](https://jpdb.io/)
- The jpdb Patreon says the site is, and will remain, free to use (seen in a search snippet; the page itself returned 403 to fetch) — [Patreon jpdb](https://www.patreon.com/jpdb/about)
- A 2024 Reddit user says "many useful features are locked behind patreon", e.g. review-ordering settings — [r/LearnJapanese 2024-03-19](https://reddit.rtrace.io/r/LearnJapanese/comments/1biyipl/switching_from_anki_to_jpdbio_has_drastically) (2024, older; mirror of Reddit)

**MaruMori (footer credits Fox Labs)**
- Monthly $8.99. Yearly $83.88 billed upfront (shown as $6.99/month, labelled "most popular"). Lifetime $349.99 one-time. All plans come with a 14-day trial. The homepage mentions no ongoing free tier — [marumori.io](https://marumori.io/)
- A "Kitsun Lifetime add-on" is $49.99 (shown as regularly $199.99), sold only with a MaruMori Lifetime plan — [marumori.io](https://marumori.io/)

**Kitsun**
- $8.00/month; $64.99/year (shown as $5.42/month, "save 32%"); $199.99 lifetime. No ongoing free plan, only a 14-day trial. The footer shows "Devloop" — [kitsun.io](https://kitsun.io/)

**Renshuu (developer Michael Hominick)**
- The US App Store lists these in-app purchases: "renshuu pro subscription" at $3.99 and $6.99 (durations not stated); "1 year access to renshuu pro" at $49.99 and $59.99; "Lifetime renshuu pro" at $109.99 and $129.99; a 12-month gift code at $49.99; "Kao Club" donation tiers at $5 and $15 — [App Store US](https://apps.apple.com/us/app/renshuu/id1542730063)
- Regional examples: Slovenia (EUR) 1 year €59.99 and €69.99, lifetime €119.99 and €149.99; South Africa 1 year R999.99, lifetime R2,299.99 — [App Store SI](https://apps.apple.com/si/app/id1542730063?l=en-gb); [apptail ZA](https://apptail.io/app/renshuu-japanese-learning-VVSb/south-africa) (aggregator)
- The renshuu.org "pro" page I fetched showed no prices, only "Start learning for free!" — [renshuu.org](https://www.renshuu.org/index.php?page=misc/pro)

**Kanji Study (Chase Colburn / mindtwisted, Android and iOS)**
- The free version has no ads and gives unlimited study of beginner kanji, radicals and kana, with the dictionary and info screens free. A one-time upgrade unlocks the remaining kanji levels and custom sets — [AppGoblin listing](https://appgoblin.info/apps/com.mindtwisted.kanjistudy) (aggregator)
- The iOS listing shows the app as free, last updated Feb 07, 2021 — [AppFollow iOS](https://apps.appfollow.io/ios/kanji-study/400074354?country=in) (aggregator; old)

### Inferences
- The going rate for a single-skill Japanese SRS is about $9/month, $65–90/year and $200–350 lifetime. A Komichi price at or under this band would look fair, because Komichi covers kanji, verb forms and grammar where WaniKani covers kanji only. Learners already "stacking" WaniKani plus Bunpro are paying for two subscriptions (see the community thread "Is the PRICE of WaniKani + Bunpro really worth it" — [community.wanikani.com](https://community.wanikani.com/t/is-the-price-of-wanikani-bunpro-really-worth-it-for-learning-japanese/63399)).
- Free-through-N5 (Komichi) is more generous than WaniKani's free tier, which covers about 55% of N5 kanji, and than the 14-day trials at MaruMori and Kitsun.
- Lifetime licences are normal in this niche: every paid competitor except jpdb offers one, and WaniKani's yearly sale is a known community event.

### Gaps
- I could not read the exact unlock price for Kanji Study: the Play Store page did not render and the aggregators give no figure.
- I could not confirm jpdb's Patreon tier prices or patron count (403).
- Renshuu's store listing shows two prices per item with no dates, so I could not tell which is current. I found no official renshuu.org price page.
- MaruMori's free tier, if any, beyond the 14-day trial is not stated on its homepage.
- WaniKani's sale page did not show a dated 2025 or 2026 sale in what I read.

## 2. Business model and scale signals

### Takeaway
Most of these are small, self-funded or solo operations. WaniKani is Tofugu LLC's flagship (running since 2012, from training knowledge; not re-verified). Anki moved to AnkiHub's stewardship in February 2026, and AnkiHub says both businesses are profitable. Renshuu, Kanji Study and jpdb each appear to be run by one person. Almost none publish user or subscriber numbers.

### Cited Findings
- WaniKani is owned by Tofugu LLC (help-centre footer "© Tofugu LLC 2026") — [WaniKani help](https://knowledge.wanikani.com/getting-started/account-and-membership/payment-and-billing/wanikani-premium-membership/)
- Anki: on 2026-02-02 Damien Elmes announced that business operations and stewardship would pass to AnkiHub (founders Nick Palumbo and Andrew Sanchez), with Damien joining AnkiHub full-time. The transition is described as gradual, with no dates. "Both Anki and AnkiHub are already profitable." They are entirely self-funded with no outside investors. AnkiHub calls itself a "small education technology company". The post marks Anki's 19th birthday as "about 4 months ago" — [Anki's Growing Up](https://forums.ankiweb.net/t/ankis-growing-up/68610)
- Accounts of who started the deal conflict: one post says AnkiHub reached out, but Damien later clarified "I was the one that reached out to them" — [thread p.2](https://forums.ankiweb.net/t/ankis-growing-up/68610/2)
- Some users said they distrust AnkiHub with their data. A secondary article cites a 35-employee figure, which is unverified — [thread](https://forums.ankiweb.net/t/ankis-growing-up/68610?page=2); [byteiota](https://byteiota.com/?p=9095) (secondary, opinionated)
- A June 2026 "Updates from the Anki Team" post describes the management transition as ongoing — [forum, June 2026](https://forums.ankiweb.net/t/updates-from-the-anki-team-june-2026/70120/1.md)
- AnkiDroid is built by volunteers and funded by donations. It is not developed by the official Anki team — [Anki FAQ](https://docs.ankiweb.net/faqs/why-does-ankimobile-cost-more-than-a-typical-mobile-app)
- AnkiMobile has about 2.5K US ratings (3.9/5) — [App Store](https://apps.apple.com/us/app/ankimobile-flashcards/id373493387)
- Renshuu's seller is the individual Michael Hominick; the app is rated 4.9/5 from about 1.5K US ratings; version 1.15.31 dated "Nov 23" (year not shown) — [App Store US](https://apps.apple.com/us/app/renshuu/id1542730063)
- jpdb is in beta, with 23,454 prebuilt decks covering 1,522 anime and a public leaderboard, but no user count — [jpdb.io](https://jpdb.io/). A 2024 user reported server latency spikes and long silences from the developer — [Reddit mirror 2024](https://reddit.rtrace.io/r/LearnJapanese/comments/1biyipl/switching_from_anki_to_jpdbio_has_drastically) (older)
- MaruMori claims "thousands of other students" with no exact figure. Its footer credits Fox Labs. Its grammar course runs N5 to N1 with N2 "nearly complete" — [marumori.io](https://marumori.io/)
- Kitsun's footer shows "Devloop". MaruMori sells a Kitsun Lifetime add-on, which suggests a commercial tie, but I found no announcement of a merger or acquisition — [kitsun.io](https://kitsun.io/); [marumori.io](https://marumori.io/)
- Kanji Study is developed by Chase Colburn (package com.mindtwisted.kanjistudy) — [AppGoblin](https://appgoblin.info/apps/com.mindtwisted.kanjistudy)

### Inferences
- No competitor here has a large, venture-funded team. The space is made of small indie products, so a small calm app is not at a structural disadvantage.
- The Anki ownership change adds some uncertainty for Anki users (data trust, future monetisation). That could be an opening for an app with progress kept on device and no account, if the concern grows. This is an estimate, not a measured trend.

### Gaps
- No public subscriber or user numbers for WaniKani, MaruMori, Kitsun, Renshuu or jpdb.
- No download count for Kanji Study (the Play page did not render).
- I did not verify WaniKani's or Kitsun's founding years from a source.

## 3. What learners praise and complain about

### Takeaway
The praise centres on structure and motivation: WaniKani's mnemonics and SRS, jpdb's "gamified" progress and zero setup, Renshuu's depth and community. The complaints match Komichi's thesis closely:
- Review piles after breaks, and burnout (WaniKani forum).
- Kanji without sentence ability. WaniKani itself admits it teaches no grammar.
- Anki's setup and customisation friction, and its iOS price.
- Renshuu's dated, cluttered interface.
- jpdb's vocabulary-only scope and paywalled settings.

### Cited Findings
**Review piles, vacation mode, burnout (WaniKani)**
- Many WaniKani forum threads cover this: "WaniKani burnout", "Burned out: Am I perpetually screwed?", "Post-Vacation Mode Pile-Up", "I'm back but WK feels impossible", "One lonnng level: how to come back from ~6 months and 3k+ reviews", "Overcoming the WaniKani wall" — [burnout](https://community.wanikani.com/t/wanikani-burnout/45506); [perpetually screwed](https://community.wanikani.com/t/burned-out-am-i-perpetually-screwed/61318); [post-vacation pile-up](https://community.wanikani.com/t/post-vacation-mode-pile-up/66321); [feels impossible](https://community.wanikani.com/t/im-back-but-wk-feels-impossible/49655); [3k+ reviews](https://community.wanikani.com/t/one-lonnng-level-aka-how-to-come-back-from-6-months-and-3k-reviews/41854); [WK wall](https://community.wanikani.com/t/overcoming-the-wanikani-wall/57904) (threads span several years; most predate 2025)
- One user's pile "grew from 1200 to 1800 even though i was doing reviews every day". Another "got slaughtered in recall % after coming home and turning off vacation mode". A third says it "takes me a week or two to get back in the saddle after vacation". Some users reset their progress rather than face the backlog — [Vacation Mode is Not Your Friend](https://community.wanikani.com/t/vacation-mode-is-not-your-friend/30180?page=2); [cautionary tale](https://community.wanikani.com/t/my-cautionary-tale-about-vacation-mode/31755); [extended break](https://community.wanikani.com/t/how-to-take-an-extended-break/55744)

**"Know kanji, can't read or build sentences" / no grammar**
- WaniKani's own knowledge base: "WaniKani doesn't teach you grammar. That might feel like a big omission…", framed as a deliberate focus on kanji — [What will WaniKani teach me?](https://knowledge.wanikani.com/WaniKani/WaniKani-content/)
- A guide for level-60 finishers says most can recognise kanji reliably but read slowly and struggle with the grammar that connects kanji in real sentences. It advises picking material by grammar level, not kanji level — [Yomimaru: What to read after WaniKani level 60](https://yomimaru.app/learn/what-to-read-after-wanikani) (a competitor's content-marketing page; treat as directional)
- A blogger who finished 2,000+ kanji writes that kanji alone won't make you know Japanese — [Japlish substack](https://japlish.substack.com/p/25-a-defense-of-kanji-at-some-point)
- jpdb is vocabulary and kanji only, and its homepage mentions no grammar — [jpdb.io](https://jpdb.io/). A Reddit user was "avoiding studying grammar" while using it — [Reddit mirror 2024](https://reddit.rtrace.io/r/LearnJapanese/comments/1biyipl/switching_from_anki_to_jpdbio_has_drastically)

**Anki setup friction and deck choice**
- r/LearnJapanese now usually recommends Kaishi 1.5k to "build vocab and kanji at the same time". Core 2k/6k is criticised as "old, outdated, uses old frequency data, and has too many cards to really be called a core deck". The common path after Kaishi is sentence mining from native media — [r/LearnJapanese daily threads 2025 (mirrors)](https://red.127.pp.ua/r/LearnJapanese/comments/1kaagst/daily_thread_simple_questions_comments_that_dont/mpq7x8a/?context=3); [mirror Jan 2025](https://cal1.lr.ggtyler.dev/r/LearnJapanese/comments/1i65703/daily_thread_simple_questions_comments_that_dont/m8b10ft/?context=3). Kaishi's repo includes migration instructions for Core 2k/6k and Tango users — [Kaishi GitHub](https://github.com/donkuri/Kaishi)
- jpdb users contrast it with Anki: "you don't have any micromanagement to do, and you can actually use it on mobile", though it is "a bit limiting" at advanced levels and "not as customizable as Anki" — [Reddit mirror 2024](https://reddit.rtrace.io/r/LearnJapanese/comments/1biyipl/switching_from_anki_to_jpdbio_has_drastically)
- Anki iOS price complaints — [forum](https://forums.ankiweb.net/t/i-do-not-like-your-ios-pricing-strategy-and-i-do-not-accept-any-excuse/71040); [forum "Offensive Pricing Structure"](https://forums.ankiweb.net/t/offensive-pricing-structure/9144.md) (older)

**Renshuu**
- Praise: its community, depth (example sentences, mnemonics), customisation, a responsive developer, and "replaces multiple apps". Complaints: the UI "looks dated and cluttered" and feels "more like a website than a native app"; some quests don't complete reliably; the default furigana display is confusing — [App Store US reviews](https://apps.apple.com/us/app/renshuu/id1542730063)

**jpdb**
- Praise: motivation ("progress feel like leveling up"); a shared database that recommends anime and books by known words. Complaints: server latency spikes, an often-silent developer, and Patreon-gated settings — [Reddit mirror 2024](https://reddit.rtrace.io/r/LearnJapanese/comments/1biyipl/switching_from_anki_to_jpdbio_has_drastically) (2024, older)

**Level locks / fixed pace (WaniKani)**
- Kanji are unlocked by level progression (see the help page "Unlocking Kanji Lessons"). Forum advice to burned-out users is to stop new lessons rather than speed up, which reflects that the pace is fixed by SRS intervals — [Unlocking Kanji](https://knowledge.wanikani.com/getting-started/unlocking-kanji/); [extended break thread](https://community.wanikani.com/t/how-to-take-an-extended-break/55744)

### Inferences
- The "stuck learner" Komichi targets is well documented, and WaniKani's own documentation creates that learner by design: it hands them off to grammar resources elsewhere.
- Review-debt anxiety is the most common emotional complaint in the WaniKani community. A calm design with no punishment for breaks is a credible way to stand apart. The exact mechanics are Komichi's to define.

### Gaps
- Direct Reddit pages (reddit.com) were not reachable; I used Reddit mirror sites and the WaniKani community forum instead. Few threads found are dated 2025–2026, so most complaint evidence is older than 2025.
- No systematic review-sentiment data (e.g. app-store rating breakdowns) for MaruMori, Kitsun or Kanji Study.

## 4. Integration surface: APIs, import/export, ecosystems, terms

### Takeaway
WaniKani has the richest public API: per-user SRS stage for every kanji and vocab item, by personal token. Technically, a third-party app could read a learner's known kanji to place them. But the docs say WaniKani's subject content may not be used to build anything for profit, third-party product names may not contain "WaniKani", and apps must respect the level-3 cap for free users. Reading a user's own progress to place them is not explicitly addressed for commercial apps, so it is a grey area: get written permission. jpdb's API exposes only known, never-forget, blacklisted and suspended cards. Anki is open (.apkg, CSV, open-source desktop), and MaruMori's roadmap lists "Known Vocabulary & Kanji Imports".

### Cited Findings
**WaniKani API v2 (revision 20170710)**
- Auth is a personal API token from Settings > API Tokens, sent as `Authorization: Bearer <token>`. "Third-party applications must authenticate users exclusively using personal API tokens" — [docs.api.wanikani.com](https://docs.api.wanikani.com/20170710/)
- Data available:
  - Assignments: per-subject SRS stage, plus unlocked, started, passed and burned timestamps.
  - Subjects: radicals, kanji, vocabulary and kana vocabulary.
  - Review statistics: meaning and reading correct/incorrect counts, streaks, % correct.
  - Level progressions.
  - SRS system definitions.
  - POST review updates an assignment; GET reviews is deprecated.
  
  Rate limit: 60 requests/minute (HTTP 429 when exceeded). On user data, only `preferences` is writable — [docs](https://docs.api.wanikani.com/20170710/)
- Terms in the docs (as summarised by my fetch tool, not quoted verbatim):
  - Product names must not include "WaniKani". A subtitle may use it if marked "unofficial" or "third party".
  - Apps must not copy WaniKani's UI, artwork or mascots.
  - Subject content is staff-crafted and may not be used "to build anything that's for profit".
  - "Any application that uses data from the WaniKani API must respect these access limits" (the level cap).
  
  Source: [docs](https://docs.api.wanikani.com/20170710/)
- A 2015 forum thread asks about commercial apps on the API but shows no official answer. Community reports describe WaniKani asking a third-party developer to remove in-app purchases tied to WaniKani; this is anecdotal — [API Questions (Reviewing/Commercial use)](https://community.wanikani.com/t/api-questions-reviewingcommercial-use/11549) (old); [Potential Upcoming Changes to WaniKani API](https://community.wanikani.com/t/potential-upcoming-changes-to-wanikani-api/63912)
- Ecosystem: the forum has an "API And Third-Party Apps" category and a long-running community-maintained "New and Improved List of API and Third-Party Apps" (not an official listing). Examples include AlliCrab and Tsurukame on iOS — [category](https://community.wanikani.com/t/about-the-api-and-third-party-apps-category/12); [list](https://community.wanikani.com/t/the-new-and-improved-list-of-api-and-third-party-apps/7694/546); [AlliCrab](https://community.wanikani.com/t/ios-mobile-allicrab-for-wanikani/10065?page=27)
- A forum thread "Third party apps & API safety" covers users' token-safety concerns — [community](https://community.wanikani.com/t/third-party-apps-api-safety/62308)

**jpdb**
- The API key is at the bottom of the settings page. The API exposes only known, never-forget, blacklisted and suspended cards, not reviews or in-progress words. There is no direct Anki export; the workaround is importing into Jiten, which can export CSV — [Jiten guide: import from jpdb](https://jiten.moe/guides/import-from-jpdb)
- jpdb can "partially import your Anki database" — [jpdb.io](https://jpdb.io/)

**Anki**
- The desktop app is free and open source (affirmed in the 2026 post) — [Anki's Growing Up](https://forums.ankiweb.net/t/ankis-growing-up/68610)
- Decks are distributed as shareable packages (e.g. Kaishi releases on GitHub) — [Kaishi releases](https://github.com/donkuri/Kaishi/releases/)
- The AnkiConnect add-on exposes a local API used by tools such as browser readers — [anki-connect](https://github.com/c-okelly/anki-connect); [Anki JPDB Reader extension](https://chromewebstore.google.com/detail/anki-jpdb-reader/ocmngfhjplhjgmkjmacdmkodkphnicad)

**MaruMori and Kitsun**
- MaruMori's roadmap lists "Known Vocabulary & Kanji Imports" as a completed Phase 1 feature. The page does not say whether WaniKani is a supported source — [marumori.io](https://marumori.io/)
- Kitsun's homepage lists community decks, Subs2Kitsun, a reading tool and dictionaries. It does not mention Anki import, WaniKani sync or an API — [kitsun.io](https://kitsun.io/)

### Inferences
- Komichi could place a learner by reading WaniKani assignments (SRS stage ≥ Guru, say) through a user-pasted token, entirely client-side, which fits a no-account, on-device PWA. Because the token and the data never touch a Komichi server, privacy risk is low. The legal risk is whether a paid product may use the API at all. The docs ban for-profit use of WaniKani content but do not clearly address reading a user's own progress, so ask Tofugu for written permission before shipping it in a paid tier.
- A safer route that needs no API terms is to let users paste or upload a list of known kanji (CSV or a plain kanji string). WaniKani users, Anki users (via export) and jpdb users (via Jiten CSV) can all produce one.
- Never display WaniKani mnemonics or meanings inside Komichi. Use only kanji characters and SRS stage. Don't put "WaniKani" in the product name; "works with WaniKani (unofficial)" would match their subtitle rule.

### Gaps
- I could not find a standalone WaniKani API Terms of Use page or a definitive staff statement on commercial use of user progress data.
- No affiliate or partner programme found for any of these apps (none surfaced in searches).
- I did not confirm Renshuu's or Kanji Study's import/export formats.

## 5. Public stance on complementary tools

### Takeaway
WaniKani openly positions itself as kanji-only and sends users to grammar resources: its community resource list, Tofugu's Japanese Grammar guide, and Bunpro. "Pair WaniKani with a grammar tool" is the expected path, not a fringe idea. MaruMori positions itself the opposite way, as an all-in-one (grammar N5–N1 plus kanji plus vocab).

### Cited Findings
- WaniKani: "WaniKani doesn't teach you grammar… think of it this way": it makes kanji easy "so you can focus on everything else" — [What will WaniKani teach me?](https://knowledge.wanikani.com/WaniKani/WaniKani-content/)
- The WaniKani community's "Ultimate Additional Japanese Resources List" suggests starting grammar at about 200–300 kanji (about WaniKani level 10). Its online grammar picks are Tae Kim, Imabi, Renshuu, Minato/Marugoto, Maggie Sensei and Tofugu's Japanese Grammar — [resource list](https://community.wanikani.com/t/the-ultimate-additional-japanese-resources-list/16859)
- Tofugu publishes a Japanese Grammar guide (in-depth entries, example sentences, common-mistake warnings; fewer entries than other guides but still being updated) and a Japanese Learning Resources Database — [Tofugu grammar entry in resource DB](https://tofugu.com/japanese-learning-resources-database/tofugu-japanese-grammar); [resource DB](https://www.tofugu.com/japanese-learning-resources-database/)
- The Bunpro thread on the WaniKani forum is one of the longest-running there (Bunsgiving 2025 lifetime sale, Nov 24 2025), which shows how heavily WaniKani users cross over to Bunpro — [Bunpro thread](https://community.wanikani.com/t/%E6%96%87%E3%83%97%E3%83%ADbunpro-bunsgiving-2025-2025-yearly-recap-bunpro-wrapped-lifetime-sale-nov-24th-2025-japanese-grammar-and-vocab-srs/19756?page=85)
- WaniKani has a community thread "Best complementary anki deck for wanikani?" — [community](https://community.wanikani.com/t/best-complementary-anki-deck-for-wanikani/72777)
- MaruMori markets grammar N5–N1, 2,000 kanji and 8,000 words in one "adventure" course — [marumori.io](https://marumori.io/)

### Inferences
- Komichi can pitch itself as the grammar-and-sentences step that WaniKani users are told to find elsewhere. Its edge over Bunpro would be teaching before testing and explaining every answer.
- MaruMori is the most direct all-in-one competitor here on scope: grammar, kanji and vocab together, N5–N1, with a lifetime licence. Komichi's differences would have to be calm design, offline use with no account, and its explanation style. (Bunpro is outside this brief but is the main grammar-SRS incumbent.)

### Gaps
- No formal partnership found between WaniKani/Tofugu and any grammar app. The recommendations are editorial and community-driven.

## Cross-app synthesis: where these apps leave learners stuck

### Takeaway
The apps share a common failure pattern. They are excellent at recognition-level kanji and vocab SRS, and they stop there. Grammar and sentence production fall outside their scope, by WaniKani's own statement. Their SRS design makes breaks costly. Deck-based tools such as Anki and jpdb shift curriculum and setup decisions onto the learner. Komichi's thesis (kanji, verb forms and grammar together; taught before tested; explained answers; calm) addresses each of these gaps.

### Cited Findings
- No grammar or sentence building: WaniKani by design ([knowledge base](https://knowledge.wanikani.com/WaniKani/WaniKani-content/)); jpdb is vocab and kanji only ([jpdb.io](https://jpdb.io/)); Kaishi and Core are vocabulary decks ([Kaishi](https://github.com/donkuri/Kaishi)). Kanji Study is kanji-focused ([AppGoblin](https://appgoblin.info/apps/com.mindtwisted.kanjistudy)).
- Reading lags behind kanji knowledge for finishers — [Yomimaru](https://yomimaru.app/learn/what-to-read-after-wanikani)
- Break penalties and review debt drive burnout, resets and quitting — [WaniKani forum threads above](https://community.wanikani.com/t/post-vacation-mode-pile-up/66321)
- Setup and curriculum burden in Anki: choosing between decks (Core vs Kaishi debates), add-ons, mining — [r/LearnJapanese mirrors](https://red.127.pp.ua/r/LearnJapanese/comments/1kaagst/daily_thread_simple_questions_comments_that_dont/mpq7x8a/?context=3); jpdb is praised for removing it — [Reddit mirror](https://reddit.rtrace.io/r/LearnJapanese/comments/1biyipl/switching_from_anki_to_jpdbio_has_drastically)
- The all-in-one alternatives have UX complaints: Renshuu "dated and cluttered" ([App Store](https://apps.apple.com/us/app/renshuu/id1542730063)). MaruMori's grammar still lacks parts of N2 ("nearly complete") ([marumori.io](https://marumori.io/)).
- Cost stacking: separate kanji and grammar subscriptions — [community thread](https://community.wanikani.com/t/is-the-price-of-wanikani-bunpro-really-worth-it-for-learning-japanese/63399)

### Inferences
- For stuck learners, the strongest positioning is to bring the kanji they already have and turn them into sentences. Komichi could offer an optional known-kanji import (paste list or CSV; WaniKani token only with permission) feeding the level test, so known items are skipped.
- None of these apps advertises answer-level explanations of why an answer is wrong. They mostly mark right or wrong against a card. This was not systematically verified, so treat it as a hypothesis to check in hands-on testing.
- "Calm" can be made concrete against these complaints: no review avalanche after a break, no level lock that blocks a learner who already knows the material, and no setup step.

### Gaps
- Hands-on verification of each app's feedback and explanation depth was not done.
- No quantitative data on how many WaniKani or Anki users stall at the grammar stage. The evidence is qualitative and community-sourced.
