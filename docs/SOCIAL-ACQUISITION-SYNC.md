# Marqués — social acquisition synchronization (draft)

This change adds a single four-language social navigation bar to the existing site, corrects the corporate LinkedIn identity, maps the four verified corporate profiles to Organization `sameAs`, and tracks `social_profile_click` using the existing consented GA4 setup. Do not mark this interest event or `enquiry_open` as a lead.

For the existing Zoho public iframe forms, consented visitors arriving from Facebook, Instagram, LinkedIn or Pinterest can carry a **network-only** label through internal pages in session storage. On opening a form, append Zoho's documented `referrername` parameter with the approved network and originating section, e.g. `facebook_residency`. This is a source/section label only; General Enquiry serves several programs, so use its required Program of interest field to qualify the submitted lead. Unknown sources and withdrawal clear attribution. There is no form content or individual identifier in this parameter. Visitors who do not consent retain unmodified forms.

## Before publication and before claiming conversion tracking

1. Review the site's footer links on desktop/mobile and the localized label in English, Spanish, French and Simplified Chinese.
2. Verify the matching public business profile links and the organization schema. Confirm Instagram's clickable website field points to `https://marquescr.com/insights?utm_source=instagram&utm_medium=organic_social&utm_campaign=costa_rica_second_base&utm_content=profile` (not just text in its bio). Do not replace an unrelated personal profile or an existing useful link without review.
3. Verify the actual form's submission report contains the Referral Name column. In a private, consented test session with `?utm_source=facebook&utm_medium=organic_social`, open the private enquiry, navigate from the tagged Insights page to Residency, check its form URL ends in `referrername=facebook_residency`, submit one clearly labeled authorized test request, verify that the completed entry contains that referral, and exclude this test from commercial reporting. No live form was submitted during this draft. Repeat for callback / property enquiry only if necessary. A form load, open, or submit-button click is not evidence of confirmed submission.
4. Native Zoho PostMessage/GTM tracking is listed on paid plans. Do not upgrade. If verified referral labels are available on the existing Free plan, use completed form entries per referral as the conversion source of truth, and GA4 for visits and intent. Keep confirmed `generate_lead` on the existing partner enquiry only; do not fabricate a Zoho submission event. Consider a provider-supported return/thank-you flow only if confirmed available in the existing account and if it can distinguish real submission from a direct page visit without collecting personal data. No live configuration changes yet.
5. In Zoho CRM maintain source, description, status and corresponding opportunity on qualification. A Zoho Forms referral is not proof of automatic CRM integration. Reconcile form entries and CRM leads instead of assuming every visitor is a contact.

## Sources

- Zoho documented referral parameter: https://help.zoho.com/portal/en/kb/forms/embedding-forms/embedding-forms-in-webpages/articles/tracking-referrals
- Zoho tracking options: https://help.zoho.com/portal/en/kb/forms/tracking-in-zoho-forms/overview/articles/choose-the-right-tracking
- Zoho pricing: https://www.zoho.com/forms/pricing.html

The Insights article CTA also opens the existing private enquiry form; WhatsApp and email remain available. The required Program of interest identifies the type of enquiry.

No new dependency, tracking vendor, budget, ad, or social post is introduced.
