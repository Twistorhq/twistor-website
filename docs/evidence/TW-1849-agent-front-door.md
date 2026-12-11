# TW-1849 agent front door evidence (Sofia half)

Prepared by Twistor Holdings LLC. Dec 11, 2026. Build and local proof
only. Deploy is the founder's separate word. Nothing published.

## Surfaces built, branch sofia/tw-1849-agent-front-door in each repo

- twistor-website (twistor.co): public/llms.txt,
  public/.well-known/agent-card.json, public/offers.json (canonical
  offer catalog), public/robots.txt, public/sitemap.xml, homepage
  JSON-LD Organization/WebSite, audit offer draft at
  docs/agent-readiness-audit-offer-draft.md (draft only, not routed).
- ourlgcy-demo (ourlgcy.family): llms.txt, .well-known/agent-card.json,
  robots.txt AI posture added (existing disallows kept), build_site.py
  allowlist extended so both files publish, test added. Homepage
  JSON-LD already present on main.
- twistor-social-site (social.twistor.co): public/llms.txt,
  public/.well-known/agent-card.json, public/robots.txt,
  public/sitemap.xml, homepage JSON-LD. Static files only; launch
  gates untouched, not-live status stated plainly.

Facts verified against the live sites Dec 11, 2026 before writing:
product status and pricing on twistor.co, demo-data labeling and
member privacy on ourlgcy.family, Jan 1, 2027 launch and not-live
verification on social.twistor.co. Agent cards state agentEndpoint
null: no endpoint is claimed that does not exist. Sales layer carries
offers, pricing, fit, proof, and the exact email next step, visible
to humans in the same files. No hidden content, no cloaking.

## Proof run locally

- node tests/tw1849-agent-front-door.test.cjs (website): passed.
- node tests/tw1849-agent-front-door.test.cjs (social): passed.
- LGCY pytest qa/site/test_build_site.py: 3 passed. Ruff check and
  format check clean on both edited Python files.
- Astro build website: 13 pages, dist carries llms.txt, offers.json,
  robots.txt, sitemap.xml, .well-known/agent-card.json, homepage
  JSON-LD present in dist/index.html.
- Astro build social: 1 page, same static set in dist, JSON-LD in
  dist/social/index.html.
- LGCY build_site.py: 88 files, llms.txt and .well-known/agent-card.json
  in the published set.
- Local serve of both dist folders: llms.txt, agent-card.json,
  robots.txt, sitemap.xml all 200 with correct content types.
- Zero em-dashes in every authored surface file, asserted in tests.

## Open founder calls

- Agent-Readiness Audit price proposed at $750 fixed, matching the
  Paid Ads Audit rung. Approval needed before publish.
- Robots posture proposed: AI search and user agents welcomed on
  public pages, training crawlers (GPTBot, ClaudeBot,
  Google-Extended, CCBot) disallowed.
- Deploy of all three branches is his separate word.
