# Japanese consumer law on refunds and returns for a digital-product web app

**Status:** research notes, not legal advice. Read on 2026-12-09.
**Scope:** After the brief was sent, the owner chose a no-refund policy (policy (c)). This file therefore puts most weight on four points. (1) Whether a clear 返品不可 rule is valid, and what the 特商法 page must say. (2) What the final confirmation screen must show, including auto-renewal, and whose duty that is when a merchant of record runs checkout. (3) The limits that 消費者契約法 places on a no-refund term. (4) The EU and UK 14-day withdrawal right. The other questions get shorter answers.

**Facts assumed:** a one-person business in Japan sells an offline PWA (a web app that works offline) to buyers worldwide. Plans are Yearly ($60/yr, auto-renews) and Lifetime ($120, one-time). The buyer receives a license key straight after payment. Creem (Estonia) is the merchant of record (MoR): it is the legal seller and handles checkout, tax and refunds.

Each source is numbered [S1], [S2] and so on, and is listed at the end. Every source was read on 2026-12-09. The English translations of quotes are mine.

---

## Summary (read this first)

1. **"No returns" is allowed if it is stated clearly.** The CAA says a seller that does not accept returns "must state so in the advertisement" (その旨を広告に明示することが必要). It gives the model wording 「商品に欠陥がある場合を除き、返品には応じません。」 ("Except where the product is defective, we do not accept returns") [S1 Q14]. A line such as "we'll discuss it each time" does not count as a statement [S1 Q13].
2. **The 8-day statutory return right (Art. 15-3) probably does not apply here.** Art. 15-3 covers only 商品 (goods) and 特定権利 (designated rights). The CAA's enforcement circular says it does not cover 役務 (services), where a return cannot be conceived [S4 §11(1)]. The enforcement rules themselves describe "recording a program onto a computer" as a 役務 [S7 Art. 23(6)], which points to a license or download being a 役務. *Uncertain:* no official text I found classifies a license key specifically. See §2 for an edge case about "language instruction rights".
3. **The display duty applies whatever the classification.** Art. 11(5) requires the ad to state 「申込みの撤回又は解除に関する事項」 (matters on withdrawal or cancellation) for services too. For a contract that runs over a period, the ad must explain how to cancel part-way [S4 §(ﾄ)]. Art. 12-6 requires the same items on the final confirmation screen, plus quantity or period, and auto-renewal must be shown [S3].
4. **A no-refund term cannot remove rights that arise when the seller is at fault.** Under 消費者契約法 Art. 8 and Art. 8-2, a clause is void if it fully excludes liability for the seller's breach or takes away the consumer's right to cancel for breach [S8]. The wording should carve these cases out.
5. **EU and UK buyers have a 14-day withdrawal right.** It is lost for digital content only if three things happen: the buyer gives express consent to immediate supply, the buyer acknowledges that the right will be lost, and the trader sends a confirmation on a durable medium [S10, S11]. These have to be built into Creem's checkout and receipt. Creem also says it may refund within 60 days at its own discretion [S13].

---

## 1. CAA Q&A on 返品特約 (return terms): Q12, Q13 and Q14

Source: 消費者庁 特定商取引法ガイド「通信販売広告Q＆A」 (CAA mail-order advertising Q&A) [S1].

**Q13: is "we'll discuss returns case by case" a return term?**
> Ｑ13「返品についてはその都度御相談に応じます」の表示は、返品についての特約を表示したものといえますか。
> Ａ13 …法は申込みの撤回等についての特約（以下「返品特約」という。）がある場合はその内容（返品の可否、期間等返品の条件、返品に係る送料負担の有無）を明示することを義務付けています。したがって「返品についてはその都度御相談に応じます」などの表示は、商品の購入前にあらかじめ返品の可否を告げることにはなりませんので、返品特約がある場合はその内容を明示する必要があります。

Translation: "The law requires that, where there is a return term, its content must be stated clearly: **whether returns are accepted, the conditions such as the time limit, and whether the buyer pays return shipping**. A statement like 'we will discuss returns each time' does not tell the buyer before purchase whether returns are possible, so the content must be stated clearly." The CAA offers two patterns. One lists example cases where returns are accepted and cases where they are not. The other says "we accept returns except in cases ○○."

**Q14: must a "no returns" rule be displayed?**
> Ａ14 …種類又は品質に関して契約の内容に適合している商品について返品を認めない場合には、その旨を広告に明示することが必要です。…具体的には、「商品に欠陥がある場合を除き、返品には応じません。」などと表示して…返品を受け付けないことを明確にする必要があります。

Translation: "If you do not accept returns of goods that conform to the contract, you must state so clearly in the advertisement… for example, by displaying 'Except where the product is defective, we do not accept returns.'" **So a clearly displayed 返品不可 rule is allowed.** Q14 adds a separate point. If the seller also wants to limit its liability for defective goods, it must display that limit as a distinct term. If it does not, the general rules of the Civil Code apply.

**Q12: there is no cooling-off for mail order, only Art. 15-3.**
> 通信販売には、訪問販売等において認められているクーリング・オフの規定はありません。

Translation: "Mail order has no cooling-off right of the kind that applies to door-to-door sales." The 8-day right under Art. 15-3 applies unless a return term was shown clearly in the ad, and, for internet sales, on the final confirmation screen as well.

**Q3: for internet sales the Art. 11 items must be in the "ad".** The ad includes the landing page from which buyers can order. The withdrawal and cancellation items must be shown 「顧客にとって見やすい箇所において明瞭に判読できるように」, meaning "in a place easy for customers to see, legibly" [S1 Q3].

**What counts as a clear statement.** The CAA return-term guideline [S2] calls three items the 「返品特約における重要事項」 (the key items of a return term): whether returns are accepted, the conditions, and who pays return costs. These must be shown more prominently than the other details. Examples it gives include placing them near the price, using the same font size as the price, at least 12pt on a PC at default settings, and colour or bold text. They must not be buried in a long terms document. The guideline marks as acceptable a common "user guide" page reached by a link from every page, provided each product listing and the final confirmation screen still carry a short marker such as 「返品不可」 ("no returns") or 「到着後○日以内に限り返品可」 ("returns accepted within ○ days of arrival") [S2 Ⅱ-2(2), (3)].

## 2. Art. 15-3 (the 8-day statutory return right): does it reach a license key or subscription?

**The statute** [S6 Art. 15-3]:
> 通信販売をする場合の**商品又は特定権利**の販売条件について広告をした販売業者が…その売買契約に係る商品の引渡し又は特定権利の移転を受けた日から起算して八日を経過するまでの間は、その売買契約の申込みの撤回又はその売買契約の解除…を行うことができる。ただし、当該販売業者が申込みの撤回等についての特約を当該広告に表示していた場合（…電子消費者契約に該当する場合…にあつては、当該広告に表示し、かつ…主務省令で定める方法により表示していた場合）には、この限りでない。

Translation: "Where a seller advertised **goods or designated rights** by mail order, the buyer may withdraw or cancel within 8 days of delivery or transfer. This does not apply if the seller displayed a return term in the ad, and, for an online consumer contract, also displayed it by the method set in the enforcement rules." Art. 44 of the enforcement rules sets that method: display on the screen where the buyer places the order [S7 Art. 44].

**The CAA circular excludes services** [S4, 第3節 11(1)]:
> 同条は返品に関する規定であることから、返品が観念できない役務の通信販売については対象とはならない。

Translation: "Because this article concerns returns, it does not cover mail-order **services**, for which a return cannot be conceived."

**Which category the product falls into.**
- **商品 (goods):** the CAA treats 物品 (articles) as tangible movables (「「物品」とは有体物たる動産を指す」) [S4, in the 訪問購入 section]. A license key and app data are not tangible.
- **役務 (service):** 「労務又は便益の提供」, "provision of labour or benefit" [S4 §(12)]. The enforcement rules describe 「プログラムを電子計算機に備えられたファイルに記録し、若しくは記録させる**役務**」, "the **service** of recording a program onto a file on a computer" [S7 Art. 23(6)]. CAA Q&A A1 says a paid information-delivery service is a 役務 and is regulated [S1 Q1]. **Most likely classification: a service (役務), so the 8-day right does not apply.**
- **特定権利 (designated right):** the cabinet order lists only three rights. These are rights to use leisure or sports facilities, rights to view performances or exhibitions, and 「語学の教授を受ける権利」, the "right to receive language instruction" [S9 別表第一]. The CAA's example for that third right is 英会話サロン利用権, a membership at an English-conversation salon [S5]. *Uncertain:* whether a license to a self-study Japanese app counts as a "right to receive language instruction". The example suggests instruction delivered by a person. I found no official statement either way. The risk is limited for two reasons. Even if Art. 15-3 applied, a clearly displayed return term overrides it. And the separate long-term service rules for language schools (特定継続的役務提供) apply only above ¥50,000 and two months [S12], well above $60 or $120.

**The display duty applies to services anyway.** Art. 11(5) covers 「商品若しくは特定権利の売買契約**又は役務提供契約**の申込みの撤回又は解除に関する事項」 (withdrawal and cancellation of a sale **or a service contract**) [S6 Art. 11]. Art. 24(3) of the enforcement rules requires that item to be shown legibly in a place easy to see [S7]. The circular explains what to show for services [S4 §(ﾄ)]:
> 役務提供契約の場合は、１回の役務提供を行う契約であれば申込みの撤回の可否やその方法等を、複数回又は一定期間の役務提供を行う契約であれば契約途中の解約に係る方法等を分かりやすく表示しなければならない。

Translation: "For a one-off service contract, show **whether the order can be withdrawn and how**. For a contract that runs over multiple sessions or a period, show clearly **how to cancel part-way through**." For subscriptions it adds any notice deadline for cancelling and any penalty or other disadvantage on cancellation.

**What this means in practice:** whether the product counts as goods, a designated right or a service, the 特商法 page must state plainly whether refunds or cancellation are accepted. For the Yearly plan it must also state how to cancel and what cancelling does.

## 3. Art. 12-6: the final confirmation screen

**The statute** [S6 Art. 12-6(1)]: when a seller or service provider takes an order through a screen procedure set by it **「若しくはそれらの委託を受けた者」 (or by a party it has entrusted)**, the screen must display:
1. 「分量」: the quantity of goods or services (for a service, its period or number of uses);
2. the Art. 11(1)–(5) items: price, payment timing and method, delivery or provision timing, any application deadline, and **withdrawal or cancellation matters, including any return term**.

Art. 12-6(2) bans displays that mislead the buyer about whether clicking places a paid order, or about any of the items above. If a buyer orders because of a missing or false item, they can rescind the order under Art. 15-4 [S6].

**From the CAA guideline 「通信販売の申込み段階における表示についてのガイドライン」** (guideline on displays at the order stage) [S3]:
- **Which screen is the final one:** the screen where clicking the order button completes the order. Footnote 3: *「契約の申込内容の確認画面の後に、クレジットカード情報等の決済に必要な情報の入力等の手続のみ別の画面に遷移して行い…決済事業者による承認が完了した段階で契約の申込みが完了するような仕様の場合には、当該遷移をする前の、契約の申込内容の確認画面が最終確認画面に当たる。」* Translation: "If, after the order confirmation screen, only the payment-details entry happens on a separate screen, and the order completes when the payment provider approves it, then the confirmation screen **before** that transition is the final confirmation screen."
- **Ad pages do not count:** meeting Art. 11 in the ad does **not** meet Art. 12-6. The final screen may link to the 特商法 page instead of repeating everything, but only if the link is clearly shown and the linked page displays the item clearly.
- **Subscriptions** [S3 Ⅰ-2(2)①②]:
  - The period of service must be shown. For an open-ended subscription, that fact must be shown clearly; 「自動更新のある契約である場合には、その旨も加えて表示する必要がある」, "for an auto-renewing contract, that fact must also be shown."
  - Each payment and the total must be shown clearly. For open-ended plans, an indicative yearly amount, clearly marked as indicative, is "desirable" (望ましい).
  - If a free or discounted period later switches to the full price, the date of the switch and the amount must be shown in advance.
- **Cancellation** [S3 Ⅰ-2(2)⑥]: show the conditions, method and effect of withdrawal or cancellation, any notice deadline and any penalty. If cancellation is limited to particular channels or hours, or anything unexpected, that limit must be on the final screen itself, not only behind a link. The guideline also warns that displaying a limit does not make it valid under civil law, because 消費者契約法 may void it.
- **The return term on the final screen** [S2 Ⅱ-2(3)]: next to the product name and price, show a short marker (for example 「返品不可」) clearly, and link to the full rules.

**Whose duty it is when an MoR runs checkout.**
- The duty falls on the 販売業者 (seller) or 役務提供事業者 (service provider), and the statute says expressly that it applies even when the screen is run by an entrusted party [S6 Art. 12-6]. *Uncertain:* who the 特商法 "seller or service provider" is when Creem is the legal seller and the developer provides the ongoing service. Creem sells to the consumer. The developer writes the ad, sets the terms and provides the service. The CAA's general guidance says several parties can each be 販売業者等 where they together form one sale [S4 §(12)], but that passage is about door-to-door schemes. I found no CAA statement on merchants of record.
- **How it is usually met** (an inference from Footnote 3, not official confirmation for MoR set-ups): (a) the developer's own site shows an order-summary page before sending the buyer to Creem, with plan, price, renewal terms, the no-refund rule and how to cancel, and a button labelled as the order. Or (b) the developer configures Creem's hosted checkout to show the same items, for example in the product description or terms text. Option (a) relies on Footnote 3. It works only if Creem's page is just for payment entry, which is debatable because Creem's page has its own "Pay" button. Doing both is the safer reading.
- **Territorial scope:** Art. 26(1)(ii) excludes 「本邦外に在る者に対する…役務の提供」 (supply to persons outside Japan). 特商法 therefore protects buyers located in Japan; foreign sellers selling into Japan are also covered [S6 Art. 26; S5 Q1].

## 4. Subscriptions (auto-renewal): what to display

- **In the ad** [S7 Art. 23(7)]: where 「二回以上継続して締結する必要があるとき」 (the contract must be concluded two or more times), show 「その旨及び金額、契約期間その他の販売条件」, "that fact and the amount, contract period and other terms." The CAA reads this as covering auto-renewing contracts. For open-ended renewals it recommends an indicative total and a clear statement that the contract continues until the buyer cancels [S1 Q21].
- **On the final screen:** auto-renewal, the price per period, an indicative total, when payment is taken, and how to cancel with any deadline [S3].
- **Cancellation method:** if cancellation is accepted by email or another channel, that channel must actually work. A phone number that never answers is treated as a false display [S3; S4 §(ﾄ)]. Art. 13-2 bans false statements made to obstruct a cancellation [S6].
- **Software:** Art. 23(6) requires the ad to state the 「必要な電子計算機の仕様及び性能その他の必要な条件」 (the required computer specifications and conditions), such as supported browsers and devices [S7].

## 5. 消費者契約法 (Consumer Contract Act): limits on a no-refund term

Text from e-Gov [S8]:
- **Art. 8(1)(i):** void is 「事業者の債務不履行により消費者に生じた損害を賠償する責任の全部を免除し…する条項」, "a clause that fully excludes the business's liability for damage caused by its non-performance." Item (ii) also voids partial exclusions for wilful misconduct or gross negligence. Art. 8(3) voids partial exclusions that do not make clear they cover only ordinary negligence.
- **Art. 8-2:** void is 「事業者の債務不履行により生じた消費者の解除権を放棄させ…る消費者契約の条項」, "a clause making the consumer give up the right to cancel that arises from the business's non-performance." **This is the direct limit on "no refunds": if the key never arrives or the paid content does not work, the buyer's right to cancel, and get the money back, cannot be contracted away.**
- **Art. 9(1)(i):** a cancellation penalty or liquidated-damages clause is void to the extent it exceeds the 「平均的な損害」 (average loss) the business suffers from such cancellations. *Uncertain:* whether a "no pro-rata refund on mid-term cancellation" rule for a prepaid yearly plan would be treated as such a clause. It turns on whether the buyer has any mid-term cancellation right in the first place. I found no official guidance for app subscriptions.
- **Art. 10:** void is a clause that restricts consumer rights beyond the default rules and harms the consumer one-sidedly, against good faith. This is a general backstop.
- **Applicability:** 消費者契約法 governs consumer contracts under Japanese law. For cross-border sales, the CAA notes that the buyer's habitual-residence law can take priority (通則法 Art. 11) [S5 Q8]. Because Creem is the contracting seller, which law governs the buyer contract depends on Creem's terms. *Not verified.*

**Carve-out wording that follows the CAA model (a draft for professional review):**
> 本サービスはデジタルコンテンツ（ライセンスキー）であるため、ライセンスキー発行後のお客様のご都合による返品・返金・キャンセルには応じません。ただし、ライセンスキーが届かない、購入した機能が利用できない等、当方の責めに帰すべき事由がある場合その他法令に基づき返金が必要な場合は、この限りではありません。

Translation: "Because this is digital content (a license key), we do not accept returns, refunds or cancellations for the customer's own reasons once the license key has been issued. This does not apply where we are at fault, for example the key does not arrive or the purchased features cannot be used, or where the law otherwise requires a refund."

This follows the CAA's model 「商品に欠陥がある場合を除き、返品には応じません」 [S1 Q14] and keeps clear of Art. 8 and Art. 8-2.

## 6. EU and UK: the 14-day withdrawal right for digital content

- **EU** (Consumer Rights Directive 2011/83/EU, consolidated text 28.05.2022) [S10]:
  - **Period:** for 「digital content which is not supplied on a tangible medium」 the 14 days run from **the conclusion of the contract** (Art. 9(2)(c)).
  - **Exception:** Art. 16(m) removes the right once performance has begun, if (i) "the consumer has provided prior express consent to begin the performance during the right of withdrawal period", (ii) "the consumer has provided acknowledgement that he thereby loses his right of withdrawal", and (iii) the trader has sent confirmation under Art. 7(2) or Art. 8(7).
  - **Confirmation:** Art. 8(7) requires a confirmation on a durable medium (for example the receipt email) that includes the consent and acknowledgement.
  - **If a step is missing:** under Art. 14(4)(b) the consumer can withdraw and **bears no cost** for content already supplied.
- **UK** (Consumer Contracts Regulations 2013, reg. 37) [S11]: the same rule. The trader "must not begin supply… before the end of the cancellation period… unless (a) the consumer has given express consent, and (b) the consumer has acknowledged that the right to cancel… will be lost". The right ends once supply begins after both.
- **So:** "no refunds once the key is delivered" can work for EU and UK buyers **only if** Creem's checkout collects an express consent box and an acknowledgement *before* payment, and the receipt confirms both. *Not verified:* whether Creem's checkout does this. Check the live checkout and Creem's terms.
- *Uncertain:* if the Yearly plan were treated as a "digital service" (as defined in Directive 2019/770) rather than "digital content", Art. 16(m) would not apply. The exception for services, Art. 16(a), applies only after full performance. A buyer who withdraws within 14 days after asking for immediate start would then owe a proportionate amount (Art. 14(3)). An offline PWA that unlocks lesson data looks closer to "digital content", but I found no ruling on this.
- **Creem's own practice:** Creem says sellers set refund policies, but it "reserves the right to issue refunds within 60 days of purchase at our discretion" [S13]. The published policy should not promise buyers anything that contradicts how Creem actually operates.

## 7. Practical check of the three candidate policies under Japanese display rules

All three are permissible types of rule. None of them is valid unless written out plainly on the 特商法 page and summarised on the final screen.

| Policy | Satisfies the display rules if written clearly? | Wording the law needs |
|---|---|---|
| (a) Full refund on request within 14 days of purchase and of each renewal; buyer pays nothing | Yes | Refunds accepted; deadline "14 days from the purchase date or renewal date"; who pays: "no cost to the customer"; how to request (email address); refund method and timing; for Yearly, how to cancel and that cancelling stops the next renewal |
| (b) Same with 30 days | Yes | Same as (a) with 30 days |
| (c) **No refunds once the key is delivered, except where the law requires one** (the chosen policy) | Yes. Q14 expressly allows a clear "no returns" rule [S1] | See the list below |

Items for policy (c):
1. A heading such as 「返品・返金・キャンセルについて」 (returns, refunds and cancellation), kept separate from other terms [S2].
2. **Whether refunds are accepted:** 「ライセンスキー発行後は、お客様都合による返金不可」 ("no refunds for the customer's own reasons after the key is issued"). The trigger point, key issuance, acts as the time element.
3. **The legal carve-out** (see §5) and **how to ask**: contact email, and the response time if there is one.
4. **Who pays costs:** nothing is shipped, so a line such as 「返品に伴う費用は発生しません」 ("no return costs arise") answers the CAA's "who pays shipping" item. That item is mainly about physical goods, so including it is a precaution.
5. **Yearly plan:** that it auto-renews; the price per year; when renewals are charged; that cancellation is possible at any time, and how (for example a cancellation link in the Creem receipt, or by email); that **cancelling stops the next renewal**, access continues to the end of the paid period, and there is no pro-rata refund; and any deadline before the renewal date.
6. **Lifetime plan:** a one-time payment with no renewal. The meaning of "lifetime" (lifetime of the product or service) is worth stating to avoid an Art. 12-6(2) misleading-display issue. This is my inference, not a CAA statement.
7. **On the final screen:** plan, price, the auto-renewal statement and annual amount, payment timing, "available immediately after payment", 「返品不可（ライセンスキー発行後）」 ("no returns after the key is issued") shown near the price, the cancellation method, and a clear link to the full rules [S3, S2].
8. Required computer environment (Art. 23(6)) [S7].

---

## Points still uncertain

- No official source classifies a license key or app subscription specifically. The view that it is a 役務 (service) is an inference from Rule 23(6) and the CAA circular.
- Whether 「語学の教授を受ける権利」 (the language-instruction right) could cover a self-study app. Most likely no; untested.
- Who counts as the 特商法 seller or service provider (and so who must be named on the 特商法 page) when an MoR is the legal seller. No CAA guidance found.
- Whether Creem's checkout collects EU/UK consent and acknowledgement, and which law governs Creem's consumer contracts.
- How Art. 9 of 消費者契約法 would treat a "no pro-rata refund" rule for a prepaid yearly plan.
- METI's 「電子商取引及び情報財取引等に関する準則」 (interpretive guidelines on e-commerce and information-goods transactions) may address digital content under 特商法. The METI site returned 403/404 to my requests, so it was **not** checked.

## Sources (all read 2026-12-09)

- [S1] 消費者庁 特定商取引法ガイド「通信販売広告Q＆A」 (Q1, Q3, Q12–Q14, Q21): https://www.no-trouble.caa.go.jp/qa/advertising.html
- [S2] 消費者庁「通信販売における返品特約の表示についてのガイドライン」(別添7): https://www.no-trouble.caa.go.jp/pdf/20230421la02_07.pdf
- [S3] 消費者庁「通信販売の申込み段階における表示についてのガイドライン」(別添9): https://www.no-trouble.caa.go.jp/pdf/20241119la02_09.pdf
- [S4] 消費者庁「特定商取引に関する法律等の施行について」(enforcement circular): https://www.no-trouble.caa.go.jp/pdf/20241119la02_00.pdf
- [S5] 消費者庁「海外からのインターネット通信販売Q＆A」(Q1, Q8) https://www.no-trouble.caa.go.jp/qa/foreign.html and 「法第２条第４項第１号の政令で定める権利の具体例」(別添2) https://www.no-trouble.caa.go.jp/pdf/20230421la02_02.pdf
- [S6] e-Gov 法令検索「特定商取引に関する法律」(Arts. 2, 11, 12-6, 13-2, 15-3, 15-4, 26): https://laws.e-gov.go.jp/law/351AC0000000057
- [S7] e-Gov 法令検索「特定商取引に関する法律施行規則」(Arts. 23, 24, 25, 44): https://laws.e-gov.go.jp/law/351M50000400089
- [S8] e-Gov 法令検索「消費者契約法」(Arts. 8, 8-2, 9, 10): https://laws.e-gov.go.jp/law/412AC0000000061
- [S9] e-Gov 法令検索「特定商取引に関する法律施行令」別表第一: https://laws.e-gov.go.jp/law/351CO0000000295
- [S10] EUR-Lex, Directive 2011/83/EU consolidated text 28.05.2022 (Arts. 2, 8(7), 9, 14, 16): https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02011L0083-20220528
- [S11] legislation.gov.uk, The Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, reg. 37: https://www.legislation.gov.uk/uksi/2013/3134/regulation/37
- [S12] 消費者庁「特定継続的役務提供Q＆A」 https://www.no-trouble.caa.go.jp/qa/continuousservices.html and 「特定継続的役務提供」 https://www.no-trouble.caa.go.jp/what/continuousservices/
- [S13] Creem docs, "Refunds and Chargebacks": https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks
