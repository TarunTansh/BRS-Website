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
Public visitor counters have been removed site-wide; use GA4 page-path reports
for visit counts.

Before publishing, in GA4 Admin > Data streams > this Web stream, disable
Enhanced measurement to avoid additional automatic events and raw link/form/
search URL collection beyond the shared script. Also leave Google signals and
advertising personalization disabled in the property's settings. Automatic
session and engagement events may still be recorded by GA4.

After publishing, visit a production page and check Reports > Realtime.
Use Pages and screens with Page path to isolate `/lucknow-intereview-details/`;
standard reports may take 24–48 hours. A `contact_click` does not prove an
actual call. Do not send local validation traffic to the production property.
Validate the shared script using `node --test tests/analytics.test.cjs`.

## ReadyAssist service-partner page

`/readyassist-partner/` is a mobile-first Hindi BRS information page, linked
from the Hindi career-guides page and included in the sitemap. The supplied
poster is a visual reference, not proof of an official BRS–ReadyAssist tie-up.
The page directs visitors to the official Mec+ app and information page.
Yusuf's BRS assistance card is at the bottom with call and WhatsApp buttons
using +91 93362 24197, including the existing call icon and licensed WhatsApp
logo. It is not a ReadyAssist customer-support number. The former generic
BRS guidance and vendor-registration block is not included.
Mec+ is a service-partner workflow, not
a guaranteed salaried vacancy. Do not promise guaranteed income, order volumes, free onboarding,
or approval. Network and earnings figures are attributed company claims.
The simplified page introduces ReadyAssist to first-time visitors: what the
company does and what a service partner means, why join, and how to get started.
The hero leads to the explanation, not an app-install pitch. Mec+ is introduced
as the partner tool only in the final section. App-store links and registration videos
come from ReadyAssist's official Mec+ page. The owner confirmed that in-app
registration can be completed in one minute; this does not promise one-minute
ReadyAssist approval or completed onboarding. The owner also confirmed that
partners start receiving work after registration; the page relates this to
their service area and skills, without promising an order volume.
The owner-supplied partner infographic adds service categories (including
AC minor repairs, battery/tyre replacement, emergency fuel, and key unlock)
and technical/operational support and long-term business opportunities.
These appear within the existing about/benefits sections; no WhatsApp message,
example, or prefilled text is added. Yusuf's contact links remain unchanged.
The About section displays the owner-supplied ReadyAssist statistics:
3.0M+ vehicles served, 19K+ pincodes covered, 11K+ service partners, and
4.0M+ subscribed users. Preserve these distinct metrics and attribute them
to ReadyAssist; do not present them as independently audited figures.
The shared analytics script is included;
no application data or payment is collected locally.

## Tata Motors Lucknow-edition candidate page

`https://bharatrojgarsewa.com/lucknow-intereview-details/` is a Hindi-first Lucknow
job-opening information page based on the owner-supplied Pune and updated
Gujarat Tata Motors / Quess PDFs. Use Mahotsav / महोत्सव branding throughout,
not mela / मेला. The edition label is "लखनऊ संस्करण — जनवरी 2027".
The owner confirmed that this event is exclusively for Tata Motors jobs.
The hero and sharing descriptions state this; Pune and Gujarat remain the
job locations, separate from the Lucknow event venue.
The owner confirmed the event details:
Sunday, 10 January 2027, at Quess Corp, Office No. 704, 7th Floor,
Ratan Square Building, Vidhan Sabha Marg, Lucknow. The nearest landmark is
Passport Seva Kendra, Vidhan Sabha Marg. The event venue Maps link is
`https://maps.app.goo.gl/VD93LEzhUJ4sRCmz8`.
The former generic city-edition directory was removed without a redirect,
as requested by the owner.
Three visible event-detail blocks show date, time, and venue address.
The Google Maps button is part of the venue card, below the landmark.
The owner-confirmed time is 9:30 AM to 5:30 PM.
Do not invent a registration process. Plant and university addresses remain explicitly
separate from the Lucknow Mahotsav venue.
A resume-upload section below the event details links to the owner-supplied
`https://resume.bharatrojgarsewa.com` in a new tab. Uploads are handled on that
separate site, not by this static page. The owner confirmed that resume
upload is mandatory; the hero, upload section, and sharing descriptions
must clearly state this requirement.
Yusuf's assistance card is at the bottom of the page, with call and WhatsApp
buttons using the same owner-confirmed number, +91 93362 24197.
The presentation prioritizes jobs, monthly payment, eligibility,
work and benefits; diploma details are secondary, in an expandable section.
The source describes paid on-the-job training, so retain the stipend label and
do not imply permanent employment or unconditional salary.
Quess appears only as the owner-confirmed event venue, not as job branding;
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
Neither this page nor the Mahotsav companies page loads a public visitor
counter. All candidate information remains readable without JavaScript.
Visual styling uses blue headings, white cards on a light background, green
payment/contact highlights, and a separated document checklist for both job
locations. Keep the single-column layout and readable mobile font sizes.
The owner-confirmed notice states that the Mahotsav is completely free.
This refers to the event, not the subsidized canteen and transport at the jobs.

For later events, create separate city/date pages using the same layout and
verified job details. Keep this URL specific to the 10 January 2027 Lucknow
event; update metadata and sitemap when publishing additional pages.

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
