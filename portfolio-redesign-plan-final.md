# Portfolio Redesign: Final Plan for Antigravity

Site: ahmadimran.vercel.app. Owner: Ahmad Imran. Date: 15 December 2026.

This file is written to be given to Antigravity as is. Section 0 tells the agent how to behave. Everything after it is the spec.

---

## 0. Instructions for the coding agent

Read this whole file before you touch any code.

### 0.1 Hard rules

1. **Never invent content.** Do not make up project details, numbers, quotes, dates, client names, or results. Every fact comes from this file or from a content file the owner fills in. If a fact is missing, leave a `TODO_AHMAD` marker and move on.
2. **Never invent numbers.** Numbers live only in `content/metrics.ts` (section 8). Components read from that file. No number is typed directly into a component.
3. **No em dashes and no arrow symbols** in any copy, code comment, or commit message. Use commas, colons, periods, or the word "to".
4. **Content is data, layout is code.** Text for the failure log, projects, and experience lives in `content/`. Components never hold long text.
5. **One component per section.** Do not put the page into one `page.tsx` file.
6. **Plain comments.** Write code comments in simple, plain English that explains what each block does and why.
7. **Do not change** environment variables, deployment settings, the domain, or the existing form backend unless a phase says so.
8. **Do not delete** an existing route until Phase 0's report has been reviewed and the phase that deletes it says so.
9. **One git commit per phase**, with a clear message in the form `phase N: what changed`. Create a branch called `redesign/final` and work on it. Do not commit to `main`.
10. **Stop points.** Stop after Phase 0 and after Phase 3 and give a short report. Wait for approval at both. Run Phases 4 to 9 in one go unless a check fails, then stop and report the failure.

### 0.2 Order of work

Simplest working version first, then improve step by step. Phase 1 builds the page in the final order with plain styling. Later phases add the design system, the hero background, and polish, one at a time. In every phase report, say why that phase was needed.

---

## 1. The one belief

Within 10 seconds a visitor should believe: **this person debugs agents like an engineer.**

Every section either supports that or gets cut. The old site said "I build AI agents", which every AI freelancer says. The proof is in the failures and fixes, so the site is built around them.

Visitors, in order of importance:

1. Founders and hiring managers at target companies.
2. Freelance clients with a project.
3. People who arrive from a LinkedIn post.

Primary action: email.

---

## 2. Locked decisions

| Area | Decision |
|---|---|
| Theme | Dark only. Remove the light/dark toggle and the theme provider code that supports it. |
| Font | Satoshi (Fontshare) for all text. One mono font (Geist Mono) for code and traces only. Replaces Geist and Inter. |
| Background | React Bits Gradient ASCII, hero section only. |
| Accent | One warm accent, amber. No mint green. |
| Width | 720px reading column, 1100px grid. Nothing else. |
| Order | Hero, Failure Log, Experience, Projects, About, Contact, Footer. |
| Featured projects | SentryLoop, Triax, CogniLead. Lumen is a smaller fourth card. |
| Earlier builds | AskMyDocs and Captur become one line of links. Delete their empty project pages. |
| Contact | Email first. Form has name, email, message only. |
| Numbers | Every number is tagged `measured` or `estimated` and has a one-line basis. See section 8. |

### Cut completely

Bracket labels such as `[ ABOUT ME ]`, the floating pill nav, pill tags, the fake terminal window, the scrolling tech marquee, the numbered 01 to 06 process list, the "0 to 1" hero line, "Book A Call", the phones and RC cars paragraph, the light theme.

---

## 3. Design system

### 3.1 Color tokens

Define as CSS variables on `:root`.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0B0C` | Page background |
| `--surface` | `#131315` | Cards, code blocks |
| `--border` | `#232326` | 1px borders |
| `--text` | `#F2F0EB` | Main text |
| `--muted` | `#9A9A9F` | Secondary text |
| `--accent` | `#F5A524` | Links, the one button, ASCII glow |

Rule: the accent appears on one button, on links, and in the ASCII glow. Nowhere else.

### 3.2 Typography (Satoshi)

Get Satoshi from Fontshare. Download the woff2 files into `/public/fonts/` and load them with `next/font/local`. Use weights 400, 500 and 700 only. Read the license text on the Fontshare page and put a one-line note about it in the project README. Do not load the font from a third-party CDN.

| Element | Desktop / mobile | Weight | Tracking |
|---|---|---|---|
| Hero headline | 72px / 40px | 500 | -0.03em |
| H2 | 36px / 28px | 500 | -0.01em |
| H3 | 22px / 20px | 500 | 0 |
| Body | 17px, line-height 1.65 | 400 | 0 |
| Small | 14px | 400 | 0 |
| Mono | 14px | 400 | 0 |

Tight tracking is for the hero only. Do not use eyebrow labels above headings. The H2 is the label.

### 3.3 Layout

- Section padding: 120px top and bottom on desktop, 72px on mobile.
- Reading column `max-width: 720px`. Grid areas `max-width: 1100px`. Both centered.
- No horizontal divider lines between sections.
- Cards: 1px border, 12px radius, no shadow.

### 3.4 Components

- **Nav:** plain bar, sticky, solid `--bg`, 1px bottom border, no blur. Name on the left. Links: Failures, Work, About, Contact. Email as plain text on the right. On mobile, collapse to a simple menu button.
- **Button:** one style. Solid accent background, dark text, 8px radius, no arrow icon.
- **Link:** accent color, underline on hover.
- **Tags:** plain text separated by commas. No pills.
- Use shadcn only where it saves work (Accordion, Button, Input, Textarea). Restyle it to the tokens above.

### 3.5 Motion

Only three things move.

1. The ASCII hero background.
2. A single fade-up when a section enters the screen (opacity 0 to 1, 12px rise, 300ms, plays once).
3. The failure log accordion opening.

**Content must be fully visible when animations fail.** Do not set `opacity: 0` in plain CSS. Add the hidden starting state with JavaScript after hydration, so a failed script leaves all text visible. The old site's capture showed washed-out text and a missing title, so this is a tested requirement (see section 12).

---

## 4. Gradient ASCII background

Source: https://reactbits.dev/c/backgrounds/gradient-ascii

Install (TypeScript and Tailwind variant):

```bash
npx shadcn@latest add @react-bits/GradientASCII-TS-TW
```

The component's props were not visible on the docs page. After installing, open the generated file, list its props in the Phase 3 report, and use them. Do not guess prop names.

Rules:

- Hero only. Fade it out at the bottom of the hero with `mask-image: linear-gradient(to bottom, black 60%, transparent)`.
- Put it behind the content, `aria-hidden="true"`, and `pointer-events: none` on the wrapper if it blocks clicks.
- Load it with a dynamic import and `ssr: false` so it never blocks first paint.
- Show a static gradient instead (same colors) when `prefers-reduced-motion` is set and on touch devices.
- Set its glow color to `--accent`.
- Text over it must stay readable. If it does not at any cursor position, lower the background opacity until it does.
- It must not drop the page below 60 fps on a mid-range laptop. If it does, reduce its resolution or cell count.

---

## 5. Page structure and copy

```
Nav
1. Hero             (ASCII background)
2. Failure Log
3. Experience       (MB Stack)
4. Projects
5. About
6. Contact
Footer
```

Why Experience sits after the Failure Log: two of the failure entries come from MB Stack work, so Experience reads as the context behind them. Leading with it would make the page a resume.

### 5.1 Hero

**Headline:** I build systems that know when to ask, decide, and hand over.

**Line under it:** Agentic AI engineer in Gujranwala, Pakistan. AI Engineer Intern at MB Stack, where I built AutoPulse from a blank repository. Now building Triax, a support agent that holds low-confidence answers for human review.

**Button:** "Read the failure log" (smooth scroll to section 2).

Do not add a stats strip or animated counters to the hero. Counter strips are a template pattern.

### 5.2 Failure Log

**Heading:** What broke, and how I fixed it

**Sentence under it:** Real failures from my projects, found in logs and evals.

Accordion. First entry open, the rest collapsed. Every entry has the same five fields:

1. What I saw
2. What I assumed
3. The real cause
4. The fix
5. Project (link to its project page)

At least two entries include a short code snippet or a Langfuse trace screenshot.

Entries are stored in `content/failures.ts`. The verified facts below come from the owner's own project notes. The owner writes the final text. Fields marked `TODO_AHMAD` stay as markers until he fills them.

| # | Project | Verified facts | Still needed from Ahmad |
|---|---|---|---|
| 1 | Lumen | Extraction failures looked like an input-size problem. The real cause was an unset output token limit (`max_tokens`) silently truncating output. Fixed by setting it to 8192. | The exact error or truncated output, and what he tried first. |
| 2 | SentryLoop | On resume after a human decision, `interrupt()` replays the whole node from the top, so the node regenerated a different draft than the one stored in Postgres. Fix: check for an existing proposal by thread ID before the LLM call, not only before the insert. Verified by diffing the proposal text byte for byte across pause and resume. | The diff output. |
| 3 | SentryLoop | The propose-only rule is enforced by a database CHECK constraint on the proposals table, not by a prompt. | One concrete example of how a prompt-only rule could have been bypassed. |
| 4 | Triax | The chunker's heading regex required a trailing period, so multi-level numbers like "8.1" and "17.5" never matched as headings, while single-level checklist items like "6. avoid promising a refund" did. Result: garbled section labels and text bleeding between subsections. Fix: make the dot optional and reject numbered "headings" that start with a lowercase letter. | Before and after chunk output. |
| 5 | AutoPulse | The post pipeline kept producing generic posts. Investigation found `topic_hint` never reached the GTM, drafter, detector or check agents, the router swapped the typed topic at the round cap, and a failing draft shipped through `best_raw_fallback`. The AI-slop detector scored one bad post 7 out of 100 and passed it. | The run logs and the fix. |
| 6 | AutoPulse | **The no-auto-retry rule for LinkedIn publishing.** When a publish call ends with an unknown outcome (for example a timeout, so it is unclear whether the post went live), the system records `outcome_unknown` and never retries automatically. The reason: a blind retry can publish the same post twice. | What actually happened: the situation that made this rule necessary, what he first assumed, and how a duplicate or an unknown result showed up. If it was only a design rule and never happened, say so in the entry. |

**Entry 6 note.** The owner chose this rule for the failure log. The decision to remove auto-generated images is used in Experience and on the AutoPulse project page, not in the failure log. Details are in section 5.3.

### 5.3 Experience (MB Stack)

**Heading:** Experience

AutoPulse is cleared to be shown publicly.

**AI Engineer Intern, MB Stack**
Gujranwala, Pakistan. October 2026 to January 2027.

**Wording decision.** The owner wanted to say he took full ownership of AutoPulse from 0 to 1. The wording below is deliberately more exact, for three reasons. First, MB Stack staff can check any claim on this page, including the CTO and project manager who set scope and approved decisions. Second, the version 2 plan assigns other features (WhatsApp approval, company page posting, approval buttons, UI work, admin usage) to teammates. Third, "built end to end from a blank repository" is specific and provable, while "full ownership of the product" invites a challenge. The owner may change the sentence, but he should only publish a claim he can defend in an interview.

**Summary line:**

> Built AutoPulse, an AI tool that writes LinkedIn posts for a user and publishes them after the user approves, from a blank repository and a handover document. Shipped version 1 end to end.

**Bullets** (render from `content/experience.ts`):

- Built version 1 end to end: sign-in, onboarding, LinkedIn connect, a daily content loop, approval by email and Slack, LinkedIn publishing, plan quotas and billing, and an admin panel.
- Built the post-writing agents: a topic finder, a hook strategist, a drafter, and an AI-slop detector that makes the pipeline loop until a post scores under 15 out of 100.
- Built image generation on a very low budget and still met management's expectations. Every image's cost is logged, the system falls back to a branded card when generation fails, and images follow a brand template using the user's colors, logo and website.
- Measured the result of images and acted on it. Posts with auto-generated images got almost no impressions while the same text without them did well, so I removed them from the pipeline, then rebuilt images as branded templates.
- Worked in a team repository with branches, carefully written commits, version tags, pull requests, code review and merges.
- Version 2 (due 23 December): image quality, an image-taste learner, and per-day post templates.

**Metrics line** (from `content/metrics.ts`, section 8): show at most two numbers here, each with its tag.

**Stack line** (plain text): Next.js, FastAPI, Neon Postgres, Railway, Vercel, Cloudflare R2. The owner confirms each one before publishing.

**Link:** "Two failure log entries come from this work." (scrolls to the log)

**Facts to confirm before publishing:**

- The image sequence: images were first auto-generated and removed (decision dated 23 November), then rebuilt as branded templates (image generation module shipped early December). Confirm the order and wording.
- The impressions comparison. Pull the real numbers from LinkedIn analytics for a measured metric, or leave it qualitative.
- Git claims. Only list what is true in the actual repository. A reader can ask to see the tag list and the pull request history. Check `git tag`, the merged pull requests, and the review comments before publishing.
- Do not write "led", "managed", or imply a paid role. Do not claim users or revenue unless they exist.
- If the internship ends on 2 January 2027 as scheduled, update the dates and tense then.

#### Other builds at MB Stack

Two more entries, both built for MB Stack:

1. **Lead generation agent**
2. **WhatsApp booking bot**

The assistant has no details about either, so none are written here. Each has a data record in `content/experience.ts`. The agent must render the layout and leave the text as `TODO_AHMAD` until Ahmad fills it in. Fields for each:

| Field | Note |
|---|---|
| One-sentence description | What it does and for whom. |
| Is it cleared to show publicly? | Needs MB Stack's yes. |
| Stack | For example n8n, LangGraph, FastAPI, WhatsApp Business API. Only what he used. |
| Is the WhatsApp booking bot the same project as the n8n "Jarvis" bot from day 1? | If yes, describe it once. |
| One thing that broke and how he fixed it | Could become a seventh failure log entry. |
| Real numbers | Leads per week, bookings per week, response time before and after. |
| Status | In use, in test, or handed over. |

The lead generation agent is a different project from CogniLead. CogniLead qualifies inbound leads against HubSpot. Do not mix the two in the copy.

### 5.4 Projects

**Heading:** Projects

Featured cards (1100px grid):

1. **SentryLoop:** autonomous incident-investigation agent that investigates real logs from Lumen and CogniLead, forms a root-cause hypothesis, and drafts a fix proposal that a human must approve. It never applies anything itself.
2. **Triax:** multi-tenant support agent. Triages tickets, retrieves from each tenant's own knowledge base, drafts replies, and holds anything low-confidence for human review. Status: in progress. All 29 planned phases are built. Major flaws are being fixed before a test on a real company. Do not describe it as production.
3. **CogniLead:** inbound lead qualification and CRM enrichment agent. Scores leads, enriches the company, routes ambiguous leads to a human, and writes to HubSpot without duplicating records.

Smaller card: **Lumen:** six-node LangGraph research agent with human approval.

Earlier builds (one plain line of links): AskMyDocs, Captur.

Each featured card contains:

- One screenshot that shows the logic: the graph, a Langfuse trace, the approval screen, or the review queue. No marketing pages, no flowers, no unreadable dark terminal crops.
- One sentence on what it does.
- One or two numbers from `content/metrics.ts`, each tagged.
- A plain-text stack line.
- Links: live demo, GitHub, and "View project" to the project page.

Titles use a colon, never an em dash.

AutoPulse is shown in Experience, not as a project card. Its project page exists (see section 6) and is linked from Experience.

### 5.5 About

**Heading:** About

> My first portfolio was tutorial projects. A mentor told me straight that it had no original work, so I deleted it and started again from blank repositories.
>
> I still work that way: build a rough version, find where it breaks, fix the weakest part, repeat.
>
> I'm 18, based in Gujranwala, and starting a BS in Computer Science with an AI specialization at the University of the Punjab. I began in web development (React, Next.js, Node.js), moved through cloud computing, then into agentic AI after a mentor pointed me there. What I care about now is agents where the model decides what to do at runtime, with guardrails, evals, human approval before anything ships, and memory that survives between runs.

### 5.6 Contact

**Heading:** Contact

> I'm looking for an AI engineering role or contract work building agents that need guardrails and human review. Email is the fastest way to reach me.

- Primary: `ahmadimran67208@gmail.com` as plain text with a copy button.
- Form: name, email, message. Add a honeypot field and a rate limit. Keep the existing form backend if it works.
- Remove: the phone field, "How did you hear about me?", the project type dropdown, "Send Mail", and "Book A Call".

### 5.7 Footer

One line: name, year, Pakistan. GitHub (`ahmadimrannn`) and LinkedIn as plain text links.

---

## 6. Project pages

Existing folders: `/app/projects/sentry-loop`, `cognilead`, `lumen`. Keep them. Add `triax` and `autopulse`. Delete `captur` and `ask-my-docs` in Phase 7 after redirecting those paths to the earlier builds line.

Template for every project page:

1. What it is (two sentences)
2. The problem
3. How it works (one architecture graph, not a stack list)
4. Bugs found: what I saw, the real cause, the fix (3 per project, the best 6 overall are also on the home page)
5. Decisions and what I rejected
6. Numbers (only from `content/metrics.ts`)
7. Links and a back button

Write what actually happened: the specific error, why it needed solving, and how it was solved. Do not write a generic "lessons learned" paragraph.

### AutoPulse page extras

- **Decision: removing auto-generated images.** Posts with the auto-generated image got almost no impressions while the same text without it did well. The images were removed from the pipeline on 23 November. Manual image upload stayed. Images were rebuilt later as branded templates. This is a product decision backed by data, so include the real impressions numbers if Ahmad has them.
- **Image generation on a very low budget:** what he did to keep cost low (per-image cost logging, fallback card, template-based design). Do not state the dollar budget.
- **Version control workflow.**
- **Screenshots** (section 7).

### Other pages and notes from verified project facts

These are numbers and facts already in the owner's records. They are measured, not estimated, and can be used on project pages once he confirms them.

- **SentryLoop:** 8 real bugs from Lumen and CogniLead as the eval set. Related past incidents sit at embedding distance 0.21 to 0.39, unrelated ones at 0.68 to 0.82, so the 0.5 threshold sits in the gap. A proposal that gets no human response is reminded 3 times and then auto-rejected after about 12 days. Auto-triggered investigations are capped at 20 per hour, with a 20-minute cooldown per error signature.
- **Triax:** triage went from 8 of 10 to 10 of 10 test tickets after a prompt fix. The end-to-end gate run covered 22 tickets, twice, with 44 requests and 0 HTTP failures, and no uncovered or multi-issue ticket was auto-sent. The honest side of the same run: 0 of 16 answerable tickets were auto-sent because drafter citation validation blanked most drafts. Say this plainly on the project page. It is the kind of detail that makes the rest believable. Check whether it is fixed before publishing.
- **CogniLead:** built in 14 days across 6 phases. Three test paths passed: auto-accept, re-run with no duplicates, and reject with nothing written.
- **Lumen:** six nodes. Output limit fixed at 8192 tokens. A rate limit of 10 research queries per user per day is planned, so list it only if it exists.

---

## 7. Screenshots

The owner confirmed screenshots of AutoPulse images and screens are fine.

Needed:

| Item | Where it is used | Notes |
|---|---|---|
| AutoPulse Slack approval message with image | Experience, AutoPulse page | Shows the human approval step. |
| AutoPulse agent activity or post pipeline view | AutoPulse page | Shows the agents working. |
| Two or three generated AutoPulse images (branded templates) | AutoPulse page | Show the final result. |
| SentryLoop graph or a Langfuse trace | SentryLoop card | Must be readable at card size. |
| Triax review queue | Triax card | Show a held-for-review item. |
| CogniLead human-review gate | CogniLead card | Not a dark terminal crop. |
| Lumen graph or trace | Lumen card | Same rule. |

**Remove before capturing:** real email addresses, access tokens, API keys, other people's names, customers' post content, and anything with internal MB Stack data (pricing details, admin payment data). Crop tight. Use images at 1600px wide, compressed, in WebP, with real alt text.

---

## 8. Numbers (the metrics system)

### 8.1 Rules

The owner wants numbers throughout the site, including estimates for hours saved and costs reduced. Estimates are fine. Unexplained numbers are not. A hiring manager will ask "how did you get that?", and an estimate with a visible method is credible while a bare number is the first thing people distrust.

1. Every number has a `kind`: `measured` or `estimated`.
2. Every number has a `basis`: one sentence saying how it was measured, or the formula and inputs for an estimate.
3. Estimates show a small "est." marker. Clicking or hovering shows the basis.
4. Express savings as a unit, not as a total achieved: "per user per week" or "per 100 tickets", never "saved 400 hours". Several of these products have few or no real users yet, so a total would be false.
5. Use one or two numbers per card. More looks like padding.
6. Prefer measured numbers. Use an estimate only when nothing was measured.
7. Do not show a number the owner cannot explain in one sentence.

### 8.2 Data file

```ts
// content/metrics.ts
// One record per number shown anywhere on the site.
export type Metric = {
  id: string;
  label: string;        // for example "Hours saved per user per week"
  value: string;        // for example "3"
  scope: string;        // for example "per user per week"
  kind: "measured" | "estimated";
  basis: string;        // one sentence: how measured, or formula and inputs
  source?: string;      // where measured: log, dashboard, doc
};
```

### 8.3 Check script

Add `scripts/check-content.ts` and a `check:content` npm script that fails the build when:

- any string `TODO_AHMAD` exists in `content/`,
- any metric has an empty `basis`,
- any metric has `kind: "estimated"` without the word "assumption" or a formula in its `basis`,
- any copy contains an em dash.

In local development the check only warns. In production builds it fails.

### 8.4 Measured numbers available now

These come from the owner's project records. He confirms each one.

| Metric | Value | Project |
|---|---|---|
| Real bugs used as eval ground truth | 8 | SentryLoop |
| Distance gap between related and unrelated incidents | 0.21 to 0.39 vs 0.68 to 0.82 | SentryLoop |
| Test tickets triaged correctly after prompt fix | 10 of 10 (was 8 of 10) | Triax |
| Gate run: requests and HTTP failures | 44 and 0 | Triax |
| Planned build phases completed | 29 | Triax |
| Build time and phases | 14 days, 6 phases | CogniLead |
| AI-slop score a post must be under | 15 of 100 | AutoPulse |
| Agents in the post-writing loop | 4 | AutoPulse |
| Average cost per generated image | TODO_AHMAD (from the per-image cost log) | AutoPulse |
| Impressions with and without auto-generated image | TODO_AHMAD (from LinkedIn analytics) | AutoPulse |
| Bot response time before and after | TODO_AHMAD (from n8n execution logs) | WhatsApp bot |

### 8.5 Estimates

**The inputs below are placeholders to show how the math works. They are not data.** Replace every input with a number the owner can defend, from MB Stack's actual workflow or his own timing. If he publishes them unchanged, he is publishing invented numbers.

Formula for every row: `volume x (manual minutes minus tool minutes) / 60 = hours`.

| Product | Scope | Example inputs | Result | Basis to show |
|---|---|---|---|---|
| AutoPulse | per user per week | 5 posts, 40 min manual (research, draft, edit), 3 min to review | about 3 hours | "Assumption: 40 minutes to research and write a post by hand, 3 minutes to review one." |
| Lead generation agent | per week | 100 leads, 10 min manual research, 1 min review | 15 hours | "Assumption: 10 minutes of manual research per lead." |
| WhatsApp booking bot | per week | 40 bookings, 4 min per manual booking, 0.5 min bot | about 2.3 hours | "Assumption: 4 minutes to read, check availability and confirm a booking by hand." |
| Triax | per 100 tickets | 8 min manual triage and draft, 2 min review | 10 hours | "Assumption: 8 minutes per ticket by hand. Not yet tested on a real company." |
| CogniLead | per 100 leads | 12 min manual qualify, enrich and CRM entry, 2 min review | about 17 hours | "Assumption: 12 minutes per lead by hand." |
| SentryLoop | per incident | 45 min manual investigation, 5 min plus review | about 40 minutes | "Assumption: 45 minutes to read logs and form a hypothesis by hand. Agent time measured in Langfuse." |

For cost reduced, use a measured number where one exists. Triax records token cost per tenant in a usage log, so "cost per ticket" can be measured. For comparisons against a human or a freelancer, state the rate you assumed and where it came from. Do not use a market price you cannot source.

---

## 9. Build phases

Each phase ends with a commit and a short report that says what changed and why the phase was needed.

### Phase 0: Read-only inspection (STOP and report)

Edit nothing. Report:

- The current file and folder structure.
- How the page is built (one file or many), the fonts loaded, the theme setup, the form backend.
- The existing routes under `/app/projects/`.
- Which shadcn and UI libraries are already installed.
- Any code that sets `opacity: 0` or hides content at load.
- Anything in this plan that conflicts with the current code.

Done when: the report is delivered and Ahmad has approved it.

### Phase 1: Skeleton

Create the branch `redesign/final`. Build all six sections as separate components, in the final order, with the final copy, system fonts and no styling beyond readable defaults. Create the `content/` files with the structure in sections 5 and 8 and `TODO_AHMAD` markers where facts are missing.

Done when: the whole page reads top to bottom in the right order and nothing is typed inside a component that belongs in `content/`.

### Phase 2: Design system

Add Satoshi (satoshi font is already added in the public/Satoshi_Complete, check the public folder and move it where it is needed) and the mono font, color tokens, the type scale, the width rule, spacing, nav, button and link styles. Remove the theme toggle.

Done when: every section uses only the 720px and 1100px widths, headings use the scale in section 3.2, and the muted text color passes WCAG AA contrast.

### Phase 3: Hero and ASCII background (STOP and report)

Install the Gradient ASCII component from react bits https://reactbits.dev/c/backgrounds/gradient-ascii, list its props in the report, add it to the hero with the mask fade, the reduced-motion fallback and the touch fallback.

Done when: text stays readable at every cursor position, the page scrolls smoothly, and the background does not block clicks. Ahmad checks this by eye before continuing.

### Phase 4: Failure log

Build the accordion and the five-field entries from `content/failures.ts`.

Done when: the first entry is open, the others collapse, keyboard navigation works, and every entry renders even with JavaScript animations disabled.

### Phase 5: Experience

Build the MB Stack entry, the two "other builds" entries, and the metrics line, all from `content/experience.ts`.

Done when: every bullet is in the data file, and the two "other builds" entries show the layout with `TODO_AHMAD` placeholders.

### Phase 6: Projects

Build the three featured cards, the Lumen card, the earlier builds line, and the project pages from the template in section 6, including `triax` and `autopulse`.

Done when: every featured card has a screenshot slot, one or two tagged metrics, and working links, and every project page has a back button.

### Phase 7: About, Contact, cleanup

Build About and Contact. Delete the Captur and AskMyDocs pages and redirect their paths to the home page's projects section. Remove unused components, the old marquee, the old terminal, and unused fonts.

Done when: the form sends a test message to the owner's inbox, the honeypot and rate limit block a spam test, and no dead code from the old design remains.

### Phase 8: Polish

Add the fade-up on section enter, the meta description, the Open Graph image, the favicon, and the `check:content` script.

Meta description: "Ahmad Imran, agentic AI engineer. Failure logs and projects from SentryLoop, Triax and CogniLead: agents that know when to ask a human."

Open Graph image: the hero headline on `--bg` with the accent color. No stock imagery.

Done when: the full-page capture shows all text at full contrast, and pasting the link into LinkedIn shows the correct preview.

### Phase 9: QA and report

Run every check in section 12 and report results.

---

## 10. Content the owner still owes

| Item | Needed for |
|---|---|
| Final text of the six failure log entries | Failure log |
| Details of the lead generation agent and the WhatsApp booking bot, plus MB Stack's yes to show them | Experience |
| Replacement of every example input in section 8.5 with a defensible one | Metrics |
| Average cost per image, impressions with and without images | AutoPulse metrics |
| Git history check: tags, pull requests, review comments | Experience |
| Confirmation of the image sequence (removed, then rebuilt) | Experience, AutoPulse page |
| Screenshots in section 7, cleaned of private data | Cards and pages |
| Real SentryLoop eval hit rate, if it exists | SentryLoop card |

---

## 11. Risks

1. **Satoshi plus ASCII can look like the next template.** The failure log is what separates this site from one. If the entries are thin, the redesign is only a new coat of paint.
2. **Ownership wording.** The more the site claims, the more it can be challenged by people who worked on the same product. Precise claims hold up.
3. **Estimates.** Placeholder inputs published as fact would damage trust more than having no numbers.
4. **Triax.** Do not call it finished until the major flaws are fixed and it has run on a real company.
5. **MB Stack permission.** AutoPulse is cleared. The lead generation agent and the WhatsApp booking bot need their own yes.
6. **Time.** AutoPulse version 2 is due 23 December and the internship ends on 2 January. Collect the content now in small pieces. Run Phases 1 to 9 after version 2 ships, or in the gaps.

---

## 12. QA checklist

- [ ] Full-page capture shows all text at full contrast
- [ ] With animations disabled, all content is visible
- [ ] 375px width: no sideways scroll, ASCII fallback works
- [ ] `prefers-reduced-motion` turns the ASCII off
- [ ] Keyboard: nav, accordion and form work with Tab and Enter
- [ ] Muted text passes AA contrast
- [ ] Lighthouse on mobile: performance and accessibility above 90
- [ ] Every link opens the right page
- [ ] No em dashes or arrow symbols in copy, comments or commits
- [ ] `check:content` passes in production mode (no `TODO_AHMAD`, every metric has a basis)
- [ ] Every number on the site traces back to `content/metrics.ts`
- [ ] The form works and a spam test is blocked
- [ ] Link preview looks right in LinkedIn
- [ ] Captur and AskMyDocs paths redirect cleanly