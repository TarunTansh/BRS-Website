# 🚀 Deployment Guide - FREE with GitHub Pages

## Google Analytics 4

All 34 standalone HTML pages load the shared `analytics.js` using measurement
ID `G-8FQNEKGXCZ`. The embedded candidate-map animation is not separately
instrumented, to avoid counting its iframe as another page view.
Tracking runs only over HTTPS on `bharatrojgarsewa.com` and
`www.bharatrojgarsewa.com`; local previews and embedded pages do not count.
Global Privacy Control and Do Not Track signals disable this GA4 integration.

The owner chose automatic loading without an Allow/Reject banner. This is a
technical configuration, not confirmation of a lawful basis for all visitors.
Reassess consent requirements before deployment and as applicable laws change.
English and Indonesian privacy policies disclose analytics/cookies and controls.
Google signals and advertising personalization are disabled.

The integration sends one explicit `page_view`, `contact_click` (phone/email/
WhatsApp method only), and `map_click`, with no form values or contact recipients.
Page URLs omit queries/fragments; referrers include only the origin.
Only allowlisted `utm_source`/`utm_medium` values are used, with the page path as
the campaign name. Other campaign parameters are deliberately not collected.
The ProveSource public counter remains independent and is not a GA4 report.

Before publishing, in GA4 Admin > Data streams > this Web stream, disable
Enhanced measurement to avoid additional automatic events and raw link/form/
search URL collection beyond the shared script. Also leave Google signals and
advertising personalization disabled in the property's settings. Automatic
session and engagement events may still be recorded by GA4.

After publishing, visit a production page and check Reports > Realtime.
Use Pages and screens with Page path to isolate `/mahotsav-city-edition/`;
standard reports may take 24–48 hours. A `contact_click` does not prove an
actual call. Do not send local validation traffic to the production property.
Validate the shared script using `node --test tests/analytics.test.cjs`.

## Tata Motors city-edition candidate page

`https://bharatrojgarsewa.com/mahotsav-city-edition/` is a Hindi-first generic
job-opening information page based on the owner-supplied Pune and updated
Gujarat Tata Motors / Quess PDFs. Use Mahotsav / महोत्सव branding throughout,
not mela / मेला. It has no confirmed Mahotsav city, date, time,
venue, or registration process. Plant and university addresses are explicitly
not Mahotsav venues.
Four visible event-detail blocks show date, time, venue address, and Google
Maps link as "to be shared soon", as requested by the owner. Replace these
placeholders with confirmed details before directing candidates to attend.
The Maps placeholder is plain text, not a broken link; add an actual anchor
only once the correct event venue URL is supplied.
The presentation prioritizes jobs, monthly payment, eligibility,
work and benefits; diploma details are secondary, in an expandable section.
The source describes paid on-the-job training, so retain the stipend label and
do not imply permanent employment or unconditional salary.
The owner requested omitting Quess branding from the candidate-facing page;
this does not establish direct Tata Motors employment.
Do not add Event or JobPosting markup until suitable verified
event/vacancy information is available.

Pune: age 18 to under 23, INR 17,350 stipend plus INR 1,500 attendance bonus.
Gujarat: age 18 to under 24.5, INR 14,670 stipend plus INR 2,500 attendance
bonus; Ganpat University is named only for Gujarat. Both accept 12th pass
(all streams) or eligible two-year ITI, with 40% female / 50% male passing
marks. Retention allowances are one-time payments, not monthly pay.
Canteen/transport are subsidized, not free. The owner confirmed the document
checklist applies to both Pune and Gujarat, including originals, two photocopies
of each document, four passport-size photos, shoes and formal clothing.
The PDFs' vendor contact is not published as the Mahotsav organizer.
All candidate enquiries go to Yusuf, Head of Operations, Bharat Rojgar Sewa,
at +91 93362 24197 through a tap-to-call link in the contact section.
The hero uses the existing Tata Motors Mahotsav logo asset once;
the page header retains Bharat Rojgar Sewa as the organizer.
The mobile-first layout is a single readable column with payment and eligibility
visible in each job card. Yusuf's call link appears near the top. Plant
addresses/maps, the full ITI trade list, and diploma details are expandable
without JavaScript. No source job details are removed by this simplification.
The footer uses the same external ProveSrc visitor-counter script and
configuration as the existing Mahotsav companies page. Only the counter
requires that third-party service; all candidate information remains readable
if it is blocked or unavailable. The counter is hidden when printing.
Visual styling uses blue headings, white cards on a light background, green
payment/contact highlights, and a separated document checklist for both job
locations. Keep the single-column layout and readable mobile font sizes.
The owner-confirmed notice states that the Mahotsav is completely free.
This refers to the event, not the subsidized canteen and transport at the jobs.

Once event details are confirmed, create separate city/date pages using the
same layout and verified job details. Keep this generic page distinct from
those event-specific pages; update metadata and sitemap when publishing them.

## Homepage office addresses

The English, Hindi, and Indonesian homepage contact sections list the
owner-provided Lucknow, Mumbai, and Ballia office addresses. The Mumbai heading
uses the short city label; its full address retains Ambernath and Thane.
Keep all three language versions synchronized when
an address changes. These addresses are not added to the overseas-jobs page.
Each homepage's existing Organization JSON-LD includes the same three office
locations as Place entities with PostalAddress data and stable shared IDs.
The Mumbai office's address locality remains Ambernath, Thane. Update the
structured data alongside the visible addresses in all languages. Coordinates,
opening hours, and office-specific phone numbers are omitted until confirmed.
Structured data helps search engines understand locations; it does not create
Google Business Profiles or guarantee local rankings or rich results.

## Candidate overseas-jobs page

After deploying, share `https://bharatrojgarsewa.com/videsh-jobs.html` with
candidates. This Hindi-only information page lists 15 roles from the supplied
job cards. Each card includes its employer, location, salary, working
hours, food, accommodation, visa, airfare, transportation, medical insurance,
and overtime. Yusuf's candidate contact appears once at the top, below the page
title, not in each card. His phone number is a tap-to-call `tel:` link; there
are no WhatsApp or external website links.
The top contact panel also states the owner's policy that Bharat Rojgar Sewa
does not charge candidates any fees. This statement concerns Bharat Rojgar
Sewa's charges, not unspecified third-party costs.
Search and social metadata use a consistent, country-neutral Hindi title and
description covering overseas jobs, salary/INR information, benefits, and BRS's no-fee
policy. Canonical, Open Graph, and Twitter URLs point to this page's public
URL. Share previews use the existing 1200 × 630 PNG brand image with Hindi
alternative text. Keep country names out of metadata; update it when the page's content
change; it does not promise confirmed vacancies or guaranteed placement.
Opening counts, processing time, passport-category details, lengthy
disclaimers, and exchange-rate explanations are intentionally omitted.
It has no application buttons, navigation links, introductory summary, or
common compilation-date banner.
There is no common job-conditions section. The entire page is readable without
JavaScript.
Cards form a single continuous list without country or job-category headings;
each card retains its job title and location.
Cards use a green accent, highlighted salary panel, and separated benefit
fields. Mobile shows one card at a time in the normal page flow with subtle
dividers between cards; wider screens use two columns. Smooth programmatic
scrolling respects reduced-motion preferences; no forced scroll snapping,
nested scrolling, or animation is used.

The owner's candidate-facing benefit update specifies free accommodation for
all roles and free food only for the 12 roles originally marked with a food
allowance. Food remains unavailable for the building inspector, civil engineer,
and carpet supervisor. Visa and airfare are displayed as "दिया जाएगा".
The owner also specifies free transportation and medical insurance for all
15 roles; both benefits are listed individually inside every card.

The supplied cards are the source, not a live vacancy feed. Before sharing,
confirm current availability and update the roles, salaries, hours,
food arrangements and each card's terms in
`videsh-jobs.html`. Salary periods, fees, qualifications, and contract lengths
are not specified in the cards and must not be inferred. Keep the sitemap's
modification date current when updating this page.

Each stated salary also shows an indicative INR equivalent using ExchangeRate-API
rates dated 26 December 2026: INR 24.785727 per SAR and INR 25.308775 per AED,
rounded to the nearest INR 100. Rate provenance is recorded here, not on the
candidate page. Refresh each card's INR amount and this documented rate and date
together when changing the source salary or exchange-rate snapshot.
No INR amount is inferred for salaries to be
decided after interview. These are static estimates, not live exchange rates or
guaranteed take-home pay.

## Cost: **₹0 (Completely FREE!)**

Your website is already on GitHub. Now enable GitHub Pages:

---

## Step 1: Enable GitHub Pages (2 minutes)

1. Go to: **https://github.com/TarunTansh/BRS-Website/settings/pages**

2. Under "Build and deployment":
   - **Source**: Deploy from a branch
   - **Branch**: `main` 
   - **Folder**: `/ (root)`

3. Click **Save**

4. Wait 1-2 minutes. Your site will be live at:
   ```
   https://taruntansh.github.io/BRS-Website/
   ```

---

## Step 2: Connect Your GoDaddy Domain (5 minutes)

### A. Add Custom Domain in GitHub

1. Go back to: **https://github.com/TarunTansh/BRS-Website/settings/pages**

2. Under "Custom domain", enter:
   ```
   bharatrojgarsewa.com
   ```

3. Click **Save** (ignore any DNS errors for now)

4. ✅ Check **Enforce HTTPS** (free SSL certificate!)

### B. Update DNS in GoDaddy

1. Login to **GoDaddy.com** → My Products → DNS

2. **Delete** any existing A records for `@` (root domain)

3. **Add these 4 A records** (point to GitHub):
   ```
   Type: A    Name: @    Value: 185.199.108.153
   Type: A    Name: @    Value: 185.199.109.153
   Type: A    Name: @    Value: 185.199.110.153
   Type: A    Name: @    Value: 185.199.111.153
   ```

4. **Add CNAME record** for www subdomain:
   ```
   Type: CNAME    Name: www    Value: taruntansh.github.io
   ```

5. **Save** all DNS records

6. Wait **10-30 minutes** for DNS propagation

---

## Step 3: Verify Deployment

After DNS propagates (10-30 minutes):

1. Visit: **https://bharatrojgarsewa.com** ✅
2. Visit: **https://www.bharatrojgarsewa.com** ✅

Both should show your website with FREE HTTPS!

---

## 💰 Cost Comparison

| Platform | Monthly Cost | SSL | Custom Domain |
|----------|-------------|-----|---------------|
| **GitHub Pages** | **₹0** | ✅ Free | ✅ Yes |
| GCP Storage | ₹50-200 | ❌ Extra | ✅ Yes |
| GCP Load Balancer | ₹1,500+ | ✅ Yes | ✅ Yes |
| Vercel | ₹0-₹1,600 | ✅ Free | ✅ Yes |

---

## 🔄 Future Updates

To update your website:

```bash
# 1. Make changes to your files
# 2. Commit and push
git add .
git commit -m "Update website"
git push origin main

# 3. Wait 1-2 minutes - automatically deployed!
```

---

## ✅ Advantages of GitHub Pages

- ✨ **100% FREE** (no hidden costs)
- 🔒 **Free SSL/HTTPS** certificate
- 🚀 **Fast CDN** (GitHub's global network)
- 🔄 **Auto-deploy** on every push
- 📊 **100GB bandwidth/month** FREE
- ⚡ **No maintenance** required

---

## 📞 Need Help?

If DNS doesn't work after 30 minutes, check:
1. GoDaddy DNS settings are saved correctly
2. Clear browser cache (Cmd+Shift+R)
3. Check DNS propagation: https://www.whatsmydns.net/#A/bharatrojgarsewa.com
