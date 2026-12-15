# Portfolio Polish Pass 2 for Antigravity

Site: ahmadimran.vercel.app. Owner: Ahmad Imran. Date: 15 December 2026.

**How to use this file.** Give it to Antigravity together with the two earlier plans (`portfolio-redesign-final-plan.md` and `portfolio-polish-plan-antigravity.md`). This file wins wherever they disagree. All the hard rules from section 0 of the first plan still apply: never invent content or numbers, no em dashes or arrow symbols, one component per section, plain English code comments, one commit per phase.

Work on a new branch `redesign/polish-2` created from `redesign/polish`.

---

## 1. What this pass fixes

The layout is now good. Three things are still weak, taken from the latest full-page capture.

1. **The buttons look cheap.** The amber buttons are flat rectangles with thin dark text. The nav button is taller than the form button, the hero button has a different size again, and "See projects" is only an underlined word. There is no visible hover or pressed state. A flat, fully saturated block next to a very quiet interface looks like a default.
2. **Too much dim text.** Most of the page is grey sentences on near-black. The eye has nothing to land on, so there is no reason to keep reading. Color is used on one phrase in the hero and nowhere else.
3. **Numbers and status tags are not doing their job.** Every tag is the same grey (`MEASURED`, `EST.`). The numbers are white like everything else. The `measured` and `estimated` difference, which is the most honest thing on the page, is almost invisible.

Bugs found in the same capture, fixed in this pass:

- **Stat cells wrap.** "10 of 10" breaks into "10 of" and "10". "under 15 / 100" breaks into two lines. The tag floats at a different height in each cell.
- **Graph text is too small.** On the project rows and in the Prospex card, labels render at about 6 to 7px and cannot be read.
- **Section headings are inconsistent.** "What broke." and "Experience." and "Projects." have a period, "About" and "Contact" do not.
- **Typo in the hero:** "repetetive" must be "repetitive".

---

## 2. A note on the hero headline

The hero now says: "I build AI systems that take repetitive work off your team." That is the headline every AI freelancer uses, and it sells automation. Everything else on the page (the failure log, the amber human gates, the safeguards) sells something rarer: agents that are reliable because they know when to stop. The headline contradicts the page.

Recommendation, one line, keeping your idea: **"I build AI agents that do the repetitive work, and stop to ask a person when they should."** The last clause is the accent phrase. If you keep your version, fix the typo and accept that the headline and the proof are saying different things.

---

## 3. Color system (adds to section 3.1 of the polish plan)

The old rule was "accent under 5 percent of the page". That rule is relaxed for **data only**. Color now has fixed meanings, and it is never used for decoration.

| Color | Value | Meaning, everywhere on the site |
|---|---|---|
| **Green** | `#3DD68C` | Measured, verified, passed, fixed |
| **Amber** | `#F5A524` | Brand and main button. A gate: the system stops and asks a person, or refuses to go on without proof. A design rule. |
| **Red** | `#FF6B5E` | Something broke. A bug that really happened. |
| **Blue** | `#6EA8FF` | Not final yet: an estimate, or a project in progress |

```css
:root {
  --green: #3DD68C;
  --green-bg: rgba(61, 214, 140, 0.12);
  --green-ring: rgba(61, 214, 140, 0.32);

  --amber: #F5A524;          /* same as --accent */
  --amber-bg: rgba(245, 165, 36, 0.12);
  --amber-ring: rgba(245, 165, 36, 0.32);

  --red: #FF6B5E;
  --red-bg: rgba(255, 107, 94, 0.12);
  --red-ring: rgba(255, 107, 94, 0.32);

  --blue: #6EA8FF;
  --blue-bg: rgba(110, 168, 255, 0.12);
  --blue-ring: rgba(110, 168, 255, 0.32);
}
```

Rules:

- A color always means the same thing. Do not use green for anything that is not measured, verified, passed or fixed. Do not add a fifth color.
- Backgrounds are the 12 percent versions. Rings are the 32 percent versions. Text and fills use the solid color.
- Check contrast of every colored text on its tinted background and on `--bg`. Raise the lightness if a color fails AA.
- Body text is not colored. Color goes on labels, numbers, dots, bars, and short highlighted phrases.

---

## 4. Buttons (the "cheap" fix)

### 4.1 Why they look cheap, and the recipe

A premium button has four things the current one lacks: a very slight vertical gradient, a 1px light edge on the top, a soft colored glow underneath, and visible hover and pressed states. Also consistent sizes, and medium-weight text.

### 4.2 Sizes

| Size | Height | Horizontal padding | Font | Used in |
|---|---|---|---|---|
| `sm` | 36px | 14px | 14px, weight 500 | Nav, copy button |
| `md` | 44px | 20px | 15px, weight 500 | Hero, form, any main action |

Radius is 10px for both. Every button on the site uses one of these two sizes. No other height exists.

### 4.3 Variants

**Primary** (amber): the "Email me", "Read the failure log" and "Send message" buttons.

**Secondary** (ghost): "See projects" and "Resume". A real button now, not an underlined word.

**Text link**: stays underlined, used only inside paragraphs and for "Read the page" style links.

No arrow icons on buttons. That was a template tell on the old site.

### 4.4 Code

```css
/* Shared button base. Every button on the site uses this. */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 500;
  letter-spacing: -0.005em;
  border-radius: 10px;
  cursor: pointer;
  white-space: nowrap;
  /* only these things animate, so it feels fast */
  transition: transform 150ms cubic-bezier(0.2, 0, 0, 1),
              box-shadow 150ms cubic-bezier(0.2, 0, 0, 1),
              background 150ms cubic-bezier(0.2, 0, 0, 1),
              border-color 150ms cubic-bezier(0.2, 0, 0, 1);
}
.btn-sm { height: 36px; padding: 0 14px; font-size: 14px; }
.btn-md { height: 44px; padding: 0 20px; font-size: 15px; }

/* Primary: amber, with depth. */
.btn-primary {
  color: #1A1204;                                  /* very dark brown, softer than pure black */
  background: linear-gradient(180deg, #FFBE4A 0%, #F5A524 100%);
  border: 1px solid rgba(255, 255, 255, 0.0);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),       /* light edge on top */
    inset 0 -1px 0 rgba(0, 0, 0, 0.12),            /* dark edge on the bottom */
    0 0 0 1px rgba(160, 95, 0, 0.55),              /* thin outline */
    0 8px 24px -8px rgba(245, 165, 36, 0.55);      /* soft amber glow under the button */
}
.btn-primary:hover {
  transform: translateY(-1px);                     /* lifts a little */
  background: linear-gradient(180deg, #FFCB68 0%, #FAB033 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -1px 0 rgba(0, 0, 0, 0.12),
    0 0 0 1px rgba(160, 95, 0, 0.55),
    0 12px 32px -8px rgba(245, 165, 36, 0.7);      /* glow grows */
}
.btn-primary:active {
  transform: translateY(0) scale(0.98);            /* pressed in */
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(160, 95, 0, 0.55);
}

/* Secondary: quiet, glass-like. */
.btn-secondary {
  color: var(--text);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.09);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.btn-secondary:active { transform: scale(0.98); }

/* Keyboard focus. Never remove it. */
.btn:focus-visible { outline: 2px solid var(--amber); outline-offset: 3px; }

/* Disabled and loading */
.btn[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
  .btn:hover, .btn:active { transform: none; }
}
```

```tsx
// components/ui/Button.tsx
// One button component for the whole site, so sizes and looks never drift apart.
type Props = {
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
  loading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = "primary", size = "md", loading, children, ...rest }: Props) {
  // Build the class list from the props
  const cls = `btn btn-${size} btn-${variant}`;
  return (
    <button className={cls} disabled={loading || rest.disabled} {...rest}>
      {loading ? "Sending..." : children}
    </button>
  );
}
```

For buttons that are links (`mailto:` and the in-page jump), build a matching `ButtonLink` component that renders an `<a>` with the same classes, so the nav button and the hero button are identical in look.

### 4.5 Where each button goes

| Place | Button |
|---|---|
| Nav, right side | `Resume` as secondary `sm`, `Email me` as primary `sm` |
| Hero | `Read the failure log` as primary `md`, `See projects` as secondary `md`, side by side, same height |
| Contact, copy | `Copy` as secondary `sm`, shows "Copied" for 2 seconds |
| Contact, form | `Send message` as primary `md`, with the loading state |
| Footer, project rows | Plain text links |

Fix the nav so both buttons have the same height (36px). In the capture "Email me" is taller than the text around it.

---

## 5. Status tags (colored, one component)

Build one `StatusTag` component. Mono 11px, uppercase, 20px high, 8px side padding, 6px radius, a 6px dot on the left, 1px ring.

| Tag text | Color | Used for |
|---|---|---|
| `MEASURED` | green | Any number that was measured |
| `EST.` | blue | Any estimated number. Hover or focus shows the basis. |
| `IN PROGRESS` | blue | Triax |
| `FIXED` | green | Failure log rows (all six, once confirmed) |
| `BUG` | red | A failure that really happened |
| `DESIGN RULE` | amber | A guardrail decided in advance |
| `HUMAN GATE` | amber | Optional label next to a gate node |

```css
.tag {
  display: inline-flex; align-items: center; gap: 6px;
  height: 20px; padding: 0 8px; border-radius: 6px;
  font-family: var(--font-mono); font-size: 11px; font-weight: 500;
  letter-spacing: 0.04em; text-transform: uppercase;
  white-space: nowrap;
}
.tag::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.tag-green { color: var(--green); background: var(--green-bg); box-shadow: 0 0 0 1px var(--green-ring); }
.tag-amber { color: var(--amber); background: var(--amber-bg); box-shadow: 0 0 0 1px var(--amber-ring); }
.tag-red   { color: var(--red);   background: var(--red-bg);   box-shadow: 0 0 0 1px var(--red-ring); }
.tag-blue  { color: var(--blue);  background: var(--blue-bg);  box-shadow: 0 0 0 1px var(--blue-ring); }
```

Add a `kind` field to each failure entry in `content/failures.ts`:

| Entry | Kind | Why |
|---|---|---|
| F-01 Lumen token limit | `bug` | It happened |
| F-02 interrupt() replay | `bug` | It happened |
| F-03 propose-only in the database | `rule` | Decided in advance |
| F-04 chunker regex | `bug` | It happened |
| F-05 topic_hint and fallback drafts | `bug` | It happened |
| F-06 no auto-retry | `rule` unless the owner confirms it really happened, then `bug` | See the confirm list in the earlier plan |

The row shows the kind tag next to the project name. The kind tag is also the honest answer to the question "did this really break?".

---

## 6. Numbers and bars

### 6.1 Split the number from its unit (fixes the wrapping)

Change the metric type so a value is never one string:

```ts
export type Metric = {
  id: string;
  label: string;
  prefix?: string;      // "under", "about"
  value: string;        // "87.5", "10", "3"
  unit?: string;        // "%", "/ 10", "hours", "/ 100"
  kind: "measured" | "estimated";
  basis: string;
  confirmed: boolean;
  viz?:
    | { type: "bar"; value: number; max: number }                   // 87.5 of 100
    | { type: "segments"; filled: number; total: number }           // 10 of 10, 44 of 44
    | { type: "threshold"; max: number; zoneEnd: number }           // 0 to 100, green zone 0 to 15
    | { type: "compare"; before: number; after: number; unit: string }; // minutes, estimated
};
```

Layout of one stat cell, top to bottom, never wrapping the number:

1. The tag (`MEASURED` or `EST.`), on its own line.
2. The number row: small prefix (mono, `--text-3`), the value at `clamp(30px, 3.2vw, 40px)`, weight 500, `white-space: nowrap`, then the unit at 50 percent of that size next to it.
3. The label, 14px, `--text-2`, may wrap.
4. The bar, if the metric has a `viz`.

Cells sit in a grid with `grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))`, so on a narrow screen they stack instead of squeezing.

### 6.2 Number color

The value uses a gradient fill from white to the kind color:

```css
.stat-value { background-clip: text; -webkit-background-clip: text; color: transparent;
              font-variant-numeric: tabular-nums; }
.stat-measured .stat-value { background-image: linear-gradient(180deg, #FFFFFF 20%, var(--green) 130%); }
.stat-estimated .stat-value { background-image: linear-gradient(180deg, #FFFFFF 20%, var(--blue) 130%); }
```

Fallback for browsers without `background-clip: text`: plain color from the table in section 3. Check the gradient text stays readable at AA contrast.

### 6.3 The four bar types (all from real data)

Draw bars in plain divs or SVG. No chart library. Bars are 6px high, radius 3px, track `rgba(255,255,255,0.08)`.

| Metric | Bar | What it shows |
|---|---|---|
| SentryLoop 87.5% | `bar`, value 87.5, max 100, green fill | 7 of 8 bugs graded correct |
| Triax 10 of 10 | `segments`, 10 of 10, all green | Each segment is a test ticket |
| Triax 44 requests | `segments`, 44 of 44, thin green ticks | Every request passed. Honest because it is literally the count. |
| Lumen 100% | `bar`, value 100, max 100, green fill | Workflow recovered every time |
| AutoPulse under 15 of 100 | `threshold`, max 100, zoneEnd 15 | A 0 to 100 scale with only the 0 to 15 zone filled green and a small tick at 15 labeled "must land here" |
| CogniLead 0 duplicates | No bar. The `0` shows with a green check mark. | A zero cannot be drawn as a bar |
| CogniLead 14 days | No bar | |
| Estimated hours saved (AutoPulse, Prospex, WhatsApp bot) | `compare`: two bars on one scale. Top: "By hand", grey, long. Bottom: "With the tool", blue, short. | Uses the same minutes as the formula in the basis text, for example 200 minutes by hand and 15 minutes with the tool for 5 posts a week |

For the `compare` bars, add `before` and `after` to each estimated metric from its own basis numbers. Example for AutoPulse: before = 5 x 40 = 200, after = 5 x 3 = 15, unit "min per week". The bars must come from the same numbers as the basis sentence, so the picture and the text can never disagree.

Bars fill once, from 0 to their value, over 600ms with the standard easing, when they enter the screen. This is the only new motion in the pass and it respects `prefers-reduced-motion` (bars just appear full).

### 6.4 Where numbers appear

- Experience: the AutoPulse stat row (three cells) with bars.
- Each project row: its two metrics, as two stat cells side by side with bars. This replaces the cramped layout in the capture where the tag floats next to a wrapping number.
- Do not add counters or a stats strip to the hero.

---

## 7. Less dim text

### 7.1 Lead phrases

Each row in the Experience list gets a **lead phrase**: the first few words in `--text` at weight 500, followed by the rest in `--text-2`. This lets a skimming reader get the whole point from the bold words alone.

Add a `lead` field to each row in `content/experience.ts`:

| Row | Lead phrase | Rest of the text |
|---|---|---|
| SHIPPED | Version 1, end to end. | Authentication (Neon Auth), onboarding, LinkedIn connect, a daily content loop, and email and Slack approval before anything is published. |
| AGENTS | Four agents in a loop. | A topic finder, a GTM agent, a drafter and an AI-slop detector that loop until the score falls below 15 out of 100, using each user's uploaded playbooks, business details and custom instructions. |
| SAFEGUARDS | Three guards on publishing. | Atomic database claims so two workers never process the same post. No automatic retry when a LinkedIn publish outcome is unknown. Approval links that open a page, so email scanners cannot approve a post. |
| IMAGES | Image generation on a very low budget. | Stored in Cloudflare R2, with per-image cost logging, the user's brand colors, logo and website in each image, and a fallback card when generation fails. I still met management's expectations. |
| PLATFORM | Quotas, billing and an admin panel. | Redis caching, plan-based quotas and rate limits, token and cost logging, pricing, checkout (Easypaisa and JazzCash QR payments approved by an admin), and an admin panel with a plan editor, support tickets, payment void and CSV export. |

The row label (`SHIPPED`, `AGENTS`, and so on) also gets a 6px dot. Green for SHIPPED, amber for AGENTS and SAFEGUARDS (they are the gate and rule rows), blue for PLATFORM, `--text-3` for IMAGES. Keep it small.

### 7.2 Inline highlights

Add a tiny `RichText` helper that turns markers in the content strings into styled spans:

- Backticks around an identifier become a code chip: `` `max_tokens` ``. Mono 0.9em, `rgba(255,255,255,0.08)` background, `--text` color, 4px radius, 2px by 6px padding.
- `[[g:text]]` makes green text. `[[r:text]]` red. `[[a:text]]` amber. `[[b:text]]` blue. Weight 500.

Use it in the failure log and experience text. Examples to apply now in `content/failures.ts`:

- F-01 saw: "the conflict detector ran on [[r:zero evidence]] and the report still came out looking polished"
- F-01 fix: "Set `max_tokens` to [[g:8192]] on the extraction call."
- F-02 cause: "`interrupt()` replays the whole node from the top on resume."
- F-04 fix: "...the garbled labels were [[g:gone]], subsections split cleanly..."
- F-05 saw: "scored a bad post [[r:7 out of 100]] and let it through"

Do not color more than two phrases per paragraph. If everything is colored, nothing stands out.

### 7.3 Failure log row color

- Row left edge: a 2px bar down the left side of the expanded row, red for `bug` and amber for `rule`.
- Expanded labels: `WHAT I SAW` gets a red dot, `WHAT I ASSUMED` no dot, `THE REAL CAUSE` no dot, `THE FIX` gets a **green** dot (it was amber before, and green now means fixed).
- The `BUG` or `DESIGN RULE` tag and the `FIXED` tag sit on the right of the collapsed row, next to the project name.

### 7.4 Text brightness

Raise `--text-2` from 0.68 to **0.74** white opacity. Check the contrast. The dimmest real sentence on the page must be at least this bright. Section rail descriptions and card descriptions use `--text-2`, not `--text-3`.

### 7.5 Hero accent phrase

The accent phrase in the headline gets a gradient: `linear-gradient(90deg, #F5A524, #FFD27A)` through `background-clip: text`. Fix the typo, and see section 2 for the recommended wording.

---

## 8. Graph legibility and small fixes

### 8.1 Graph text

- No label in any graph may render below **11px** on screen at 1120px desktop width and at 375px mobile width. Build a check: render each graph at both widths and measure the computed font size of each label.
- To reach it, use **short display labels** and set the SVG `viewBox` width close to the rendered width, so the text is not scaled down.
- Keep the full node name as a tooltip (`<title>`) and in the screen reader text.
- Widen the graph column on project rows from 4 to 5 columns.
- Labels of 12 characters or less:

| Project | Short labels, in order |
|---|---|
| SentryLoop | severity, memory, decide, execute, summarize, propose_fix |
| Triax | triage, retrieval, draft, gate, auto_send, human_review |
| CogniLead | extract, score, enrich, review_gate, crm_write, retrier |
| Lumen | classifier, researcher, critic, extractor, conflicts, report |
| AutoPulse | topic, gtm, drafter, slop_check, approval, publish |
| Prospex | find (Exa), verify, write (HubSpot) |
| WhatsApp Bot | understand, step_flow, claim_slot, confirm |

(`human_review` is 12 characters and fits. Use `review` if it does not.)

### 8.2 Prospex card graph

The graph in the Prospex card renders at about 6px text. Give it the full card width and the same minimum size rule.

### 8.3 Headings

Remove the periods from every rail heading. They are now: What broke, Experience, Projects, About, Contact.

### 8.4 Hero ASCII

The ASCII glow is strongest around the facts row at the bottom of the hero and barely visible behind the headline. Move the strongest area to the right half, behind and beside the headline, and keep the bottom fade. Keep text readable.

---

## 9. Phases

One commit per phase on `redesign/polish-2`. Stop after Phase 2 and report with a full-page capture.

| Phase | Work | Done when |
|---|---|---|
| 1 | Add the four data colors and tint tokens (section 3). Raise `--text-2` (7.4). Build `StatusTag` (section 5) and use it for every existing tag. Remove all periods from rail headings. Fix the hero typo. | Every tag on the page is the component. Each color has one meaning. |
| 2 (STOP) | Build `Button` and `ButtonLink` (section 4) and replace every button and button-like link, including the nav pair and the hero pair. | Every button is `sm` or `md`. Hover, pressed, focus and disabled states all show. Nav and hero buttons match in height and look. |
| 3 | Metrics: split value, unit and prefix. Build the stat cell with number gradient (6.1, 6.2). Update `content/metrics.ts` to the new type. | No number wraps at 1120px, 768px or 375px. |
| 4 | Build the four bar types and wire them to the data (6.3), with the one-time fill animation. Add `before` and `after` for the estimates. | Every bar comes from a number in `content/metrics.ts`. The estimate bars match the basis sentences. |
| 5 | Failure log: add `kind`, the `RichText` helper, the colored dots and left bar (5, 7.2, 7.3). Add the marked phrases to the six entries. | Each entry shows its kind tag and a FIXED tag. No paragraph has more than two colored phrases. |
| 6 | Experience: lead phrases and row dots (7.1). | Each row's lead phrase carries the point on its own. |
| 7 | Graphs: short labels, larger columns, the 11px check (section 8.1, 8.2). Move the ASCII glow (8.4). | The check passes at 1120px and 375px. |
| 8 | QA: full-page capture, contrast check on every color pair, keyboard test, reduced motion, 375px, Lighthouse mobile above 90. | Report with results. |

---

## 10. Acceptance checklist

- [ ] All buttons are one of two sizes and look the same everywhere.
- [ ] Primary buttons have the gradient, top edge light, glow, hover lift and pressed state.
- [ ] "See projects" and "Resume" are real secondary buttons.
- [ ] A number never wraps. A tag never floats at a different height from its neighbor.
- [ ] `measured` is always green and `estimated` is always blue. No exceptions.
- [ ] `BUG` is red and `DESIGN RULE` is amber, and F-06 matches what really happened.
- [ ] Every bar comes from data. No bar is drawn by hand.
- [ ] Estimate bars and their basis sentence use the same numbers.
- [ ] No more than two colored phrases in any paragraph.
- [ ] No sentence on the page is dimmer than `--text-2`.
- [ ] Graph labels are at least 11px on screen at both widths.
- [ ] No periods on rail headings. No `repetetive`.
- [ ] Bars fill once and respect reduced motion.
- [ ] No em dashes, arrow symbols or `TODO` text in the rendered page.