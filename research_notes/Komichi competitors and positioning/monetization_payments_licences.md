# Komichi: honest monetization, account-free unlocking, and open-licence data check

All sources read 2026-12-09 unless stated otherwise. "Licence says" and "interpretation" are kept apart. **Nothing here is legal advice.** Items marked [LAWYER] need a qualified opinion before launch.

Research limits: about 19 tool calls. tanos.co.uk (Jonathan Waller's site) could not be reached from this session because the network blocked it. Competitor prices come from 2026 comparison articles, not the vendors' own pricing pages, because another researcher is covering competitors in depth.

---

## 1. Unlocking a paid plan without accounts in a PWA, and merchant-of-record fees

### Takeaway
**Big news: Lemon Squeezy is shutting down.** It has closed new sign-ups and stops processing payments, including subscription renewals, on 31 March 2027. Stripe is moving its sellers to **Stripe Managed Payments**, Stripe's own merchant-of-record (MoR) product. That product became generally available in 2026 and costs 3.5% on top of normal Stripe processing fees. The realistic MoR options for Komichi are now Paddle (5% + 50¢), Stripe Managed Payments (about 3.5% plus roughly 2.9% + 30¢ processing) and Gumroad (10% + 50¢). The best account-free unlock pattern is a **signed licence token that the app verifies offline**: you issue it from a small webhook after checkout and the user pastes it in or opens it from a link. The only personal data is the buyer's email, which the MoR needs for the receipt.

### Cited Findings
**Lemon Squeezy / Stripe status**
- The Lemon Squeezy site banner says it "will shut down on March 31, 2027" and is no longer accepting new sign-ups. A CEO post dated 28 Jan 2026 says "Our goal is to provide Lemon Squeezy users an easy way to migrate to Stripe Managed Payments" and that Managed Payments supports merchants in 35+ countries. — [Lemon Squeezy, 2026 update](https://www.lemonsqueezy.com/blog/2026-update)
- Wind-down announced 16 Nov 2026. New store sign-ups are closed, and payment processing, including renewals, stops 31 March 2027 (secondary source from a competing vendor). — [Checkout Page blog](https://checkoutpage.com/blog/lemon-squeezy-shutting-down)
- Migrating Lemon Squeezy merchants reportedly get a 1.5% Managed Payments fee until 1 Dec 2027. PayPal subscriptions reportedly cannot migrate (competitor blog, unverified with Stripe). — [Chargeflow comparison](https://www.chargeflow.io/comparisons/lemon-squeezy-vs-stripe)
- Managed Payments timeline: private preview in 2025, public preview in Feb 2026, generally available in Apr 2026 (secondary source). — [PayPro Global](https://payproglobal.com/answers/what-is-stripe-managed-payments/)
- Lemon Squeezy features that Managed Payments reportedly lacks: built-in affiliates, digital download delivery and a storefront builder. **No evidence was found that Managed Payments issues licence keys** (secondary source). — [Fungies](https://fungies.io/?p=38498)
- **Implication: do not build on the Lemon Squeezy License Keys API.** It disappears on 31 Mar 2027.

**Stripe Managed Payments (official)**
- Stripe is the merchant of record. It handles "sales tax, VAT, and GST compliance in more than 80 countries, along with fraud prevention, dispute management, and transaction-level customer support". It is for "SaaS, software, and digital content or downloads". Subscriptions need Stripe Billing. It works with Checkout and Payment Links only, and subscriptions cannot be created outside Checkout or Payment Links. — [Stripe docs: Managed Payments](https://docs.stripe.com/payments/managed-payments)
- Fee: 3.5% per successful transaction, charged on the full amount including tax, plus standard processing fees. Subscription payments add Stripe Billing fees. — [Stripe support: Managed Payments pricing](https://support.stripe.com/questions/managed-payments-pricing)
- Standard Stripe card processing of "~2.9% + 30¢" (US) comes from the brief and was **not re-verified** here; see [stripe.com/pricing](https://stripe.com/pricing). With plain Stripe (no MoR), your business is the merchant of record, and tax compliance is available "with Tax" as a separate product. — [Stripe docs](https://docs.stripe.com/payments/managed-payments)

**Paddle**
- 5% + 50¢ per checkout transaction. Includes global tax collection and filing (Paddle acts as MoR), fraud protection, chargebacks and buyer support. "No added costs, no hidden fees." **Products under $10 are not covered by standard pricing; contact Paddle for bespoke pricing.** The pricing page does not mention licence keys. — [Paddle pricing](https://www.paddle.com/pricing)

**Gumroad**
- Direct sales cost 10% + $0.50. Sales through Discover cost 30%. Gumroad is the MoR and "we automatically handle all sales tax collection and remittance worldwide". — [Gumroad pricing](https://gumroad.com/pricing)
- Gumroad's licence-key verify endpoint needs no authentication and can be called from the app. Parameters are product_id, license_key and increment_uses_count. The response shows whether the purchase was refunded or disputed. "License key enforcement is completely up to the creator." — [Gumroad help: license keys](https://gumroad.com/help/article/76-license-keys)
- The verify call is online only. One user reports it failing in an air-gapped setting. Third-party libraries cache a previously verified key locally. — [GoReleaser issue](https://redirect.github.com/goreleaser/goreleaser/issues/4371); [electron-gumroad-license](https://socket.dev/npm/package/electron-gumroad-license/overview/1.1.0)

**How other no-account apps handle it**
- Obsidian is "Free without limits" with no sign-up. Catalyst is a one-time supporter purchase of $25 that gives early betas and badges. The commercial licence costs $50 per user per year, but "You are not *required* to pay for a commercial license", so it is effectively an honour system. Sync costs $4/month billed annually or $5 billed monthly. Students, faculty and nonprofits get 40% off. — [Obsidian pricing](https://obsidian.md/pricing)
- No primary source was fetched for Things or for specific indie PWAs (see Gaps).

### Inferences
- **Recommended unlock architecture (interpretation):**
  1. The user buys through MoR checkout (Paddle, or Stripe Managed Payments via Payment Links).
  2. The MoR fires a webhook to a tiny serverless function, which signs a licence token. For example, an Ed25519 signature over {plan, levels, expiry or "lifetime", purchase id, issued-at}.
  3. The token is shown on the success page and emailed by the MoR or by you.
  4. The PWA has the **public key** built in and verifies the signature **fully offline**. It stores the token in IndexedDB and includes it in the existing backup file, so restoring a backup restores the unlock.
  5. For subscriptions, the token carries an expiry date, for example period end plus a grace period. The user fetches a fresh token by entering the purchase email or order ID, or through a "magic link" from the MoR's customer portal.
  - This keeps "no account" intact. The only identifier is the order email that the MoR already holds.
- **Honest enforcement level:** a client-side check in a web app can always be bypassed by editing JavaScript. Accept this, as Obsidian does, rather than adding DRM. It also matters for licences (see Q5): **do not encrypt or obfuscate the CC BY-SA data**. Gate the app features and Komichi's own lesson content, not access to the open data.
- **Fees on small prices:** a $5 monthly charge loses about 15% to Paddle ($0.75). Paddle also says products under $10 need bespoke pricing. With Stripe MP, 3.5% plus about 2.9% + 30¢ comes to about $0.62 on $5. Gumroad takes $1.00, or 20%. **Small monthly prices favour annual or lifetime plans** because the fixed fee hurts less.
- **Privacy:** every MoR collects the buyer's email, plus name, country and billing details for tax evidence. That data stays with the MoR, not in Komichi. Say so plainly in the privacy note, for example: "Payment is handled by [MoR]; we receive your email and order ID to issue your licence; nothing about your learning leaves your device." The licence server should store only order ID → token, or nothing at all, since a token can be re-derived from MoR order data.
- **Choosing between Paddle and Stripe MP:** Paddle has a longer track record as an MoR and simpler pricing. Stripe MP is newer (generally available Apr 2026) but is cheaper at higher prices and has well-known checkout UX. Either way, the licence-token layer is your own code, so switching MoR later does not break users' unlocks.

### Gaps
- Not verified: whether Stripe Managed Payments supports seller countries relevant to the founder, and its exact product-eligibility list for "e-learning". See the [eligibility page](https://docs.stripe.com/payments/managed-payments/eligibility).
- Current US Stripe card fee and Stripe Tax pricing were not re-verified.
- Paddle's licence-key features (if any) and its micro-pricing terms under $10 were not found.
- No primary write-ups were found for Things' or specific indie PWAs' licence-key models.

---

## 2. Pricing benchmarks for Japanese learning apps (headline only)

### Takeaway
2026 comparison articles put WaniKani at about $9/mo, $89/yr and $299 lifetime, Bunpro at about $5/mo, $50/yr and $150 lifetime, and jpdb as free with an optional Patreon from $5/mo. No reliable 2026 prices were found for Renshuu, Marumori, Migaku, LingoDeer or Satori Reader in this pass. All figures are secondary and should be confirmed on the vendor sites.

### Cited Findings
- WaniKani: $9/month, $89/year, $299 lifetime (some sources say $300; one cites $199 lifetime during a sale). The first 3 levels are free. — [Kinescope 2026 list](https://kinescope.com/edtech-map/lists/best-app-to-learn-japanese); [LinguaJunkie 2026](https://www.linguajunkie.com/japanese/best-japanese-learning-apps); [Immit 2026](https://immit.co/blog/best-app-for-learning-japanese-in-2026-an-honest-comparison)
- Bunpro: $5/month, $50/year, $150 lifetime (one article says about $40/year). 30-day free trial. — same sources as above
- jpdb: free, with an optional Patreon from $5/month. — [Immit, Anki alternatives 2026](https://immit.co/blog/anki-alternatives-for-japanese-learners-2026-beyond-shared-decks)
- Renshuu: generous free tier; paid prices not itemized in the results. — [Voccle 2026](https://www.voccle.com/en/blog/best-apps-to-learn-japanese-2025)
- Obsidian, a non-Japanese no-account reference point: $25 one-time supporter tier, $4–5/mo Sync. — [Obsidian pricing](https://obsidian.md/pricing)

### Inferences
- WaniKani's lifetime price is about 3.4× its annual price, and Bunpro's is about 3×. A Komichi lifetime price of about 2.5–3.5× the annual price would match category norms.
- WaniKani's "first levels free" model is the same shape as Komichi's "free to N5", which suggests users will understand it.

### Gaps
- Renshuu Pro, Marumori, Migaku, LingoDeer and Satori Reader prices were not found in this pass. Defer to the competitor researcher.

---

## 3. Lifetime vs subscription for a one-person, low-cost app

### Takeaway
RevenueCat's 2026 report (more than 115k apps, more than $16B tracked) says about **one in four apps offer a lifetime plan alongside subscriptions**. **Education apps lean annual (59–66% of plans)**. Annual-dominant apps earn about 2× the D14 revenue per install of monthly-dominant apps, and lifetime-dominant apps earn less than yearly-dominant ones. For a one-person offline app with near-zero server costs, **annual plus lifetime** fits best. Monthly mostly adds payment fees and churn handling.

### Cited Findings
- 23.2% of apps use subscriptions plus a lifetime plan. 63.5% are subscription-only. "One in four apps offer a lifetime plan" (Thomas Petit). — [RevenueCat State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Lifetime-dominant apps: RPI $0.19 at D14 and $0.24 at D60. Yearly-dominant apps: $0.36 and $0.46. Monthly-dominant apps: $0.18 and $0.29. Annual plans produce about 2× the D14 RPI of monthly (Phil Carter). — same source
- Education, Travel and Shopping: 59–66% of plans are annual. Education trials are mostly 5–9 days (50.3%). Education's yearly realized LTV is $22.82, and D14 RPI is $0.30. — same source
- Annual share of all subscription durations fell from 41.4% to 33.6% year on year. — same source
- Regional realized LTV in year 1: Western Europe $26.64, North America $26.07, India/SE Asia $19.32. Trial-to-paid in IN/SEA is 15.2%, against 34.2% in North America. This supports regional pricing. — same source
- Web purchases are 3.2% of revenue globally (4.9% in North America). Web revenue "suddenly exploded in 2025". One case found a discounted first month on the web outperformed a free trial. — same source
- 2025 report: about 35% of apps mix subscriptions with consumables or lifetime purchases. — [RevenueCat 2025 launch post](https://www.revenuecat.com/blog/company/the-state-of-subscription-apps-2025-launch)
- Note: these are mostly mobile app-store apps, not web PWAs, so they are directional only for Komichi.

### Inferences
- **Lifetime risks:** no recurring revenue, front-loaded income, and an implied promise of indefinite maintenance. Data updates are required by EDRDG (see Q5), so the work is ongoing. **Honest mitigations:** price lifetime at about 3× annual; define it as "lifetime of the product, all levels N4–N1, all future updates"; or offer "**pay once per level**" (N4, N3, N2, N1 bundles), which sets clear, bounded expectations. Level bundles also fit Komichi's offline, file-based nature naturally.
- **Patterns that fit the no-dark-patterns rule:**
  - Annual and lifetime only, or a monthly plan priced honestly with no "anchor" tricks.
  - Regional/parity pricing (supported by the RevenueCat regional LTV gap). MoR checkouts can localize prices.
  - Student pricing, mirroring Obsidian's 40% education discount, verified on the honour system.
  - Pay-what-you-want above a floor for lifetime.
  - Gift codes, which are just pre-paid tokens in the signed-token design.
  - Teacher/classroom licences: one token with seat count N, or a batch of tokens.
  - Beta-tester discount delivered as a one-time coupon code, with no expiry pressure.
- **Avoid:** auto-renew without a reminder email (send one 7 days before renewal), free trials that silently convert, and fake "launch price ends in…" timers.

### Gaps
- No RevenueCat figure for lifetime's share of revenue was found.
- No indie-developer write-ups specific to lifetime vs subscription for a PWA were fetched in this pass.

---

## 4. Ethical extras

### Takeaway
Extras that fit a calm, ad-free product: printable/PDF workbooks (with care over SA-licensed content, see Q5), teacher/classroom licences, voluntary supporter tiers in the style of Obsidian Catalyst, and donations. Affiliate links inside lessons would conflict with "no ads in lessons". If used at all, keep them on a separate, clearly labelled "Resources" page.

### Cited Findings
- Obsidian's model, a voluntary $25 one-time supporter tier plus an honour-system commercial licence, works with no account and no lock-in. — [Obsidian pricing](https://obsidian.md/pricing)
- EDRDG suggests a donation when use of its files yields a financial return. — [EDRDG licence](https://www.edrdg.org/edrdg/licence.html)
- Gumroad charges 10% + $0.50 on direct sales and is the MoR, a simple way to sell standalone PDFs. — [Gumroad pricing](https://gumroad.com/pricing)

### Inferences
- **PDF workbooks / JLPT packs:** if a workbook contains JMdict/KANJIDIC/KanjiVG-derived content (such as stroke-order diagrams or word lists), the derived content inside must carry CC BY-SA attribution and licence notices. Recipients may then legally share those parts (see Q5). Komichi's own written exercises and explanations can stay all-rights-reserved if they are not adaptations of SA material. [LAWYER] on where "collection" ends and "adaptation" begins.
- **Teacher licences** are the most honest upsell. They are real added value (seats, printable class sets) and need no tracking.
- **Donations/sponsorship (GitHub Sponsors, Ko-fi):** these suit a supporter tier. Consider passing a share to EDRDG, Tatoeba and KanjiVG, which is good for trust.
- **Merch:** low risk, low revenue. Optional.
- **Affiliate links (tutors, books):** these are ads with tracking parameters. They breach the spirit of "no ads in lessons" and possibly "no analytics", because affiliate links usually set third-party cookies. If used, keep them off lesson screens, disclose them, and prefer non-tracking plain links.

### Gaps
- Current fees for GitHub Sponsors and Ko-fi were not fetched.

---

## 5. Licence check

### Takeaway
**A commercial paid app may use all of these datasets.** EDRDG explicitly allows selling and says the app's code need not be open source. CC BY-SA (JMdict family, KanjiVG) requires **attribution and share-alike only for the derived data itself**, not for Komichi's code or original lessons. **Charging for access (a paywall) is allowed**, per the CC FAQ. What is *not* allowed is applying technical measures (DRM, encryption) that stop users from exercising their rights over the licensed data they receive, and paying users can legally re-share the SA data. So **the paywall should protect Komichi's own work and features, not the open data.** Specific obligations: EDRDG attribution on a separate screen (not just a splash), a regular data-update procedure, and separate copyright on KANJIDIC SKIP codes.

### Cited Findings: what the licences say

**EDRDG (JMdict, KANJIDIC2, RADKFILE/KRADFILE)** — [EDRDG licence page](https://www.edrdg.org/edrdg/licence.html)
- Covered files include JMDICT, EDICT, ENAMDICT, COMPDIC, KANJIDIC2, KANJIDIC, KANJD212 and RADKFILE/KRADFILE, "plus associated documentation and derived data files". All are under CC BY-SA 4.0. KRADFILE is covered and not withdrawn; only EDICT-R is withdrawn.
- "NO restriction placed on commercial use of the files". "The files can be bundled with software and sold for whatever the developer wants to charge."
- "Software using these files does not have to be under any form of open-source licence."
- Share-alike: if you alter or build on the work, you "may distribute the resulting work only under the same, similar or a compatible licence."
- Software and apps must acknowledge the use and the source in documentation and publicity material, provide the documentation and licence files or links to them, and link to the EDRDG/Monash locations. Web dictionary displays need acknowledgement "on each screen display". Mobile apps need it on a separate menu screen: "It is not sufficient just to mention it on a start-up/launch page of the app."
- "There must be a procedure for regular updating of the data from the most recent versions available" (servers at least monthly).
- Attribution must not imply endorsement, and you must not claim copyright over material taken from the files.
- Non-English translations in JMdict are copyright their compilers and are not covered by these conditions.
- KANJIDIC/KANJIDIC2 has extra conditions: some contributors keep copyright, including **Jack Halpern's SKIP codes**, which are under their own CC licence.
- A donation is suggested where use yields financial return.

**Creative Commons FAQ (applies to BY-SA 3.0/4.0 and BY)** — [CC FAQ](https://creativecommons.org/faq/)
- Charging is allowed: "some licensors charge for initial access to CC-licensed works". Once a person has a copy, they may make "any further uses permitted by the license without paying licensing fees."
- DRM: "When you receive material under a Creative Commons license, you may not place additional terms … This includes using effective technological measures (ETMs) that would restrict a licensee's ability" to exercise the licensed rights.
- Paywalls: password protection "is not considered to be a prohibited measure, so long as the protection is merely limiting who may access". You "may post material under any CC license on a site restricted to members of a certain school, or to paying customers".
- Collections/databases: "CC licenses do not require the collection or the compilation itself to be made available under an SA license". ShareAlike "only applies if a work is modified and if the work is shared publicly". "CC licenses never require a reuser … to make the original work or resulting works" available.
- Collection licence choice "does not change the license applicable to the original material."
- 4.0 licenses sui generis database rights under the same conditions; earlier versions vary.
- BY-SA 4.0 is one-way compatible with GPLv3.

**KanjiVG** — [kanjivg.tagaini.net](https://kanjivg.tagaini.net/)
- "KanjiVG is copyright © 2009-2026 Ulrich Apel", released under CC BY-SA 3.0. No specific attribution wording is given beyond the licence link.

**Tatoeba** — [Tatoeba terms of use](https://tatoeba.org/en/terms_of_use)
- Sentences are under CC BY 2.0 FR by default, which requires crediting the author: "it is your responsibility to quote the author of the sentence". Some sentences are CC0, and where a sentence has several licences you may choose. **Audio can carry other CC licences, including non-commercial ones, or even non-CC licences that forbid use outside the site.** "Some phrases, especially audio, may carry a non-commercial condition, so they must not be sold."
- The terms do not mention the Tanaka Corpus specifically.

**Jonathan Waller JLPT lists**
- Several downstream projects state the data is "licensed as CC-BY by Jonathan Waller". The source site tanos.co.uk is described as "now defunct" by one repo; it could not be reached from this session. The lists are unofficial: no official JLPT vocabulary lists exist. — [yomitan-jlpt-vocab](https://github.meowingcats01.workers.dev/stephenmk/yomitan-jlpt-vocab); [tanos-japanese-word-books README](https://git.pvv.ntnu.no/oysteikt/tanos-japanese-word-books); [Bluskyo/JLPT_Vocabulary](https://github.com/Bluskyo/JLPT_Vocabulary)

**Zen Maru Gothic (SIL OFL 1.1)** — [OFL FAQ (copy on CTAN)](https://ctan.csail.mit.edu/fonts/gentium/Gentium/OFL-FAQ.txt)
- "1.4 Can I sell a software package that includes these fonts? Yes". Fonts may not be sold on their own. Bundling within a program is the case where the OFL text may be omitted, though including it is good practice. Modified fonts must be renamed if reserved font names apply. Embedding does not change the licence of the containing work.

**Allo font:** licence not checked; no source found. Confirm it (see Gaps).

### Inferences (interpretation, not legal advice)
- **Code and app licence:** only CC BY-SA *derived data* must be released under BY-SA. EDRDG states this directly for its files. Komichi's JS/CSS, UI and original lesson prose can remain proprietary.
- **What counts as "derived data":** filtering JMdict entries, merging them with JmdictFurigana, or tagging them with JLPT levels very likely produces an adaptation under BY-SA 4.0. The resulting JSON bundle should be labelled CC BY-SA 4.0. KanjiVG SVGs that are restyled or re-coloured are likely adaptations under BY-SA 3.0. **[LAWYER]:** 3.0 adaptations can typically be licensed under 3.0 or a later version with the same elements (not verified here). Mixing KanjiVG 3.0 derivatives and JMdict 4.0 derivatives into one combined dataset needs a compatibility check.
- **Paywall:** allowed under the CC FAQ, which explicitly permits restricting access to "paying customers". Gating levels N4–N1 behind a licence token is fine.
- **But no DRM on the data:** encrypting or obfuscating the bundled BY-SA data so that a paying user cannot extract, copy or redistribute it would very likely be a prohibited ETM. Recommended approach: ship the derived data as plain JSON with a licence header. Optionally offer a free public download of the derived dataset (CC BY-SA), for example on GitHub. That removes any doubt, signals honesty, and costs little, because the value people pay for is Komichi's curation, SRS, lessons and calm UX.
- **Must users be able to "obtain the data"?** CC licences do not impose a GPL-style "source offer". The FAQ says they "never require a reuser … to make the original work or resulting works" available. However, anyone who *receives* the data gets BY-SA rights, so they can re-share it. Locking free users out of the N4–N1 data is fine. Paying users can lawfully pass it on. **[LAWYER]:** confirm whether lazy-loading encrypted level packs that unlock with a licence counts as "merely limiting who may access" or as an ETM.
- **Attribution checklist:**
  - A dedicated "Credits & licences" screen reachable from the menu (EDRDG: not just a splash page), naming JMdict/EDICT, KANJIDIC2, KRADFILE/RADKFILE, JmdictFurigana, KanjiVG (© Ulrich Apel, CC BY-SA 3.0), Tatoeba (CC BY 2.0 FR, with sentence authors), Jonathan Waller's JLPT lists (CC BY) and the fonts (OFL).
  - Links to each licence and to the EDRDG project pages.
  - EDRDG acknowledgement also in documentation and publicity, such as the landing page footer and the store listing.
  - A statement that Komichi is not endorsed by EDRDG or any of the others.
- **Tatoeba:** keep each sentence's ID and author for attribution. A per-sentence "source" link works. Prefer CC0 or CC BY sentences. **Exclude Tatoeba audio** unless each file's licence is checked; some audio is non-commercial or site-only.
- **KANJIDIC2 SKIP codes:** either drop the SKIP field or follow its separate CC licence and attribution. [LAWYER] if SKIP is used.
- **Data updates:** EDRDG requires a regular update procedure. Plan a scheduled rebuild (for example monthly or quarterly) that ships through the PWA update. This is also an honest justification for the subscription.
- **Non-English glosses:** if Komichi uses JMdict's German, French or other glosses, those have separate copyright. Use English only, or check each one.
- **JLPT level tags:** Waller's lists are unofficial guesses. Say "JLPT level (unofficial, based on J. Waller's lists)" in the UI, which is good for honesty.
- **[LAWYER] summary:**
  1. Whether encrypted or locked paid data packs count as an ETM under BY-SA 4.0 and 3.0.
  2. Combining BY-SA 3.0 (KanjiVG) and 4.0 (JMdict) derivatives in one bundle.
  3. Whether Komichi's original example sentences or explanations built from SA data are "adaptations".
  4. SKIP code terms.
  5. The Allo font licence.
  6. Applying CC BY-SA 4.0 sui generis database rights in the EU to the bundled dataset.

### Gaps
- JmdictFurigana licence wording was not fetched. The brief says CC BY-SA, matching JMdict.
- The Allo font licence was not checked.
- The Tanaka Corpus history and licence relationship with Tatoeba was not confirmed on a primary page.
- Waller's original licence text could not be read because tanos.co.uk was not reachable from this session (blocked by the network allowlist, or the site may be defunct). The CC BY licence is confirmed only through downstream repositories.
- CC BY-SA 3.0 → later-version compatibility was not verified against the 3.0 legal code in this pass.
