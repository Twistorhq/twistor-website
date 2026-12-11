# Agent-Readiness Audit: offer page draft

Prepared by Twistor Holdings LLC

Status: DRAFT ONLY. Not routed, not published as a page. The $750 price
was approved by the founder Dec 11, 2026 (TW-1849) and is live in
llms.txt, the agent card, and offers.json; this page draft still
needs its own publish word.
Ticket TW-1849, Dec 11, 2026. Sits beside the Visibility Fix ($350,
48 hours) and the GEO lane in the existing offer ladder. Canonical
offer data: public/offers.json, mirrored in llms.txt, the agent card,
and Dre's MCP server catalog so surfaces never disagree.

## Page copy draft

### Your next customer may send an agent first.

People already ask AI agents and AI search to find, compare, and book.
If an agent cannot read your site, verify what you sell, or find the
next step, you are not in the answer. The Agent-Readiness Audit scores
exactly that surface and hands you the fix list ranked by impact.

### What we check

- llms.txt at your root: present, with name, summary, and sections
  linking the real public pages.
- Agent card at /.well-known/agent-card.json: valid JSON naming the
  site, description, URL, version, capabilities, and skills.
- robots.txt posture: explicit for AI search and user agents versus
  training crawlers.
- Structured data (JSON-LD) on the home page.
- sitemap.xml present and referenced from robots.txt.
- Public pages readable without JavaScript execution.
- The site served over HTTPS.

That is the full checker list. It does not judge metadata accuracy,
contact paths, or demo labeling; those stay human review.

### What we will never do

No invisible ads. No cloaking. No sponsored content hidden in files
for machines to read and act on. Everything we publish for agents is
visible to humans too. That is the line, and it is also the product:
agents and people reading the same true page.

### Proof

This front door is built for Twistor's own properties (twistor.co,
ourlgcy.family, social.twistor.co) and publishes with their deploys;
until each deploy lands, that property's llms.txt is not live. We
audit you against the standard we ship, and the proof line only
claims a property once its front door is actually serving.

### Price and next step

$750 fixed. You get the scored audit and the ranked fix list. Fixes
can ride the Visibility Fix lane where they fit.

Email holla@twistor.co with subject "Agent-Readiness Audit". A human
replies.

## Placement notes for approval

- Proposed home: a section beside the Visibility Fix and GEO offers,
  or its own page at /agent-readiness/ once approved. Not built as a
  route in this branch on purpose: draft first, publish on his word.
- Proposed price $750 matches the Paid Ads Audit rung. Founder call.
- The checker and MCP server are Dre's half of TW-1849. This page
  names exactly what his checker verifies, per the ticket contract.
