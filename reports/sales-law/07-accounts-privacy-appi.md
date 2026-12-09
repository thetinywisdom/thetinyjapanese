# 07: Accounts, privacy and APPI (plus GDPR and UK GDPR basics)

**Status:** research notes, not legal advice. Everything below was read on **2026-12-09**.
**Facts assumed:** a sole proprietor in Japan runs a Japanese-learning PWA used worldwide. Learning stays account-free. **Buying needs an account** on the app's own server, with email-based sign-in. Paid plans sync learning progress. The server will store four things: (a) the email address, (b) a sign-in record, (c) purchase status linked to a Creem customer id (Creem, Estonia, is the merchant of record), and (d) learning progress. The server runs on Cloudflare Workers, D1 and KV. Cloudflare is a US company, and the data may sit in several countries. Beta-waitlist emails are already held by Kit, a US email service. Buyers come from everywhere, including the EU, the UK and Japan.

Sources are numbered [S1], [S2] and so on and are listed at the end. The English translations of Japanese quotes are mine.

---

## Summary

1. **APPI applies in full, with no size threshold.** Since 30 May 2017 it covers every business that uses a personal-information database for its business. That includes a sole trader [S4][S1 Art. 16(2)]. The PPC's lighter "small business" methods for security measures apply only in how the measures are carried out. The duties themselves are the same [S2 §10].
2. **Your name and address do not have to be printed on the site.** APPI Art. 32 requires them to be put 「本人の知り得る状態（本人の求めに応じて遅滞なく回答する場合を含む。）」, meaning "in a state the person can know, including by answering without delay when the person asks" [S1 Art. 32]. A Privacy Policy line such as "name and address are disclosed without delay on request to [email]" meets this. You then have to actually answer quickly.
3. **Cloudflare is the hard part under APPI.** The PPC's "cloud exception" applies only if the contract says the provider will **not handle** the data, and access is controlled [S3 Q7-53, Q12-3]. Cloudflare's own DPA calls Cloudflare a **Processor** [S12]. So treat it as entrustment (委託, Art. 25) to a third party in a foreign country (Art. 28). The likely route is Art. 28(1) "体制整備" (adequate set-up): Cloudflare is certified under **Global CBPR**, which the PPC accepts [S7 §4-3][S12]. Either way, the Privacy Policy must name the countries and describe the measures taken [S3 Q10-25].
4. **Breach reporting to the PPC is triggered easily.** Any leak caused by an attack (不正の目的) must be reported, even for one person. Report a first notice within about 3–5 days and a full report within 30 days (60 days for attacks). The affected people must also be told [S1 Art. 26][S5 Arts. 7, 8, 10][S2 §3-5-3]. GDPR adds 72 hours, and you must notify each relevant EU supervisory authority, because a non-EU controller has no one-stop shop [S9 Art. 33][S14 ¶73].
5. **GDPR and UK GDPR very probably apply** under Art. 3(2), because you sell to people in the EU and UK [S9 Art. 3(2)][S13]. **You probably need an EU representative and a UK representative.** The "occasional" exemption is unlikely to fit a business that sells to EU and UK buyers in its normal course [S13][S16]. This is uncertain, but the cautious reading is the regulators' own.
6. **APPI amendment of 2026:** passed on 10 July 2026 and promulgated on 17 July 2026. Most of it takes effect within 2 years. It adds under-16 rules, lighter breach notice to individuals for low-risk leaks, new processor (委託先) duties and administrative fines [S6]. **It is not in force yet.** Plan for it.

---

## 1. APPI duties for this sole trader

### 1.1 Does APPI apply? Yes, with no threshold

- **The statute.** 「この章…において「個人情報取扱事業者」とは、個人情報データベース等を事業の用に供している者をいう。」, meaning "a 'business handling personal information' is a person who uses a personal-information database for business" [S1 Art. 16(2)]. The only exclusions are public bodies. An emails-plus-progress table in D1, searchable by email, is a 個人情報データベース等 (personal-information database) under Art. 16(1)(i).
- **The 2017 change.** 「従来は、取り扱う個人情報の数が5,000人分以下の事業者には適用されていませんでしたが、平成29年5月30日からは、すべての事業者に適用されています」, meaning "Previously, businesses handling the information of 5,000 people or fewer were not covered. Since 30 May 2017 the law applies to all businesses" [S4].
- **For-profit or not does not matter.** The PPC explains 「事業の用に供している」 (used for business) as 「一定の目的をもって反復継続して遂行される同種の行為…営利、非営利を問わない。」, meaning "repeated acts with a set purpose… whether for profit or not" [S8 p.23].
- **Foreign users are covered too.** 「居住地や国籍を問わず、日本にある個人情報取扱事業者…が取り扱う個人情報は、個人情報保護法による保護の対象となり得ます。」, meaning "Whatever the place of residence or nationality, personal information handled by a business in Japan can be protected by the APPI" [S3 Q1-6].
- **Is an email address "personal information"?** It is if it identifies a person, for example `kojin_ichiro@example.com` [S2 §2-1, 事例5]. A bare email address may not be. However, these emails sit next to purchase records, and Creem holds the buyer's name. **Treat all of it as personal data.** That is the safe and normal reading (uncertain only at the edges).

### 1.2 Core duties, article by article

| Duty | Article | What it means here |
|---|---|---|
| Specify the purpose of use | Art. 17(1): 「利用目的…をできる限り特定しなければならない」 ("must specify the purpose as far as possible") [S1] | Vague purposes such as 「事業活動に用いるため」 ("for business activities") are given as **not** specific enough [S2 §3-1-1]. If you analyse behaviour, say so in terms the person could foresee [S2 §3-1-1 ※1]. |
| Stay within the purpose | Art. 18(1) [S1] | Using the data for something new (for example, marketing to buyers) needs prior consent unless it is reasonably related (Art. 17(2)). |
| Notify, publish, or state the purpose up front | Art. 21(1): notify or publish promptly after collection, unless already published. **Art. 21(2):** when you collect data directly from the person in writing, **including electronic records** (a sign-up form), you must 「あらかじめ、本人に対し、その利用目的を明示しなければならない」 ("state the purpose clearly to the person in advance") [S1] | Put the purposes, or a link one click away, next to the sign-up and "Buy" button. The PPC says it is desirable that the purpose 「本人が送信ボタン等をクリックする前等に…目に留まるよう」 ("catches the eye before the person clicks the submit button") [S2 §3-3-4]. |
| Security control measures | Art. 23: 「漏えい、滅失又は毀損の防止その他の個人データの安全管理のために必要かつ適切な措置」 ("necessary and appropriate measures to prevent leaks, loss or damage") [S1] | See §1.3. |
| Supervise contractors | Art. 25: when entrusting handling, 「委託を受けた者に対する必要かつ適切な監督」 ("necessary and appropriate supervision of the contractor") [S1] | Applies to Cloudflare if it counts as "handling" the data (see §1.5), to the transactional email sender, and to Kit. In practice: choose them with care, have a DPA, check it now and then. |
| Breach reporting and notice | Art. 26 [S1]; Rules Arts. 7–10 [S5] | See §1.4. |
| Third-party provision | Art. 27(1): no provision to a third party without prior consent, with exceptions [S1]. **Art. 27(5)(i):** a contractor that receives data within the scope of the purpose 「第三者に該当しない」 ("is not a third party") | Creem and Cloudflare: see §1.5. |
| Provision to a third party in a foreign country | Art. 28 [S1]; Rules Arts. 15–18 [S5]; PPC offshore guideline [S7] | See §1.5. |
| Items about 保有個人データ (retained personal data) | Art. 32(1) and Cabinet Order Art. 10 [S1][S10] | See §1.6. |
| Disclosure, correction, stopping use and deletion | Arts. 33–35, 37 [S1] | See §1.7. |

### 1.3 Security measures (Art. 23) and the "中小規模事業者" lighter methods

- **Who counts as a 中小規模事業者 (small or medium business).** 「従業員…の数が100人以下の個人情報取扱事業者をいう。ただし、次に掲げる者を除く。…特定の個人の数の合計が過去6月以内のいずれかの日において5,000を超える者／委託を受けて個人データを取り扱う者」, meaning "a business with 100 or fewer employees, except one whose database covered more than 5,000 individuals on any day in the past 6 months, or one handling data as a contractor" [S2 §10 ※2]. **So the lighter methods apply only while you hold data on 5,000 people or fewer.** Once accounts plus waitlist go above 5,000, the standard examples apply. *Uncertain:* whether the Kit waitlist counts toward the 5,000 depends on whether it is part of your 個人情報データベース等 used for business. It probably is.
- **The duty does not shrink.** 「中小規模事業者については、その他の個人情報取扱事業者と同様に、法第23条に定める安全管理措置を講じなければならない」, meaning "small and medium businesses must take the Art. 23 security measures in the same way as other businesses". Only the *example methods* are lighter [S2 §10].
- **The required categories** [S2 §10-1 to 10-7], with the small-business example methods:
  - **Basic policy:** recommended (「重要である」, "important"), not mandatory.
  - **Handling rules:** 「個人データの取得、利用、保存等を行う場合の基本的な取扱方法を整備する。」 ("set out basic handling methods for collection, use, storage and so on"). A one-page internal note is enough for a one-person business.
  - **Organisational:** have someone responsible and a reporting line for leaks. For a sole trader that is you, plus a written breach plan.
  - **Human:** training and confidentiality for staff. Mostly not applicable with no staff.
  - **Physical:** prevent theft or loss of devices, and make data hard to read if a device is carried around.
  - **Technical (small-business examples):** limit which systems and people can reach the data; identify and authenticate users, for example with IDs and passwords; firewall and anti-malware; 「ソフトウェア等を最新状態とする」 ("keep software up to date"); and **「個人データを含む通信の経路又は内容を暗号化する」 ("encrypt the route or content of communications containing personal data")** [S2 §10-6].
  - **Understanding the foreign environment (外的環境の把握):** 「外国において個人データを取り扱う場合、当該外国の個人情報の保護に関する制度等を把握した上で…措置を講じなければならない」, meaning "when handling personal data in a foreign country, you must understand that country's privacy regime before taking measures" [S2 §10-7]. This applies to Cloudflare even under the cloud exception [S3 Q7-54, Q12-3].

### 1.4 Breach reporting (Art. 26)

- **When a report to the PPC is mandatory** (Rules Art. 7 [S5]). Any one of these triggers it:
  1. sensitive data (要配慮個人情報) is involved. Not applicable here.
  2. 「不正に利用されることにより財産的被害が生じるおそれがある個人データ」, data whose misuse could cause financial loss. Card data, for example. **Creem holds the card data, so this is probably not engaged.** The PPC says email addresses alone are not normally in this category [S3 Q6-11].
  3. 「不正の目的をもって行われたおそれがある当該個人情報取扱事業者に対する行為による個人データ…の漏えい等」, a leak caused by an act possibly done for a wrongful purpose, such as hacking or theft. **There is no minimum number of people.** This is the trigger most likely to apply to this app.
  4. more than **1,000** people affected.
- **The encryption carve-out.** Item 1 defines 個人データ as excluding data with 「高度な暗号化その他の個人の権利利益を保護するために必要な措置を講じたもの」 ("advanced encryption or other necessary protective measures"), and this definition carries through all the items [S5 Art. 7(1)]. The PPC requires encryption that a third party cannot practically read, **and the decryption means must be properly managed** [S3 Q6-19]. If an attacker takes over the Worker that holds the key, the exemption will probably fail.
- **Timing** [S5 Art. 8][S2 §3-5-3]:
  - first report (速報) 「速やかに」 ("promptly"), which the PPC puts at 「概ね3～5日以内」 ("roughly within 3–5 days");
  - full report (確報) within **30 days**, or **60 days** for item-3 cases (attacks);
  - filed through the PPC's online form.
- **Telling the people affected** (Art. 26(2) [S1]; Rules Art. 10 [S5]): 「当該事態の状況に応じて速やかに」 ("promptly, according to the situation"). The notice covers the outline, the data items, the cause, any secondary harm, and other useful information. If notice is impossible, a substitute measure is allowed, such as a public notice.
- **Cloud provider.** Where the cloud provider does not handle the data, **you** carry the reporting duty. The provider is expected to notify you under the contract [S3 Q6-22]. Cloudflare's DPA promises to notify the customer "without undue delay" [S12].
- **Coming change, not yet in force.** The 2026 amendment will relax the notice to individuals where there is little risk. The PPC's example is a leak of internal IDs that mean nothing on their own [S6 p.13].

### 1.5 Third-party provision, entrustment, foreign transfer and the "cloud exception"

**The cloud exception (Q7-53):**
> 「クラウドサービスの利用が、本人の同意が必要な第三者提供…又は委託…に該当するかどうかは、…クラウドサービスを提供する事業者において個人データを取り扱うこととなっているのかどうかが判断の基準となります。…当該クラウドサービス提供事業者が、当該個人データを取り扱わないこととなっている場合とは、契約条項によって当該外部事業者がサーバに保存された個人データを取り扱わない旨が定められており、適切にアクセス制御を行っている場合等が考えられます。」 [S3 Q7-53]

"Whether using a cloud service is a third-party provision needing consent, or an entrustment, depends on **whether the cloud provider is to handle the personal data**. The provider 'does not handle' the data where, for example, the contract says it will not handle the personal data stored on the server and access is properly controlled."

Q12-3 applies the same test to foreign servers. If the exception applies, there is no "provision to a third party in a foreign country" under Art. 28 [S3 Q12-3].

**How this fits Cloudflare (my analysis; uncertain):**
- Cloudflare's Customer DPA (v6.4, effective 3 April 2026) says "Cloudflare is a Processor" and processes personal data to provide the services on the customer's instructions [S12]. That reads more like "handles on your behalf" than "does not handle". **I did not find a Cloudflare term saying it will not handle customer data.** So the safer reading is:
  - **委託 (entrustment).** Art. 27(5)(i) applies: Cloudflare is not a "third party" for Art. 27, so no consent is needed. **But Art. 25 supervision applies.**
  - **Foreign third party (Art. 28).** Cloudflare, Inc. is in the US, which is not on the PPC's list of equivalent countries; only the EU and UK are listed [S11]. The data may also be stored or cached abroad. For Art. 28, 委託 does not exempt you. You need **either** prior consent after giving the Art. 28(2) information (the country, its regime, and the recipient's measures; Rules Art. 17 [S5]), **or** a recipient with an "adequate set-up" under Rules Art. 16.
  - **The adequate-set-up route is available.** Rules Art. 16(ii) accepts 「個人情報の取扱いに係る国際的な枠組みに基づく認定」 ("certification under an international framework for personal-information handling"). The PPC says this covers a recipient certified under **APEC CBPR or Global CBPR** [S7 §4-3]. Cloudflare says it has 「certified to the Global CBPR System and the Global PRP System」 [S12]. *Uncertain:* CBPR covers personal information Cloudflare controls, while PRP covers data it processes for customers. The PPC names only CBPR, not PRP [S7 §4-3]. The fallback is Rules Art. 16(i): a contract ensuring APPI-equivalent measures. The DPA is that kind of contract, though I did not check it clause by clause against the PPC checklist [S7 §4-2].
  - **Ongoing duties if you use the set-up route** (Art. 28(3) [S1]; Rules Art. 18 [S5]): check the recipient's measures and the foreign regime 「定期的に」 ("periodically"), and give people information on request.
- **What to publish either way.** Under the cloud exception you still have to publish, as a security measure (Art. 32 / Order Art. 10(i)), the name of the provider's country **and** the countries where the servers sit. If the server countries cannot be identified, say that they cannot be identified and why, and give useful information such as the candidate countries [S3 Q10-25]. D1 places the primary database "close to where you issued the request". A **location hint is not a guarantee**, and read replicas can go "in every available region" unless a jurisdiction is set (only `eu` and `fedramp` exist) [S17]. KV writes to "a small number of centralized data centers" and caches at edge locations after access [S18]. **So publish: "USA (Cloudflare, Inc.). Storage locations cannot be fixed. Primary database in [region], with replicas and caches possible in other countries where Cloudflare operates."**
- **Transactional sign-in email** (whichever service sends the magic link) and **Kit**: these clearly handle the data, so they are 委託 plus Art. 28 if outside Japan. The same analysis applies: a DPA or certification, or consent with information.
- **Creem.** Creem is the seller and an independent controller, not your contractor.
  - *Data you send to Creem.* If your app pre-fills the buyer's email into Creem checkout, that is probably a provision to a third party. Estonia is in the EU, which the PPC treats as equivalent [S11], so Art. 27 rules apply: you need consent or an exception. **Simplest fix:** let the buyer type their email into Creem's checkout, or state the hand-over clearly next to the Buy button and treat the click as consent. (My suggestion; uncertain.)
  - *Data Creem sends you* (webhook: customer id, email, status). When you receive data from a third party, Art. 30 confirmation and record duties normally apply. These do not apply where the provider acts 「本人に代わって」 ("on behalf of the person") at their specific instruction [S15]. A buyer completing a purchase so that it unlocks their account arguably fits. *Uncertain.*
  - *EU→Japan adequacy.* If Creem relies on the EU–Japan adequacy decision for that transfer, the PPC **Supplementary Rules** apply to the data you receive. You must record the purpose specified at the EU end and use the data only within it. Onward transfer abroad (to Cloudflare US) then needs consent, an equivalent country, or a contract that carries the Supplementary Rules [S19 §(2), §(3)]. Note that CBPR alone is not listed for this onward step. I do not know which mechanism Creem relies on.

### 1.6 Published items about 保有個人データ (retained personal data, Art. 32), and the address question

Art. 32(1) requires these items to be 「本人の知り得る状態（本人の求めに応じて遅滞なく回答する場合を含む。）」, "in a state the person can know, **including by answering without delay when asked**" [S1]:
1. 「氏名又は名称及び住所」, the business's name and address. For a corporation, also the representative's name.
2. the purposes of all retained personal data;
3. the procedure for requests under Arts. 32(2), 33, 34 and 35, including any fee;
4. under Cabinet Order Art. 10 [S10]: (i) the security measures taken, except where publishing them would harm security; (ii) where to send complaints; (iii) any accredited privacy body, if you belong to one.

**The sole trader's address.** The PPC guideline explains the "can know" state as 「ホームページへの掲載、パンフレットの配布、本人の求めに応じて遅滞なく回答を行うこと等、本人が知ろうとすれば、知ることができる状態」 ("posting on a website, handing out a pamphlet, **answering without delay on request**, and so on: a state where the person can know if they try"). It adds: 「必ずしもホームページへの掲載…が継続的に行われることまでを必要とするものではない」 ("it does not necessarily require continuous posting on a website") [S2 §3-8-1 ※1]. **So the Privacy Policy can say "Business name: [trade name]. Name and address: provided without delay on request to privacy@…"** You then need a fast, reliable reply process. The PPC also says it is desirable that people can make the request with a simple action [S2 §3-8-7].

*Caveats.* GDPR Art. 13(1)(a) is stricter. It requires "the identity and the contact details of the controller" at the time of collection, with no on-request option [S9]. In my view a name plus an email address probably meets "identity and contact details", but a postal address is commonly given. *Uncertain.* Once appointed, an EU or UK representative's address (Art. 13(1)(a)) can be the published postal contact. For the 特商法 page, see report 03.

**Security measures to publish** (the small-business examples [S2 §3-8-1]): basic policy; handling rules; a responsible person checks compliance; reporting line; access control; protection from unauthorised access and malware; **foreign environment: name the countries and describe the measures taken after understanding their regimes** [S3 Q10-25]. You need not publish details that would weaken security.

### 1.7 Rights requests (Arts. 33–35, 37)

- **Disclosure (Art. 33).** Disclose without delay, by the method the person asks for, including electronic records. Exceptions apply, for example where disclosure would seriously disrupt the business [S1].
- **Correction (Art. 34).** Correct, add or delete where the content is untrue [S1].
- **Stopping use and deletion (Art. 35).** In Japan this is narrower than under GDPR. The right applies where data is used beyond its purpose (Art. 18), was improperly obtained (Arts. 19–20), was provided illegally (Arts. 27–28), **or** where 「利用する必要がなくなった場合」 ("you no longer need to use it"), a reportable breach occurred, or the person's rights or legitimate interests could be harmed (Art. 35(5)) [S1]. **For a closed account, "no longer needed" will usually apply, so deletion on request is effectively required.**
- **Procedure (Art. 37).** You may set a method for receiving requests, such as an email address or a form, and ask for information that identifies the data. The method must then be knowable under Art. 32 [S1][S2 §3-8-7].
- **Reasons (Art. 36).** If you refuse, try to explain why [S1].

### 1.8 2026 APPI amendment (passed; mostly not yet in force)

- 「令和８年７月10日の国会において可決、成立し…令和８年７月17日に…公布されました」, "passed by the Diet on 10 July 2026 … promulgated on 17 July 2026" [S6 web page].
- **Commencement:** 「原則として公布の日から起算して２年を超えない範囲内」, "in principle, within 2 years of promulgation" [S6 p.5]. Dates will be set by Cabinet Order. The e-Gov text I read does not yet contain the new articles (for example Arts. 30-2 and 148-3), so they are not in force [S1].
- **Relevant to you:**
  - **under-16s:** consent and notices go to the legal guardian, and children can ask for deletion more easily. There are exceptions, for example where the business has a justified reason not to know the user is under 16 [S6 p.10].
  - **lighter breach notice to individuals** for low-risk leaks [S6 p.13];
  - **new duties for 委託 processors** [S6 p.5];
  - **administrative fines (課徴金)** for serious violations [S6 p.5].
- **Practical step now:** add a minimum age, or a guardian-consent line, to the Terms. Learners can be children.

---

## 2. Privacy Policy checklist (APPI + GDPR + UK GDPR)

**Does GDPR apply?** Probably yes, under Art. 3(2)(a): "the offering of goods or services … to such data subjects in the Union" [S9]. The EDPB lists factors such as an EU language or currency, or mentioning EU users [S13 §2(a)]. Selling plans to EU buyers through Creem (with EU VAT handling) points strongly to targeting. UK GDPR works the same way [S16].

**Lawful bases (GDPR Art. 6(1)) [S9]:**
- **(b) contract:** "necessary for the performance of a contract to which the data subject is party". Covers the account, sign-in, purchase status, and progress sync for paid plans.
- **(f) legitimate interests:** covers security logs and fraud or abuse prevention (sign-in record). Name the interest (Art. 13(1)(d)).
- **(a) consent:** waitlist or marketing emails (Kit). Consent can be withdrawn.
- **(c) legal obligation:** only where a law actually requires you to keep something.

**Checklist (✓ = needed; source in brackets):**

| # | Item | APPI | GDPR / UK GDPR |
|---|---|---|---|
| 1 | Who you are: business or trade name; your name and address **on request** (APPI). Contact email for privacy | Art. 32(1)(i) [S1] | Art. 13(1)(a) "identity and the contact details of the controller" [S9] |
| 2 | EU representative and UK representative (name, address), if appointed | – | Arts. 13(1)(a), 27 [S9] |
| 3 | What you collect: email; sign-in record (time; IP address if logged; device type); Creem customer id, plan, status and dates; learning progress. **And what you do NOT collect:** no card data, because Creem handles payment | Art. 17 (specific purposes) | Art. 13 (fairness) |
| 4 | Purposes, one per data type: sign-in; giving access to the paid plan; syncing progress across devices; support; security and abuse prevention; legal compliance. Marketing only with consent | Arts. 17, 21 [S1][S2 §3-1-1] | Art. 13(1)(c) |
| 5 | Lawful basis for each purpose (see above) | – | Art. 13(1)(c), (d) |
| 6 | Whether providing data is required: the account is needed to buy and sync; learning without an account stays possible | – | Art. 13(2)(e) |
| 7 | Recipients: Cloudflare (hosting), the email-sending service, Kit (waitlist or marketing), Creem (merchant of record and independent controller; link to Creem's privacy policy) | Art. 27(5)(i) entrustment; Art. 28 | Art. 13(1)(e) |
| 8 | **Foreign countries:** the US (Cloudflare, mail service, Kit); storage locations cannot be fixed, so explain why and give candidate regions; Estonia/EU (Creem). For each: the measures you take after checking the local regime, and the safeguard used (Global CBPR / DPA) | Art. 28; Rules Art. 17; Q10-25 [S3][S5] | Art. 13(1)(f): name the transfer mechanism. Cloudflare relies on the EU–US Data Privacy Framework, with SCCs (Module 2) and the UK Addendum as fallback [S12]. The EDPB treats a non-EU controller sending data to a non-EU processor as a transfer [S20 Ex. 2], and the ICO takes the same view [S21] |
| 9 | Retention: account data until deletion plus N days for backup expiry; minimal purchase record (Creem id, plan, dates) kept for X years for disputes or tax, **or** state that Creem keeps its own records; sign-in logs for N days; waitlist until unsubscribe | (implied by Art. 22 effort to delete data no longer needed) | Art. 13(2)(a) |
| 10 | Security measures taken (summary) | Art. 32 / Order Art. 10(i) [S10] | Art. 32 (no disclosure duty) |
| 11 | How to make requests: disclosure, correction, stopping use or deletion (APPI); access, rectification, erasure, restriction, objection, portability (GDPR). Contact method, ID check, timescale (GDPR: one month, extendable by two [S9 Art. 12(3)]), fee (none) | Arts. 32(1)(iii), 37 | Arts. 12(3), 13(2)(b) |
| 12 | Complaints: to you (APPI Order Art. 10(ii)); right to complain to a supervisory authority (GDPR). **UK:** since June 2026 you must give a clear way to complain and acknowledge complaints within 30 days [S22] | [S10] | Art. 13(2)(d) |
| 13 | Withdrawing consent (marketing) | – | Art. 13(2)(c) |
| 14 | Automated decisions: "none" | – | Art. 13(2)(f) |
| 15 | Children: minimum age or guardian consent | (2026 amendment; PPC Q1-62 puts the usual guardian-consent age at roughly 12–15 [S3]) | Art. 8 applies only where consent is the lawful basis [S9] |
| 16 | Changes to the policy and the date it takes effect | Art. 21(3) | good practice |
| 17 | Where the purpose is stated: link it next to the sign-up and Buy buttons | Art. 21(2) [S2 §3-3-4] | Art. 13 "at the time when personal data are obtained" |

**Is an EU representative needed (Art. 27)?**
- The rule: "Where Article 3(2) applies, the controller … shall designate in writing a representative in the Union." The exemption covers processing that "is occasional, does not include, on a large scale, [special-category or criminal data] … and is unlikely to result in a risk" [S9 Art. 27(2)(a)].
- The EDPB reads "occasional" narrowly: processing qualifies "only … if it is not carried out regularly, and occurs outside the regular course of business or activity of the controller" [S13 §4]. Running buyer accounts is your regular business. **So the exemption probably does not apply, and a representative is probably needed.**
- The ICO repeats this test and advises "a cautious approach" for UK representatives [S16].
- *Uncertain:* the law sets no size threshold, and a very small number of EU buyers does not change the "regular course of business" test. Many small non-EU SaaS businesses do not appoint one, and enforcement against them is rare. That is a risk choice; the law does not exempt them.
- A representative is a point of contact and does not take on your liability [S16]. Commercial representative services exist, but I did not research prices.
- **Records of processing (Art. 30).** The under-250-employees exemption does not apply where "the processing is not occasional" [S9 Art. 30(5)]. Keep a one-page record of processing.
- **Pending EU change.** The Digital Omnibus proposal (2025/0360(COD), 19 November 2025) would extend breach notice to 96 hours and raise the threshold. **It is not adopted.** The Council agreed its position in October 2026, and Parliament's position is still pending [S23]. Plan on 72 hours.

---

## 3. Terms of Service: account clauses

Wording suggestions, not sourced law unless a source is cited. Keep them consistent with the no-refund terms in report 01. Consumer-contract limits still apply there (消費者契約法 Arts. 8, 8-2, 10).

1. **Account creation.** An account is needed only to buy and sync; learning stays account-free. Sign-in by email link or code. The user must give an email address they control and keep it up to date.
2. **Eligibility and age.** For example: "you must be 16 or older, or have a parent's or guardian's permission." This also prepares for the 2026 APPI under-16 rules [S6 p.10]. *Uncertain:* the right age line. Minors' contracts in Japan can generally be rescinded without guardian consent (Civil Code Art. 5). Not researched further here.
3. **One person per account.** The plan is personal and non-transferable. No sharing of sign-in links. Reasonable device limits, if any (say how many).
4. **Account security.** The user keeps their email inbox secure and tells you if they suspect misuse. You may sign out sessions, or suspend accounts, for security or abuse.
5. **What the plan is.** For example: "A paid plan gives the account [features] for [one year, auto-renewing / lifetime]." "Lifetime" means for the life of the app or service, not of the buyer; say what happens if the service ends. **Access is tied to the account, not to a key or a device.** If license keys stay in the flow, explain that the key only links a purchase to an account.
6. **Purchase through Creem.** Creem is the seller (merchant of record). Payment, invoices, taxes and refunds follow Creem's Buyer Terms. Link to report 02. Purchase status on the account follows Creem's records.
7. **Sync.** Progress is stored on the device and, for paid plans, copied to the server. Explain who wins when two devices conflict. No guarantee against data loss; keep it simple.
8. **When a plan ends or does not renew.** Paid features stop. **Say what happens to synced progress:** for example, "kept for N days so you can renew, then deleted from the server, while the copy on your device stays". Learning on the device continues to work.
9. **Deleting the account.** How to do it: in-app, or by email. What is deleted: email, sign-in records, synced progress. Timing: for example, within 30 days, including backups. What is kept: a minimal purchase record, if you keep one, and Creem's own records, which you cannot delete. **Deleting the account ends access to any paid plan without a refund**, consistent with report 01. Keep a carve-out for statutory rights and for cases where you are at fault. Say that a subscription should be cancelled with Creem first, or that deleting the account cancels it if you build that.
10. **Suspension or termination by you.** Grounds: breach of the terms, fraud, chargebacks, sharing. Give notice where reasonable. Do not let the clause fully exclude your own liability (消費者契約法 Art. 8; see report 01).
11. **Inactive accounts.** If you plan to delete free or expired accounts after a period, say so. Matches row 9 of the Privacy Policy table.
12. **Service end.** Notice period, data export or deletion, and the position of lifetime plans.
13. **Changes to the terms.** Notice before changes; follow 民法 Art. 548-4 for changing standard terms (定型約款). Not researched here.

---

## 4. 特定商取引法 page: does an account change anything? (short)

Required items are in Art. 11 of the Act and Art. 23 of the enforcement rules (read in the copies saved for report 03; see [S24]):
- **Art. 11(iii): 「役務の提供時期」 (when the service is provided).** Update the wording to something like: 「決済完了後、ご登録のアカウントに直ちに反映されます（購入にはメールアドレスによるアカウント登録が必要です）。」 ("Reflected in your account immediately after payment; buying needs an account registered with an email address.") If a license key is no longer sent, delete the line that says the key is delivered.
- **Rules Art. 23(vi): 「当該商品又は役務を利用するために必要な電子計算機の仕様及び性能その他の必要な条件」 (the computer specs and other conditions needed to use the service).** CAA practice treats this as an item that **cannot be omitted** (report 03). Add: a supported browser; **an internet connection for sign-in and sync** (learning works offline); **an email address you can receive mail at**.
- **Rules Art. 23(viii): 「特別の…役務の提供条件」 (special service conditions).** "Account required; one person per account; non-transferable" may count as a special condition, so list it. *Uncertain* whether that is required, but listing it costs nothing.
- **Art. 23(vii) (contracts made two or more times, such as subscriptions):** already needed for Yearly. Add what happens to the account or data when a renewal is cancelled, if that is a sales condition.
- Nothing else changes. The name, address and phone items, and the merchant-of-record questions, are covered in report 03.

---

## 5. Practical minimum for a one-person business

- [ ] **Data minimisation.** Store email, a Creem customer id, plan, status and dates, progress, and a short sign-in log (timestamp; IP address only if needed, kept for a short time). No names, and no card data, because Creem holds them.
- [ ] **Use D1 for personal data, not KV.** KV caches at the edge [S18]. Decide on a D1 location hint. Note that a jurisdiction can only be set when the database is created, and only `eu` exists [S17].
- [ ] **Encryption.** TLS everywhere [S2 §10-6]. D1 is encrypted at rest by Cloudflare (not verified here). Consider app-level encryption of the progress blob with a key held as a Worker secret. Keep in mind the Q6-19 rule that the key must be properly managed [S3].
- [ ] **Access.** Cloudflare account with 2FA and hardware key; no shared credentials; API tokens with the least scope needed; up-to-date devices [S2 §10-6].
- [ ] **Contracts.** Accept Cloudflare's DPA and save a copy with its date [S12]. Do the same for the email sender and Kit. Note each one's country and certification, and **check them once a year** (Art. 28(3) / Rules Art. 18 if you rely on the set-up route).
- [ ] **One-page internal handling rules plus a record of processing** (APPI small-business method; GDPR Art. 30).
- [ ] **Deletion.** Self-serve "Delete account" in the app, plus an email route. Delete within **30 days**, including backups (D1 Time Travel restore points expire on their own schedule; check how long). Answer GDPR requests within **one month** [S9 Art. 12(3)] and APPI requests 「遅滞なく」 ("without delay").
- [ ] **Answer "name and address" requests the same day or the next** (Art. 32). Keep a ready-made reply.
- [ ] **Breach plan (one page):**
  1. contain the problem: rotate keys, revoke sessions;
  2. assess what data leaked, how many people, whether it was an attack;
  3. **PPC first report within about 3–5 days** if any Rules Art. 7 item applies (attack = yes, at any number), then the full report within 30 or 60 days [S5][S2];
  4. **GDPR: within 72 hours, notify every EU authority where affected users live**, unless the breach is unlikely to cause risk [S9 Art. 33][S14 ¶73]. **UK: notify the ICO within 72 hours**;
  5. email the affected users;
  6. keep a record of every breach, even unreported ones [S9 Art. 33(5)].
- [ ] **Representatives (EU and UK).** Decide and document. The default reading is that both are needed (§2).
- [ ] **Watch for:** the 2026 APPI amendment's Cabinet Order and commencement date (before mid-2028) [S6], and the EU Digital Omnibus [S23].

---

## Sources (all read 2026-12-09)

- **[S1]** 個人情報の保護に関する法律 (APPI), e-Gov 法令検索: https://laws.e-gov.go.jp/law/415AC0000000057 (text pulled via https://laws.e-gov.go.jp/api/1/lawdata/415AC0000000057; current text, amendments up to 2026 listed, 2026 reform's new articles not yet incorporated)
- **[S2]** PPC 個人情報の保護に関する法律についてのガイドライン（通則編）(令和８年６月一部改正): https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/
- **[S3]** PPC「個人情報の保護に関する法律についてのガイドライン」に関するＱ＆Ａ (Q1-6, Q1-62, Q6-11, Q6-19, Q6-22, Q7-53, Q7-54, Q10-25, Q12-3): https://www.ppc.go.jp/personalinfo/faq/APPI_QA/
- **[S4]** PPC はじめての個人情報保護法～シンプルレッスン～: https://www.ppc.go.jp/files/pdf/1711_simple_lesson.pdf
- **[S5]** 個人情報の保護に関する法律施行規則 (PPC Rules; Arts. 7, 8, 10, 15–18), e-Gov: https://laws.e-gov.go.jp/law/428M60020000003
- **[S6]** PPC 令和8年 改正個人情報保護法について: https://www.ppc.go.jp/personalinfo/legal/r8kaiseihogohou and the overview PDF「個人情報保護法等の一部を改正する法律について」(令和８年７月): https://www.ppc.go.jp/files/pdf/260717_kaiseihounitsuite.pdf
- **[S7]** PPC ガイドライン（外国にある第三者への提供編）(令和７年12月一部改正): https://www.ppc.go.jp/personalinfo/legal/guidelines_offshore/
- **[S8]** PPC 個人情報保護法の基本 (令和５年９月): https://www.ppc.go.jp/files/pdf/kihon_202309.pdf
- **[S9]** Regulation (EU) 2016/679 (GDPR), EUR-Lex: https://eur-lex.europa.eu/eli/reg/2016/679/oj. EUR-Lex returned a bot check, so I read the identical Official Journal text from the EU Publications Office: https://publications.europa.eu/resource/celex/32016R0679 (Arts. 3, 6, 8, 12, 13, 27, 30, 33, 34)
- **[S10]** 個人情報の保護に関する法律施行令 Art. 10, e-Gov: https://laws.e-gov.go.jp/law/415CO0000000507
- **[S11]** PPC 日EU間・日英間のデータ越境移転について: https://www.ppc.go.jp/enforcement/cooperation/cooperation/sougoninshou/
- **[S12]** Cloudflare Customer Data Processing Addendum, v6.4 effective 3 April 2026: https://www.cloudflare.com/cloudflare-customer-dpa/ ; Cloudflare press release on Global CBPR/PRP, 3 June 2025: https://www.cloudflare.com/press-releases/2025/cloudflare-earns-new-landmark-global-privacy-certifications
- **[S13]** EDPB Guidelines 3/2018 on the territorial scope of the GDPR, v2.1: https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf
- **[S14]** EDPB Guidelines 9/2022 on personal data breach notification, v2.0 (¶73): https://www.edpb.europa.eu/system/files/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf
- **[S15]** PPC ガイドライン（第三者提供時の確認・記録義務編）(令和5年12月一部改正), 「本人に代わって提供」: https://www.ppc.go.jp/personalinfo/legal/guidelines_thirdparty/
- **[S16]** ICO, Territorial scope knowledge hub (UK representatives, "occasional"): https://ico.org.uk/media2/migrated/4031113/ic-327905-y2y5-knowledge-hub-territorial-scope.pdf
- **[S17]** Cloudflare D1 docs, Data location: https://developers.cloudflare.com/d1/configuration/data-location/
- **[S18]** Cloudflare Workers KV docs, How KV works: https://developers.cloudflare.com/kv/concepts/how-kv-works/
- **[S19]** PPC 補完的ルール (EU/UK adequacy transfers), 令和４年４月: https://www.ppc.go.jp/files/pdf/Supplementary_Rules.pdf
- **[S20]** EDPB Guidelines 05/2021 on the interplay between Art. 3 and Chapter V, v2.0 (Example 2): https://www.edpb.europa.eu/system/files/2023-02/edpb_guidelines_05-2021_interplay_between_the_application_of_art3-chapter_v_of_the_gdpr_v2_en_0.pdf
- **[S21]** ICO, Are we making a restricted transfer?: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-guide-to-international-transfers/are-we-making-a-restricted-transfer/
- **[S22]** ICO news, "New data protection complaints law now in force" (23 June 2026): https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/06/new-data-protection-complaints-law-now-in-force/
- **[S23]** European Parliament Legislative Observatory, Digital Omnibus 2025/0360(COD) summary: https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1866785 ; status of the Council position (21 October 2026) from a secondary source, Addleshaw Goddard: https://www.addleshawgoddard.com/en/insights/insights-briefings/2026/data-protection/eu-digital-omnibus-european-council-adopts-its-position/ (not independently verified on an EU site)
- **[S24]** 特定商取引に関する法律 Art. 11: https://laws.e-gov.go.jp/law/351AC0000000057 ; 施行規則 Art. 23: https://laws.e-gov.go.jp/law/351M50000400089
