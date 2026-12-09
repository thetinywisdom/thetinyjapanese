# 06 — Creem and our own user accounts

Read on 2026-12-09. Every page below was read that day. Quotes are copied exactly; field names are in `code`. "Not found" means I looked in the docs and terms and they say nothing about it. Where I add my own reading, it is marked **(my reading)**. This is research, not legal advice.

Documents used:
- Creem docs index: https://docs.creem.io/llms.txt, plus the full sitemap https://docs.creem.io/sitemap.xml (the index does not list the API reference pages or the license-key page; the sitemap does).
- **Merchant Terms of Service**, "Effective from: 05.08.2026 (V2.0)": https://www.creem.io/terms
- **Buyer Terms of Service**, "Effective from: 16.11.2026": https://www.creem.io/buyer-terms
- **Data Processing Agreement**, "Effective from: 05.08.2026 (V2.0)": https://www.creem.io/dpa
- **Data Sharing Agreement**, "Effective from: 05.08.2026 (V2.0)": https://www.creem.io/dsa
- **Privacy Notice**, "Effective from: 05.08.2026 (V2.0)": https://www.creem.io/privacy

---

## 1. Customer identity: what Creem gives us, and how to tie it to our user

### 1a. The customer object (`CustomerEntity`)

From [Retrieve a customer, `GET /v1/customers`](https://docs.creem.io/api-reference/endpoint/get-customer) (read 2026-12-09):

| Field | What the docs say |
|---|---|
| `id` | "Unique identifier for the object." (e.g. `cust_1234567890`) |
| `mode` | `test`, `prod` or `sandbox` |
| `object` | object type |
| `email` | "Customer email address." Required. |
| `name` | "Customer name. An empty string when the customer has no name yet … Their next checkout fills it in." Nullable. |
| `metadata` | "Additional metadata associated with the customer." Nullable. |
| `country` | "The ISO 3166-1 alpha-2 country code for the customer." Required, nullable. |
| `external_id` | "Your own id for this customer, when you have set one". Nullable. |
| `created_at`, `updated_at` | dates |

You can look a customer up by `customer_id` **or** `email` (same page).

**`external_id` is the field for our own user id.** It can be set on [`POST /v1/customers`](https://docs.creem.io/api-reference/endpoint/create-customer) and [`PATCH /v1/customers`](https://docs.creem.io/api-reference/endpoint/update-customer) (read 2026-12-09): "Your own id for this customer. Unique per store; usage ingestion resolves `external_customer_id` against it. Trimmed; letters, digits, `_`, `-`, `.` and `:` only; at most 255 characters." On PATCH: "Omit to leave unchanged; send `null` to clear it."

Email is the customer's key in a store. From [Update a customer](https://docs.creem.io/api-reference/endpoint/update-customer): "Must be unique within the store; changing it to an email already used by another customer returns 409. Stored lowercased." The success redirect describes `customer_id` as "The customer ID, based on the email that executed the successful payment." ([Checkout API](https://docs.creem.io/features/checkout/checkout-api), read 2026-12-09)

### 1b. What we can send into a checkout (`POST /v1/checkouts`)

From the `CreateCheckoutRequest` schema in [Create checkout](https://docs.creem.io/api-reference/endpoint/create-checkout) (read 2026-12-09). Only `product_id` is required.

| Field | Exact description |
|---|---|
| `request_id` | "Identify and track each checkout request." (string) |
| `metadata` | "Metadata for the checkout in the form of key-value pairs". The example uses `userId: user_123`. |
| `customer` | "Customer data for checkout session. This will prefill the customer info on the checkout page." |
| `customer.id` | "Unique identifier of the customer. You may specify only one of these parameters: id or email." |
| `customer.email` | "Customer email address. You may only specify one of these parameters: id, email." |
| `customer.name` | "Customer full name. Used to prefill the name field on the checkout page." |
| `success_url`, `discount_code`, `units`, `trial_period_days`, `custom_fields`, … | not identity-related |

- `customer` accepts only `id`, `email` and `name`. **`external_id` cannot be set through checkout.** It has to be set on the Creem customer first with `POST`/`PATCH /v1/customers`.
- The docs say metadata comes back: "Metadata is included in webhook events and can be retrieved later." ([Checkout API → Metadata](https://docs.creem.io/features/checkout/checkout-api))
- Payment links (no API) also accept metadata: "`metadata[key]` … Passes custom metadata key-value pairs to the checkout session. Metadata is included in webhook events" ([Checkout link](https://docs.creem.io/features/checkout/checkout-link), read 2026-12-09). **(my reading)** Anyone can edit a URL, so link metadata should not be trusted as proof of identity. Create checkouts server-side.

### 1c. Can we lock the checkout email to the signed-in user's email?

The docs disagree with each other:
- The guide says it locks: "### Pre-fill Customer Email — Lock the customer email at checkout to ensure users complete payment with the email they registered with on your platform." ([Checkout API](https://docs.creem.io/features/checkout/checkout-api), read 2026-12-09)
- The API reference only says "prefill": "This will prefill the customer info on the checkout page." ([Create checkout](https://docs.creem.io/api-reference/endpoint/create-checkout))
- Whether the buyer can still edit the field on the hosted page: **not found**. Test it in sandbox.

**(my reading)** It does not matter much. If we tie the purchase with `metadata.userId`, `request_id` or `customer.id`, the link holds even if the buyer types a different email.

### 1d. What comes back in webhooks

From [Webhooks](https://docs.creem.io/code/webhooks) (read 2026-12-09). Sample payloads:

| Event | Customer | Our ids |
|---|---|---|
| `checkout.completed` | `object.customer` is the full customer object (`id`, `email`, `name`, `metadata`, `country`, `external_id`); `object.order.customer` is the `cust_…` id | `object.request_id`, `object.metadata`; also `object.subscription.metadata` for subscriptions |
| `subscription.active`, `.paid`, `.canceled`, `.scheduled_cancel`, `.past_due`, `.unpaid`, `.expired`, `.update`, `.trialing`, `.paused` | `object.customer` is the full customer object | `object.metadata` (subscription metadata). The `subscription.paid` sample shows the same values as the checkout `metadata`. The `subscription.active` sample shows no `metadata` field. |
| `refund.created` | `object.customer` is the full customer object; `object.transaction.customer` and `object.order.customer` are ids | `object.checkout.request_id`, `object.checkout.metadata`, `object.subscription.metadata` |

- Is checkout `metadata` copied onto the subscription? No sentence in the docs says so. The samples show it, and the [Subscriptions](https://docs.creem.io/features/subscriptions/introduction) code examples read `subscription.metadata?.userId` in `subscription.*` handlers (read 2026-12-09). **Treat as likely; confirm in sandbox.**
- In `subscription.paid`, "`last_transaction` … Its `customer` field is `null` in this event, so read the customer from the subscription's `customer` object." ([Webhooks](https://docs.creem.io/code/webhooks))
- The `refund.created` sample is a subscription refund. A one-time (Lifetime) refund payload is **not shown** in the docs.
- The success redirect also carries `checkout_id`, `order_id`, `customer_id`, `subscription_id`, `product_id`, `request_id` and a `signature` ("All previous parameters signed by creem using your API-key"). The docs add: "For production applications, we recommend using Webhooks". ([Checkout API](https://docs.creem.io/features/checkout/checkout-api))
- Which event to use for access: "Use only for synchronization, we encourage using `subscription.paid` for activating access." (on `subscription.active`, [Webhooks](https://docs.creem.io/code/webhooks))

**(my reading) Suggested binding.** Create the checkout on our server for the signed-in user and set:
- `metadata.userId` = our user id
- `request_id` = a one-off id we store
- `customer.email` = the account email, or `customer.id` if we already made a Creem customer with `external_id` = our user id

On `checkout.completed` / `subscription.paid`, match on `metadata.userId`, falling back to `request_id`, then store `customer.id` on our user.

---

## 2. Customer portal

From [Customer Portal](https://docs.creem.io/features/customer-portal) (read 2026-12-09).

**How buyers get in on their own:**
- "**From their emails.** Every payment confirmation email has a link that opens the portal with no password. The link works for an hour."
- "**From the sign-in page.** At any time, a customer can enter their email at creem.io/portal/login to get a new sign-in link, or sign in with Google."
- "A customer sees only the purchases made with their own email address."

The help page for buyers calls these "magic link" emails, from `no-reply@creem.io`. ([I can't log in to the Customer Portal](https://docs.creem.io/for-customers/cant-log-in-to-customer-portal), read 2026-12-09)

**Our server can make the link for a signed-in user: yes.** "You can generate a customer portal link for your users programmatically, allowing them to manage their subscriptions directly from your application." ([Customer Portal](https://docs.creem.io/features/customer-portal))
- `POST /v1/customers/billing` with body `{ "customer_id": "cust_…" }` (required). The response is `{ "customer_portal_link": "https://creem.io/my-orders/login/xxxxxxxxxx" }`. ([Generate Customer Links](https://docs.creem.io/api-reference/endpoint/create-customer-billing), read 2026-12-09)
- It needs the `customer_id`, not the email. The docs show looking the id up by email first with `GET /v1/customers?email=`.
- How long a generated link stays valid: **not found** (only the email link's "works for an hour" is stated).
- What buyers can't do in the portal includes: "**Change their email.** They ask you, and you change it for them." and "**Get a refund.** … the portal tells them to contact you."

**Account review requires a way to cancel:** "**Users must be able to cancel subscriptions directly from your product.** You can do this via the Cancel Subscription API or by redirecting users to the Creem Customer Portal." ([Account Reviews](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews), read 2026-12-09). A "Manage billing" button that calls `/v1/customers/billing` meets this.

---

## 3. Creem's license keys (short)

From [License Keys](https://docs.creem.io/features/addons/licenses) and the API reference (read 2026-12-09).

- **Yes, Creem issues and validates keys.** You add a "New license key" delivery item to a product, and can "**Limit activations**" (e.g. 3 devices) and "**Set an expiration**".
- The key is shown on the confirmation page (only when there is no success URL), in the email receipt and in the portal. It is also in `checkout.completed` as `license_keys[]`, with fields `id`, `key`, `status` (`inactive`/`active`/`expired`/`disabled`), `activation`, `activation_limit` (`null` = unlimited), `expires_at`, `instance`. ([Webhooks](https://docs.creem.io/code/webhooks))
- Endpoints:
  - `POST /v1/licenses/activate` (`key`, `instance_name`)
  - `POST /v1/licenses/validate` (`key`, `instance_id`)
  - `POST /v1/licenses/deactivate` (`key`, `instance_id`)
  - Errors include "403 Forbidden: License key has reached activation limit" and "410 Gone: License has been revoked or expired". ([activate](https://docs.creem.io/api-reference/endpoint/activate-license), [validate](https://docs.creem.io/api-reference/endpoint/validate-license), [deactivate](https://docs.creem.io/api-reference/endpoint/deactivate-license))
- **All three need our secret API key** ("Requires API key in headers"; "Don't store API keys in client-side code"). A PWA can't call them directly; it has to go through our server.
- Whether a key is disabled automatically when a subscription is cancelled or refunded: **not found**. The docs list "Subscription cancellation" as a reason for *us* to deactivate.

**(my reading)** We need accounts anyway for sync, so keys add little. An account already identifies the buyer, and the webhook already gives us the purchase. A key could serve as a backup restore code for Lifetime buyers, but it is optional. Don't use keys *instead of* accounts.

---

## 4. Account review: sign-in, demo credentials, reviewer access

From [Account Reviews](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews) and [Re-Review Guide](https://docs.creem.io/merchant-of-record/account-reviews/re-review-guide) (both read 2026-12-09).

- A requirement for **test or demo login credentials for reviewers: not found.** Nothing about user accounts or sign-in either.
- Closest wording:
  - Checklist: "**Product is live** | Your product is ready for production." and "**Product clearly visible** | We must be able to understand what you're selling from your website or landing page."
  - "As part of onboarding and ongoing compliance monitoring, CREEM may perform a limited test purchase to verify the customer experience and product functionality. To make this process frictionless, we may create and apply a one-time 100% discount code. You may see a zero-value test order and limited product usage associated with the review."
  - Re-review: "**Product not live** | Your product must be accessible and functional - not a placeholder or "coming soon" page."
  - Re-review: "**Website inaccessible during review** | Remove any password protection, maintenance mode, or bot wall that blocks the review team." Also: "This is usually caused by maintenance mode, password protection, Cloudflare bot protection, or a regional access block during the review window."
  - Legal pages: "Add a Privacy Policy and Terms of Service to your website. Both must load without authentication."
  - Support: "This email must be accessible on your public website and within the user dashboard."

**(my reading)** Reviewers reach the paid side by buying with a 100% code, so they will need to create an account. Email sign-in must work for any address, with no invite gate. The landing page, pricing, legal pages and free learning must all load without signing in.

---

## 5. Buyer data: what we get, and our role

**Merchant Terms §16** ([terms](https://www.creem.io/terms), read 2026-12-09):
> "16.1 For providing the Service, Creem processes the Merchant's personal data as a controller. More information on how Creem processes personal data is set out in the Privacy Notice available on the Website.
> 16.2 Depending on the specific data processing activities and the roles of the Parties, the Parties shall enter into a data processing agreement and any other data processing arrangements, which are attached as annexes to these Merchant Terms."

**Data Sharing Agreement**: Creem shares buyer data with us, and **we are an independent controller** ([dsa](https://www.creem.io/dsa), read 2026-12-09):
> "1.1 This data sharing agreement (hereinafter "DSA") governs the personal data sharing from Creem to the Merchant both acting as data controllers within the scope of providing the service …"
> "2.1.1 Categories of data subjects: Buyers"
> "2.1.2 Types of personal data: checkout_id …; order_id …; customer_id: the customer ID, based on the email that executed the successful payment; subscription_id …; product_id …; request_id (optional) …; signature …; customer's (Buyer's) name, country and email address; any additional data relating to the Buyer, as specified by the Merchant on the checkout page."
> "3.2 The Merchant shall ensure that the processing of personal data received under this DSA has a specific purpose and a corresponding lawful basis under the Legislation."
> "3.3 Each Party shall ensure that sufficient information regarding the processing of personal data is provided to data subjects in the privacy notice …"
> "7.1 Each Party shall be responsible for enabling data subjects to exercise their rights under the GDPR in respect of the personal data processed by that Party."
> "8.1 … notify the other Party without undue delay, but not later than within 24 hours …" (breaches)

**Data Processing Agreement**: Creem acts as **our processor** only for a narrow set of data ([dpa](https://www.creem.io/dpa), read 2026-12-09):
> "1.1 This data processing agreement … governs the personal data processing conducted by Creem as a data processor … on behalf of the Merchant acting as a data controller …"
> Annex 1, 3.1: "Merchant's sub-account users: name, email address, login information and other properties received from third-party authentication providers."
> Annex 1, 3.2: "For the purpose of generating AI-based statistics, the following personal data of Buyers … shall be processed: name, email address, and IP address."

**Buyer Terms §14.1** ([buyer-terms](https://www.creem.io/buyer-terms), read 2026-12-09): "For providing the Service, Creem processes the Buyer's personal data as a controller."

The **Privacy Notice** lists Merchants as recipients of buyer data: "To perform the contract with Merchants in order to offer products to Buyers via the service provided by us and to perform the contract with Buyers in order to enable access to the products." It also describes Creem's role as "a data controller, as a joint controller with Merchant(s) or as a data processor". ([privacy](https://www.creem.io/privacy), read 2026-12-09)

**(my reading)** For the payment and checkout data Creem sends us, Creem and we are each independent controllers. Our own account data (email, progress) is ours as controller anyway. So our privacy policy must cover both the data Creem sends us and our account data.

---

## 6. "Account required" products, trials, subscriptions tied to user accounts

- A product setting or rule for "account required": **not found**. Creem leaves access control to the merchant. The Buyer Terms §7.1 say "the delivery of the Product will be arranged by the Merchant as instructed by Creem." ([buyer-terms](https://www.creem.io/buyer-terms))
- Tying subscriptions to our users is shown only as a pattern: send `metadata` with `userId`, read it in `subscription.*` webhooks, grant on `subscription.active` / `subscription.trialing` / `subscription.paid`, revoke on `subscription.paused` / `subscription.expired`. ([Subscriptions](https://docs.creem.io/features/subscriptions/introduction), read 2026-12-09)
- **Trials** ([Trials](https://docs.creem.io/features/trials), read 2026-12-09):
  - Set per product as free or paid. For free trials: "No payment is collected at checkout; the customer's card is verified and saved for the first payment."
  - `trial_period_days` can override the trial per checkout (1–400 days).
  - A Creem-side "one trial per customer" rule: **not found**. The Better Auth plugin has its own version: "One-trial-per-user tracking when persistence is enabled" and "This protects the Better Auth account boundary; it is not a substitute for any additional identity or abuse controls your product requires." ([Better Auth](https://docs.creem.io/code/sdks/better-auth), [Better Auth webhooks](https://docs.creem.io/code/sdks/better-auth/webhooks), read 2026-12-09). **(my reading)** If we offer a trial, we enforce one trial per account ourselves.
- The Better Auth plugin is the docs' own "account-tied" example: "Checkout sessions tied to the authenticated user" and "Creem customer IDs stored on Better Auth users". ([Better Auth](https://docs.creem.io/code/sdks/better-auth))
- Buyers also have a separate Creem portal account. Buyer Terms §4.2: "To use the Customer Portal, the Buyer shall create an account providing accurate and complete information as requested by Creem." This is separate from our app account.

---

## Sources (all read 2026-12-09)

- https://docs.creem.io/llms.txt
- https://docs.creem.io/sitemap.xml
- https://docs.creem.io/api-reference/endpoint/get-customer
- https://docs.creem.io/api-reference/endpoint/create-customer
- https://docs.creem.io/api-reference/endpoint/update-customer
- https://docs.creem.io/api-reference/endpoint/create-checkout
- https://docs.creem.io/api-reference/endpoint/create-customer-billing
- https://docs.creem.io/api-reference/endpoint/activate-license
- https://docs.creem.io/api-reference/endpoint/validate-license
- https://docs.creem.io/api-reference/endpoint/deactivate-license
- https://docs.creem.io/features/checkout/checkout-api
- https://docs.creem.io/features/checkout/checkout-link
- https://docs.creem.io/guides/create-checkout-session
- https://docs.creem.io/code/webhooks
- https://docs.creem.io/features/customer-portal
- https://docs.creem.io/for-customers/cant-log-in-to-customer-portal
- https://docs.creem.io/features/addons/licenses
- https://docs.creem.io/features/subscriptions/introduction
- https://docs.creem.io/features/trials
- https://docs.creem.io/features/one-time-payment
- https://docs.creem.io/code/sdks/better-auth
- https://docs.creem.io/code/sdks/better-auth/webhooks
- https://docs.creem.io/merchant-of-record/account-reviews/account-reviews
- https://docs.creem.io/merchant-of-record/account-reviews/re-review-guide
- https://docs.creem.io/merchant-of-record/account-reviews/rejected-accounts
- https://www.creem.io/terms (Merchant Terms V2.0, effective 05.08.2026)
- https://www.creem.io/buyer-terms (effective 16.11.2026)
- https://www.creem.io/dpa (V2.0, effective 05.08.2026)
- https://www.creem.io/dsa (V2.0, effective 05.08.2026)
- https://www.creem.io/privacy (V2.0, effective 05.08.2026)
