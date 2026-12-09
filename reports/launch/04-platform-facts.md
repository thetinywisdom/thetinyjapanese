# 04: Platform facts for the Product Lead (stay a web app, or add store apps?)

This is research, not legal advice. Sources were read on 2026-12-10 (Japan time) unless another date is given. (s) marks a source read as search-result text only. **Est.** marks my own estimate. This follows 03-native-apps-stores.md (tools, ties, costs, testing).

## Short answers
- **(a) What the stores show about a one-person maker:**
  - Both stores show the maker's **legal name** publicly for an individual account. Only a company account replaces it.
  - **Google Play** also shows the country and developer email, and the **full address once the app earns money**.
  - **Apple** also shows an address, phone and email **on EU product pages** if the maker declares as a trader. Anyone who sells is a trader.
  - A virtual office address and a business phone can stand in for home details. A PO box can't for Apple.
- **(b) Where learners find study apps:**
  - For apps in general, people learn about them first from friends, family and colleagues (52%), then by browsing the store (40%) and from search engines (27%) (Google/Ipsos, 2014).
  - Store search drove about two-thirds of iPhone downloads in 2017–18 (Sensor Tower).
  - Japanese-learner evidence is thin. It points to free web content and YouTube, and to forums where web tools draw more interest than store apps.
- **(4b) A phone app without a Google or Apple contract:**
  - **Android:** workable only for enthusiasts. From 2027, certified Android phones worldwide install only apps from developers verified with Google. Brazil, Indonesia, Singapore and Thailand started on 2026-09-30. The exceptions are a slow "advanced flow" and a 20-device hobby account.
  - **iPhone in Japan:** **No.** The new law doesn't remove the need for an Apple Developer Program membership. Apps on other stores must be notarized by Apple, and marketplaces receive apps "from other Apple Developer Program members".
  - **So no phone app without ties exists for ordinary learners.** The web app (installable from the browser) is the only route without a store contract.
- **(3) Selling in the stores, for later:**
  - A one-time plan is standard in both stores.
  - "40% off, always" for named testers doesn't fit the stores' discount tools, which run for a limited time. It needs a separate lower-priced product that only testers can see.

## (a) What each store shows publicly
| | Apple App Store | Google Play |
|---|---|---|
| Name | "Your name will be displayed as the seller name of your apps on the App Store" (individual). A company shows its own name; "We do not accept DBAs… trade names" | "Google displays your legal name, your country (based on your legal address), and your developer email address on Google Play" (personal account) |
| Address | **EU storefronts, traders only:** the address, phone and email you give are shown on the product page (EU Digital Services Act). Since 2025-02-17, apps without a trader status declaration are removed from the EU store. Enrolment: "P.O. boxes are not accepted." | "If you monetize on Google Play, Google displays your full address." In the EEA and UK, trader status is also shown. |
| Phone | EU traders only (as above) | Not shown for personal accounts (it is for organisation accounts) |
| Company account | Needs a D-U-N-S number; shows the company name | Shows the organisation's name, D-U-N-S number, legal address, email and phone |

**What can be kept private, and how:**
- **Home address:** use a virtual office address, as in the Kit review. Apple refuses PO boxes. Google reads the address from the payments profile and verifies it; whether it accepts a virtual office address **wasn't confirmed**.
- **Phone (Apple, EU only):** a separate 050 number (see sales-law/04).
- **EU listings (Apple):** leaving the app out of EU storefronts avoids showing contact details there. A trader declaration is still required.
- **Legal name:** cannot be kept private on either store with an individual account. **Only a company account avoids it**, at about ¥200,000 to set up and ¥70,000 a year (sales-law/10), and the company register still lists the owner's name.

Sources:
- Apple enrolment: https://developer.apple.com/programs/enroll/ (read 2026-12-10).
- Apple and the EU DSA: (s) https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements ; (s) https://developer.apple.com/news/?id=einwn76m.
- Google Play account details: https://support.google.com/googleplay/android-developer/answer/13628312 (read 2026-12-10).

## (b) Where learners find and keep study apps
| Evidence | Finding | Source, date |
|---|---|---|
| All smartphone apps, US survey, 8,470 people | Learned of apps from: friends, family, colleagues 52%; browsing the store 40%; search engines 27%; company website 24%; TV 22% | Google/Ipsos MediaCT, fielded 2014-09, published 2015-05: https://thinkwithgoogle.com/_qs/documents/2922/mobile-app-marketing-insights_5.pdf |
| iPhone downloads by source | 65% from App Store search (non-games 69%), May 2017 to Apr 2018 | (s) Sensor Tower via TechCrunch, 2018-05-14: https://techcrunch.com/2018/05/14/apples-app-store-redesign-improved-app-discovery-report-finds/ |
| Japanese-language students and teachers (needs survey) | More than 70% of students used free online content, only about 20% paid content. Students use apps for dictionaries and YouTube for grammar. Teachers mostly use learning-support websites and YouTube. More students would not pay at all than would pay; of those who would, more prefer a one-time purchase to a flat rate. | TUFS / Japan Foundation / JASSO committee, 2023-10: https://www.tufs.ac.jp/documents/institutions/ojec/projects/2311report_summary_EN.pdf |
| Learner forum (WaniKani, Resources, Jun 2025 – Dec 2026) | 13 store-app maker threads (iOS/Android): median 108 views, 1 like. 9 web tools: median 254 views, 6 likes. | community.wanikani.com JSON, read 2026-12-10 (my count; small sample, and the free-vs-paid mix isn't controlled) |
| Language-app habits | 79% of readers who use a language app use it daily (self-selected poll) | (s) Android Authority, 2026-01: https://www.androidauthority.com/language-learning-apps-habits-poll-results-3634622 |

**What this means (est.):**
- Store search is where general app downloads start. For a small Japanese tool, though, the first users come through people and forums, where a link to try it at once does better than a store page.
- A store listing mostly helps later, when people search the store for "kanji" or "JLPT". By then Komichi competes there with apps that have years of ratings.
- I found no study of how Japanese learners specifically find apps. The 2023 TUFS survey is the closest, and it points to free web content and YouTube.

## (4b) A phone app without a contract with Google or Apple
**Android:**
- **The rule.** "Starting September 30, 2026, these new developer verification protections go live for users in Brazil, Indonesia, Singapore, and Thailand… we will expand these protections globally for all apps on certified Android devices in 2027. The verification capability will soon be expanded to all third-party Android app stores." Source: https://developer.android.com/developer-verification/guides (page updated 2026-11-30, read 2026-12-10).
  - It covers apps installed from outside Play too: the developer must register and verify with Google, through the Android Developer Console.
  - Exceptions: an "advanced flow" for installing unregistered apps (with waiting steps), ADB from a computer, and a free limited-distribution account for up to 20 devices. Sources: (s) https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html ; (s) https://www.androidauthority.com/android-sideloading-changes-timeline-3679204/.
  - For Japan, from 2027: a direct download from getkomichi.com would need a Google-verified developer, which is a contract with Google, or learners going through the advanced flow.
- **How many ordinary people install that way: no representative figure found.**
  - An enthusiast site's reader poll (3,661 people) found 43% sideload regularly. The site itself says its readers are "far more likely to sideload" than average. (s) https://www.androidauthority.com/sideload-apks-android-poll-results-3719997/
  - F-Droid publishes no user count. The only figure found is 30–40 thousand users after 2013 ((s) Wikipedia), which is too old to use.
- **F-Droid (independent open-source catalogue):**
  - Ties: **no ties found**. It is run by a volunteer core team through several small entities. Funding comes from donations (Open Collective, Liberapay), NLnet/NGI grants, the Open Technology Fund ($396,044, announced 2025-02-05) and FLOSS/Fund ($50,000, 2026-05-26). Sources: https://f-droid.org/en/donate ; https://nlnet.nl/project/F-Droid-App/ ; https://f-droid.org/en/2026/05/26/flossfund.html (search text).
  - Catch: F-Droid lists only open-source apps, built from their source, so Komichi's code would have to be published under an open licence.
  - F-Droid opposes Google's verification ("advises against signing up for this program, now or ever"; open letter, 2026-02-24: https://f-droid.org/en/2026/02/24/open-letter-opposing-developer-verification.html). Its apps face the same install barrier on certified phones from 2027.

**iPhone (Japan's smartphone software competition act, 2025-12):** **No, it doesn't remove the need for an Apple developer account.**
- Apple's Japan page says alternative marketplaces "securely receive notarized apps from other Apple Developer Program members".
- Developers use App Store Connect to register the marketplace and give their Developer ID, and every iOS app is notarized by Apple.
- Apps sold outside the App Store pay Apple a 5% commission on digital sales.
- Sources: https://developer.apple.com/support/app-distribution-in-japan/ (read 2026-12-10); https://www.apple.com/newsroom/2025/12/apple-announces-changes-to-ios-in-japan/.

**One line for the review:** no phone app without a Google or Apple contract reaches ordinary learners. From 2027 even a direct Android download needs a Google-verified developer, and an iPhone app on any store needs Apple's developer program. The installable web app is the only route without one.

## (3) Selling in the stores (for later, as a cost line)
- **Fees:** as reported earlier. Japan: Apple's small-business 10%, plus 5% if Apple's payment is used. Google: 10% service fee, plus 5% billing fee. Apps sold outside the App Store in Japan pay 5% to Apple.
- **One-time plan:** both stores sell one-time "lifetime" purchases as standard in-app products. **Est.: no blocker found.**
- **"40% off, always" for named testers:**
  - **Apple:**
    - Promotional offers and offer codes are for subscriptions and run for set durations, for example a discounted price "for each billing period for a selected duration". Up to 10 active offers per subscription.
    - A discount for life isn't one of the offer types found, so it would need a **separate yearly product at the lower price**, shown only to testers inside the app.
    - Sources: (s) https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-subscription-offer-codes ; (s) https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-promotional-offers-for-auto-renewable-subscriptions.
  - **Google:**
    - Developer-determined offers let the app decide who qualifies, but a discounted phase lasts "between 1 and 52" billing periods; for a yearly plan, that's up to 52 years in theory.
    - Whether it holds for developer-determined offers **isn't confirmed**. A separate base plan at the lower price is the safe route.
    - Sources: (s) https://support.google.com/googleplay/android-developer/answer/12154973 ; (s) https://developer.android.com/google/play/billing/retention-offers.
  - **Testers who already paid on the web:** if store apps are added later, both stores now allow linking to web purchases in some regions, Japan included under the new law (Apple's 5% applies). Whether a web subscription can unlock a store app without store billing **wasn't checked today**.
