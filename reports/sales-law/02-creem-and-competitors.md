# 02 — Creem refund rules (and what is left of the competitor / risk research)

Read on 2026-12-09. All quotes are copied from the pages listed under Sources, read that day. "Not found" means I looked and could not confirm it. This is research, not legal advice.

**Scope note.** The coordinator changed the scope partway through: the owner has decided on **no refunds**. The competitor table (Part 2) and the refund/chargeback-rate research (Part 3) were dropped before I started them, so this file has no competitor or industry data. Part 1 covers Creem in full.

Documents used:
- **Merchant Terms of Service**, "Effective from: 05.08.2026 (V2.0)": https://www.creem.io/terms. Version 1.0 was in force from 11.11.2025 to 05.08.2026: https://www.creem.io/terms/v1
- **Buyer Terms of Service**, "Effective from: 16.11.2026": https://www.creem.io/buyer-terms
- **Creem docs**: https://docs.creem.io (pages linked below)

---

## Part 1 — Creem

### 1. Is a no-refund policy allowed under the Merchant Terms?

**Yes, in the sense that nothing forbids one.** The terms give refund eligibility to the merchant. I searched the whole v2.0 text and found **no minimum refund policy, no required refund window and no cap on refund or dispute rates**.

- **§11.1**: "All refunds and chargebacks related to transactions processed through the Service are handled exclusively by Creem. The Merchant shall not process or accept any refunds or returns independently for such transactions outside the Service."
- **§11.2**: "The Merchant is responsible for determining refund eligibility for Products and must request any refund via the functionality provided in the Merchant Account. Creem will process such requests in accordance with the Service procedures and applicable laws."
- **§17.2**: "While Creem may facilitate the technical processing of refunds or chargebacks as part of payment handling, the Merchant remains solely responsible for determining refund eligibility, handling return requests and resolving disputes with Buyers."
- **§3.4.7–3.4.8** (merchant duties): "managing all customer service, refund requests, and post-sale support requested by the Buyer;" and "fulfilling any consumer rights or remedies enforced by the Buyer;". So a no-refund policy does not remove statutory consumer rights.
- **§3.8**: the merchant must give buyers "the Product specific terms and conditions … in addition to an up-to-date version of Creem's Buyer Terms … in a clear and comprehensible manner before completing a transaction". It also says: "if there is any discrepancy between the Product specific terms, on the one hand, and these Merchant Terms or the Buyer Terms, on the other, these Merchant Terms and the Buyer Terms shall prevail." So a no-refund rule loses wherever it conflicts with the Buyer Terms (see section 3 below).
- The docs say the same. "Creem empowers sellers with the flexibility to establish their own refund policies while maintaining the right to process refunds within 60 days to prevent chargebacks." They also say: "Even if you maintain a 'no refunds' policy, please note that customers retain the ability to initiate chargebacks against their purchases at any time." ([Refunds and Chargebacks](https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks))
- Refund- or dispute-rate limits: **not found** as a number in the terms or docs. The only related lines are these two:
  - "Creem may take action, including account suspension, if a store experiences an excessive number of chargebacks." ([Refunds and Chargebacks](https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks))
  - Restricted product categories need "previous payment processor details, chargeback/refund rate" before approval. ([Account reviews](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews))

### 2. What Creem can still do on its own, whatever the seller's policy says

| Power | Where | Exact wording |
|---|---|---|
| Refund without the merchant's instruction | Merchant Terms **§11.3** | "Notwithstanding the above, Creem may, at its sole discretion, issue a refund without prior instruction from the Merchant where: **11.3.1** required by law or applicable consumer protection regulations; **11.3.2** mandated by card schemes, payment providers, or regulatory authorities; **11.3.3** due to technical errors, duplicate payments or manifest mistakes, **11.3.4** there are suspected fraudulent payments or purchase disputes." |
| The merchant pays for those refunds | **§11.4** | "The Merchant shall reimburse Creem for any refunded amounts issued in accordance with Section 11.3, unless the refund is caused solely by Creem's gross negligence or intentional non-performance." |
| Refund within 60 days to prevent chargebacks | Docs, [Refunds and Chargebacks](https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks) | "to protect against chargebacks, Creem reserves the right to issue refunds within 60 days of purchase at our discretion." |
| Refund if support doesn't reply within 3 business days | Docs, [Account reviews → Customer experience and support](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews) | "Respond to customer requests within 3 business days. If you do not respond within that timeframe, Creem may issue a refund on your behalf." **Not found in the Merchant Terms** (v2.0 or v1.0). It is a docs requirement, not a numbered clause. §3.4.5 does require the merchant to comply with "requirements, requests and expectations of Creem, which have been published on the Website". |
| Buyer escalation route (7 days) | Docs, [For customers: Why Creem charged me](https://docs.creem.io/for-customers/why-creem-charged-me) | "Refund policies are set by each merchant individually. … If the Merchant is unresponsive for more than 7 days, contact Creem support - we will take care of the issue for you". Buyer Terms **§9.2**: if "a long-standing issue persists", the buyer "may contact Creem … who takes appropriate steps within its discretion". |
| Chargebacks: refund and recover from the merchant | **§11.5–11.7**, **§10.6**, docs | §11.6: "The Merchant bears full financial responsibility for chargebacks … including the original transaction amount, any associated fees, penalties, and costs, unless the chargeback is solely attributable to an error by Creem." §11.7: "Creem may deduct any amounts related to refunds or chargebacks from the Merchant's Payouts or invoice the Merchant accordingly." The docs add: "When a chargeback occurs, we typically process a full refund on your behalf, deducting the refunded amount." |
| Hold payouts as a reserve | **§10.5.5** | Creem may withhold or delay payouts to "ensure sufficient reserve for potential chargebacks or refunds". |
| EU/UK statutory withdrawal | Buyer Terms **§8.3–8.4** | For products not covered by the §8.2 waiver, "Creem refunds the Consumer all amounts received … no later than within 14 days of receiving the application for withdrawal." |
| Contest chargebacks against the Buyer Terms | Buyer Terms **§9.4** | "Chargebacks must not be initiated by the Buyer without first contacting Creem to resolve the issue. Creem reserves the right to dispute any chargeback requests that do not comply with these Buyer Terms." |

### 3. EU/UK 14-day withdrawal right: does Creem collect the waiver?

**In the Buyer Terms: yes.** **In the live checkout UI: the consent text exists in the checkout code, but I could not see it on screen. Partly confirmed.**

- Buyer Terms **§8.1**: "This Section 8 applies only if you are a Consumer residing in a member state of the European Union, European Free Trade Association, or the United Kingdom."
- Buyer Terms **§8.2**: "The Consumer gives a prior express consent for the commencement of the delivery of a Product that is digital content which is not delivered on a physical medium before the end of the 14 days withdrawal period. The Consumer expressly agrees that the right of withdrawal does not apply for such Product, and the Consumer acknowledges that they are aware of the loss of their right of withdrawal."
- Buyer Terms **§8.3**: "For other Products that are not specified in Section 8.2, the Consumer may have the statutory right to withdraw from the purchase within 14 days."
- Buyer Terms **§8.6**: "By completing the purchase of the Product, the Consumer acknowledges and agrees that they have read, understood, and accepted any limitations or loss of the right of withdrawal that applies to the Product they are purchasing."
- **The checkout page itself.** I loaded Creem's demo checkout from the docs (https://www.creem.io/payment/prod_3pcofZ4pTXtuvdDb1j2MMp, which redirects to a `/checkout/…` session) in headless Chrome on 2026-12-09.
  - The page code includes these interface strings:
    - `"withdrawalConsent":"I agree to immediate delivery of the digital content and accept that my 14-day right to cancel ends once it starts."`
    - `"withdrawalConsentRequired":"Please tick this box to continue."`
  - This suggests a **required consent checkbox** exists.
  - With Germany chosen as billing country, the first screen showed only:
    - email, full name, billing address
    - "I'm purchasing as a business"
    - Subtotal / VAT (19%) / Total
    - "Continue to payment"
    - footer: "Merchant of Record services by Creem · Terms · Privacy"
  - The demo would not move on to the payment step, so I **could not see when the checkbox appears**: which countries, which product types, or whether it appears for subscriptions.
  - **Not found** in docs.creem.io: I downloaded all 220 sitemap pages and none mentions the withdrawal right, the waiver or the consent checkbox.
  - Before relying on the waiver, open a test-mode checkout with an EU address and screenshot the payment step. Or ask Creem support.
- **Caveats on the waiver:**
  - §8.2 covers "digital content". Whether a web-app subscription counts as digital content or a digital *service* (where the rules differ) is a legal question I did not research.
  - The consent text is Creem's own. The seller does not set it.

### 4. Showing a no-refund rule on Creem's checkout

Checked in the docs and on the demo checkout.

1. **Product description**: confirmed visible on checkout.
   - Set it with the dashboard product's "description" field, or the API `description` field. "Description of the product. Required when creating a product." ([Create product API](https://docs.creem.io/api-reference/endpoint/create-product))
   - The demo checkout shows the full description in the left column above the price. It supports formatting such as bold text and emoji.
   - This is the simplest place for a line like "All sales are final. No refunds, except where the law requires."
2. **Custom fields → checkbox with a markdown link**: the best fit for a "terms / no refunds" acknowledgement.
   - Dashboard path: Products → create product → enable "Custom Fields" → choose field type → set name and label ([Checkout Custom Fields](https://docs.creem.io/features/checkout/checkout-custom-fields)).
   - API: `custom_fields` on create-checkout ("Up to 3 fields are supported") or on create-product.
     - Each field has `type` (`text` | `checkbox`), `key`, `label` ("displayed to the customer, up to 50 characters") and `optional` ("Defaults to `false`", so the field is required by default).
     - A checkbox also takes `checkbox.label`: "The markdown text to display for the checkbox." The docs' own example is "I agree to the [terms and conditions](https://example.com/terms)" ([Create checkout API](https://docs.creem.io/api-reference/endpoint/create-checkout)).
   - Answers come back in the `checkout.completed` webhook and in the dashboard. That gives a record of the acknowledgement.
3. **Link to seller terms**: no dedicated "seller terms URL" setting was found.
   - The checkout footer "Terms" link goes to **Creem's Buyer Terms** (`https://www.creem.io/buyer-terms`), not the seller's.
   - To link your own terms, use the markdown checkbox (item 2) or a link in the product description.
4. **Branding**: no text options. Settings → Branding offers logo, light/dark theme, accent colour, hover colour and text colour only ([Checkout Customization](https://docs.creem.io/features/checkout/checkout-customization)).
5. **A free-text note or message on the final (payment) screen**: **not found.**
   - No setting for a checkout note or footer text appears in the docs or the create-checkout/product API.
   - After payment the buyer is sent to `success_url` / `default_success_url`. That is your own page, so it can repeat the policy and show the licence key ([Checkout API](https://docs.creem.io/features/checkout/checkout-api)).
6. **Customer portal**: under "What customers can't do" the docs list "Get a refund. Refunds are your decision, so the portal tells them to contact you." ([Customer portal](https://docs.creem.io/features/customer-portal))
7. **Required by Creem in any case:**
   - §3.7: tell buyers that Creem is merchant of record.
   - §3.8: give buyers your product terms plus the current Buyer Terms before purchase.
   - The account review requires "Privacy Policy & Terms of Service … present and accessible on your website", and a visible support email that is branded, not generic ([Account reviews](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews)).

### 5. Fees on refunds and cost of disputes

- **Creem does not return its fee on a refund.** "Creem does not charge any fees for processing refunds. However, the original transaction processing fees remain charged against your merchant balance in case of a refund, as these are transaction processing costs that Creem itself pays to our providers and partners." ([Refunds and Chargebacks](https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks))
  - Example: a $36 beta yearly plan costs about $1.80 in fees (3.9% + $0.40), and that is lost on a refund.
- **The fee itself.** The pricing page says "You pay 3.9% + $0.40 per successful transaction. No setup fees, no monthly fees." ([Pricing](https://www.creem.io/pricing))
  - Merchant Terms **§7.1** describes only a percentage plus a fixed fee "as specified in the applicable pricing schedule". It uses placeholders ("X%", "€Y") rather than the actual rate.
- **Dispute fee: 25 USD/EUR per chargeback, including early-caught ones.** "A fee of 25 USD/EUR is charged for each chargeback, ***including early caught chargebacks*** (a fraud or dispute alert from the cardholder's bank that Creem resolves with a refund before it becomes a chargeback)." ([Refunds and Chargebacks](https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks))
  - The terms allow deducting "dispute fees" from payouts (§10.6) and make the merchant liable for "any associated fees, penalties, and costs" (§11.6).
  - So a lost $36 sale that ends in a dispute costs about $36 + ~$1.80 fee + $25 = **~$62.80**.

### 6. How refunds are issued and what they do to a subscription

- **Dashboard.** Transactions or Subscriptions → transaction details → **Refund** → "Choose full or partial refund amount" → confirm ([Refunds and Cancellations](https://docs.creem.io/features/subscriptions/refunds-and-cancellations)). One-time payments can also be "Partially Refunded" ([One-time payments](https://docs.creem.io/features/one-time-payment)).
- **API.** `POST /v1/refunds` with `transaction_id` only. It issues "a full refund for a payment … The full remaining refundable amount is resolved automatically." **No partial refunds through the API**: no amount field in the documented schema ([Refund a payment](https://docs.creem.io/api-reference/endpoint/refund-payment)).
- **Effects.** The customer gets an email and a `refund.created` webhook fires. Funds arrive in about 5–10 business days. The refund comes out of the next payout ([Refunds and Chargebacks](https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks)).
- **Effect on the subscription: not found.** The docs do not say that a refund cancels the subscription.
  - Cancellation is a separate action: "Cancel Immediately" or "Cancel at Period End", via `POST /v1/subscriptions/{id}/cancel` or the portal.
  - Treat refund and cancel (and licence-key deactivation) as **separate steps**.
- **Creem requirement.** "Users must be able to cancel subscriptions directly from your product", via the Cancel Subscription API or the Creem Customer Portal ([Account reviews](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews)).

---

## Part 2 — Competitors

**Dropped on coordinator instruction** (owner chose no refunds). No competitor policies were collected, so there is nothing to report and no table.

## Part 3 — Refund and chargeback rates

**Dropped on coordinator instruction.** No sources were collected.

---

## Sources (all read 2026-12-09)

1. Creem, *Merchant Terms of Service* V2.0, effective 05.08.2026: https://www.creem.io/terms
2. Creem, *Merchant Terms of Service* V1.0, previous version (checked for a 3-day refund clause; none found): https://www.creem.io/terms/v1
3. Creem, *Buyer Terms of Service*, effective 16.11.2026: https://www.creem.io/buyer-terms
4. Creem, *Pricing*: https://www.creem.io/pricing
5. Creem Docs, *Refunds and Chargebacks*: https://docs.creem.io/merchant-of-record/finance/refunds-and-chargebacks
6. Creem Docs, *Account reviews* (support and 3-business-day rule): https://docs.creem.io/merchant-of-record/account-reviews/account-reviews
7. Creem Docs, *For customers: Why Creem charged me*: https://docs.creem.io/for-customers/why-creem-charged-me
8. Creem Docs, *Customer portal*: https://docs.creem.io/features/customer-portal
9. Creem Docs, *Refunds and Cancellations* (subscriptions): https://docs.creem.io/features/subscriptions/refunds-and-cancellations
10. Creem Docs, *Refund a payment* (API): https://docs.creem.io/api-reference/endpoint/refund-payment
11. Creem Docs, *One-time payments*: https://docs.creem.io/features/one-time-payment
12. Creem Docs, *Checkout Custom Fields*: https://docs.creem.io/features/checkout/checkout-custom-fields
13. Creem Docs, *Create checkout* (API, custom_fields schema): https://docs.creem.io/api-reference/endpoint/create-checkout
14. Creem Docs, *Create product* (API): https://docs.creem.io/api-reference/endpoint/create-product
15. Creem Docs, *Checkout Customization* (branding): https://docs.creem.io/features/checkout/checkout-customization
16. Creem Docs, *Checkout API* (success_url): https://docs.creem.io/features/checkout/checkout-api
17. Creem Docs, *What is a Merchant of Record*: https://docs.creem.io/merchant-of-record/what-is
18. Creem Docs, full index and sitemap (searched all 220 pages for withdrawal or consent text): https://docs.creem.io/llms.txt, https://docs.creem.io/sitemap.xml
19. Creem demo checkout (docs example product), rendered in headless Chrome: https://www.creem.io/payment/prod_3pcofZ4pTXtuvdDb1j2MMp
