# Trades prelaunch — section-by-section review

Owner direction October 10, 2026: iterate section by section and copy by copy.
Header/hero present-tense copy approved by Justynn October 10, 2026 at 19:12 Denver;
owner also requested working links. Later sections remain unapproved. Do not interpret implementation of a
draft as copy approval, public launch authorization or readiness of live dispatch.

## Iteration 01 — header and hero only

Route: `/trades/`. The corporate homepage stays unchanged. No new dependencies,
external fonts, analytics, forms or network APIs. HTML/CSS only. It is noindex,
but noindex is not access control. Do not put private product/customer data here.

Review in this order:

1. Audience: property managers / housing operators and established trade firms.
2. Eyebrow: `PROPERTY MAINTENANCE. CONNECTED.`
3. Headline: `Every request. A clear next step.`
4. Supporting line: `Property maintenance moves forward—from the first report to the finished job.`
5. Description: `Twistor Trades connects residents, property teams, and trusted service providers in one place.`
6. CTAs: `Get early access` and `Bring your trade business`. Both open their
   audience-specific status panels using native fragment links and CSS :target.
   Panels explain registration is closed; no data collection or false enrollment.
   Header `How it works` navigates to the sample request card.
7. Visual: midnight navy, existing Twistor blue, pale green accent; one clearly
   labeled fictional work order. This is a proposed direction, not approved brand.

October 10 revision: owner requested customer-facing production copy and asked
to apply the proposed revision. Removed internal iteration/development language
from the page; retain a discreet sample-request label. No launch approval implied.
Follow-up owner direction: all customer copy uses present tense. Workflow labels
now use active present-tense verbs. The v3 HTML filename provides a distinct
review link; it does not change the section scope or activate live service.
V4 makes all navigation actionable: brand/home, skip link, workflow anchor,
both audience panels, cross-panel navigation and return links. The export points
the brand link at the local overview so it works without a web server. Source
continues to use the corporate homepage. No JavaScript is required.

Acceptance for this iteration: owner agrees with target audience and wording,
then desktop/mobile visual review, readable type, functioning anchor navigation
and keyboard focus. Keep this section revisable; do not expand until feedback.

## Queued iterations — not implemented

| Iteration | Section | Review decision |
|---|---|---|
| 02 | Interactive request walkthrough | Exact steps, claims and example text |
| 03 | Property-manager and provider value | Separate specific benefits without invented results |
| 04 | Signup and privacy copy | Fields, consent, endpoint, retention/contact and confirmed storage |
| 05 | Reveal/countdown | Owner-approved date and event; zero never unlocks the application |
| 06 | FAQ and footer | Pricing/availability limits, support path and legal identity |
| 07 | Whole-page launch check | Mobile/keyboard, real signup, HTTPS, approved DNS and protected app |

Implementation approach: draft one section; review its copy; revise; review
visuals/behavior; record approval with evidence; then proceed. An approval for one
section is not approval for the entire page or deployment.

## Iteration 04 draft: early access by email (December 11, 2026)

Owner asked for a working Trades signup path. This draft opens both
audience panels with a mailto link to holla@twistor.co (subjects
"Twistor Trades early access" and "Twistor Trades provider access").
The page itself still has no form, script, storage or network call, so
the activation boundaries below still hold. The copy is a draft for
owner review, not approved copy, and the twistortrades.co mirror does
not change until it is rebuilt from this source.

## Activation boundaries

Domain ownership, hosting target and DNS are not verified. Signup storage and
email delivery remain unconnected. No date, waitlist count, testimonial, customer
logo, scarcity claim or payment promise may be fabricated. A future capture form
must return success only after durable server confirmation, with error/retry,
duplicate-submit protection, consent and a monitored opt-out/deletion contact.
LBT-OS stays behind authentication; do not expose admin functionality by DNS.

## Verification in this environment

Run `npm run build` and `git diff --check`. The existing marketing scope guard
must pass. Browser visual QA is unavailable in this managed runtime without its
supported browser-control capability. Do not label CSS breakpoints as tested
device screenshots. A self-contained HTML export supports owner visual review.
