# Sign-in code email senders: Israel ties check (read 2026-12-09, research agent)

All sources below were read on 2026-12-09. "Not found" means the searches listed came back with nothing. It does not prove there are no ties.

## Summary

- **Postmark / ActiveCampaign: ties found (indirect).** The earlier "no ties found" result does not hold. We found no direct ties: Postmark and ActiveCampaign are in Chicago, no affiliate is in Israel, and none of the 4 companies they bought is Israeli. Two of ActiveCampaign's investors have Israel operations, though:
  - Susquehanna Growth Equity (SGE) led the Series B and was in the Series C. It has invested in Israeli companies since 2007, and its parent company SIG has an office in Ra'anana, Israel [5][6][7].
  - Tiger Global led the Series C. It did nearly 50 deals in Israel in 2020–2022 [8].
  - This matches our Intel Capital precedent.
- **SMTP2GO (New Zealand): no ties found.** This is the strongest evidence of the three: the New Zealand company register shows 100% of shares held by NZ-resident individuals and NZ trustee companies, with no outside investor [11][12].
- **Lettermint (Netherlands): no ties found, but the evidence is thin.** It is a two-founder company, launched in May 2025 and hosted in the EU. No funding, investors or acquisitions were found, but ownership records are not freely public in the Dutch register [14][15][16][17].
- **Scaleway TEM (France): unclear.** Scaleway and its owner, Iliad, show no Israeli entity. However, Iliad's founder and controlling figure held about 30% of the Israeli operator Golan Telecom until he sold it in 2017 [19][20]. The list of Scaleway's VPS locations could not be read because of a bot wall.
- **Brevo and Mailjet: not audited.** Neither looked clean enough to try first. Brevo's 2025 investors include General Atlantic (25%) [22]. Mailjet belongs to the listed company Sinch, which has a large acquisition history.
- **Cheapest clean option at 3,000–5,000 emails a month:** SMTP2GO at US$10/mo or Lettermint at €10/mo. Neither free tier covers this volume. Postmark costs US$15/mo.

## Table

| Company | Owner / investors | Label | Evidence | Price at ~5k/month |
|---|---|---|---|---|
| Postmark (Chicago) | ActiveCampaign (Chicago), which bought it from Wildbit in May 2022 [1] | ties found (indirect) | Same as ActiveCampaign below. Postmark's sub-processors are Deft (Chicago-area data centre), AWS and Zendesk; no Israel [4] | Free tier is 100/mo, so it does not cover this. **Basic is US$15/mo for 10,000** (extra US$1.80 per 1k) [9] |
| ActiveCampaign (Chicago) | Silversmith (Series A, 2016), Susquehanna Growth Equity (Series B, 2020), Tiger Global (lead) + Dragoneer (Series C, 2021, US$240M) [2][3] | ties found (indirect) | SGE invests in "the United States, Europe, and Israel" [5] and has had an Israel head since 2007 [7]; parent SIG has a Ra'anana office [6]. Tiger Global did ~50 Israel deals in 2020–22 [8]. Dragoneer and Silversmith: no Israel link found. Affiliates are in IE, AU, BR, CR, PL, MX and US, none in Israel [10]. Acquisitions: Postmark/DMARC Digests (US) [1], Onesend (described as Australian in [3] and as Californian in [23]), Hilos (Mexico) [24], Feedback Intelligence (formerly Manot; Berkeley, Armenian roots) [25][26]. None is Israeli | n/a |
| SMTP2GO (Christchurch, NZ) | Sand Dune Mail Ltd, which is 100% held by NZ individuals and NZ trustee companies [11][12] | **no ties found** | Founded 2006; data centres in the US, Europe and Australia; staff in the UK, US, Spain, AU and NZ; no Israel mention [13]. No acquisitions, investors or Israel links found | Free tier: 1,000/mo (max 200 a day, no overage), so it does not cover this. **Starter is US$10/mo or US$100/yr for 10,000** [27]. The same page's summary text says "Paid plans start at $15/mo", so check the price at signup |
| Lettermint (Zwolle, NL) | Lettermint B.V. (KvK 99337711), two founders; no investors found [14][15] | **no ties found** (thin) | Started 2025; "runs entirely in Europe"; own ASN [14]. Sub-processors: UpCloud (NL), OVH (DE), Postmastery (NL), Aikido (EU), Mistral (EU); no Israel [16]. Those sub-processors' own investors were not checked | Free tier: 300/mo, so it does not cover this. **Starter is €10/mo for 10,000** (extra €1.50 per 1k; billed in euros; the page does not say whether VAT is included) [17] |
| Scaleway TEM (Paris) | Majority owned by Iliad group (Xavier Niel) [18] | unclear | No Iliad entity in Israel found. Niel personally held ~30% of Golan Telecom (Israel), sold to Electra in 2017 [19][20]. This was a past personal holding, not Iliad's. The VPS location list ("60+ locations") was not readable | 300 free, then €0.25 per 1k with no subscription, so ~5k is about €1.18/mo before tax [21]. Given for information only, since it is not cleared |

## Searches run (WebSearch unless noted; plus page fetches of the sources)

- **ActiveCampaign / Postmark:**
  - "ActiveCampaign Series C $240 million Tiger Global Dragoneer investors"
  - "ActiveCampaign Israel" (results were only Hebrew review and integration pages; no office or partnership)
  - "ActiveCampaign acquires company acquisition"
  - "\"Feedback Intelligence\" AI startup founders Tel Aviv OR Israel"
  - "Manot AI ... pre-seed investors Armenia"
  - "Postmark subprocessors list ActiveCampaign"
  - Fetched: Wikipedia, TechCrunch, the ActiveCampaign careers page and sub-processor page, the Postmark EU privacy page, the Postmark pricing page.
- **Investors:**
  - "Susquehanna Growth Equity Israel office SIG Israel"
  - "Susquehanna Growth Equity Bala Cynwyd Tel Aviv office team Israel investments"
  - "Tiger Global Israeli startups investments Israel"
  - "Dragoneer Investment Group Israeli company funding round led" (no Israeli deal found)
  - "Silversmith Capital Partners Israel investment" (none found)
  - Fetched: sig.com office list, sig.com/sgejobs, Globes 2007, Globes 2022.
- **SMTP2GO:**
  - "SMTP2GO company ownership investment acquired private equity"
  - "SMTP2GO Christchurch founders self-funded investment"
  - "\"SMTP2GO LIMITED\" companies office New Zealand shareholders"
  - "SMTP2GO acquires OR acquisition OR Israel"
  - Fetched (curl): the terms page, which names the legal entity, and the NZ Companies Office search and shareholdings page.
- **Lettermint:**
  - "Lettermint transactional email Netherlands founders bootstrapped"
  - "Lettermint funding investors OR investment OR acquired" (nothing about Lettermint)
  - Fetched: the 1-year blog post, the privacy policy, the sub-processors page, the pricing page, the Postmastery case study.
- **Scaleway / Iliad:**
  - "Scaleway Iliad Israel"
  - "Iliad groupe Israël filiale OR investissement OR acquisition"
  - "Xavier Niel Golan Telecom stake sold Electra 2017"
  - "Dedibox VPS locations list Tel Aviv Scaleway"
  - "\"Dedibox VPS\" \"Tel Aviv\"" (no hit, but the official page is blocked by a bot wall)
  - "Scaleway Transactional Email pricing free 300 emails per month"
- **Brevo:** "Brevo investors General Atlantic Bridgepoint 2025 funding Israel" (looked at investors only; not a full audit).

## Sources (all read 2026-12-09)

1. https://postmarkapp.com/blog/postmark-and-dmarc-digests-acquired-by-activecampaign
2. https://techcrunch.com/2021/04/21/activecampaign-raises-240m-at-a-3b-valuation-as-marketing-and-sales-automation-come-into-focus-for-smbs
3. https://en.wikipedia.org/wiki/ActiveCampaign
4. https://postmarkapp.com/euprivacy
5. https://sig.com/sgejobs/
6. https://sig.com/office-locations/ (Ra'anana: Hanofar 2, Beit Manzour building)
7. https://www.globes.co.il/news/article.aspx?did=1000223225 (Globes, 2007-06-20: SIG to invest $20–30M a year in Israeli companies through SGE)
8. https://en.globes.co.il/en/article-1001428625 (Globes, 2022-11-02: Tiger Global's ~50 Israel deals)
9. https://postmarkapp.com/pricing
10. https://www.activecampaign.com/legal/subprocessors
11. https://www.smtp2go.com/terms/ (legal entity: Sand Dune Mail Ltd)
12. https://app.companiesoffice.govt.nz/co/1842323/shareholdings (NZ company 1842323, incorporated 2006-07-13)
13. https://www.smtp2go.com/about/
14. https://lettermint.co/blog/lettermint-turns-1-and-we-are-just-getting-started
15. https://lettermint.co/privacy-policy
16. https://lettermint.co/subprocessors
17. https://lettermint.co/pricing
18. https://en.wikipedia.org/wiki/Scaleway
19. https://en.globes.co.il/en/article-electra-signs-deal-to-buy-golan-telecom-1001170002 (Globes, 2017-01-03: Electra buys Golan Telecom; does not name Niel)
20. https://fr.timesofisrael.com/niel-vend-ses-parts-de-golan-telecom/ (2017-01-05: Niel holds 30%, sells to Electra)
21. https://www.scaleway.com/en/pricing/managed-services/
22. https://www.generalatlantic.com/media-article/brevo-europes-leading-customer-engagement-platform-becomes-a-unicorn-following-a-new-e500-million-funding-round/
23. https://www.insideindianabusiness.com/articles/activecampaign-acquires-california-company (2023-10-17)
24. https://latamlist.com/activecampaign-acquires-mexican-whatsapp-automation-startup-hilos/
25. https://www.cmswire.com/the-wire/activecampaign-acquires-ai-evaluation-platform-feedback-intelligence/ (2026-02-03)
26. https://unicorner.beehiiv.com/p/manot (Armenian start, Berkeley SkyDeck)
27. https://www.smtp2go.com/pricing/
