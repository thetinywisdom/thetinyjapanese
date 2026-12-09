# 03: Address (所在地) and tax display (総額表示) for a Creem-sold app

Research notes, not legal or tax advice. All sources read on 2026-12-09 unless noted. Where a source says something, it is quoted in Japanese with an English translation. Where I could not confirm something, I say so.

**Setup assumed:** an individual sole proprietor living in Japan, below ¥10 million in revenue and not registered for invoices (so probably a 免税事業者, a JCT-exempt business). They run a Japanese-learning web app sold worldwide in USD: $60/yr and $120 lifetime. Creem (Armitage Labs OÜ, Estonia) is merchant of record (MoR), and products are set to "tax exclusive".

**Two points apply throughout:**

- 特商法 (the Act on Specified Commercial Transactions) only covers buyers **in Japan**. Art. 26(1)(ii) excludes 「本邦外に在る者に対する商品若しくは権利の販売又は役務の提供」 ("sales of goods or rights, or provision of services, to persons located outside Japan"). The CAA (Consumer Affairs Agency) confirms that a foreign seller selling to people living in Japan *is* covered ([CAA foreign Q&A A1](https://www.no-trouble.caa.go.jp/qa/foreign.html)). Everything below concerns Japanese buyers only.
- The $60/yr plan renews automatically, so the subscription rules for 定期購入 (recurring purchases) also apply. They are covered in another report, but note that they **cannot** be left out under the omission rule (see B2).

---

## Question B: address (所在地)

### B1. Who is the 販売業者 (seller) when a foreign MoR is the legal seller?

**What the law says**

- 特商法 Art. 11 puts the advertising duty on 「販売業者又は役務提供事業者は、通信販売をする場合の…販売条件又は役務の提供条件について広告をするときは」 ("a seller or service provider, when it advertises the terms of a mail-order sale or service"). The duty sits with the seller or service provider, not with whoever happens to write the advert. Source: [e-Gov, 特商法 Art. 11](https://laws.e-gov.go.jp/law/351AC0000000057).
- 「販売業者」 is anyone who sells for profit, repeatedly and continuously, 「法人・個人を問わず」 ("whether a company or an individual") ([CAA foreign Q&A A3](https://www.no-trouble.caa.go.jp/qa/foreign.html)).
- A paid online service is a 役務 (service): 「『有料の情報配信サービス』が役務を有償で提供する契約に基づく場合は、特定商取引法の規制対象になります」 ("a paid information service provided under a paid service contract is covered by the Act") ([CAA advertising Q&A A1](https://www.no-trouble.caa.go.jp/qa/advertising.html)).
- A landing page counts as the 広告 (advertisement): 「商品を紹介するランディングページや…消費者がその表示を受けて購入の申込みをすることができるものは、特定商取引法に定める広告に該当する」 ("a landing page introducing the product… from which the consumer can apply to buy is an advertisement under the Act") ([CAA advertising Q&A A3](https://www.no-trouble.caa.go.jp/qa/advertising.html)). A page reached by a clear link is treated as part of the same advert ([CAA 通信販売広告について](https://www.no-trouble.caa.go.jp/what/mailorder/advertising.html)).

**What Creem says about its role** ([Creem Buyer Terms](https://www.creem.io/buyer-terms), effective 16.11.2026)

- §2.1.5: "Creem" means "Armitage Labs OÜ (registry code: 16977866), registered in Estonia at Rotermanni 14, Tallinn 10111, a legal entity that sells the Product to you as a merchant of record".
- §3.3: "Creem acts as the merchant of record and contractual reseller of the Product… Creem has instructed the Merchant to provide and deliver the Product to the Buyer." The Product is also "subject to Product specific terms and conditions published or provided to the Buyer by the Merchant".
- §7.2 and §9.1: the buyer and the maker deal directly on quality and delivery. Refund requests go first to the maker, whose "Contact details… can be found on the bottom of that receipt."

**Analysis (uncertain)**

- Creem takes the order and is the party to the sale, so Creem is clearly a 販売業者 / 役務提供事業者 for buyers in Japan.
- The maker writes the advert (the landing page), actually provides the service, and has its own terms with the user. A regulator could therefore treat the maker as the 役務提供事業者 who advertises, as well as Creem.
- **I found no CAA guidance, Q&A, or Japanese lawyer's commentary that deals with MoR setups (Paddle, Lemon Squeezy, Creem, Stripe Managed Payments) under 特商法.** Searches of no-trouble.caa.go.jp and of Japanese law-firm and 行政書士 (administrative scrivener) sites turned up only general explainers. The safe reading is that **both** parties are in scope. The maker's page should name Creem as the contracting seller **and** identify the maker, using the omission rule in B2.

**What Japanese indie developers actually publish** (all read 2026-12-09)

| Site | MoR | How the seller is shown | Maker's identity |
|---|---|---|---|
| [SmoothCSV](https://smoothcsv.com/ja/legal/commercial-transactions) | Paddle | 「販売業者（Merchant of Record）: Paddle.com Market Limited」 | Developer's real name is shown as 「ソフトウェア提供者」 ("software provider"). 所在地 and 電話番号: 「請求があったら遅滞なく開示します」 ("disclosed without delay on request"). Prices 「税込」 (tax included). |
| [Drive Log](https://drive-log.com/tokushoho.html) | Paddle | 「Paddle が法的な販売者となるため…」 ("because Paddle is the legal seller…"). 「販売者（決済代行）」 ("seller (payment agent)") is listed with Paddle's London address. | 「以下はサービス提供者としての情報です」 ("below is information about the service provider"). Only a product name and an email are given: no legal name and no on-request statement. **Weak by CAA standards.** |
| [SideClip](https://sideclip.app/ja/tokushoho/) | Lemon Squeezy | 「有料プランの購入に関する契約は、利用者とLemon Squeezyの間で成立します」 ("the purchase contract is between the user and Lemon Squeezy") | Name, address and phone are disclosed on request, but only 「本サービスの購入者であること等の正当な理由を確認した上で」 ("after confirming a legitimate reason, such as being a purchaser"). **That condition is not in the law** (see B2). |
| [Pinzu / SORYNO](https://pinzu.tech/pinzuaudio/tokushoho.html) | Stripe Managed Payments (Sold through Link, LLC) | MoR is named as 「販売の名義人」 ("seller of record"). | 「特定商取引法第11条ただし書きに基づき、表示を省略しております。ご請求をいただいた場合は、電子メールにて遅滞なく開示いたします。」 ("Omitted under the proviso to Art. 11. On request we will disclose by email without delay.") Prices 「米ドル建て」 (in USD), with 「決済画面で付加価値税等の税が加算される場合があります」 ("VAT or other taxes may be added at checkout"). **This is the closest match to the maker's setup.** |

The common pattern is: name the MoR as the legal seller with its address, and identify the maker separately with name/address/phone given on request.

### B2. The omission rule (Art. 11 proviso)

**The statute** ([e-Gov 特商法 Art. 11](https://laws.e-gov.go.jp/law/351AC0000000057)):

> 「ただし、当該広告に、請求により、これらの事項を記載した書面を遅滞なく交付し、又はこれらの事項を記録した電磁的記録を遅滞なく提供する旨の表示をする場合には、…これらの事項の一部を表示しないことができる。」
> "However, if the advert states that, on request, a document with these items will be delivered without delay, or an electronic record with them will be provided without delay, … part of these items may be omitted."

**Which items can be omitted** (施行規則 / enforcement rules, [e-Gov](https://laws.e-gov.go.jp/law/351M50000400089))

- Art. 23(1) lists 「販売業者又は役務提供事業者の氏名又は名称、住所及び電話番号」 (the seller's name, address and phone number) as required items.
- Art. 25(1)–(2) allow omitting Art. 11 items, **except** Art. 23 items 6–10 and the return/cancellation terms. Those exceptions are: software operating environment, the terms of contracts that must be made twice or more (subscriptions), special sales conditions, any fee for the on-request document, and the email address for email ads.
- The CAA table ([CAA 通信販売](https://www.no-trouble.caa.go.jp/what/mailorder/)) marks 「販売業者の氏名（名称）、住所、電話番号」 as 「省略できる」 (can be omitted), whether or not prices are shown in full.
- The same table marks these as 「省略できない」 (cannot be omitted):
  - 「返品に関する事項」 (return terms)
  - 「ソフトウェアを使用するための動作環境」 (operating environment for software)
  - 「契約を２回以上継続して締結する場合の販売条件」 (terms for contracts concluded two or more times, i.e. subscriptions)
  - 「申込みの期間」 (the application period, if one is set)
  - for prepaid sales, 「代金等の支払時期」 (the payment timing)

**So name, address and phone can all be omitted, including the name.** The CAA Q&A says so for individuals:

- Q15 (name): 「…措置を講じている場合には、事業者の氏名（名称）の表示を省略することも可能です」 ("…if such measures are in place, the business's name may also be omitted").
- Q17 (address and phone, 「私は個人事業者ですが…」 "I am a sole proprietor…"): 「…事業者の住所及び電話番号の表示を省略することも可能です」 ("…the address and phone number may also be omitted").

Source: [CAA advertising Q&A](https://www.no-trouble.caa.go.jp/qa/advertising.html).

**Conditions** ([CAA 通信販売](https://www.no-trouble.caa.go.jp/what/mailorder/); repeated in Q15 and Q17)

> 「消費者からの請求によって、これらの事項を記載した書面（インターネット通信販売においては電子メールでもよい）を『遅滞なく』提供することを広告に表示し、かつ、実際に請求があった場合に『遅滞なく』提供できるような措置を講じている場合には…」
> "If the advert states that a document with these items (for online sales, email is fine) will be provided 'without delay' at the consumer's request, **and** measures are in place so it can actually be provided 'without delay' when requested…"

> 「ここでいう『遅滞なく』提供されることとは、販売方法等の取引実態に即して、申込みの意思決定に先立って十分な時間的余裕をもって提供されることをいいます。」
> "'Without delay' means provided, in line with how the sale actually works, **with enough time before the consumer decides to buy**."

What this means in practice:

1. The statement must appear in the advert itself. The 特商法 page linked from the landing page counts.
2. The details must be sent by document or electronically. Email is accepted. 施行規則 Art. 25(3)–(4) set the technical rules for electronic delivery, and the customer must be able to keep a copy.
3. Disclosure must come **before** the purchase decision. That means anyone considering a purchase can ask, not only past buyers. A "prove you are a purchaser" or "state a legitimate reason" condition (as on SideClip) is not in the law or the CAA text and is a risk.
4. The statute does not expressly require the statement to say *how* to request the details. But the CAA requires measures that make delivery possible in practice, so in practice give an email address next to the statement. *(The wording requirement is my reading; the CAA does not spell it out.)*
5. If a fee is charged for the document, the fee must be shown (施行規則 Art. 23(9)).

**What gets disclosed on request**

- Q16: 「個人事業者の場合は戸籍上の氏名又は商業登記簿に記載された商号…通称や屋号、サイト名のみを表示することは認められません」 ("for a sole proprietor, the legal name on the family register or the registered trade name… a nickname, shop name or site name alone is not accepted").
- Q17: 「『住所』については現に活動している住所、『電話番号』については確実に連絡が取れる番号」 ("the address where you actually work; a phone number where you can reliably be reached").
- Q19: a PO box does not count as an address.
- Q18 allows a virtual office address and phone number **if** the operator has agreed to act as your contact point, knows your current address and your own phone number, and can reliably reach you.

Source: [CAA advertising Q&A](https://www.no-trouble.caa.go.jp/qa/advertising.html).

**Can you show the platform's address instead of your own? (CAA Q18)**

> 「通信販売の取引の場を提供するプラットフォーム事業者やバーチャルオフィスの住所及び電話番号を表示することによっても、特定商取引法の要請を満たすものと考えられます」
> "Showing the address and phone of a platform operator or virtual office can also meet the Act's requirements"

This only holds if all three conditions are met:

- (i) the individual's sales actually take place on that platform;
- (ii) 「当該個人事業者と当該プラットフォーム事業者…との間で合意がなされていること」 ("the individual and the platform operator have **agreed** that the platform's address and phone serve as the individual's contact point");
- (iii) the platform knows the individual's current address and own phone number and can reliably reach them.

For Creem, condition (i) is only partly met: the advert is on the maker's own site. Condition (ii) is almost certainly not met: nothing I found in Creem's terms or docs offers this, and Creem publishes no phone number. **So Creem's address should not be presented as the maker's 所在地.**

**Final confirmation screen (Art. 12-6)**

The statute lists the required items as 「分量」 (quantity) and 「第十一条第一号から第五号までに掲げる事項」 (Art. 11 items 1–5): price, payment timing and method, delivery or service timing, application period, and cancellation/withdrawal terms. Source: [e-Gov 特商法 Art. 12-6](https://laws.e-gov.go.jp/law/351AC0000000057). The CAA page lists the same six items ([CAA 通信販売](https://www.no-trouble.caa.go.jp/what/mailorder/)).

Name, address and phone come from Art. 11 item 6 via 施行規則 Art. 23, which is **not** included. **So the final confirmation screen does not need the address.** It does need the price, the renewal terms and the cancellation terms. Creem's checkout is the final screen, so check that the renewal and cancellation terms appear there.

### B3. Recommendation

**Answer to the reviewer:** the draft is not contradictory. Creem's address is the address of the **contracting seller**. "Maker's address on request" covers the **service provider**. Both lines are needed. What would be wrong is (a) presenting Creem's address as the maker's address (Q18 conditions not met), or (b) leaving out the maker without an on-request statement.

**Suggested rows** (Japanese, with English notes):

```
販売業者（契約の相手方・Merchant of Record）
  Armitage Labs OÜ（Creem） 登録番号 16977866
  所在地: Rotermanni 14, Tallinn 10111, Estonia
  連絡先: support@creem.io ／ 購入者規約: https://www.creem.io/buyer-terms

サービス提供者（開発・運営）
  Komichi（個人事業者）
  事業者の氏名・住所・電話番号:
  特定商取引法第11条ただし書に基づき表示を省略しています。
  ご請求があった場合には、電子メールにより遅滞なく提供いたします。
  ご請求先: support@…（件名「特定商取引法に基づく表示事項の請求」）
```

English sense of the maker row: "Service provider (developer/operator): Komichi (sole proprietor). Name, address and phone are omitted under the proviso to Art. 11 of the Act. On request we will provide them by email without delay. Send requests to support@… (subject: 'Request for disclosures under the Act on Specified Commercial Transactions')."

**Points to keep:**

- Do not ask for reasons or proof of purchase.
- Reply quickly (for example within 1–2 business days) with: legal name (戸籍上の氏名), the address where you actually work (home, unless a virtual office that meets Q18), and a phone number where you can be reached (voicemail outside hours is fine, per Q20).
- Keep showing everything that cannot be omitted: cancellation and refund terms, subscription renewal and price terms, operating environment (supported browsers), and any special conditions.

**Risks:**

1. **The MoR position under 特商法 is untested.** No CAA guidance covers it. The on-request route is what protects the maker if the maker is treated as the seller.
2. **Anyone can request the details.** Your real name and home address will go to whoever asks. A virtual office that meets the Q18 conditions avoids giving out your home address.
3. **Creem's phone number is a gap.** Art. 23(1) also requires the *seller's* phone number. Creem publishes none that I found, and the maker cannot promise to supply it. That duty is Creem's, but ask Creem whether it has a Japan disclosure or phone number.
4. **The Creem receipt shows the maker's contact details** (Buyer Terms §9.1). Make sure what appears there matches the 特商法 page.
5. **A name alone is not enough.** Showing only "Komichi" without the on-request statement would fail CAA Q16.

---

## Question C: tax display (総額表示)

### C1. Who must show tax-inclusive prices (消費税法 Art. 63)?

**The statute** ([e-Gov 消費税法 Art. 63](https://laws.e-gov.go.jp/law/363AC0000000108)):

> 「事業者（第九条第一項本文の規定により消費税を納める義務が免除される事業者を除く。）は、不特定かつ多数の者に課税資産の譲渡等…を行う場合（専ら他の事業者に課税資産の譲渡等を行う場合を除く。）において、あらかじめ…価格を表示するときは、…消費税額及び地方消費税額の合計額に相当する額を含めた価格を表示しなければならない。」
> "A business (**excluding a business exempt from paying consumption tax under Art. 9(1)**) that makes taxable supplies to an unspecified large number of people (excluding supplies made only to other businesses), and shows prices in advance, must show the price including consumption tax and local consumption tax."

**Who is covered**

- **Only 課税事業者 (taxable businesses).** The Ministry of Finance (MOF) says 「消費者に対して商品やサービスを販売する課税事業者が行う価格表示を対象とする」 ("it covers price displays by taxable businesses selling to consumers"). Source: [MOF 総額表示方式の概要](https://www.mof.go.jp/tax_policy/summary/consumption/sougakuhyoji_gaiyou.htm).
- **免税事業者 are not covered.** The same MOF page says 「免税事業者における価格表示は、消費税の『総額表示義務』の対象とされていませんが、仕入れ時に負担した消費税相当額を織り込んだ消費者の支払うべき価格を表示することが適正な表示です」 ("price displays by exempt businesses are not subject to the duty, but the proper display is the price the consumer pays, with the consumption tax paid on inputs built in"). It also says an exempt business is not meant to show a tax-exclusive price and then collect a separate 'consumption tax' amount.
- **Who counts as 免税:** Art. 9(1) applies to businesses whose base-period taxable sales were ¥10 million or less and which are not invoice issuers (「適格請求書発行事業者を除く」).
- **To whom:** 「不特定かつ多数の者に対する（一般的には消費者取引における）値札や広告など」 ("price tags, ads, etc. aimed at an unspecified large number of people, generally consumer sales"). The medium does not matter, and 「インターネットホームページ」 (websites) is listed. Invoices and receipts are not covered. Sources: [MOF Q&A](https://www.mof.go.jp/tax_policy/summary/consumption/a_001.htm) and the MOF guideline [「事業者が消費者に対して価格を表示する場合の価格表示に関する消費税法の考え方」 (R3.1.7)](https://www.mof.go.jp/tax_policy/summary/consumption/210107guideline_sougaku.pdf).

**Foreign currency and a worldwide site**

- **I found no MOF or NTA (National Tax Agency) guidance on prices shown in foreign currency.** Art. 63 is not limited to yen. My reading is that a USD price shown to Japanese consumers by a business that *is* subject to the duty is covered. *(Uncertain.)*
- Art. 63 applies to 課税資産の譲渡等, which means supplies made **in Japan**. Online services are placed where the buyer lives: 「当該電気通信利用役務の提供を受ける者の住所若しくは居所…」 ("the address or residence of the person receiving the electronic service"). Source: [e-Gov 消費税法 Art. 4(3)(iii)](https://laws.e-gov.go.jp/law/363AC0000000108).
- So sales to buyers outside Japan are outside Art. 63. Only Japanese buyers matter.

*Note: I could not open NTA Tax Answer No.6902 (総額表示) on 2026-12-09. www.nta.go.jp returned a 「ただいま、国税庁ホームページを表示することができません」 ("the NTA website cannot be displayed right now") outage page. The MOF pages above cover the same points.*

### C2. Whose duty is it when a foreign MoR is the seller?

**The maker's own sales**

- The maker supplies the service to Creem, and Creem resells it (Buyer Terms §3.3).
- Under Art. 4(3)(iii), the maker's supply to Creem (head office in Estonia) is very likely a supply made **outside Japan** (国外取引, out of scope). The definition of 電気通信利用役務の提供 in Art. 2(1)(viii-3) includes 「著作物の利用の許諾」 (licences to use copyright works) delivered online.
- So the maker makes no consumer-facing taxable supply in Japan, **and** is 免税. On both grounds Art. 63 does not apply to the maker. *(The out-of-scope treatment of supplies to Creem is my reading of the statute. Confirm with a 税理士 (licensed tax accountant).)*

**Creem's sales to Japanese buyers**

Creem's sales to Japanese consumers are made in Japan. Creem has the Art. 63 duty **only if it is a 課税事業者 in Japan.**

**Is Creem registered for JCT? Not found.**

- I searched the NTA's qualified-invoice issuer register: the full corporate data at [invoice-kohyo.nta.go.jp/download/zenken](https://www.invoice-kohyo.nta.go.jp/download/zenken), as of 令和8年11月30日 (2026-11-30), about 2.7 million rows including about 8,970 foreign-address entries.
- There is **no entry for "Armitage Labs" or "Creem"**. The similarly named hits were other firms, such as CREEMA LTD. (Taiwan).
- Other MoRs **are** listed, for example:
  - PADDLE.COM MARKET LIMITED (T3700150086889)
  - Sold through Link, LLC (Lemon Squeezy / Stripe, T4700150126198)
  - Gumroad Inc (T1700150130962)
  - BrightMarket LLC dba FastSpring (T8700150073619)
- **Uncertain:** a foreign business can be a 課税事業者 without registering for invoices if its Japanese taxable sales in the base period exceeded ¥10 million. I cannot see Creem's Japanese sales.
- Creem's docs give no Japan-specific statement. [docs.creem.io](https://docs.creem.io/merchant-of-record/what-is.md) says only that Creem "automatically calculates and collects the correct VAT, GST, or sales tax based on your customer's location". The [Buyer Terms](https://www.creem.io/buyer-terms) §6.6 says Creem "may be registered for VAT or sales tax purposes in various jurisdictions, including under the EU One-Stop-Shop (OSS) scheme". Japan is not named.
- **Practical check:** run a test checkout with a Japanese billing address and see whether a 10% tax line appears.

**Platform taxation (プラットフォーム課税, from 2025-04-01): does not apply here.**

- 消費税法 Art. 15-2 deems a designated platform to be the supplier when 「国外事業者が国内において行う電気通信利用役務の提供」 ("electronic services supplied in Japan by **foreign businesses**") go through it and it collects the payment. Platforms are designated by the NTA Commissioner when such sales through the platform 「五十億円を超える場合」 ("exceed ¥5 billion"). Source: [e-Gov 消費税法 Art. 15-2](https://laws.e-gov.go.jp/law/363AC0000000108).
- The maker is a domestic business, not a 国外事業者, so the rule does not reach the maker's sales.
- Creem as MoR is already the seller in its own name.
- **I could not read the NTA designated-platform list directly** (NTA outage; [list PDF](https://www.nta.go.jp/publication/pamph/shohi/kazei/pdf/0024010-019.pdf)).
- A tax firm's blog dated 2025-11-05 lists the designated platforms as 「iTunes株式会社、アマゾンウェブサービスジャパン合同会社、グーグルアジアパシフィックプライベートリミテッド、任天堂株式会社」 (iTunes K.K., Amazon Web Services Japan G.K., Google Asia Pacific Pte. Ltd., Nintendo Co., Ltd.) and says the list was 「制度開始時から変わっていません」 ("unchanged since the scheme began"). Source: [オリオン税理士法人](https://www.orion-tax.jp/blog/1853/).
- Search snippets show a version of the NTA list "as of 令和8年6月10日" (2026-06-10). **Creem being designated is very unlikely but not directly confirmed.**

### C3. 景品表示法 (Act against Unjustifiable Premiums and Misleading Representations) and 特商法: showing a tax-exclusive USD price

- **景品表示法 Art. 5(ii), 有利誤認 (misleading about favourable terms).** This bans showing prices that consumers would mistake as much more favourable than they are. MOF's guideline (Annex 1, quoting the CAA's 2013 view) says the risk with a tax-exclusive price is that consumers take it for the tax-inclusive one: 「表示されている税抜価格を税込価格であると一般消費者が誤認する場合」 ("where ordinary consumers mistake the displayed tax-exclusive price for the tax-inclusive price"). Source: [MOF guideline PDF](https://www.mof.go.jp/tax_policy/summary/consumption/210107guideline_sougaku.pdf). Since 2021, Japanese consumers expect tax-inclusive prices. If tax is added at checkout for Japanese buyers, a bare "$60/yr" carries some risk unless it is clearly labelled.
- **特商法 price meaning.** The CAA explains Art. 11(1) this way: 「販売業者等が消費者から消費税を徴収する場合には、消費税を含んだ価格を意味するものとなります」 ("where the seller collects consumption tax from consumers, the price means the price including consumption tax"). Source: [CAA 通信販売広告について](https://www.no-trouble.caa.go.jp/what/mailorder/advertising.html). Also, 施行規則 Art. 23(4) requires any other amount the buyer pays to be shown with 「その内容及びその額」 ("what it is and how much"). If Creem adds 10% JCT for Japan, "plus tax" alone may not be enough for Japanese buyers; the amount should be shown.
- **Wording that reduces the risk** (put it next to the price, not only in a footnote):
  - EN: "Prices in USD, excluding tax. Any VAT, GST or sales tax for your country is calculated and shown at checkout before you pay."
  - JA: 「表示価格は米ドル・税抜です。お住まいの国・地域の税（付加価値税・消費税など）は決済画面で計算・表示され、お支払い前に合計額をご確認いただけます。」
  - If testing shows Creem adds JCT for Japan, add: 「日本のお客様：消費税10%が加算されます（年額 約$66／買い切り 約$132）。」 ("Customers in Japan: 10% consumption tax is added (about $66 per year / about $132 lifetime).")
  - If Creem does **not** add JCT for Japan, do not mention 消費税. Saying it would be inaccurate, and MOF says exempt businesses should not present a separate 'consumption tax' amount.

### C4. Conclusion

**(a) Maker's landing page: Art. 63 does not apply.** The maker is 免税 (expressly excluded), and the consumer-facing sale is Creem's. *Uncertain edge:* if Creem turned out to be a 課税事業者, a regulator could view the landing-page price as the display for Creem's taxable sale. Even then, the duty-holder would be Creem, and Art. 63 carries no penalty.

**(b) Creem's checkout for buyers in Japan: applies only if Creem is a 課税事業者 in Japan, which is unconfirmed** (no invoice registration found). Even if it applies, the checkout shows the tax-inclusive total before payment. MOF accepts a tax-inclusive total shown alongside the tax-exclusive price (example ⑺ 「10,000円（税込価格11,000円）」, "¥10,000 (tax-inclusive price ¥11,000)"), as long as the tax-exclusive figure is not 「ことさら強調」 (given undue prominence). So the checkout is likely fine either way.

**What to change:** nothing is legally required on Art. 63 grounds. Two sensible options:

1. **Keep tax-exclusive mode** and add the one-line note from C3 next to the price.
   - First test a Japanese billing address in Creem test mode.
   - If 10% is added, show the Japanese tax-inclusive amount (特商法 price meaning plus 景品表示法 risk).
2. **Switch the products to tax-inclusive mode.** This is Creem's default: the docs say a migrated product with no mode "gets Creem's default (inclusive)" ([docs.creem.io llms-full](https://docs.creem.io/llms-full.txt)).
   - Then "$60" is what every buyer pays, which removes the 景品表示法 and 特商法 price-meaning issues everywhere.
   - Cost: the maker's net income varies by country. A short line such as "Price includes any applicable tax" / 「表示価格には該当する税が含まれます」 is still wise.

Either way, the 特商法 page row 「販売価格」 (price) should say the same thing as the landing page.

---

## Open items / uncertainties

1. No CAA or lawyer source on MoR setups under 特商法 (B1). The "both parties in scope" view is my conservative reading.
2. Creem's Japanese tax status is unknown. It is not in the NTA invoice register as of 2026-11-30, and its docs are silent on Japan. Ask Creem support, and test a Japanese billing address in test mode.
3. Creem's phone number for 特商法 purposes is not published.
4. No official source on foreign-currency prices under Art. 63.
5. The NTA site was down on 2026-12-09. NTA Tax Answer 6902 and the designated-platform list could not be read directly; MOF pages and a secondary source were used instead.
6. The tax treatment of the maker's supply to Creem as out of scope (国外取引) is my reading of Art. 4(3)(iii). Confirm with a 税理士.

## Sources (all read 2026-12-09)

**Official: CAA (消費者庁)**
- CAA, 特定商取引法ガイド「通信販売」 (omission table, Art. 12-6 items): https://www.no-trouble.caa.go.jp/what/mailorder/
- CAA, 「通信販売広告について」 (price includes tax when collected; linked pages; name rules): https://www.no-trouble.caa.go.jp/what/mailorder/advertising.html
- CAA, 「通信販売広告Q&A」 (Q1, Q3, Q15–Q21): https://www.no-trouble.caa.go.jp/qa/advertising.html
- CAA, 「海外からのインターネット通販Q&A」 (Q1–Q6): https://www.no-trouble.caa.go.jp/qa/foreign.html

**Official: statutes (e-Gov 法令検索; text read via the e-Gov API)**
- 特定商取引に関する法律 (Arts. 11, 12-6, 26): https://laws.e-gov.go.jp/law/351AC0000000057
- 特定商取引に関する法律施行規則 (Arts. 23–25): https://laws.e-gov.go.jp/law/351M50000400089
- 消費税法 (Arts. 2, 4, 9, 15-2, 63): https://laws.e-gov.go.jp/law/363AC0000000108

**Official: MOF (財務省)**
- 「消費税における『総額表示方式』の概要」: https://www.mof.go.jp/tax_policy/summary/consumption/sougakuhyoji_gaiyou.htm
- 「総額表示に関する主な質問」: https://www.mof.go.jp/tax_policy/summary/consumption/a_001.htm
- 「事業者が消費者に対して価格を表示する場合の価格表示に関する消費税法の考え方」 (令和3年1月7日): https://www.mof.go.jp/tax_policy/summary/consumption/210107guideline_sougaku.pdf

**Official: NTA (国税庁)**
- 適格請求書発行事業者公表サイト, 全件データ (as of 2026-11-30; corporate CSV split files 1–5 searched): https://www.invoice-kohyo.nta.go.jp/download/zenken
- No.6902 「総額表示」の義務付け (**not loadable on 2026-12-09, site outage**): https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6902.htm
- 特定プラットフォーム事業者名簿 (**not loadable on 2026-12-09, site outage**): https://www.nta.go.jp/publication/pamph/shohi/kazei/pdf/0024010-019.pdf

**Creem**
- Creem Buyer Terms (effective 16.11.2026): https://www.creem.io/buyer-terms
- Creem Terms (entity details): https://www.creem.io/terms
- Creem docs, "What is a Merchant of Record": https://docs.creem.io/merchant-of-record/what-is.md
- Creem docs, full text (tax_mode; inclusive default): https://docs.creem.io/llms-full.txt

**Secondary**
- オリオン税理士法人, 「消費税のプラットフォーム課税」 (2025-11-05): https://www.orion-tax.jp/blog/1853/

**Real 特商法 pages (examples)**
- SmoothCSV (Paddle): https://smoothcsv.com/ja/legal/commercial-transactions
- Drive Log (Paddle): https://drive-log.com/tokushoho.html
- SideClip (Lemon Squeezy): https://sideclip.app/ja/tokushoho/
- Pinzu / SORYNO (Stripe Managed Payments): https://pinzu.tech/pinzuaudio/tokushoho.html
