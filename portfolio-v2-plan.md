# Portfolio Polish Plan (v2) for Antigravity

Site: ahmadimran.vercel.app. Owner: Ahmad Imran. Date: 15 December 2026.

**How to use this file.** Give Antigravity this file together with `portfolio-redesign-final-plan.md`. This file wins wherever the two disagree. It replaces these parts of the earlier plan: section 3 (design system), section 5.1 to 5.4 (layout and copy of Hero, Failure Log, Experience, Projects), section 6 (project pages layout) and section 9 (phases). Everything else in the earlier plan still applies, including all the hard rules in its section 0.

The first build exists and runs on `localhost:3001`. This plan is a polish pass on that build, not a rewrite.

---

## 1. What is wrong with the current build

Taken from the full-page capture of the first build. Each one has a fix later in this file.

1. **The hero background is too faint.** The ASCII glow is a thin amber smear at the very top. It reads as a stain, not a feature. The hero also ends in about 150px of dead space.
2. **Three different left edges.** The nav and the project grid start at one left edge, while the hero, failure log, About and Contact sit in a centered 720px column. The page still feels like two layouts stacked.
3. **Projects have the old bug.** The three cards have different heights, and Lumen sits alone on a second row with a hole next to it. Two of the screenshot slots are empty boxes with grey placeholder text.
4. **Everything is the same grey on near-black.** Muted text inside the cards is too dim, and the failure log rows look identical to the project cards. Nothing tells the eye which content is which.
5. **The failure log reads like a form.** Bold inline labels ("What I saw:", "The fix:") in one paragraph flow. It should look like a log.
6. **The stats line is broken.** "Agents in post-writing loop: 4 (measured) | AI-slop detector threshold: Under 15 of 100 (measured)" is one raw line with a pipe symbol.
7. **Experience is a wall of bullets** with no visual anchor.
8. **Text placeholders are visible** (`TODO_AHMAD`). Section 8 fills all of them.
9. The small circular "N" icons down the left side of the capture are the Next.js development overlay. They are not part of the page and disappear in a production build. Ignore them.

---

## 2. Inspirations (what to take, and from where)

I searched for references. I could not view these sites rendered, so the points below come from search results and from third-party design write-ups, not from official documents. Open each site yourself before you build and check anything you copy.

| Reference | What to take | What to leave |
|---|---|---|
| **Linear** (linear.app) | Near-black canvas (about `#08090A`). Depth comes from steps of white opacity, not from extra colors. The accent covers a tiny share of the page (write-ups say under 5 percent). Gradient glow is very faint and lives in the hero only. | The purple accent, the product-demo hero, pill buttons. |
| **Vercel and Geist** (vercel.com/geist) | Borders drawn as a 1px ring (`box-shadow: 0 0 0 1px`) so rounded cards stay clean. Visible grid lines as part of the look. Geist Mono at 12 to 13px for technical labels. Aggressive negative tracking only at display size. | The black and white palette, the workflow colors (red, pink, blue). |
| **Rauno Freiberg** (rauno.me) | The craft is in small interaction details: hover states, focus rings, easing, how things open. His site is a dark, cohesive interface where the details carry it, not a big gimmick. | The desktop-OS concept and the dock. It does not fit your message. |
| **Brittany Chiang** (brittanychiang.com) | Name, title and one line above the fold. A sticky side column that holds the heading while the content scrolls. | The teal accent and the card-heavy project layout. |
| **leerob.io** | Text-first writing that carries the page. Fast, quiet, readable. | The blog structure. You do not need it. |

**The one idea that is yours.** Every graph you draw marks, in amber, the exact place where the system stops and asks a human, or refuses to continue without proof. That is your headline ("know when to ask, decide, and hand over") made visible. No other portfolio has it, because it comes from your real architectures. Section 6.4 defines it.

---

## 3. Design system (replaces section 3 of the earlier plan)

### 3.1 Color

Depth comes from white opacity steps. The accent is amber and used rarely.

```css
:root {
  --bg:        #08090A;
  --surface:   rgba(255, 255, 255, 0.03);   /* cards, code blocks */
  --surface-2: rgba(255, 255, 255, 0.06);   /* hover */
  --ring:      rgba(255, 255, 255, 0.09);   /* 1px borders and grid lines */
  --text:      rgba(255, 255, 255, 0.92);
  --text-2:    rgba(255, 255, 255, 0.68);   /* body copy, never lower */
  --text-3:    rgba(255, 255, 255, 0.48);   /* mono labels and IDs only, 12px or larger */
  --accent:    #F5A524;
  --accent-bg: rgba(245, 165, 36, 0.12);
}
```

Rules:

- Body and descriptions use `--text-2` or brighter. `--text-3` is only for small mono labels and IDs. The old build used a dim grey for real sentences, which made the cards unreadable.
- Accent use: the headline's last phrase, the nav button, links, the gate nodes in graphs, the focus ring. Nothing else.
- Check the contrast of `--text-2` and `--text-3` against `--bg` (AA is 4.5:1 for normal text). If `--text-3` fails for a use, raise its opacity.

### 3.2 Type

Satoshi for text, Geist Mono for technical labels.

| Element | Desktop / mobile | Weight | Tracking | Notes |
|---|---|---|---|---|
| Hero headline | `clamp(48px, 8vw, 104px)` | 500 | -0.035em | Line-height 1.02. Last phrase in `--accent`. |
| Rail heading | 28px / 24px | 500 | -0.01em | Sits in the left rail (section 4). |
| Row title | 20px | 500 | 0 | Failure and project titles. |
| Body | 17px, line-height 1.65 | 400 | 0 | `text-wrap: pretty`. |
| Lead text | 20px, line-height 1.55 | 400 | 0 | Hero line and section intros. |
| Mono label | 12px | 500 | 0.02em | Uppercase. IDs, tags, status. Data only. |
| Numbers in stats | 32px | 500 | -0.02em | `font-variant-numeric: tabular-nums`. |

Rules:

- Mono labels are allowed only when they carry data (an ID like `F-01`, a project name, a status). They are never decorative eyebrows above headings. That was the old template tell.
- Headings use `text-wrap: balance`.
- Smooth text: `-webkit-font-smoothing: antialiased`.

### 3.3 Surfaces

- Cards and rows: `background: var(--surface)`, border drawn as `box-shadow: 0 0 0 1px var(--ring)`, radius 12px. No other shadow.
- Code blocks: `--surface`, Geist Mono 14px, radius 8px, horizontal scroll inside the block only.
- The 1px ring technique keeps rounded corners crisp and animates better than a real border.

### 3.4 Interaction details (this is the polish)

- Every hover, focus and open transition is 150ms, `cubic-bezier(0.2, 0, 0, 1)`.
- Row hover: background goes to `--surface-2`.
- Focus: 2px `--accent` ring with 3px offset, on every link, button and accordion trigger. Never remove outlines.
- Links: underline with `text-underline-offset: 4px`, thickness 1px, opacity rising on hover.
- Accordion: animate height with `grid-template-rows: 0fr` to `1fr`, not `max-height`. Chevron rotates 90 degrees.
- `::selection` is accent at 30 percent opacity.
- Anchor links use `scroll-margin-top: 96px` so headings do not hide under the nav.
- All of it switches off under `prefers-reduced-motion`.

---

## 4. Layout system (fixes the three-left-edges problem)

**One container for the whole page.** `max-width: 1120px`, centered, 24px side padding. Nothing is allowed to be narrower or wider.

Inside it is a 12-column grid with a 32px gap. Every section after the hero has the same shape:

```
| rail (columns 1 to 3)       | content (columns 4 to 12)            |
| heading, 28px, sticky       | the section's content                |
| one-line description        |                                      |
```

- The rail is `position: sticky; top: 96px` on desktop, so the heading stays while the content scrolls.
- Below 900px the rail stacks on top of the content and is no longer sticky.
- The nav uses the same 1120px container, so its edges line up with every section.
- **Grid lines.** Faint 1px vertical lines (`--ring`) at the container edges and at the rail and content boundary, drawn on a fixed background layer. A 1px full-width line (`--ring`) sits at the top of each section. This is the Vercel grid idea. Keep it faint. If you notice the lines, they are too strong.
- Section padding: 128px top and bottom on desktop, 80px on mobile. The dead space in the first build came from stacking paddings, so set spacing in one place only.

---

## 5. Page structure

```
Nav
Hero            (ASCII, full screen, facts row at the bottom)
Failure Log     (rail + log rows)
Experience      (rail + MB Stack, with AutoPulse, Prospex, WhatsApp Bot)
Projects        (rail + four stacked rows, each with a graph)
About           (rail + short text)
Contact         (rail + email and short form)
Footer
```

---

## 6. Section specs

### 6.1 Nav

- Same 1120px container. Height 64px. Solid `--bg` with a 1px bottom ring. No blur.
- Left: "Ahmad Imran".
- Center: Failures, Experience, Projects, About. The link of the section in view gets `--text` brightness and a 1px accent underline. Other links use `--text-2`. Use an IntersectionObserver.
- Right: "Resume" as a plain text link (opens `/Ahmad_Imran_Resume.pdf` in a new tab) and one small amber button "Email me" (`mailto:`).
- On mobile: name on the left, a menu button on the right opening a simple full-width list.
- Put the resume PDF in `/public`. It contains a phone number, so it becomes public on the site. That is fine if it is on purpose.

### 6.2 Hero

- `min-height: 100svh`, content bottom-aligned with the facts row, so there is no dead space.
- **Headline** (spans 10 columns, left-aligned in the container): "I build systems that know when to ask, decide, and hand over." The last phrase, "hand over.", is in `--accent`.
- **Lead text** (max 560px, `--text-2`): "Agentic AI engineer in Gujranwala, Pakistan. I build agents that decide at runtime and hand the risky calls to a person."
- **Button:** "Read the failure log" (solid amber, 8px radius) and next to it a text link "See projects".
- **Facts row** at the bottom of the hero: three equal columns separated by 1px vertical rings, top border 1px ring. Each cell has a mono label and one line of text.

| Label | Text |
|---|---|
| NOW | Building Triax, a support agent that holds low-confidence answers for human review. |
| AT MB STACK | AI Engineer Intern, October 2026 to January 2027. Built AutoPulse, Prospex and a WhatsApp booking bot. |
| LOOKING FOR | An AI engineering role or contract work on agents that need guardrails and human review. |

- **ASCII background.** Full hero size, not a thin strip. The old build faded the mask too early and the glow had almost no contrast. Place the strongest glow behind and to the right of the headline, keep the left edge of the headline readable, and fade out over the last 25 percent of the hero height only. Increase the brightness until the effect is clearly visible at a glance, then reduce it until text stays easy to read with the cursor on top. Glow color is `--accent` at low saturation.
- The other ASCII rules from section 4 of the earlier plan still apply (dynamic import, no SSR, reduced-motion and touch fallback, read the component's props first).

### 6.3 Failure Log (replaces the accordion cards)

Rail heading: **What broke.** Rail description: "Real failures from my projects, found in logs and evals, with the fix."

Content: a log. Not cards.

- At the top: a row of plain text filters: `All`, `Lumen`, `SentryLoop`, `Triax`, `AutoPulse`, with counts. The active filter is `--text` with a 1px accent underline.
- Each entry is a row, separated by 1px rings, no card background until hovered:

```
F-01   Silent output truncation from an unset token limit        Lumen     +
```

- Columns: ID in mono (`--text-3`), title at 20px (`--text`), project name in mono (`--text-2`), chevron. The whole row is the button.
- **Expanded state** uses a two-column layout inside the row, with a 1px ring between the columns:
  - Left column: **What I saw**, then **What I assumed**. Small mono labels in `--text-3`, body in `--text-2`.
  - Right column: **The real cause**, then **The fix**. The fix label has a small amber dot.
  - Below, full width: the code block if the entry has one, with a mono caption above it.
  - Bottom right: a text link "Read the {project} page".
- First entry open by default.
- At 900px and below, the two columns stack.

All six entries are in section 8.1.

### 6.4 The graph component (the signature)

Build one reusable SVG component: `AgentGraph`.

```ts
type GraphNode = { id: string; label: string; x: number; y: number; gate?: "human" | "rule"; gateNote?: string };
type GraphEdge = { from: string; to: string; loop?: boolean };
```

Look:

- Nodes: rounded rectangles, `--surface` fill, 1px `--ring` stroke, label in Geist Mono 12px `--text-2`.
- Edges: 1px `--ring` lines with a small arrowhead. Loop edges are dashed.
- **Gate nodes** (where the system stops and asks, or refuses to go on without proof): 1px `--accent` stroke, `--accent-bg` fill, label in `--accent`, with a small note under or beside it from `gateNote`, for example "human approves" or "needs a source".
- Draw the graph with plain SVG and `viewBox`, so it scales. No chart library.
- Every graph has a text alternative for screen readers (`<title>` and `<desc>` listing the nodes in order).
- Optional, in the polish phase: on card hover, a small dot moves once along the main path (CSS `offset-path`). Off under `prefers-reduced-motion`.
- Legend, once, as the description in the Projects rail: "Amber marks where the system stops and asks a person, or won't go on without proof."

Graph data lives in `content/projects.ts` (section 8.3) and comes from the real node names in each project. **Draw each graph from the real code or notes, not from this file, if they disagree.** Where this file marks a node name as unconfirmed, check the repository.

### 6.5 Experience

Rail heading: **Experience.** Rail description: "AI Engineer Intern at MB Stack, Gujranwala. October 2026 to January 2027."

Content, top to bottom:

**1. AutoPulse (the main block, full width)**

- Title row: "AutoPulse" and a mono tag `MULTI-USER LINKEDIN PUBLISHING`.
- One-sentence summary: "Rebuilt from a handover document with no access to the old codebase. I built version 1 end to end, from a blank repository."
- **Graph** (full width): topic finder, GTM agent, drafter, AI-slop detector (dashed loop back to the drafter), approval by email or Slack (human gate, "a person approves"), LinkedIn publish.
- **Stat row** (three cells, 1px vertical rings): big number, label, and a small tag. Replaces the broken pipe line.

| Number | Label | Tag |
|---|---|---|
| 4 | agents in the post-writing loop | measured |
| under 15 / 100 | AI-slop score a post must reach before it moves on | measured |
| about 3 hours | saved per user per week, at 5 posts a week | est. |

The tag is a small mono pill: `measured` in `--text-3`, `est.` with an accent dot. Hovering `est.` shows the basis (section 8.4).

- **Bullets**, as five rows with a small mono label on the left and text on the right (not a plain bullet list):

| Label | Text |
|---|---|
| SHIPPED | Authentication (Neon Auth), onboarding, LinkedIn connect, a daily content loop, and email and Slack approval before anything is published. |
| AGENTS | A topic finder, a GTM agent, a drafter and an AI-slop detector that loop until the score falls below 15 out of 100, using each user's uploaded playbooks, business details and custom instructions. |
| SAFEGUARDS | Atomic database claims so two workers never process the same post. No automatic retry when a LinkedIn publish outcome is unknown. Approval links that open a page, so email scanners cannot approve a post. |
| IMAGES | OpenAI image generation stored in Cloudflare R2, with per-image cost logging, the user's brand colors, logo and website in each image, and a fallback card when generation fails. The budget was very low and I still met management's expectations. |
| PLATFORM | Redis caching, plan-based quotas and rate limits, token and cost logging, pricing, checkout (Easypaisa and JazzCash QR payments approved by an admin), and an admin panel with a plan editor, support tickets, payment void and CSV export. |

- A line under it: "Worked in a team repository with branches, carefully written commits, version tags, pull requests, code review and merges." (Only keep if the repository shows it. See the confirm list.)
- Stack in plain text: Next.js, FastAPI, Neon Postgres, Redis, Railway, Vercel.
- Links: "Read the AutoPulse page" and "Two failure log entries come from this work".

**2. Two more builds (two equal columns under it)**

Each is a card with: name, mono tag, one sentence, a small graph, one design-rule line, stack, links.

**Prospex** (tag `LEAD GENERATION`)

- Sentence: "Give it an industry and a city. A 5-node LangGraph agent finds businesses with Exa, checks each one against evidence with Gemini, and writes verified leads into HubSpot."
- Graph: Find (Exa), Verify (gate `rule`, note "needs a source"), Write (HubSpot). Use the real node names if the repository has them.
- Rule line: "A search result is only a candidate. A lead is verified only when a source backs it up. WhatsApp is recorded only with public proof such as a wa.me link, never guessed from a phone number."
- Also: checks existing leads before every run to avoid duplicates, keeps verified leads in the database if HubSpot is down, separate thread ID per run.
- Stack: Python, LangGraph, FastAPI, Exa, Gemini, Neon Postgres, HubSpot.
- Links: Live link, GitHub (from the owner, see section 10).

**WhatsApp Bot** (tag `APPOINTMENT BOOKING`)

- Sentence: "Answers service questions, collects client details and books appointments on WhatsApp, 24 hours a day. Replies in English, Roman Urdu or Urdu script, matching the user."
- Graph: Understand (Gemini), Step flow (8 steps stored in Postgres), Claim slot (gate `rule`, note "atomic, no double booking"), Confirm (admin email and reminder).
- Rule line: "Atomic PostgreSQL transactions on 30-minute slots stop double bookings, and the bot suggests free slots when one is taken. The step flow shows progress like Step 1 of 8, and users can type start over or menu at any point."
- Also: emails the admin through Resend after each booking, and sends the client a WhatsApp reminder 30 minutes before.
- Stack: n8n, Gemini, PostgreSQL, Resend.

### 6.6 Projects (replaces the card grid)

Rail heading: **Projects.** Rail description: the legend sentence from 6.4.

Content: **four stacked rows, all the same shape.** No grid of cards. This removes uneven heights and the orphan card.

Each row, inside content columns 4 to 12, separated by 1px rings, 48px padding top and bottom:

```
| left, 5 columns                       | right, 4 columns        |
| name (24px)                           | AgentGraph              |
| one sentence                          |                         |
| two tagged numbers                    |                         |
| stack, plain text                     |                         |
| Live demo   GitHub   Read the page    |                         |
```

- Order: SentryLoop, Triax, CogniLead, Lumen. Same size for all four, so nothing looks like a leftover.
- Triax carries a mono status tag `IN PROGRESS` in `--text-2`. Do not call it production.
- Under the four rows, one plain line: "Earlier builds: AskMyDocs, Captur." (links)
- On mobile the graph goes above the text and stays full width.
- No screenshots are required. The graph replaces the empty screenshot slots, which were the main reason the first build looked unfinished. A real screenshot of a Langfuse trace or a review queue can be added later inside the project page.

### 6.7 About

Rail heading: **About.** Short text, in the content column, 640px max line length:

> My first portfolio was tutorial projects. A mentor told me straight that it had no original work, so I deleted it and started again from blank repositories.
>
> I still work that way: build a rough version, find where it breaks, fix the weakest part, repeat.
>
> I'm 18, based in Gujranwala, and starting a BS in Computer Science with an AI specialization at the University of the Punjab. I began in web development (React, Next.js, Node.js), moved through cloud computing, then into agentic AI after a mentor pointed me there.

Cut the last sentence of the old text ("What I care about now is agents where the model decides what to do at runtime..."). The hero and the graphs already say it.

### 6.8 Contact and footer

- Rail heading: **Contact.** Content: "I'm looking for an AI engineering role or contract work building agents that need guardrails and human review. Email is the fastest way to reach me."
- Email as large text (28px, accent underline on hover) with a copy button that confirms with "Copied" for 2 seconds.
- The form stays (name, email, message) but sits in the content column with the same ring style, labels above fields, 44px field height, and a visible error and success state. Honeypot and rate limit stay.
- Footer: name, year, Pakistan on the left. GitHub, LinkedIn and Resume on the right. Same container.

---

## 7. Polish checklist for the details

- [ ] The page has one container and one grid. The nav, hero, rail sections and footer share the same left and right edges.
- [ ] No section has dead space of more than the set section padding.
- [ ] The ASCII glow is clearly visible on first load and text stays readable at every cursor position.
- [ ] No grey sentence is dimmer than `--text-2`.
- [ ] Failure rows, project rows and the stat row look different from each other.
- [ ] Every number has a tag, and `est.` shows its basis on hover and on keyboard focus.
- [ ] Focus rings are visible on every interactive element.
- [ ] All transitions are 150ms and switch off for reduced motion.
- [ ] No em dashes, arrow symbols or `TODO` text anywhere in the rendered page.
- [ ] Graphs read correctly with a screen reader (title and description exist).

---

## 8. Content (all text, ready to paste)

All placeholders from the first build are filled below from the owner's resume and project notes. Items with `confirmed: false` are drafts the owner must read once. The check script (earlier plan, section 8.3) fails a production build while any item is `confirmed: false`, so nothing unchecked goes live.

### 8.1 `content/failures.ts`

```ts
export type Failure = {
  id: string;
  project: "Lumen" | "SentryLoop" | "Triax" | "AutoPulse";
  projectSlug: string;
  title: string;
  saw: string;
  assumed: string;
  cause: string;
  fix: string;
  code?: { caption: string; body: string };
  confirmed: boolean; // false until Ahmad has read and approved this entry
};

export const failures: Failure[] = [
  {
    id: "F-01",
    project: "Lumen",
    projectSlug: "lumen",
    title: "Silent output truncation from an unset token limit",
    saw: "Evidence extraction kept failing on some runs. The pipeline then carried on anyway: the conflict detector ran on zero evidence and the report still came out looking polished.",
    assumed: "That the input was too big for the model, so extraction was breaking on long source text.",
    cause: "The extraction call had no max_tokens set. The default output ceiling cut the model's output off partway, so it could not be parsed. Input size was never the problem.",
    fix: "Set max_tokens to 8192 on the extraction call. Also closed the silent bypass: a failed extraction now marks the run as degraded instead of passing zero evidence downstream, and the report no longer shows a confident note on a degraded run.",
    code: {
      caption: "Extraction call, before and after",
      body: "# before: no max_tokens, so the output was cut off silently\n# after:\nmax_tokens = 8192",
    },
    confirmed: false,
  },
  {
    id: "F-02",
    project: "SentryLoop",
    projectSlug: "sentry-loop",
    title: "interrupt() replayed the node and changed the draft",
    saw: "When a human decision resumed a paused run, the draft could differ from the one already stored in Postgres and shown to the human.",
    assumed: "That resuming continues from the interrupt() line, so the draft step above it runs only once.",
    cause: "interrupt() replays the whole node from the top on resume. The node called the LLM again and produced a different draft than the stored one.",
    fix: "Check for an existing proposal by thread ID before the LLM call, not only before the database insert. Verified by diffing the proposal text byte for byte across a pause and a resume.",
    code: {
      caption: "Simplified: reuse the stored draft on replay",
      body: "existing = get_proposal(thread_id)\nif existing:\n    draft = existing.proposed_change   # replay: reuse it\nelse:\n    draft = call_llm(state)            # first run only\n    save_proposal(thread_id, draft)\ndecision = interrupt({\"proposal\": draft})",
    },
    confirmed: false,
  },
  {
    id: "F-03",
    project: "SentryLoop",
    projectSlug: "sentry-loop",
    title: "Enforcing propose-only in the database, not the prompt",
    saw: "The rule that the agent only proposes fixes and never applies them was the most important guardrail in the project, and a prompt is only a request.",
    assumed: "That a clear instruction in the prompt was enough to keep the agent from acting on its own.",
    cause: "A model can ignore a prompt, and a later code change can break it without anyone noticing. A rule that matters has to hold even when the model or the code is wrong.",
    fix: "The proposals table has a CHECK constraint on status, and the agent's tools are read only. Decisions are single use: the update runs with WHERE status = 'pending_approval', so a second approval finds zero rows and fails instead of succeeding twice.",
    confirmed: false,
  },
  {
    id: "F-04",
    project: "Triax",
    projectSlug: "triax",
    title: "Chunker regex splitting checklists as headings",
    saw: "Retrieval results showed garbled section labels such as 'Section: 6. determine whether the request-per-minute limit was exceeded', and text bleeding between neighboring subsections.",
    assumed: "That stripping the evaluation appendix out of the knowledge base and re-ingesting it was the whole fix.",
    cause: "The heading regex required a trailing period, so multi-level numbers like 8.1 and 17.5 never matched as headings. Single-level checklist items like '6. avoid promising a refund before verification' did match, so they were treated as headings.",
    fix: "Made the trailing dot optional and rejected numbered headings whose title starts with a lowercase letter, since real headings are Title Case. On the same 9-query batch the garbled labels were gone, subsections split cleanly, and a multi-issue ticket surfaced a relevant billing chunk for the first time.",
    confirmed: false,
  },
  {
    id: "F-05",
    project: "AutoPulse",
    projectSlug: "autopulse",
    title: "Pipeline dropping topic_hint and shipping fallback drafts",
    saw: "Posts came out generic. One run produced a jargon-heavy post with invented claims, and the AI-slop detector scored a bad post 7 out of 100 and let it through.",
    assumed: "That a passing AI-slop score meant the post was good.",
    cause: "topic_hint never reached the GTM, drafter, detector or check agents. The router swapped the typed topic when the round cap was hit, and a failing draft could ship through best_raw_fallback.",
    fix: "Pass the topic through every agent, stop the router from swapping the typed topic, and remove the path where a failing draft ships as the fallback. The pipeline now runs more rounds and returns the best draft, and never shows pipeline internals to the user.",
    confirmed: false,
  },
  {
    id: "F-06",
    project: "AutoPulse",
    projectSlug: "autopulse",
    title: "No auto-retry when a LinkedIn publish outcome is unknown",
    saw: "A publish call can end without a clear answer, for example a timeout after the request was sent. The post may or may not be live.",
    assumed: "That retrying is safe, the way retrying a failed database write is safe.",
    cause: "Publishing is not repeatable. A blind retry can put the same post on a real person's profile twice, in public, before anyone can stop it.",
    fix: "The post is marked outcome_unknown, the system stops, and a person checks it. Related rule: claims are atomic, so one UPDATE or INSERT ... ON CONFLICT decides which worker publishes, and two workers never process the same post.",
    confirmed: false,
  },
];
```

### 8.2 `content/experience.ts` (the three MB Stack builds)

```ts
export const experience = {
  role: "AI Engineer Intern",
  company: "MB Stack",
  place: "Gujranwala, Pakistan",
  dates: "October 2026 to January 2027",
  builds: [
    {
      slug: "autopulse",
      name: "AutoPulse",
      tag: "MULTI-USER LINKEDIN PUBLISHING",
      summary:
        "Rebuilt from a handover document with no access to the old codebase. I built version 1 end to end, from a blank repository.",
      stack: "Next.js, FastAPI, Neon Postgres, Redis, Railway, Vercel",
      rows: [
        { label: "SHIPPED", text: "Authentication (Neon Auth), onboarding, LinkedIn connect, a daily content loop, and email and Slack approval before anything is published." },
        { label: "AGENTS", text: "A topic finder, a GTM agent, a drafter and an AI-slop detector that loop until the score falls below 15 out of 100, using each user's uploaded playbooks, business details and custom instructions." },
        { label: "SAFEGUARDS", text: "Atomic database claims so two workers never process the same post. No automatic retry when a LinkedIn publish outcome is unknown. Approval links that open a page, so email scanners cannot approve a post." },
        { label: "IMAGES", text: "OpenAI image generation stored in Cloudflare R2, with per-image cost logging, the user's brand colors, logo and website in each image, and a fallback card when generation fails. The budget was very low and I still met management's expectations." },
        { label: "PLATFORM", text: "Redis caching, plan-based quotas and rate limits, token and cost logging, pricing, checkout (Easypaisa and JazzCash QR payments approved by an admin), and an admin panel with a plan editor, support tickets, payment void and CSV export." },
      ],
      teamLine:
        "Worked in a team repository with branches, carefully written commits, version tags, pull requests, code review and merges.",
      confirmed: false,
    },
    {
      slug: "prospex",
      name: "Prospex",
      tag: "LEAD GENERATION",
      summary:
        "Give it an industry and a city. A 5-node LangGraph agent finds businesses with Exa, checks each one against evidence with Gemini, and writes verified leads into HubSpot.",
      rule:
        "A search result is only a candidate. A lead is verified only when a source backs it up. Fields with no source stay empty, and WhatsApp is recorded only with public proof such as a wa.me link, never guessed from a phone number.",
      also:
        "Checks existing leads before every run to avoid duplicates, keeps verified leads in the database if HubSpot is down, and uses a separate thread ID per run.",
      stack: "Python, LangGraph, FastAPI, Exa, Gemini, Neon Postgres, HubSpot",
      liveUrl: null as string | null,   // from the owner: not in the resume text
      githubUrl: null as string | null, // from the owner: not in the resume text
      confirmed: false,
    },
    {
      slug: "whatsapp-bot",
      name: "WhatsApp Bot",
      tag: "APPOINTMENT BOOKING",
      summary:
        "Answers service questions, collects client details and books appointments on WhatsApp, 24 hours a day. Replies in English, Roman Urdu or Urdu script, matching the user.",
      rule:
        "Atomic PostgreSQL transactions on 30-minute slots stop double bookings, and the bot suggests free slots when one is taken. The step flow shows progress like Step 1 of 8, and users can type start over or menu at any point.",
      also:
        "Emails the admin through Resend after each confirmed booking, and sends the client a WhatsApp reminder 30 minutes before the session.",
      stack: "n8n, Gemini, PostgreSQL, Resend",
      confirmed: false,
    },
  ],
};
```

If a link field is `null`, the component hides that link. It never renders a dead link.

### 8.3 `content/projects.ts` (rows and graphs)

```ts
export const projects = [
  {
    slug: "sentry-loop",
    name: "SentryLoop",
    sentence: "An autonomous agent that investigates real logs from Lumen and CogniLead, forms a root-cause hypothesis, and drafts a fix that a human must approve. It never applies anything itself.",
    metrics: ["sentryloop-eval", "sentryloop-bugs"],
    stack: "Python, LangGraph, FastAPI, Postgres and pgvector on Neon, Next.js, Gemini, Langfuse, Vercel",
    graph: {
      nodes: [
        { id: "sev", label: "classify_severity", x: 0, y: 0 },
        { id: "mem", label: "retrieve_memory", x: 1, y: 0 },
        { id: "dec", label: "decide", x: 2, y: 0 },
        { id: "exe", label: "execute", x: 2, y: 1 },
        { id: "sum", label: "summarize", x: 1, y: 1 },
        { id: "fix", label: "propose_fix", x: 0, y: 1, gate: "human", gateNote: "human approves" },
      ],
      edges: [
        { from: "sev", to: "mem" }, { from: "mem", to: "dec" }, { from: "dec", to: "exe" },
        { from: "exe", to: "sum" }, { from: "sum", to: "dec", loop: true }, { from: "sum", to: "fix" },
      ],
    },
  },
  {
    slug: "triax",
    name: "Triax",
    status: "IN PROGRESS",
    sentence: "A multi-tenant support agent. It triages tickets, retrieves from each tenant's own knowledge base, drafts replies, and holds anything low-confidence for human review. All 29 planned phases are built. Major flaws are being fixed before a test on a real company.",
    metrics: ["triax-triage", "triax-gate-run"],
    stack: "Python, LangGraph, FastAPI, Postgres and pgvector on Neon, Next.js, Gemini, Langfuse, Cloudflare R2",
    graph: {
      nodes: [
        { id: "tri", label: "triage", x: 0, y: 0 },
        { id: "ret", label: "retrieval", x: 1, y: 0 },
        { id: "dra", label: "draft", x: 2, y: 0 },
        { id: "gate", label: "confidence_gate", x: 2, y: 1, gate: "rule", gateNote: "hard rules, not LLM self-rating" },
        { id: "send", label: "auto_send", x: 1, y: 1 },
        { id: "rev", label: "human_review", x: 0, y: 1, gate: "human", gateNote: "a person decides" },
      ],
      edges: [
        { from: "tri", to: "ret" }, { from: "ret", to: "dra" }, { from: "dra", to: "gate" },
        { from: "gate", to: "send" }, { from: "gate", to: "rev" },
      ],
    },
  },
  {
    slug: "cognilead",
    name: "CogniLead",
    sentence: "Qualifies inbound leads and enriches the company. Ambiguous leads go to a human, and accepted leads are written to HubSpot without duplicating records, even after a crash.",
    metrics: ["cognilead-dupes", "cognilead-build"],
    stack: "Python, LangGraph, FastAPI, PostgresSaver on Neon, Gemini, Tavily, HubSpot, Railway, Vercel",
    graph: {
      nodes: [
        { id: "ext", label: "extract", x: 0, y: 0 },
        { id: "sco", label: "score", x: 1, y: 0 },
        { id: "enr", label: "enrich_company", x: 2, y: 0 },
        { id: "rev", label: "review_gate", x: 2, y: 1, gate: "human", gateNote: "ambiguous leads wait for a person" },
        { id: "crm", label: "crm_write", x: 1, y: 1 },
        { id: "ret", label: "crm_retrier", x: 0, y: 1 },
      ],
      edges: [
        { from: "ext", to: "sco" }, { from: "sco", to: "enr" }, { from: "enr", to: "rev" },
        { from: "rev", to: "crm" }, { from: "crm", to: "ret", loop: true },
      ],
    },
  },
  {
    slug: "lumen",
    name: "Lumen",
    sentence: "A multi-agent research system with human evidence review. It classifies the query, researches, critiques sources, extracts evidence, detects conflicts and writes the report.",
    metrics: ["lumen-tests", "lumen-recovery"],
    stack: "Python, LangGraph, FastAPI, PostgreSQL, Gemini, React, Railway, LangSmith, Vercel",
    // Confirm the node count and the human gate in the code. The resume says 8 nodes, older notes say 6.
    graph: {
      nodes: [
        { id: "cls", label: "query_classifier", x: 0, y: 0, gate: "human", gateNote: "confirm which node pauses" },
        { id: "res", label: "researcher", x: 1, y: 0 },
        { id: "crit", label: "source_critic", x: 2, y: 0 },
        { id: "evi", label: "evidence_extractor", x: 2, y: 1 },
        { id: "con", label: "conflict_detector", x: 1, y: 1 },
        { id: "rep", label: "report_writer", x: 0, y: 1 },
      ],
      edges: [
        { from: "cls", to: "res" }, { from: "res", to: "crit" }, { from: "crit", to: "evi" },
        { from: "evi", to: "con" }, { from: "con", to: "rep" },
      ],
    },
    confirmed: false,
  },
];
```

Graph coordinates (`x`, `y`) are grid positions. The component maps them to pixels. A two-row snake layout (left to right on top, right to left below) keeps every graph the same size.

### 8.4 `content/metrics.ts`

```ts
export type Metric = {
  id: string;
  label: string;
  value: string;
  kind: "measured" | "estimated";
  basis: string;
  confirmed: boolean;
};

export const metrics: Metric[] = [
  // Measured (from the owner's project records and resume)
  { id: "sentryloop-eval", label: "accuracy on an LLM-as-judge eval", value: "87.5%", kind: "measured",
    basis: "7 of 8 real, hand-audited Lumen and CogniLead bugs graded correct. The judge over-penalizes symptom-level fixes, which is documented.", confirmed: false },
  { id: "sentryloop-bugs", label: "real production bugs caught by the eval pipeline", value: "3", kind: "measured",
    basis: "Found while running the Langfuse-tracked eval: a 24-hour lookback window, a stale proposal cache, and a missing incident anchor in two prompts.", confirmed: false },
  { id: "triax-triage", label: "test tickets triaged correctly", value: "10 of 10", kind: "measured",
    basis: "Was 8 of 10 until a prompt fix stopped technical issues from merging into integration issues.", confirmed: false },
  { id: "triax-gate-run", label: "requests in the end-to-end gate run, with 0 unsafe auto-sends", value: "44", kind: "measured",
    basis: "22 tickets run twice. No uncovered or multi-issue ticket was auto-sent and there were 0 HTTP failures.", confirmed: false },
  { id: "cognilead-dupes", label: "duplicate CRM writes under crash testing", value: "0", kind: "measured",
    basis: "Crash and resume tests across the write steps; retries resume from the last completed step.", confirmed: false },
  { id: "cognilead-build", label: "days to build, in 6 phases", value: "14", kind: "measured",
    basis: "Project timeline.", confirmed: false },
  { id: "lumen-tests", label: "tests in the LLM evaluation framework, across 5 categories", value: "28", kind: "measured",
    basis: "From the owner's resume.", confirmed: false },
  { id: "lumen-recovery", label: "verified workflow recovery across restarts", value: "100%", kind: "measured",
    basis: "Persistent checkpointing, tested across restarts.", confirmed: false },
  { id: "autopulse-agents", label: "agents in the post-writing loop", value: "4", kind: "measured",
    basis: "Topic finder, GTM agent, drafter, AI-slop detector.", confirmed: true },
  { id: "autopulse-slop", label: "AI-slop score a post must reach before it moves on", value: "under 15 / 100", kind: "measured",
    basis: "Pipeline threshold.", confirmed: true },

  // Estimated. The inputs are placeholders the owner must replace with defensible numbers.
  { id: "autopulse-hours", label: "saved per user per week", value: "about 3 hours", kind: "estimated",
    basis: "Assumption: 5 posts a week, 40 minutes to research and write one by hand, 3 minutes to review one. 5 x (40 - 3) = 185 minutes.", confirmed: false },
  { id: "prospex-hours", label: "saved per week at 100 leads", value: "about 15 hours", kind: "estimated",
    basis: "Assumption: 10 minutes of manual research per lead, 1 minute to review one. 100 x (10 - 1) = 900 minutes.", confirmed: false },
  { id: "bot-hours", label: "saved per week at 40 bookings", value: "about 2 hours", kind: "estimated",
    basis: "Assumption: 4 minutes to read, check availability and confirm a booking by hand, 0.5 minutes with the bot. 40 x 3.5 = 140 minutes.", confirmed: false },
];
```

Rules for these numbers (unchanged from the earlier plan): every number carries its tag, estimates are per unit and never a claimed total, and the owner replaces the placeholder inputs with his own timings before they go live.

---

## 9. Build phases (polish pass)

One commit per phase on the branch `redesign/polish`, created from `redesign/final`. Stop points are marked.

| Phase | Work | Done when |
|---|---|---|
| P0 (STOP) | Read-only audit of the current build against section 1. Report the file structure, the layout wrappers, the spacing sources and where each problem comes from. Edit nothing. | The report lists the cause of every problem in section 1. |
| P1 | Replace the layout with the single container and 12-column rail grid (section 4). Remove stacked paddings. Add grid lines. Update color tokens (3.1) and type (3.2). | Nav, hero, rail sections and footer share the same left and right edges. No dead gaps. |
| P2 (STOP) | Hero: full height, headline with accent phrase, lead text, buttons, facts row, stronger ASCII background (6.2). | The glow is clearly visible on first load. Text is readable with the cursor anywhere. The facts row sits at the bottom of the hero. |
| P3 | Failure log as log rows with filters and the two-column expanded state (6.3). Load entries from `content/failures.ts`. | Six entries render, the first is open, filters work, keyboard works, the code blocks scroll inside themselves. |
| P4 | `AgentGraph` component (6.4) with gates, loop edges and text alternatives. | A graph renders from data alone, scales to mobile width, and gate nodes are amber. |
| P5 | Experience (6.5): AutoPulse block with graph, stat row, label rows, and the Prospex and WhatsApp Bot cards. Data from `content/experience.ts` and `content/metrics.ts`. | The stat row replaces the pipe line. A `null` link renders nothing. |
| P6 | Projects as four stacked rows with graphs (6.6). | All four rows have the same shape. No orphan card. No empty screenshot slot. |
| P7 | About, Contact, footer, nav active state and mobile menu, resume link (6.1, 6.7, 6.8). | The form sends a test message. The nav highlights the section in view. |
| P8 | Interaction details (3.4), the optional graph hover dot, meta tags, Open Graph image, and the content check script. | Every item in section 7 is checked. `check:content` passes in production mode. |
| P9 | QA: full-page capture, 375px width, reduced motion, keyboard-only, Lighthouse on mobile above 90, all links. | Report with results and any remaining issues. |

---

## 10. What the owner still has to do

1. **Read the six failure entries once** and set `confirmed: true`. They are drafted from your project notes and resume. The entries most likely to need edits are:
   - **F-05.** Your notes show the investigation but not the final fix. Make sure the fix line says what actually shipped.
   - **F-06.** Did a duplicate or unknown result ever really happen? If it was a rule you wrote before it could happen, change the "What I saw" line to say so. That is still a good entry.
   - **F-02 and F-04.** The "What I assumed" lines are my best reading of what you believed. Correct them to your real first guess.
2. **Lumen node count.** Your resume says 8 nodes and your older notes say 6. Use the real number in the resume, on the site and in the graph. Also confirm which node pauses for the human.
3. **Prospex links.** Add the live and GitHub URLs to `content/experience.ts`. They are in your resume as links but are not in the text I can read.
4. **Replace the three estimate inputs** (`autopulse-hours`, `prospex-hours`, `bot-hours`) with your own timings. They are examples. If you publish them unchanged, you are publishing made-up numbers.
5. **Git claims.** Keep the team repository line only if `git tag` and the merged pull requests show it.
6. **MB Stack's yes** for Prospex and the WhatsApp Bot, if you have not already asked. AutoPulse is already cleared.
7. **SentryLoop's 87.5 percent.** The basis text says 7 of 8. Confirm that is how the number was reached.