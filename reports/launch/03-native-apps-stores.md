# 03: iOS and Android apps instead of the web app (input for the Product Lead's platform review)

This is research, not legal advice. Sources were read on 2026-12-10 (Japan time) unless another date is given. (s) marks a source read as search-result text only, which is weaker.

## What matters most
- **Every native route runs through Apple and Google, and both have ties (ties found).** Apple and Google ties were reported earlier: Apple has R&D centres in Israel; Google has Project Nimbus and Wiz. No build tool avoids them. Each tool's own label:
  - Capacitor: ties found (indirect).
  - React Native, which Expo builds on: ties found (indirect).
  - Flutter: ties found.
  - Expo, the company: unclear.
- **For the beta, Google Play's rule matters most.** A new personal developer account must run a closed test with **at least 12 testers opted in for 14 days in a row** before the app can go public. The tester plan expects about 8–10 active testers in the first weeks. So the public Android release comes **at least 14 days after 12 people have joined**.
- **Apple may reject a wrapped web app.** Guideline 4.2 asks for more than "a repackaged website". Wrapping Komichi with Capacitor needs real native touches (for example offline storage, notifications, widgets) to be safe.
- **Your legal name becomes public on the App Store:** an individual Apple account shows it as the seller. Only a company account avoids that.
- **Costs:** Apple $99 a year (shown as ¥12,800 in Apple's app in Japan); Google $25 once. Fees on any future in-app sales are as reported earlier (about 15% in Japan; Apple decides refunds).

## Build tools: ties check
| Tool | What it does for Komichi | Owner and funders | Label | Source, date |
|---|---|---|---|---|
| **Capacitor** (Ionic) | Wraps the current React web app in iOS and Android shells: the least rewrite | Ionic was bought by OutSystems (Portugal/Boston) on 2022-11-07. OutSystems' investors include Goldman Sachs Private Capital, "providing long term capital to growth and middle-market companies throughout the US, Europe and Israel" | **ties found (indirect)** | outsystems.com/news/outsystems-acquires-ionic (2022-11-07); OutSystems 2018 release, copy at itweb.co.za (read 2026-12-10) |
| **React Native** | Rewrite of the screens as native views; reuses Komichi's logic and data | Owned by the React Foundation since 2026-02-24; Platinum members: Amazon, Callstack, Expo, Huawei, Meta, Microsoft, Software Mansion, Vercel | **ties found (indirect)**: Meta and Microsoft fund it (both ties found). This is the same status as React, which Komichi already uses and you kept. | https://react.dev/blog/2026/02/24/the-react-foundation (read 2026-12-10) |
| **Expo** (650 Industries) | Builds and ships React Native apps; cloud builds | San Francisco; founders Charlie Cheever and James Ide; $45M Series B on 2026-04-16, led by Georgian with Leadout Capital, A.Capital Ventures and Red Swan Ventures | **unclear**: no Israel ties found for Expo itself; its investors weren't checked one by one. It sits on React Native (above) either way. | (s) siliconangle.com/2026/04/16/developer-tooling-startup-expo-nabs-45m-investment |
| **Flutter** | Full rewrite in Dart | Google | **ties found** | Google: Project Nimbus, Wiz (reports/ties-audit, 2026-12-09) |
| Xcode / App Store Connect | Required for any iOS app | Apple | **ties found** | Apple R&D in Israel (earlier report) |
| Android Studio / Play Console | Required for any Play app | Google | **ties found** | as Flutter |

## Store accounts, fees and review
| | Apple App Store | Google Play |
|---|---|---|
| Developer account | US$99 a year; ¥12,800 in Apple's Developer app in Japan (search text; the web price in yen isn't published). Individuals need an Apple Account with two-factor sign-in. | US$25 once. "Developers with personal accounts must complete" testing and device-verification steps. |
| Your name | "Your name will be displayed as the seller name of your apps on the App Store" (individual account; your legal name). A company account shows the company, needs a D-U-N-S number, and doesn't accept trade names. Also: "P.O. boxes are not accepted" for the address. (https://developer.apple.com/programs/enroll/, read 2026-12-10) | What a personal account shows publicly wasn't checked today. An organisation account needs a D-U-N-S number, which "can take up to 30 days" (s). |
| Review time | Apple says about 90% of submissions are reviewed within 24 hours (s); developers reported longer waits in 2026, with some new apps waiting 12+ days (s) | "a few hours to 3 days", and Google says "up to seven days or longer" in exceptional cases (s) |
| Main review risk | Guideline 4.2: "Your app should include features, content, and UI that elevate it beyond a repackaged website… If your app is not particularly useful, unique, or 'app-like,' it doesn't belong on the App Store." | Closed-test rule for new personal accounts (below) |
| Fees on future sales | As reported earlier (Japan: 10% small-business commission, plus 5% if Apple's in-app payment is used; Dec 2025 rules) | As reported earlier (10% service fee, plus 5% billing fee in the US, EEA and UK; Japan by end of 2026) |

Sources:
- Apple guideline 4.2: https://developer.apple.com/app-store/review/guidelines/#minimum-functionality (read 2026-12-10).
- Apple fee in yen: (s) https://developer.apple.com/jp/programs/enroll/.
- Play fee: https://support.google.com/googleplay/android-developer/answer/6112435 (read 2026-12-10).
- Review times: (s) https://www.choicely.com/tutorials/how-long-does-app-review-take ; (s) https://mjtsai.com/blog/2026/03/02/mac-app-store-review-times-increasing/ ; (s) https://developer.apple.com/forums/thread/841804.

## Beta testing before release
| | Apple TestFlight | Google Play testing tracks |
|---|---|---|
| Small group | Internal testers: people on your App Store Connect team (up to 100) | Internal test: up to 100 testers per app, added by email |
| Wider group | External testers: "up to 10,000 external testers per app", invited "using their email addresses or by sharing a public link". A tester limit (1–10,000) can be set on the link. | Closed test: email lists (up to 2,000 people each) or Google Groups, joined through an opt-in link. Open test: anyone can join from the Play listing. |
| Review before testing | The first build for external testers goes through Beta App Review | Closed and open tests go through Play review |
| What testers need | An Apple device and the TestFlight app | A Google account; the opt-in link "can take a few hours" after the first publish |
| Rule that shapes the beta | Builds expire after 90 days (developer docs; not re-read today) | **New personal accounts: at least 12 testers opted in for 14 days in a row before applying for production.** Internal testing doesn't count (s). |

Sources:
- TestFlight: https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers (read 2026-12-10).
- Play testing: https://support.google.com/googleplay/android-developer/answer/9845334 (search text).
- Play's 12-tester rule: https://support.google.com/googleplay/android-developer/answer/14151465 (read 2026-12-10).

## What this means for the beta (my reading, est.)
- **The web app can start the beta on Dec 12 as planned.** A native beta adds account set-up (Apple: same day to a few days; Google: identity and device checks), the first review, and on Android the 14-day closed test before any public release.
- **On iOS, a TestFlight public link works much like today's invite:** anyone with the link can join, up to a limit you set. So "invite-only" has the same problem it has on the web.
- **Android's 12 testers can be the same people as the web beta,** if they have Android phones and Google accounts. With about 8–10 active testers expected in the first weeks, reaching 12 Android testers may take until late December or January. Public Play release comes 14 days after that. **Est.**
