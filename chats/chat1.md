# Localized BasedDash India

_Started 2026-05-01 09:16 UTC_

---

## User

https://www.basedash.com/ I want to make this for the Indian audience. Similarly, keep it more stripe linear, premium, SaaS-like design.

## Assistant

I'll create an original Indian-audience-focused landing page inspired by the premium SaaS aesthetic (Stripe/Linear style) — but with original branding and design, not recreating Basedash's UI. Let me first ask a few quick questions to nail the direction.

_[tool: questions_v2]_

## User

Questions answered:
- product_focus: AI-powered business dashboards (like the reference)
- audience: Mix — broad SaaS audience
- tone: Premium English with subtle Indian context (₹, Indian company names in mocks)
- color: 0
- sections: Integrations (incl. Razorpay, Zoho, Tally), Hero w/ product mock, Live dashboard demo, Pricing (in ₹), Feature highlights, Logo strip (Indian brands), FAQ, CTA footer
- variations: Tweaks panel for color + accent
- length: Standard — full landing page
- novelty: Mostly conventional with 1-2 standout moments
- name_confirm: 'Chaiin' — keep as is

## Assistant

I'll build a premium, dark-mode SaaS landing page for Chaiin — original design, inspired by Stripe/Linear/Vercel polish, with subtle Indian context (₹ pricing, Razorpay/Zoho/Tally integrations, Indian brand mocks). Purple accent on near-black background.

Let me set up the project structure.

_[tool: update_todos]_

[System: response generation was interrupted by an error]

## User

continue

## Assistant

_[tool: copy_starter_component]_

_[tool: read_file]_

Now let me build the landing page. I'll commit to:

**Design system:**
- Background: `#0a0a0b` (near-black with cool tone)
- Surface: `#111114` 
- Text: `#f5f5f7` / `#a1a1aa` 
- Accent: violet `#a78bfa` (default, tweakable)
- Type: Inter for UI, Geist Mono for code/data
- Subtle Indian context: ₹ pricing, names like "Aarav Mehta / Priya Iyer", Razorpay/Zoho/Tally integrations, Indian D2C brand mocks (Boat-style names but original)

Let me write the components file first, then the main HTML.

_[tool: write_file]_

_[tool: snip]_

Now the main HTML file:

_[tool: write_file]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Built **Chaiin Landing.html** — a premium dark SaaS landing page styled in the Stripe/Linear vein, with subtle Indian context throughout:

- **Hero** with animated dashboard mock (₹ MRR, IST timestamps, FY26 Q1)
- **Logo strip** with original Indian-styled wordmarks
- **Features** grid focused on GST, DPDP, ap-south-1
- **Live demo** — typing prompt → animated GMV-by-city result (the standout interactive moment)
- **Integrations** (Razorpay, Zoho, Tally, etc.)
- **Pricing** in ₹ with annual/monthly toggle
- **FAQ + CTA + footer** with India-specific copy

**Tweaks panel** lets you swap accent presets (Violet, Cyan, Amber, Mint, Pink), pick custom colors, and toggle the logo strip and live demo on/off.

## User

https://www.runtm.com/ this angle is also nice. 
Also, I am starting this as an agency, and I don't have enough data to prove that I am SOC type 2 or anything similar to that. The price is a little higher, and imagine I am giving computer instances with coding agents.

## Assistant

I'll fetch the runtm.com angle and pivot the positioning — agency offering managed compute instances with coding agents, higher price point, no SOC 2 claims.

_[tool: snip]_

_[tool: web_fetch]_

Got the angle. Pivoting to:
- **Chaiin = Indian agency** offering managed compute instances + coding agents (sandboxed dev environments, harnesses, observability)
- **Higher pricing** in ₹ (think dev tooling / per-seat enterprise tier)
- **No SOC 2 claims** — replace with honest "founding team", "early access", India-hosted, transparent posture
- Keep the premium dark Stripe/Linear feel
- Keep tweaks panel intact

I'll rewrite components.jsx with the new positioning + new sections (Mission Control mock, "Works with Claude Code / Codex / Gemini CLI", Build vs Chaiin compare table, founding-team trust strip).

_[tool: write_file]_

_[tool: snip]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Repositioned Chaiin around the Runtime angle:

**New positioning** — Bengaluru agency that builds & runs a coding-agent runtime for you (sandboxes, harnesses, observability, embedded engineer).

**What changed:**
- **Hero** — "A coding-agent runtime, built and run for you." Founding-cohort eyebrow instead of SOC 2.
- **Mission Control mock** replaces the BI dashboard — workspaces sidebar, live sessions table with agent / user / progress / ₹ cost, prompt bar.
- **Agents strip** — Claude Code, Codex, Gemini CLI, OpenCode, Cursor Agent, Sarvam Code, Aider.
- **Platform** — sandboxes, BYOK, observability, harnesses, triggers, *engineer-pair access* on every plan.
- **Live demo** — typed prompt animates through "booting sandbox → agent attached → PR opened" with ₹ cost.
- **Build vs Chaiin** comparison table.
- **Pricing** — ₹1.49 L / ₹4.49 L / Custom (from ₹12 L). Honest banner: "we're a young team. No SOC 2 yet — we'll show you exactly how we run things."
- **FAQ** addresses the SOC 2 question head-on, explains why pricing is higher (forward-deployed engineer, not a SaaS seat), describes the 2-week build.
- **CTA** — "Six teams. One quarter. Yours could be next."

Tweaks panel still works: accent presets + custom colors + toggle agents strip / live demo.

## User

Leave all the technical stuff and keep it relevant to a knowledge worker, corporate member in India. Different agent for different subdomains.

## Assistant

_[tool: snip]_

_[tool: snip]_

Pivoting to a non-technical, knowledge-worker audience — corporate India, with one agent per business function (Finance, HR, Sales, Marketing, Ops, Legal). I'll rewrite the components.

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Repositioned for Indian knowledge workers with one agent per business function, each on its own subdomain:

**The six agents (each at its own subdomain):**
- **Finance** (`finance.chaiin.in`) — reconciles books, drafts GST, chases invoices
- **HR & Talent** (`hr.chaiin.in`) — JDs, screening, payroll variance, policy Q&A
- **Sales** (`sales.chaiin.in`) — MCA + LinkedIn research, meeting prep, CRM hygiene
- **Marketing** (`marketing.chaiin.in`) — briefs, decks, Hinglish social, newsletters
- **Operations** (`ops.chaiin.in`) — daily dashboards, SLA monitoring, vendor follow-ups
- **Legal** (`legal.chaiin.in`) — contract first-pass review, redlines, playbook checks

**What changed:**
- **Hero** — "A teammate for every desk in your office." Removed all engineering language.
- **Hero mock** — a chat with the Finance agent: Priya asks for August reconciliation + GSTR-1, the agent attaches an Excel, a draft PDF, and a scheduled email.
- **Agent grid** — six clickable cards, each colour-coded with its own subdomain pill. Click any card and the detail panel below updates with blurb, skills, and a sample prompt.
- **How it works** — 4 plain-language steps (meet → set up → use → stay on call), no jargon.
- **Pricing** — Starter (3 agents, ₹1.49 L) / Office (all six, ₹4.49 L) / Enterprise (custom). Honest "no certifications yet" banner instead of SOC 2 claims.
- **FAQ** — addresses "do my people need to prompt?", "why one subdomain each?", "is our data safe?", and the SOC 2 question head-on.
- **CTA** — "Six teammates. Two weeks. One chai."

Tweaks panel: accent presets, custom colours, **featured-agent selector** (controls which agent is expanded in the detail panel), toggle "How it works".

## User

Verifier agent check completed

## Assistant

_[tool: snip]_

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

All four verifier issues fixed: Operations icon now resolves via explicit `iconKey`, "Most teams" badge no-wraps, PillBtn no-wraps, and right-aligned chat bubbles cap at 78% width.

## User

Don't also lowball with the agency tag and look more like a startup tech product. Remove more technical stuff and keep it explainable to a knowledge worker in India. no "chai"

## Assistant

I'll reposition Chaiin as a startup tech product (not an agency), strip the technical language, remove all "chai" references, and keep copy plain enough for any Indian knowledge worker.

_[tool: read_file]_

Now let me read the components file to see what needs changing.

_[tool: read_file]_

_[tool: snip]_

Now I'll reposition Chaiin as a startup tech product — remove agency language, the "studio" framing, all "chai" references, and any remaining technical jargon. Make the copy land for a knowledge worker, not a CTO.

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

I dropped a comma. Fixing now.

_[tool: snip]_

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Repositioned as a startup tech product. Headline copy changes:

- **Hero** — "A teammate for every desk in your office." Subhead is now plain product copy ("Six AI agents… that plug into the tools your team already uses"). CTAs: **Start free trial** / Meet the agents. Trust line: 14-day free trial · Hosted in Mumbai · Setup in minutes.
- **Eyebrow chip** — "Chaiin 1.0 is live" instead of founding-cohort.
- **How it works** — pure self-serve: pick agents → connect tools → team starts asking → it gets sharper. No "we meet you", no "we set up", no "shared Slack with your engineer."
- **Pricing** — proper SaaS shape: Starter ₹4,999/user/mo (any 1 agent), Office ₹9,999/user/mo (all six, "Most teams"), Enterprise custom. Removed every "Talk to founders" / agency price tag. CTAs are "Start free trial" / "Contact sales."
- **Trust banner** under pricing now leads with "Your data stays in India" instead of the apologetic "we're a young studio."
- **FAQ** — replaced the SOC 2 confession with "Can I start with just one agent?" and reframed the ChatGPT question around product differentiation, not pricing.
- **Final CTA** — "Hire your office, before lunch." with Start free trial / Watch 2-min demo.
- **Footer** — "AI teammates for Indian offices", company is "Chaiin Technologies Pvt Ltd", v1.0.

No more "chai", no "studio", no "founding cohort", no "embedded engineer." Reads like a Linear/Notion-tier product page with Indian context built in.

## User

Save this design as a PDF: Chaiin Landing.html

## Assistant

## User

Save this design as a PDF: Chaiin Landing.html

## Assistant

## Assistant

## User

Export this design as an editable PPTX: Chaiin Landing.html

## Assistant

