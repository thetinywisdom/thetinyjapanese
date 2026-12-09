# 05: Replying as support@getkomichi.com without revealing the private address

Research notes. **Every source was read on 2026-12-09.** Prices are as listed by each company, in the currency it shows. Where I could not confirm something, the text says "not found" or "not confirmed".

**Setup assumed:** getkomichi.com has DNS on Cloudflare. Cloudflare Email Routing forwards support@getkomichi.com to the owner's private webmail. Replies currently go out from the private address. The owner works alone on a Mac and a phone, gets a few emails a week, and must reply within 3 business days (Creem refunds the buyer otherwise).

---

## 0. Two facts that change the options

1. **Gmail "Send mail as" for non-Google addresses ends in January 2027** (about three weeks from today).
   - Google: "You will no longer be able to send mail from third-party email accounts in Gmail on the web or in the Gmail mobile apps." Timeline: Q3 2026 notice; Q3–Q4 2026 transition in which "Gmail may restrict new configurations"; "January 2027: Gmail will fully remove 'Send as' for third-party accounts, Gmailify, and POP." Not affected: Gmail-to-Gmail aliases and Google Workspace ([Google Help 17101213](https://support.google.com/mail/answer/17101213?hl=en)). The Send-mail-as help page carries the same notice ([Google Help 22370](https://support.google.com/mail/answer/22370?hl=en)).
   - Google's own page does **not** name "custom domain forwarded in, replied through an external SMTP server". SMTP2GO's blog (2026-11-03) says that setup is affected: if the domain is hosted elsewhere or you only have forwarding, "you won't be able to pick that address in Gmail's From field after January 2027" ([SMTP2GO blog](https://www.smtp2go.com/blog/gmail-send-mail-as-ending/)).
   - **Meaning:** if the private webmail is Gmail, every Part 3 route that relies on Gmail's "Send mail as" is a dead end. Which webmail the owner uses: not stated in the brief. Other webmail providers' send-as features were not checked.
2. **Cloudflare Email Sending now offers SMTP (beta)**, so it can be used from a normal mail app, but it has no mailbox and on the free plan it only sends to verified addresses (Part 1).

---

## Part 1: Cloudflare Email Sending

### Status (as of 2026-12-09): **beta**

- 2026-04-16: "Email Sending now in public beta" ([changelog](https://developers.cloudflare.com/changelog/post/2026-04-16-email-sending-public-beta/); [blog, 2026-04-16](https://blog.cloudflare.com/email-for-agents)).
- 2026-06-08: "Authenticated SMTP submission now available in beta" ([changelog](https://developers.cloudflare.com/changelog/post/2026-06-08-smtp-submission/)).
- 2026-11-24: "Email Sending is now available on the Workers Free plan" (verified recipients only).
- The full Email Service changelog has **no GA entry** ([Email Service changelog](https://developers.cloudflare.com/email-service/platform/changelog/)). The product overview (modified 2026-11-24) still labels Email Sending "Beta" ([Email Service overview](https://developers.cloudflare.com/email-service/)).

### SMTP from a mail app: **yes, offered (beta)**

- Ways to send: Workers binding, REST API, or authenticated SMTP ([overview](https://developers.cloudflare.com/email-service/)). The SMTP changelog describes it as sending "from any SMTP-capable application or mail client" ([changelog 2026-06-08](https://developers.cloudflare.com/changelog/post/2026-06-08-smtp-submission/)).
- Settings ([SMTP reference](https://developers.cloudflare.com/email-service/api/send-emails/smtp/)):
  - Host `smtp.mx.cloudflare.net`, **port 465, implicit TLS only**. "Cloudflare only offers SMTP submission on port 465 with implicit TLS"; 587/STARTTLS is not supported.
  - Username: the literal string `api_token`. Password: a Cloudflare API token with **Email Sending: Edit**.
  - Per session: 50 recipients, 25 MiB size.
  - The page names developer libraries only (Nodemailer, smtplib, PHPMailer, JavaMail). **Apple Mail, iPhone Mail and Gmail are not mentioned**, so a working setup in those apps is **not confirmed** by Cloudflare.
- Gmail's Send-mail-as form does accept "SSL with port 465" ([Google Help 22370](https://support.google.com/mail/answer/22370?hl=en)), but see section 0: Gmail send-as for third-party addresses ends January 2027.

### Plan and recipient limits

| Plan | Outbound | Source |
|---|---|---|
| Workers Free | "Free, to verified destination addresses only" | [pricing](https://developers.cloudflare.com/email-service/platform/pricing/) |
| Workers Paid ($5/month minimum, [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)) | "3,000 included per month, then $0.35 per 1,000 emails" | [pricing](https://developers.cloudflare.com/email-service/platform/pricing/) |

- On Free, SMTP refuses any other recipient with `550 5.7.1` ([SMTP reference](https://developers.cloudflare.com/email-service/api/send-emails/smtp/)). Buyers are not verified addresses, so **replying to buyers needs Workers Paid ($5/month)**.
- "New accounts start with a conservative daily quota and scale up over time" ([limits](https://developers.cloudflare.com/email-service/platform/limits/)). The exact number is not stated. A few emails a week should be far below it, but that is an inference.
- Cloudflare describes Email Sending as "transactional". Nothing found that forbids one-to-one support replies; the limits page only requires following anti-spam law ([limits](https://developers.cloudflare.com/email-service/platform/limits/)).

### Setup steps ([get started](https://developers.cloudflare.com/email-service/get-started/send-emails/); [domains](https://developers.cloudflare.com/email-service/configuration/domains/))

1. Upgrade the account to Workers Paid ($5/month).
2. Dashboard: **Compute > Email Service > Email Sending > Onboard Domain**, pick getkomichi.com, Done. "You must be using Cloudflare DNS" (already true).
3. Cloudflare adds the records itself:
   - MX on `cf-bounce.getkomichi.com` (bounces)
   - SPF TXT on `cf-bounce.getkomichi.com`
   - DKIM TXT on `cf-bounce._domainkey.getkomichi.com`
   - DMARC TXT on `_dmarc.getkomichi.com`: `v=DMARC1; p=reject;`, **only if no DMARC record exists**.
   - Propagation "usually complete within 5-15 minutes for domains using Cloudflare DNS".
4. Create an API token with **Email Sending: Edit**.
5. In the mail app add an outgoing server: `smtp.mx.cloudflare.net`, 465, SSL/TLS, user `api_token`, password = token. (App-side steps: not documented by Cloudflare.)
6. Existing Email Routing keeps working (routing and sending use separate records, per the domains page).

**Caution:** a `p=reject` DMARC policy means any reply sent as support@ by another path (for example the private webmail without DKIM for getkomichi.com) will be rejected by receivers. That is an inference from how DMARC works, not a Cloudflare statement.

### Is there a "Sent" record?

- **No mailbox and no Sent folder** at Cloudflare.
- Dashboard: Activity log and delivery logs. Since 2026-07-17 you can preview sent messages, but previews "are retained for about seven days" ([changelog](https://developers.cloudflare.com/email-service/platform/changelog/)).
- The record would be whatever the mail app keeps. If Apple Mail sends through Cloudflare from the private IMAP account, the copy lands in that account's Sent folder. That is expected mail-app behaviour, **not confirmed** in Cloudflare or Apple docs here. A Bcc to the private address is a simple backup.

---

## Part 2: Hosted mailboxes on a custom domain

General point: a hosted mailbox **receives** through its own MX records. Cloudflare Email Routing also uses MX records, and its onboarding fails with error 2008 "Non-Cloudflare MX records exist" ([Cloudflare: enable Email Routing](https://developers.cloudflare.com/email-routing/get-started/enable-email-routing/)). So the normal setup is: **switch the MX from Cloudflare Email Routing to the provider** (routing is turned off for getkomichi.com). Website hosting on Cloudflare is unaffected.

### Proton Mail (Proton AG, Switzerland)

- **Cheapest plan with a custom domain:** Mail Plus, **$4.99/month** monthly or **$3.99/month ($47.88/year)** annually. "Support for 1 custom email domain", 10 addresses. Free has no custom domain. USD shown; CHF/EUR selectable but amounts not displayed; no JPY. 30-day money-back ([pricing](https://proton.me/mail/pricing)).
- **Apps / IMAP:** Proton Mail apps; Mail Plus includes "Email client support (via IMAP/SMTP)" through Proton Mail Bridge, "available for anyone with a paid Proton plan" ([pricing](https://proton.me/mail/pricing)). Bridge is desktop only ([Bridge](https://proton.me/mail/bridge)).
- **SMTP tokens:** "available for all paid Proton Mail plans with custom domain addresses"; `smtp.protonmail.ch:587` STARTTLS; mail sent this way appears in the Proton Sent folder ([SMTP submission](https://proton.me/support/smtp-submission)).
- **Cloudflare routing:** needs Proton's MX ("delete any existing MX records") plus TXT verification, SPF, 3 DKIM, DMARC ([custom domain](https://proton.me/support/custom-domain)). Keeping Cloudflare routing: **not documented**.
- **Setup time:** not stated; Proton warns some platforms cache old MX for 1–3 days.
- **Japan:** Japanese pages exist on proton.me (e.g. [blog/ja](https://proton.me/ja/blog/ddos-protection-guide)); Japanese app UI not confirmed.

### Fastmail (FastMail Pty Ltd, Melbourne, Australia)

- **Cheapest plan with a custom domain:** Individual, **$6/month** monthly or **$5/month ($60/year)** annually; tax-exclusive; "$" without currency name; no EUR/JPY. Basic ($3–4) does **not** support own domains. "Try free for up to 30 days" ([pricing](https://www.fastmail.com/pricing/)).
- **Apps / IMAP:** "Fastmail apps are available for all of your desktop and mobile devices"; Individual includes "Use with third-party apps (e.g. Outlook, iPhone Mail)" ([pricing](https://www.fastmail.com/pricing/)).
- **Cloudflare routing:** normal setup = Fastmail MX only (`in1/in2-smtp.messagingengine.com`, "should be the only two MX records") + SPF + DKIM CNAMEs ([MX only](https://www.fastmail.help/hc/en-us/articles/1500000280261-Setting-up-your-domain-MX-only); [Cloudflare guide](https://www.fastmail.help/hc/en-us/articles/1500000277962-Adding-MX-records-to-Cloudflare)).
  - **Possible hybrid:** Fastmail lets you add an address it does not host, verify it with a code, and send it through Fastmail (with Fastmail's SPF/DKIM in your DNS) or "using an external SMTP server" ([Sender authentication](https://www.fastmail.help/hc/en-us/articles/1500000280461-Sender-authentication); [Identities](https://www.fastmail.help/hc/en-us/articles/1500000280401-Identities)). Cloudflare routing could then forward to the owner's Fastmail address. Not tested.
- **Setup time:** "Normally it's a lot faster: just a matter of minutes", up to a day ([MX only](https://www.fastmail.help/hc/en-us/articles/1500000280261-Setting-up-your-domain-MX-only)).
- **Japan:** Japanese is listed as an interface language, but "certain parts are yet to be translated"; support is English only ([languages](https://www.fastmail.help/hc/en-us/articles/1500000279621-Fastmail-interface-languages)).

### Tuta (Tutao GmbH, Hanover, Germany)

- **Cheapest plan with a custom domain:** Revolutionary, "3.60€ per month or 3€ per month if paid yearly" (= **€36/year**), 3 custom domains ([Tuta blog, 2026-08-19](https://tuta.com/blog/tuta-vs-startmail); [pricing](https://tuta.com/pricing), where the base price is rendered by script and I could not read it directly). App-store purchases cost more ([how to pay](https://tuta.com/blog/how-to-pay-for-tuta)).
- **Apps / IMAP:** own apps for macOS, iOS, Android and web. **No IMAP/POP/SMTP**: "Tuta does not support the use of third-party email clients or the protocols IMAP/POP3/SMTP" ([support](https://tuta.com/support/howto); [security](https://tuta.com/security)).
- **Cloudflare routing:** setup needs MX, TXT verification, SPF, DKIM, MTA-STS, DMARC ([own domain guide](https://tuta.com/blog/own-domain-email)). Keeping Cloudflare routing: not documented.
- **Setup time:** not found.
- **Japan:** Japanese UI available ([release languages](https://tuta.com/blog/release-languages)); [Japanese App Store listing](https://apps.apple.com/JP/app/id922429609).

### Migadu (Migadu-Mail GmbH, Switzerland)

- **Cheapest plan:** Micro, **$19/year**, yearly only; 20 outgoing / 200 incoming per day; 5 GB soft. Next is Mini $9/month or $90/year. Free trial, no card ([pricing](https://www.migadu.com/pricing/)).
- **Apps / IMAP:** no own apps; standard IMAP 993 / SMTP 465 ([guides](https://migadu.com/guides); [Apple Mail iOS guide](https://migadu.com/guides/apple_mail_ios/)).
- **Cloudflare routing:** not checked in Migadu docs; standard setup uses Migadu MX (assumption based on how hosted mail works; **not confirmed**).
- **Setup time / Japan:** not found.

### mailbox.org (Heinlein group, Berlin, Germany)

- **Cheapest plan with a custom domain:** Standard, **€4/month** monthly or **€3/month (€36/year)** annually. Light (€1) has custom domains "Only in family accounts". 30-day free trial ([prices](https://mailbox.org/en/prices/)).
- **Apps / IMAP:** webmail, IMAP, POP3; "compatible with the standard iOS and Android apps" ([prices](https://mailbox.org/en/prices/)).
- **Cloudflare routing:** needs TXT key + four mailbox MX records; "Remove" MX records that do not point to mailbox ([custom domain KB](https://kb.mailbox.org/en/private/custom-domains/using-emails-with-a-custom-domain)).
- **Setup time / Japan:** not found.

### Purelymail (Add Rabbit LLC, Erie, Pennsylvania, USA)

- **Price:** "$10 a year", no hard limits on users/domains ([pricing](https://purelymail.com/pricing)).
- **Apps / IMAP:** "Retrieve mail with IMAP or POP3. Send mail with SMTP"; webmail; no own apps. Warnings: no 24/7 support; "Occasionally, obscure email servers will block emails sent through us" ([home](https://purelymail.com/)). Out of beta since March 2025 under a new owner ([news](https://news.purelymail.com/posts/updates/2025-03-06-a-new-chapter.html)).
- **Cloudflare routing / setup time / Japan:** not found.

### Zoho Mail (Zoho Corporation, India)

- **Plans:** Mail Free (up to 5 users, "Custom email for one domain", "Available only in select data centers", **"IMAP/ POP/ Active Sync not included"**). Mail Lite **US$1/user/month** annual (=$12/year), annual only ([pricing](https://www.zoho.com/mail/zohomail-pricing.html)).
- **Japan:** JPY page: Mail ライト **¥140/user/month ex. tax**, annual only (¥1,680/year computed); no free plan on the JP page; 15-day trial ([JP pricing](https://www.zoho.com/jp/mail/zohomail-pricing.html)).
- **Apps / IMAP:** IMAP/POP only on paid plans ([POP help](https://www.zoho.com/mail/help/pop-access.html); [IMAP help](https://www.zoho.com/mail/help/imap-access.html)). Mobile apps mentioned on the JP pricing page.
- **Cloudflare routing / setup time:** not checked.

### Added: iCloud+ Custom Email Domain (Apple)

Added because the owner uses a Mac and a phone; mail works in the built-in Mail apps.

- **Price:** iCloud+ 50 GB **¥180/month in Japan, tax included** (¥2,160/year computed), $0.99 in the US; billed monthly ([Apple 108047](https://support.apple.com/en-us/108047)).
- **Limits:** up to 5 domains, 10 addresses each ([Apple 102540](https://support.apple.com/en-us/102540)).
- **Cloudflare routing:** you must change MX, TXT and CNAME and "Delete your existing MX records" ([Apple 102374](https://support.apple.com/en-gb/102374)).
- **Setup time:** not found.

---

## Part 3: Other routes

### A. "Send mail as" in the private webmail through an SMTP relay

- **If the webmail is Gmail: avoid.** Ends January 2027 (section 0).
- Relay prices, smallest tiers:

| Relay | Free tier | Cheapest paid | Source |
|---|---|---|---|
| Brevo | "up to 300 emails per day" after account approval; all plans include SMTP | Starter $9/month or $97/year (removes Brevo logo) | [pricing](https://www.brevo.com/pricing/) |
| Mailjet | 6,000/month, 200/day; SMTP relay included | Starter $8.10/month billed annually; "No Mailjet logo" is a paid feature | [pricing](https://www.mailjet.com/pricing/) |
| Postmark | 100/month, "No overages allowed" | Basic $15/month | [pricing](https://postmarkapp.com/pricing) |
| SMTP2GO | 1,000/month | Starter $10/month or $100/year | [pricing](https://www.smtp2go.com/pricing/) |
| Amazon SES | Up to $200 AWS Free Tier credits for new customers | $0.10 per 1,000 (à la carte), SMTP interface | [pricing](https://aws.amazon.com/ses/pricing/) |

- Whether relay "logo" footers are added to plain SMTP replies: not found.
- Each relay needs SPF/DKIM records for getkomichi.com (standard; per-provider steps not checked).

### B. Cloudflare Email Sending as the relay (Part 1)

Keeps Cloudflare routing and adds no new company. Costs $5/month. It is beta, and app setup is not documented.

### C. Hosted mailbox replacing routing (Part 2)

This is the simplest reliable route: one inbox, native apps, and a real Sent folder.

### D. Mailbox with an SMTP token as the relay

Proton's SMTP tokens give a relay with a Sent folder, but they still need Proton to host the domain.

---

## Part 4: Israel ties check

Cloudflare was skipped (already "ties found (small)" in the audit). Searches used: "[company] Israel", plus ownership/investor/acquisition searches as listed.

| Company | Label | Findings |
|---|---|---|
| **Proton AG** | **ties found (small)** | Owner: Proton Foundation (Swiss nonprofit) + employees, FONGIT; CRV sold out in 2021 ([TechCrunch 2024-06-17](https://techcrunch.com/2024/06/17/privacy-app-maker-proton-transitions-to-non-profit-foundation-structure/); [Proton](https://proton.me/support/who-owns-protonmail)). **Proton VPN servers in Israel since 2019-01-08** ([Proton VPN blog](https://protonvpn.com/blog/israel-vpn-servers)). **2015: used Radware (Israeli company) for DDoS mitigation** ([Radware case study](https://www.radware.com/dfe06851-f81b-477b-b78b-5d1ca0f2cafc/)); whether still used: not found. This **contradicts** the earlier "no ties found" in ties-audit/08. |
| **Fastmail** | no ties found | Staff bought it from Opera in 2013 ([Fastmail blog](https://fastmail.com/blog/exciting-news-fastmail-staff-purchase-the-business-from-opera)); acquired Pobox/Listbox (Philadelphia) ([blog](https://fastmail.com/blog/fastmail-acquires-pobox-and-listbox)). Searched "Fastmail Israel investment/acquisition/office": nothing. |
| **Tutao GmbH (Tuta)** | no ties found | Founder-owned, loans not VC ([Tuta 15 years](https://tuta.com/blog/tutao-turns-fifteen)); aggregator lists German VC EnjoyVenture, 2015 ([CB Insights](https://www.cbinsights.com/company/tuta)). Searched "Tuta Tutanota Israel": only localized store pages. |
| **Migadu-Mail GmbH** | no ties found | Founders Michael Bruderer, Dejan Strbac; "We have not taken any outside capital" ([about](https://www.migadu.com/about/)). Searched "Migadu Israel": nothing relevant. |
| **mailbox.org (Heinlein Hosting GmbH / Heinlein Support GmbH)** | no ties found | 100% subsidiary of Heinlein Support GmbH ([spin-out](https://www.mailbox.org/en/news/spin-out-mailboxorg-separate-limited-liability-company-gmbh)). Searched "mailbox.org Heinlein Israel": nothing. Shareholders of the parent: not found. |
| **Purelymail (Add Rabbit LLC)** | unclear | Owner Add Rabbit LLC since March 2025 ([about](https://smtp.purelymail.com/about)); nothing found on Add Rabbit LLC. Runs "on the highly reliable AWS cloud" ([home](https://purelymail.com/)), so it depends on Amazon (see below). |
| **Zoho Corporation** | **ties found** | First Israeli office, Sarona complex, Tel Aviv; Israel business grew 24% in 2024 ([Jerusalem Post, 2025-12-07](https://www.jpost.com/business-and-innovation/all-news/article-876405)); cooperation agreement with the Israel-Asia Chamber of Commerce ([Outlook Business, 2023-06-21](https://www.outlookbusiness.com/news/zoho-israel-asia-chamber-of-commerce-sign-economic-cooperation-agreement-news-296608)). |
| **Apple (iCloud+)** | **ties found** | R&D centres in Herzliya and Haifa, ~2,000 staff, new Jerusalem centre ([Times of Israel, 2022-07-27](https://www.timesofisrael.com/apple-to-open-new-development-center-in-jerusalem)); bought PrimeSense ~$350m ([Globes, 2013-11-25](https://en.globes.co.il/en/article-1000896528)). |
| **Brevo** | no ties found | Paris; Dec 2025 €500m round: General Atlantic and Oakley Capital 25% each, management/employees 26%, Bpifrance + Bridgepoint 24% ([TechCrunch 2025-12-03](https://techcrunch.com/2025/12/03/new-unicorn-brevo-raises-583m-to-challenge-crm-giants); [Brevo](https://www.brevo.com/press/brevo-500-million-funding-round/)). Searched "Brevo Sendinblue Israel acquisition/office/investor": nothing. Investors' other portfolios were not counted. |
| **Mailjet → Sinch AB (Sweden)** | no ties found | Sinch bought Pathwire (Mailgun, Mailjet) from Thoma Bravo in 2021 ([TechCrunch 2021-09-30](https://techcrunch.com/2021/09/30/sinch-acquires-pathwire-the-company-behind-mailgun-and-mailjet-for-1-9b-to-add-email-into-its-api-based-communications-platform)). Searched "Sinch Israel office/acquisition/R&D" and "Sinch Tel Aviv": nothing ([Sinch history](https://group.sinch.com/about-sinch/our-history/)). Thoma Bravo (former owner) not researched. |
| **Postmark → ActiveCampaign (Chicago)** | no ties found | Bought from Wildbit May 2022 ([ActiveCampaign](https://www.activecampaign.com/news/press-releases/activecampaign-acquires-postmark)); investors Tiger Global, Dragoneer, Susquehanna Growth Equity, Silversmith ([ActiveCampaign press](https://www.activecampaign.com/about/newsroom/press-releases/activecampaign-raises-usd240-million/)). Searched "ActiveCampaign Israel": only localized listings. |
| **SMTP2GO (Sand Dune Mail Ltd, Christchurch NZ)** | no ties found | Founded 2006, Christchurch ([about](https://www.smtp2go.com/about)). Searched "SMTP2GO Israel" and ownership: nothing; investors not found. |
| **Amazon (SES)** | **ties found** | AWS Israel (Tel Aviv) Region, ~$7.2bn planned investment through 2037 ([Amazon, 2023-08-01](https://press.aboutamazon.com/2023/8/aws-launches-infrastructure-region-in-israel)); bought Israeli chipmaker Annapurna Labs 2015 ([Globes](https://en.globes.co.il/en/article-amazon-acquires-annapurna-labs-for-350m-1001003315)). |

---

## Comparison

| Option | Price | Setup time | Keeps Cloudflare routing? | Apps (Mac / phone) | Ties label |
|---|---|---|---|---|---|
| Cloudflare Email Sending (SMTP, beta) | $5/month (Workers Paid) | Records ~5–15 min; app setup not documented | **Yes** | Any SMTP app on 465 TLS (not confirmed per app); no mailbox | Cloudflare: ties found (small), already kept |
| Proton Mail Plus | $4.99/mo or $47.88/yr | Not stated; MX caching 1–3 days possible | No (own MX) | Proton apps; Bridge (Mac only) | **ties found (small)** |
| Fastmail Individual | $6/mo or $60/yr | "a matter of minutes" | No by default; hybrid documented (verify external address) | Fastmail apps + IMAP | no ties found |
| Tuta Revolutionary | €3.60/mo or €36/yr | Not found | No (own MX) | Tuta apps only, no IMAP | no ties found |
| Migadu Micro | $19/yr | Not found | Not confirmed | IMAP/SMTP (Apple Mail) | no ties found |
| mailbox.org Standard | €4/mo or €36/yr | Not found | No (own MX) | IMAP, standard apps | no ties found |
| Purelymail | $10/yr | Not found | Not found | IMAP/SMTP, webmail | unclear (runs on AWS) |
| Zoho Mail Lite | US$1/mo annual; ¥140/mo ex. tax (JP) | Not checked | Not checked | Zoho apps; IMAP on paid | **ties found** |
| iCloud+ custom domain | ¥180/mo incl. tax | Not found | No (own MX) | Built-in Mail on Mac/iPhone | **ties found** |
| Webmail send-as + Brevo / Mailjet / Postmark / SMTP2GO / SES | Free tiers fit; paid $8.10–15/mo; SES $0.10/1,000 | Not found | Yes | Webmail's own apps; **Gmail send-as ends Jan 2027** | Brevo, Mailjet, Postmark, SMTP2GO: no ties found; Amazon: **ties found** |

---

## Sources (all read 2026-12-09)

- Cloudflare, Email Service overview: https://developers.cloudflare.com/email-service/
- Cloudflare, Email Service changelog: https://developers.cloudflare.com/email-service/platform/changelog/
- Cloudflare, Email Sending public beta: https://developers.cloudflare.com/changelog/post/2026-04-16-email-sending-public-beta/
- Cloudflare, SMTP submission beta: https://developers.cloudflare.com/changelog/post/2026-06-08-smtp-submission/
- Cloudflare, SMTP reference: https://developers.cloudflare.com/email-service/api/send-emails/smtp/
- Cloudflare, Email Service pricing: https://developers.cloudflare.com/email-service/platform/pricing/
- Cloudflare, Email Service limits: https://developers.cloudflare.com/email-service/platform/limits/
- Cloudflare, Send emails get started: https://developers.cloudflare.com/email-service/get-started/send-emails/
- Cloudflare, Domain configuration: https://developers.cloudflare.com/email-service/configuration/domains/
- Cloudflare, Enable Email Routing: https://developers.cloudflare.com/email-routing/get-started/enable-email-routing/
- Cloudflare, Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- Cloudflare blog, Email Service public beta: https://blog.cloudflare.com/email-for-agents
- Google, Send emails from a different address: https://support.google.com/mail/answer/22370?hl=en
- Google, Changes to third-party email account support: https://support.google.com/mail/answer/17101213?hl=en
- SMTP2GO blog, Gmail Send mail as ending: https://www.smtp2go.com/blog/gmail-send-mail-as-ending/
- Proton, Mail pricing: https://proton.me/mail/pricing
- Proton, Custom domain: https://proton.me/support/custom-domain
- Proton, SMTP submission: https://proton.me/support/smtp-submission
- Proton, Bridge: https://proton.me/mail/bridge
- Proton, Who owns Proton: https://proton.me/support/who-owns-protonmail
- TechCrunch, Proton foundation: https://techcrunch.com/2024/06/17/privacy-app-maker-proton-transitions-to-non-profit-foundation-structure/
- Proton VPN, Israel servers: https://protonvpn.com/blog/israel-vpn-servers
- Radware, ProtonMail DDoS case study: https://www.radware.com/dfe06851-f81b-477b-b78b-5d1ca0f2cafc/
- Fastmail, Pricing: https://www.fastmail.com/pricing/
- Fastmail, MX only setup: https://www.fastmail.help/hc/en-us/articles/1500000280261-Setting-up-your-domain-MX-only
- Fastmail, Adding MX records to Cloudflare: https://www.fastmail.help/hc/en-us/articles/1500000277962-Adding-MX-records-to-Cloudflare
- Fastmail, Sender authentication: https://www.fastmail.help/hc/en-us/articles/1500000280461-Sender-authentication
- Fastmail, Identities: https://www.fastmail.help/hc/en-us/articles/1500000280401-Identities
- Fastmail, Interface languages: https://www.fastmail.help/hc/en-us/articles/1500000279621-Fastmail-interface-languages
- Fastmail, Staff buy from Opera: https://fastmail.com/blog/exciting-news-fastmail-staff-purchase-the-business-from-opera
- Fastmail, Acquires Pobox and Listbox: https://fastmail.com/blog/fastmail-acquires-pobox-and-listbox
- Tuta, Pricing: https://tuta.com/pricing
- Tuta, Tuta vs StartMail (prices): https://tuta.com/blog/tuta-vs-startmail
- Tuta, How to pay: https://tuta.com/blog/how-to-pay-for-tuta
- Tuta, Support how-to: https://tuta.com/support/howto
- Tuta, Security: https://tuta.com/security
- Tuta, Own domain email: https://tuta.com/blog/own-domain-email
- Tuta, Release languages: https://tuta.com/blog/release-languages
- Tuta, 15 years: https://tuta.com/blog/tutao-turns-fifteen
- CB Insights, Tuta: https://www.cbinsights.com/company/tuta
- App Store JP, Tuta: https://apps.apple.com/JP/app/id922429609
- Migadu, Pricing: https://www.migadu.com/pricing/
- Migadu, About: https://www.migadu.com/about/
- Migadu, Guides: https://migadu.com/guides
- Migadu, Apple Mail iOS guide: https://migadu.com/guides/apple_mail_ios/
- mailbox.org, Prices: https://mailbox.org/en/prices/
- mailbox.org, Custom domain KB: https://kb.mailbox.org/en/private/custom-domains/using-emails-with-a-custom-domain
- mailbox.org, Spin-out GmbH: https://www.mailbox.org/en/news/spin-out-mailboxorg-separate-limited-liability-company-gmbh
- Purelymail, Home: https://purelymail.com/
- Purelymail, Pricing: https://purelymail.com/pricing
- Purelymail, About: https://smtp.purelymail.com/about
- Purelymail, A New Chapter: https://news.purelymail.com/posts/updates/2025-03-06-a-new-chapter.html
- Zoho, Mail pricing: https://www.zoho.com/mail/zohomail-pricing.html
- Zoho, Mail pricing (Japan): https://www.zoho.com/jp/mail/zohomail-pricing.html
- Zoho, POP access: https://www.zoho.com/mail/help/pop-access.html
- Zoho, IMAP access: https://www.zoho.com/mail/help/imap-access.html
- Jerusalem Post, Zoho Tel Aviv office: https://www.jpost.com/business-and-innovation/all-news/article-876405
- Outlook Business, Zoho and Israel-Asia Chamber: https://www.outlookbusiness.com/news/zoho-israel-asia-chamber-of-commerce-sign-economic-cooperation-agreement-news-296608
- Apple, Custom Email Domain: https://support.apple.com/en-us/102540
- Apple, Existing domain with iCloud Mail: https://support.apple.com/en-gb/102374
- Apple, iCloud+ prices: https://support.apple.com/en-us/108047
- Times of Israel, Apple Jerusalem centre: https://www.timesofisrael.com/apple-to-open-new-development-center-in-jerusalem
- Globes, Apple PrimeSense: https://en.globes.co.il/en/article-1000896528
- Brevo, Pricing: https://www.brevo.com/pricing/
- Brevo, €500m round: https://www.brevo.com/press/brevo-500-million-funding-round/
- TechCrunch, Brevo unicorn: https://techcrunch.com/2025/12/03/new-unicorn-brevo-raises-583m-to-challenge-crm-giants
- Mailjet, Pricing: https://www.mailjet.com/pricing/
- TechCrunch, Sinch acquires Pathwire: https://techcrunch.com/2021/09/30/sinch-acquires-pathwire-the-company-behind-mailgun-and-mailjet-for-1-9b-to-add-email-into-its-api-based-communications-platform
- Sinch, History and acquisitions: https://group.sinch.com/about-sinch/our-history/
- Postmark, Pricing: https://postmarkapp.com/pricing
- ActiveCampaign, Acquires Postmark: https://www.activecampaign.com/news/press-releases/activecampaign-acquires-postmark
- ActiveCampaign, $240m raise: https://www.activecampaign.com/about/newsroom/press-releases/activecampaign-raises-usd240-million/
- SMTP2GO, Pricing: https://www.smtp2go.com/pricing/
- SMTP2GO, About: https://www.smtp2go.com/about
- AWS, SES pricing: https://aws.amazon.com/ses/pricing/
- Amazon, AWS Israel region: https://press.aboutamazon.com/2023/8/aws-launches-infrastructure-region-in-israel
- Globes, Amazon acquires Annapurna Labs: https://en.globes.co.il/en/article-amazon-acquires-annapurna-labs-for-350m-1001003315

## Addendum 2026-12-09: sign-in codes (automated mail)

- Fastmail Terms of Service (in effect 2026-07-02), §3: "The Services are not designed for sending automated or transactional emails. It is a violation of these Terms to use the Services to send programmatically generated emails to addresses that are outside your Customer Account." §4 also lists "outbound transactional email" as not permitted. https://www.fastmail.com/policies/terms-of-service/
- Migadu Acceptable Use (updated 2020-08-20): "We do not allow bulk mailing, newsletters, automation of any kind, chain emails or transactional emails." https://www.migadu.com/use/
- So app sign-in codes need a separate sender whichever mailbox is chosen: Cloudflare Email Sending (Workers Paid, beta, kept tool) or an HTTP-API sender with no ties found (Postmark, SMTP2GO, Brevo; see Part 3/4 above).
