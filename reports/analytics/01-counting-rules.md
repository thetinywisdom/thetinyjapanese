# 01: Counting rules for Komichi's own first-party counter (France, EU, UK, Japan, US)

**Status:** research notes, not legal advice. Every source below was read on **2026-12-09**.
**Build assumed (already decided):** first-party counter on Cloudflare Workers. Website: page views, referring hostname only, sign-ups started/finished. App: "opened today", level check finished (which of 3), lesson finished (area + level), and a came-back bucket (2/7/30 days). The device keeps the first-day date in `localStorage`, works out the bucket and sends only the bucket. The server keeps daily totals only (D1, 12 months): no cookies, IDs, IP or user agent, nothing finer than the day. GPC honoured. There is an opt-out link on the website, and an app switch that is ON by default, with a one-line notice on the welcome screen. The owner's position: Komichi does not target the EU/UK (English, USD only).

Sources are [S1], [S2] and so on, listed at the end. English renderings of French, Spanish, German, Dutch and Japanese quotes are mine. "Could not confirm" means I looked and found no primary text. It does not mean the answer is "no".

---

## Summary

1. **France: the build fits the CNIL audience-measurement exemption, with two fixes.** The exemption's hard conditions are: audience measurement only, for the publisher only, anonymous statistics only, no cross-matching or passing to third parties, and no cross-site tracking [S1][S2 ¶51]. The build meets all of them. What it lacks is a **lifetime limit on the `localStorage` date** (CNIL recommends 13 months and no automatic extension) and a **written notice that names the device storage** [S3 ¶50]. Whether a came-back bucket counts as "mesure d'audience" has **not been addressed by the CNIL**. My reading is that it fits, but that is uncertain.
2. **EU law: yes, both the key and the pings are covered by Art. 5(3).** EDPB: local data is outside Art. 5(3) only "as long as the information does not leave the device". Once "any derivation of this information is accessed", Art. 5(3) applies [S6 ¶44]. JavaScript that tells the browser to send requests "clearly falls within the scope" [S6 ¶33]. The only routes are consent or "strictly necessary", and analytics fits "strictly necessary" only where a national regulator says so.
3. **Spain is the weak spot, then Germany.** AEPD gives a **closed list** of consent-free measurements, and a came-back/retention metric is not on it [S9 §II]. Germany's regulators refuse any blanket analytics exemption [S8 ¶87–90]. The Netherlands exempts analytics with "geen of geringe gevolgen" (no or little effect) on privacy [S11]. The territorial reach of these rules over a non-EU provider is often unclear. Spain's law is the clearest: it reaches non-EEA providers only if they "dirijan sus servicios específicamente al territorio español" (direct their services specifically at Spain) [S10 art. 4].
4. **UK: the build meets the new statistical-purposes exception (in force 5 Feb 2026)** [S13]. The ICO's own example is "toggles on by default", which covers ON-by-default [S15]. The **words** must still cover four things: what is stored, why, who receives it and how long it is kept [S16][S17].
5. **Japan: the 外部送信規律 (external transmission rule) very likely applies to the app, and it covers pings to Komichi's own server.** MIC: online education content services are in scope [S20 問2-8]. The 送信先 (destination) includes 「当該電気通信役務を提供する電気通信事業者…のサーバ」 ("the server of the service provider itself") [S20 問1-16]. You must publish three items, in **Japanese**, on or one tap from the first screen [S19 規則22条の2の28・29][S20 問3-3]. **This is the main word change.**
6. **APPI is not engaged by the stored daily totals.** 統計情報 (statistical information) with no link to an individual is not even 個人関連情報 (person-related information) [S21].
7. **California CPRA/GPC does not apply.** The revenue threshold is $28,488,750 from 1 Jan 2027, alternatively 100,000+ California consumers or households bought, sold or shared [S22][S23]. Honouring GPC is voluntary good practice.

**Changes needed (short list):** (B1) delete the first-day key after the day-30 bucket is sent, and never refresh it; (B2) when someone opts out, also stop writing and reading the key, and delete it; (B3) check whether "opened today" needs a second key such as a last-sent date, and if so disclose it under the same lifecycle rules; (W1) the welcome line must link to a full notice; (W2) add a Japanese 外部送信 notice; (W3) make the website opt-out sit inside the privacy notice and keep the choice stored. Details below.

---

## 1. France: CNIL audience-measurement exemption (art. 82 Loi Informatique et Libertés)

**The statute.** Art. 82 requires information about 「la finalité de toute action tendant à accéder… à des informations déjà stockées dans son équipement terminal… ou à inscrire des informations dans cet équipement」 and 「des moyens dont il dispose pour s'y opposer」, followed by consent. It exempts access that 「est strictement nécessaire à la fourniture d'un service de communication en ligne à la demande expresse de l'utilisateur」 (as quoted in [S2 ¶3]).

**Device storage is covered.** The 2020 guidelines name 「le « local storage » mis en œuvre au sein du standard HTML 5」 as a tracker [S2 ¶13].

**Hard conditions** ("ces traceurs doivent", these trackers must) [S1][S2 ¶50–51]:
- 「une finalité strictement limitée à la seule mesure de l'audience du site ou de l'application (mesure des performances, détection de problèmes de navigation, optimisation des performances techniques ou de son ergonomie, estimation de la puissance des serveurs nécessaires, analyse des contenus consultés), pour le compte exclusif de l'éditeur」 (purpose limited to audience measurement, for the publisher only). In the guidelines this list ends with "etc." [S2 ¶50].
- 「servir à produire des données statistiques anonymes uniquement」 (produce anonymous statistics only).
- Must **not** 「conduire à un recoupement des données avec d'autres traitements ou à ce que les données non anonymes soient transmises à des tiers」 (lead to cross-matching with other processing, or pass non-anonymous data to third parties).
- Must **not** 「permettre le suivi global de la navigation de la personne utilisant différentes applications ou naviguant sur différents sites web」 (allow tracking across apps or sites).
- And: 「les traitements de mesure d'audience sont des traitements de données à caractère personnel qui sont soumis à l'ensemble des dispositions pertinentes du RGPD」 (audience-measurement processing is personal-data processing under the GDPR) [S2 ¶52].

**Recommendations** (「la Commission recommande également」, the CNIL also recommends) [S3 ¶50][S1]: inform users, 「par exemple via la politique de confidentialité」 (for example in the privacy policy); limit tracker lifetime 「comme c'est le cas d'une durée de treize mois, et qu'elle ne soit pas prorogée automatiquement lors des nouvelles visites」 (such as 13 months, not extended on new visits); keep collected information 「pour une durée maximale de vingt-cinq mois」 (25 months at most); review both periods periodically.

**CNIL self-assessment tool (July 2025)** [S4]. It is written for tool vendors, but its criteria are the CNIL's clearest checklist:
- At most three event types: page presence, 「l'utilisation par cette personne d'une fonctionnalité (clic bouton…)」 (use of a feature), and load/scroll/time statistics.
- 「Le référent (« referrer »), s'il est collecté, se limite au domaine (« host »)」 (the referrer is limited to the host).
- Excluded: marketing measures such as 「mesure des canaux d'acquisition」 (acquisition channels), and 「toute création de cohorte d'utilisateurs pour leur présenter des contenus différenciés」 (cohorts used to show users different content).
- Reports: 「Agrégation et la présentation à la dizaine la plus proche. A défaut, une analyse est menée pour justifier du caractère anonyme」 (aggregate and round to the nearest ten, or document why the data is anonymous).
- Objection: 「Opposition disponible sous la forme d'un bouton ou lien cliquable au sein de la politique de confidentialité」 (a button or link in the privacy policy), with a means of keeping the refusal over time.
- Also allowed: storing the user's own choice [S2 ¶49, list item 「les traceurs conservant le choix exprimé par les utilisateurs」].

**Does the build meet it?**
- Met: first-party only, publisher-only use, no IDs, no cross-site tracking, referrer reduced to the host, daily totals, server retention of 12 months (under 25), and an opt-out. The events are page views and feature completions, which fit the three permitted types.
- **Came-back bucket:** neither the page, the guidelines nor the tool mentions retention or return visits. The cohort exclusion targets cohorts used "pour leur présenter des contenus différenciés" (to show them different content), which Komichi does not do. **My reading: it plausibly fits "mesure d'audience"** (whether learners come back is a use-of-service statistic), but **I could not confirm this in any CNIL text.**
- **"Sign-ups started/finished"** is feature use. It must not be used to measure acquisition channels (referrer × sign-up), because the tool lists that as marketing.
- **Gaps:** (a) the `localStorage` date has no lifetime → **B1**; (b) the notice must mention the device storage → **W1**; (c) daily counts are not rounded. For a one-person dashboard I think this is low risk, but the CNIL wants either rounding or a written anonymity analysis. Rounding costs nothing to add (optional).

## 2. EU: ePrivacy Art. 5(3), EDPB 2/2023, other member states, territorial scope

**Rule.** Art. 5(3) allows storage or access only with consent or under its exemption: 「This shall not prevent any technical storage or access for the sole purpose of carrying out the transmission of a communication… or as strictly necessary in order for the provider of an information society service explicitly requested by the subscriber or user to provide the service」 [S6 fn. 4]. (EUR-Lex would not load for me today, so I quote Art. 5(3) as cited by the EDPB.)

**Technical scope (EDPB Guidelines 2/2023, v2.0, adopted 7 Oct 2024)** [S6]:
- Writing the key is "storage". Reading it and sending a value derived from it is "gaining access": 「The use of such information by an application would not constitute a 'gaining of access'… as long as the information does not leave the device, but when this information or any derivation of this information is accessed, Article 5(3) ePD would apply」 (¶44). So **sending only the bucket does not take Komichi outside Art. 5(3)**. It does help on proportionality.
- Pings: 「JavaScript code, where the accessing entity instructs the browser of the user to send asynchronous requests with the targeted information. Such access clearly falls within the scope of Article 5(3)」 (¶33). Local processing whose result is 「sent back over the network to a server」 is also covered (¶53). Even a plain page-view ping with no stored data is arguably covered.
- The EDPB does **not** decide exemptions: they are 「analysed on a case-by-case basis accounting for the relevant member state transposition(s), and guidance issued by national Competent Authorities」 (¶4).

**Is there a "strictly necessary" route?** Only where national regulators read analytics into it:
- **France:** yes, see §1.
- **Spain (AEPD, Jan 2024; LSSI art. 22.2).** The conditions are the same as the CNIL's, plus a **closed list**: 「la AEPD considera que… únicamente son estrictamente necesarias las siguientes mediciones」 (the AEPD considers only these measurements strictly necessary). The list: audience page by page; referrer 「por página y agregada diariamente」 (per page, aggregated daily); device type, browser and screen size; load times; time on page, bounce and scroll; 「acciones de los usuarios (clics, selecciones), por página y agregadas diariamente」 (user actions, per page, aggregated daily); geographic area. Then: 「cualquier otro tratamiento… ha de contar con el consentimiento」 (any other processing needs consent). Guarantees: inform users, 13-month lifetime not extended, 25-month retention [S9]. **The came-back bucket is not on the list**, so on the AEPD's reading it would need consent. Everything else fits.
- **Germany (TDDDG §25).** §25(2) Nr. 2 exempts access that is 「unbedingt erforderlich… damit der Anbieter eines digitalen Dienstes einen vom Nutzer ausdrücklich gewünschten digitalen Dienst zur Verfügung stellen kann」 (strictly necessary to provide a service the user expressly wants) [S7]. The DSK (the German regulators' joint conference) refuses a blanket ruling: 「Selbst die einfache Messung von Besucherzahlen ist daher nicht per se als Bestandteil des Basisdienstes einzustufen」 (even simple visitor counting is not automatically part of the basic service). It adds that a ruling 「kann allenfalls für eine genau definierte Konfiguration und Zweckbestimmung getroffen werden」 (can only be made for a precisely defined set-up and purpose). It does say a plain page counter, or log files without personal data, are enough for page impressions [S8 ¶88–90]. **The device-stored date is unlikely to pass in Germany without consent** (my reading; uncertain).
- **Netherlands (Telecommunicatiewet art. 11.7a).** AP (the Dutch data protection authority): 「Hebben beperkt analytische cookies geen of geringe gevolgen voor uw privacy? Dan heeft een eigenaar van een website uw toestemming niet nodig」 (if limited analytics cookies have no or little effect on privacy, no consent is needed). The use must still be in the privacy statement [S11]. The build likely fits. I could not load the statute itself (the government site blocked automated access).
- **Italy and other states:** not checked.
- **Pending EU reform:** the Digital Omnibus (2025/0360(COD)) would amend Directive 2002/58 and the GDPR. Secondary sources say it adds an aggregated audience-measurement exemption. **I did not read the proposal text.** The European Parliament shows the file as 「Awaiting committee decision」 [S12]. **It is not law.**

**Territorial scope (honest uncertainty).** Art. 5(3) is applied through national laws, and each sets its own reach:
- **Spain:** non-EEA providers are covered only if they 「dirijan sus servicios específicamente al territorio español」 [S10 art. 4]. Not targeting Spain → LSSI art. 22.2 likely does not reach Komichi.
- **France:** the Conseil d'État upheld CNIL competence over 「opérations d'accès et d'inscription d'informations dans les terminaux… des utilisateurs en France」 (access and storage on the devices of users in France). That case involved a company with a French establishment [S5 ¶12]. **I could not confirm** how art. 82 applies to a provider with no EU establishment that does not target France.
- **Germany:** I could not load TDDDG §1 today, so its reach is unconfirmed.
- **Practical reading:** formal reach is uncertain, and enforcement against a tiny non-targeting provider is improbable. Building to the CNIL standard covers France, the Netherlands and most of Spain. The remaining EU risk is the came-back bucket in Spain and Germany. Options: accept the risk (not targeting), or skip storing the first-day date for EU users. That second option needs a location signal, so it adds processing. **This is an owner decision.**

## 3. UK: PECR reg. 6 and Schedule A1 (inserted by DUAA 2025 Sch. 12)

**Commencement.** 「Sch. 12 in force at 5.2.2026 by S.I. 2026/82, reg. 2(z13)」 [S13]. The new reg. 6(1): 「Subject to Schedule A1, a person must not store information, or gain access to information stored, in the terminal equipment of a subscriber or user」. "Gaining access" 「includes a reference to instigating the storage or access」 [S14].

**Statistical-purposes exception, Sch. A1 para 5(1), quoted in full** [S13]:
> (a) the person provides an information society service, (b) the sole purpose of the storage or access is to enable the person— (i) to collect information for statistical purposes about how the service is used with a view to making improvements to the service, or (ii) to collect information for statistical purposes about how a website by means of which the service is provided is used with a view to making improvements to the website, (c) any information that the storage or access enables the person to collect is not shared with any other person except for the purpose of enabling that other person to assist with making improvements to the service or website, (d) the subscriber or user is provided with clear and comprehensive information about the purpose of the storage or access, and (e) the subscriber or user is given a simple means of objecting, free of charge, to the storage or access and does not object.

Para 1(1): 「"website" includes a mobile application」. Para 5(3): for repeat access for the same purpose, (d) and (e) need only be met 「in respect of the initial use」.

**ICO guidance (updated April 2026)** [S15][S16][S17]:
- The exception is 「about how your service is used, not about who uses it. It is not for identifying, tracking or monitoring people or groups of people」.
- Consent is needed if you 「retain the individual-level information (after aggregating it)」. The ICO suggests 「You could consider daily aggregation」.
- Objection: 「by having your 'statistical purposes'… toggles on by default, with the ability for users to change them to off at any time」. If someone objects, 「you must stop storing or accessing information on their device」. And: 「You must not solely rely on browser settings」.
- "Clear and comprehensive" means saying 「what storage and access technologies you plan to use; the purposes…; whether any third parties… receive this information; and how long you intend to store or access information」 [S16].
- Territorial: 「PECR does not have specific rules about organisations who are based outside the UK and whose services are accessible in the UK」 [S16].

**Does the build meet it?**
- Met: (a) and (b). Daily totals for improving the service; return rate is "how the service is used". (c): only Cloudflare, as host.
- (e): met by the ON-by-default switch, the opt-out link and GPC. GPC is fine as an *extra* signal, not the only one.
- Two items need work: on objection, also stop writing and reading the key (**B2**); and the information must name the technology, the purpose, the recipients and the duration (**W1**).
- The individual-level date stays on the user's own device and never reaches Komichi. I read that as consistent with the ICO's "don't retain individual-level information" point (uncertain, but well-argued).

## 4. Japan: 外部送信規律 (電気通信事業法 27条の12) and APPI

**Who is covered.** 27条の12 binds 「電気通信事業者又は第三号事業を営む者」 (telecom carriers, or those running "No. 3 businesses") that provide services specified by MIC ordinance [S18]. 第三号事業 is a service other than intermediating others' communications, provided 「電気通信回線設備を設置することなく」 (without owning line facilities) [S18 164条1項3号]. 164条3項 applies 27条の12 to it.

The covered services (規則22条の2の27) are those 「ブラウザその他のソフトウェア…により提供されるもの」 (delivered through a browser or other software). They include item 2 (posting/sharing services) and item 4: 「不特定の利用者の求めに応じて情報を送信する…不特定の利用者による情報の閲覧に供することを目的とするもの」 (sending information on request to the public for viewing) [S19]. MIC: 「オンラインゲームやオンライン教育等のコンテンツサービスは第2号に該当するため、外部送信規律の適用対象となります」 (online games, online education and similar content services fall under item 2 and are covered) [S20 問2-8]. The number of users does not matter [S20 問1-11]. **So the Komichi app is very likely covered, even run by a sole trader.**

Not covered: 「サービスの案内ページ」 (pages introducing the service), because they serve the business's own needs [S20 問1-18]. This likely covers the marketing pages and page views. The sign-up flow is part of the service, so treat it as covered.

**First-party is covered.** The rule applies to sending 「当該利用者以外の者の電気通信設備」 (to equipment of anyone other than the user), which 「当該電気通信役務を提供する電気通信事業者…のサーバも含まれます」 (includes the provider's own server) [S20 問1-16]. No cookie is needed for the rule to apply [S20 問1-7]. The exemption for information that is 「真に必要」 (truly necessary) does not cover information sent to yourself that is 「必ずしも必要がなく、一般の利用者から見て送信されることが通常想定できない情報」 (not really needed, and not normally expected by ordinary users) [S20 問6-2 ※2]. Analytics pings very likely fall in that group.

**What to publish** (per transmission) [S19 規則22条の2の29]:
1. 「送信されることとなる利用者に関する情報の内容」: what user information is sent. For example: event name, level or area, came-back bucket, date of the day, referring hostname. The text must be specific enough that users 「適切に認識できる」 (can properly recognise it) [S20 問4-7].
2. 「当該情報を取り扱うこととなる者の氏名又は名称」: the name of whoever handles the data. A service name alone is not enough: 「氏名又は名称と併記することが求められます」 (the legal name must appear with it) [S20 問4-2].
3. 「利用目的」: the purpose of use.

Alternative route: the 27条の12第4号 opt-out route requires its own published items (規則22条の2の31). These are the three above, plus the fact that an opt-out exists, whether it stops sending or only use, how to request it, and any service limits that follow.

**How to publish** [S19 規則22条の2の28][S20 問3-2, 3-3, 3-12]:
- 「日本語を用い、専門用語を避け、及び平易な表現を用いること」 (in Japanese, avoiding jargon, in plain words), readable without zooming.
- Placement: on the sending web page or a page 「容易に到達できる」 (easily reached) from it. For software: on 「最初に表示される画面又は当該画面から容易に到達できる画面」 (the first screen shown, or one easily reached from it).
- Even for foreign-user services, Japanese is required. Adding English alongside is 「望ましい」 (desirable).

**Does the build meet it?** Not yet in words. An English welcome line is not enough on its own. Komichi needs a short Japanese page linked from the app's launch screen and from the website pages that send pings (**W2**). On item 2, it needs the operator's 氏名 or 名称. **I could not confirm whether a trade name (屋号) is enough.** This sits awkwardly with report 07's finding that the sole trader's name need not be printed under APPI. Should Cloudflare be named as a handler? **Could not confirm.** MIC does not address hosting providers; naming it is cheap. I also could not confirm whether the rule covers users outside Japan. Applying it to everyone is simplest.

**APPI.** The PPC says: 「統計情報は、特定の個人との対応関係が排斥されている限りにおいては、「個人に関する情報」に該当するものではないため、個人関連情報にも該当しない」 (statistical information, as long as any link to a specific individual is excluded, is not information about an individual and so not person-related information either) [S21 §2-8]. **The stored daily totals do not engage APPI.** Two conditions:
- Do not link the counters to account data. For example, do not write a sign-up row with an account id (**B5**). The account data is covered by report 07.
- I did not check whether the request data that Workers sees for an instant (IP and so on) is 個人情報 (personal information). Nothing is kept, so the practical exposure is low.

## 5. Other points that change the build or the words

- **ON by default.** This is fine wherever an exemption applies: France, the UK (ICO example), the Netherlands, and Japan (publication or opt-out route). Where consent is needed (on the AEPD and DSK readings, the came-back bucket in Spain and Germany), a pre-set switch would not be valid consent. The CJEU's Planet49 ruling (C-673/17, 2019) is the usual authority on pre-ticked boxes, but I could not load its text today.
- **Is the welcome line enough "information"?** Only as the first layer. The CNIL points to the privacy policy [S3 ¶50]. The ICO requires technology, purposes, recipients and duration, and a link that is actually visible [S17]. MIC requires Japanese and the three items [S19]. → **W1**: the welcome line plus a link to an "About counting" section that lists the stored key(s), what is sent, the purpose, Cloudflare as host, how long the key lives on the device, the 12-month server retention, and how to switch off.
- **Website.** No banner is required in France or the UK. The ICO does expect the link to be visible, for example in the header if the footer is buried [S17]. The CNIL tool wants the opt-out button or link in the privacy policy [S4]. Store the opt-out choice on the device. Storing a choice is itself exempt [S2 ¶49].
- **Hidden second key.** Counting "opened today" once per device per day usually needs a "last sent" date on the device. If the app stores one, it is another Art. 5(3) or reg. 6 item to disclose and expire (**B3**). If the server counts every open, say "opens" and not "learners".
- **GPC.** California: the CCPA covers a business with gross revenue over $28,488,750 (from 1 Jan 2027; $26,625,000 in 2025–26) [S22], or one that buys, sells or shares the personal information of 100,000+ California residents or households, or earns 50%+ of revenue from that [S23]. Komichi meets none of these, and it sells or shares nothing. GPC is not legally required for Komichi there. Other US states' thresholds were not checked individually. No EU, UK or Japanese source I read requires GPC. Keep honouring it as an extra opt-out, and say so in the notice.
- **GDPR.** The CNIL treats audience measurement as GDPR processing [S2 ¶52]. Komichi stores no personal data, but each ping is personal data for a moment. Whether the GDPR applies at all depends on Art. 3(2). Report 07 judged that it very probably applies because of EU/UK buyers. That conflicts with the "not targeting" position here, and the owner should settle it once. If the GDPR applies, the privacy notice should name the legal basis for counting (likely legitimate interest).

**Build changes**
- **B1:** delete the first-day key once the day-30 bucket is sent (or at day 31), and never re-write it. This keeps the lifetime well under 13 months and has no automatic extension.
- **B2:** when the switch is off, the opt-out is set or GPC is on, delete the key and stop reading or writing it. Do not only stop the pings.
- **B3:** check for a "last sent" key (see above).
- **B4 (optional):** round dashboard counts to the nearest 10, or keep a short note on why they are anonymous.
- **B5:** keep the counters unlinked from accounts.
- **B6 (owner decision):** whether to accept the Spain/Germany came-back-bucket risk.

**Word changes**
- **W1:** full counting notice linked from the welcome line, from Settings and from the website.
- **W2:** Japanese 外部送信 notice (three items plus opt-out details), reachable from the app's first screen and from the sign-up pages.
- **W3:** website opt-out button inside the privacy notice, with a visible link.

## Table

| Jurisdiction | Rule | Meets as built? | Change needed | Confidence |
|---|---|---|---|---|
| France | Art. 82 LIL + CNIL exemption | Mostly; key has no lifetime; notice thin | Build (B1, B2) + words (W1, W3) | Medium (bucket not addressed by CNIL) |
| EU (scope) | ePD Art. 5(3) / EDPB 2/2023 | Key + pings are in scope; exemption depends on the member state | None by itself | High |
| Spain | LSSI 22.2 + AEPD list | Yes except came-back bucket (not on the list) | Owner decision (B6); likely out of reach if not targeting (art. 4) | Medium |
| Germany | TDDDG §25 + DSK | Uncertain; device-stored date likely needs consent | Owner decision (B6) | Low–medium; territorial reach unconfirmed |
| Netherlands | Tw 11.7a + AP | Likely yes | Words (privacy statement) | Medium (statute not read) |
| UK | PECR reg 6 + Sch A1 para 5 (from 5 Feb 2026) | Yes, after words and the stop-storage-on-objection fix | Build (B2) + words (W1) | Medium–high |
| Japan | 電気通信事業法 27条の12 | No: no Japanese notice | Words (W2) | High that it applies to the app; low on 屋号 and Cloudflare naming |
| Japan | APPI | Stored totals are not personal or person-related information | Build (B5, keep unlinked) | Medium–high |
| California | CCPA/CPRA (GPC) | Not applicable (thresholds) | None | High |

## Sources

1. [S1] CNIL, «Cookies : solutions pour les outils de mesure d'audience» (dated 4 July 2025). https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience. Read 2026-12-09.
2. [S2] CNIL, Délibération n° 2020-091 (lignes directrices art. 82), 17 Sept 2020. https://www.cnil.fr/sites/cnil/files/atoms/files/lignes_directrices_de_la_cnil_sur_les_cookies_et_autres_traceurs.pdf. Read 2026-12-09.
3. [S3] CNIL, Délibération n° 2020-092 (recommandation), 17 Sept 2020. https://www.cnil.fr/sites/cnil/files/atoms/files/recommandation-cookies-et-autres-traceurs.pdf. Read 2026-12-09.
4. [S4] CNIL, Outil d'auto-évaluation… mesure d'audience exemptée de consentement (July 2025). https://www.cnil.fr/sites/default/files/2025-07/outil_d_auto-evaluation_mesure_d_audience.pdf. Read 2026-12-09.
5. [S5] Conseil d'État, 28 Jan 2022, n° 449209. https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2022-01-28/449209. Read 2026-12-09.
6. [S6] EDPB, Guidelines 2/2023 on Technical Scope of Art. 5(3) ePrivacy Directive, v2.0, adopted 7 Oct 2024. https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf. Read 2026-12-09.
7. [S7] TDDDG §25. https://www.gesetze-im-internet.de/ttdsg/__25.html. Read 2026-12-09.
8. [S8] DSK, Orientierungshilfe für Anbieter:innen von digitalen Diensten, v1.2 (Nov 2024). https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf. Read 2026-12-09.
9. [S9] AEPD, Guía: Uso de cookies para herramientas de medición de audiencia (Jan 2024). https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf. Read 2026-12-09.
10. [S10] Ley 34/2002 (LSSI), arts. 4 and 22.2, consolidated. https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758. Read 2026-12-09.
11. [S11] Autoriteit Persoonsgegevens, «Cookies». https://www.autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/cookies. Read 2026-12-09.
12. [S12] European Parliament Legislative Observatory, 2025/0360(COD). https://oeil.secure.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD). Read 2026-12-09.
13. [S13] Data (Use and Access) Act 2025, Schedule 12. https://www.legislation.gov.uk/ukpga/2025/18/schedule/12. Read 2026-12-09.
14. [S14] PECR 2003 reg. 6 (as substituted). https://www.legislation.gov.uk/uksi/2003/2426/regulation/6. Read 2026-12-09.
15. [S15] ICO, «What are the exceptions?» (storage and access technologies guidance). https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/. Read 2026-12-09.
16. [S16] ICO, «What are the PECR rules?». https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-pecr-rules/. Read 2026-12-09.
17. [S17] ICO, «How do we comply with the PECR rules?». https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/. Read 2026-12-09.
18. [S18] 電気通信事業法（昭和59年法律第86号）第2条, 第27条の12, 第164条 (e-Gov). https://laws.e-gov.go.jp/api/1/lawdata/359AC0000000086. Read 2026-12-09.
19. [S19] 電気通信事業法施行規則 第22条の2の27〜31 (e-Gov). https://laws.e-gov.go.jp/api/1/lawdata/360M50001000025. Read 2026-12-09.
20. [S20] 総務省「外部送信規律FAQ」. https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/gaibusoushin_kiritsu_00002.html. Read 2026-12-09.
21. [S21] 個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」§2-8. https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/. Read 2026-12-09.
22. [S22] CPPA, «Updated Monetary Thresholds in CCPA» (posted 8 Dec 2026). https://www.cppa.ca.gov/regulations/cpi_adjustment.html. Read 2026-12-09.
23. [S23] CPPA, FAQ. https://cppa.ca.gov/faq.html. Read 2026-12-09.

Could not load on 2026-12-09: EUR-Lex (Directive 2002/58 text), wetten.overheid.nl (Telecommunicatiewet), TDDDG §1, CJEU Planet49 judgment text, California Civil Code §1798.140 on leginfo. Related internal reports: `reports/sales-law/07-accounts-privacy-appi.md`, `reports/sales-law/08-gdpr-representative.md`.
