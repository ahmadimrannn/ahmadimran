// One record per number shown anywhere on the site.
// Components read from this file so no number is hardcoded inside UI code.

export type MetricViz =
  | { type: "bar"; value: number; max: number }
  | { type: "segments"; filled: number; total: number }
  | { type: "threshold"; max: number; zoneEnd: number }
  | { type: "compare"; before: number; after: number; unit: string };

export type Metric = {
  id: string;
  label: string;
  prefix?: string;
  value: string;
  unit?: string;
  kind: "measured" | "estimated";
  basis: string;
  confirmed: boolean;
  viz?: MetricViz;
};

export const metrics: Metric[] = [
  // Measured
  {
    id: "sentryloop-eval",
    label: "accuracy on an LLM-as-judge eval",
    value: "87.5",
    unit: "%",
    kind: "measured",
    basis:
      "7 of 8 real, hand-audited Lumen and CogniLead bugs graded correct. The judge over-penalizes symptom-level fixes, which is documented.",
    confirmed: false,
    viz: { type: "bar", value: 87.5, max: 100 },
  },
  {
    id: "sentryloop-bugs",
    label: "real production bugs caught by the eval pipeline",
    value: "3",
    kind: "measured",
    basis:
      "Found while running the Langfuse-tracked eval: a 24-hour lookback window, a stale proposal cache, and a missing incident anchor in two prompts.",
    confirmed: false,
  },
  {
    id: "triax-triage",
    label: "test tickets triaged correctly",
    value: "10",
    unit: "/ 10",
    kind: "measured",
    basis:
      "Was 8 of 10 until a prompt fix stopped technical issues from merging into integration issues.",
    confirmed: false,
    viz: { type: "segments", filled: 10, total: 10 },
  },
  {
    id: "triax-gate-run",
    label: "requests in the end-to-end gate run, with 0 unsafe auto-sends",
    value: "44",
    unit: "/ 44",
    kind: "measured",
    basis:
      "22 tickets run twice. No uncovered or multi-issue ticket was auto-sent and there were 0 HTTP failures.",
    confirmed: false,
    viz: { type: "segments", filled: 44, total: 44 },
  },
  {
    id: "cognilead-dupes",
    label: "duplicate CRM writes under crash testing",
    value: "0",
    kind: "measured",
    basis:
      "Crash and resume tests across the write steps; retries resume from the last completed step.",
    confirmed: false,
  },
  {
    id: "cognilead-build",
    label: "days to build, in 6 phases",
    value: "14",
    unit: "days",
    kind: "measured",
    basis: "Project timeline.",
    confirmed: false,
  },
  {
    id: "lumen-tests",
    label: "tests in the LLM evaluation framework, across 5 categories",
    value: "28",
    kind: "measured",
    basis: "From the owner's resume.",
    confirmed: false,
  },
  {
    id: "lumen-recovery",
    label: "verified workflow recovery across restarts",
    value: "100",
    unit: "%",
    kind: "measured",
    basis: "Persistent checkpointing, tested across restarts.",
    confirmed: false,
    viz: { type: "bar", value: 100, max: 100 },
  },
  {
    id: "autopulse-agents",
    label: "agents in the post-writing loop",
    value: "4",
    kind: "measured",
    basis: "Topic finder, GTM agent, drafter, AI-slop detector.",
    confirmed: true,
    viz: { type: "segments", filled: 4, total: 4 },
  },
  {
    id: "autopulse-slop",
    label: "AI-slop score a post must reach before it moves on",
    prefix: "under",
    value: "15",
    unit: "/ 100",
    kind: "measured",
    basis: "Pipeline threshold.",
    confirmed: true,
    viz: { type: "threshold", max: 100, zoneEnd: 15 },
  },

  // Estimated. Inputs must be confirmed by the owner.
  {
    id: "autopulse-hours",
    label: "saved per user per week, at 5 posts a week",
    prefix: "about",
    value: "3",
    unit: "hours",
    kind: "estimated",
    basis:
      "Assumption: 5 posts a week, 40 minutes to research and write one by hand, 3 minutes to review one. 5 x (40 - 3) = 185 minutes.",
    confirmed: false,
    viz: { type: "compare", before: 200, after: 15, unit: "min per week" },
  },
  {
    id: "prospex-hours",
    label: "saved per week at 100 leads",
    prefix: "about",
    value: "15",
    unit: "hours",
    kind: "estimated",
    basis:
      "Assumption: 10 minutes of manual research per lead, 1 minute to review one. 100 x (10 - 1) = 900 minutes.",
    confirmed: false,
    viz: { type: "compare", before: 1000, after: 100, unit: "min per week" },
  },
  {
    id: "bot-hours",
    label: "saved per week at 40 bookings",
    prefix: "about",
    value: "2",
    unit: "hours",
    kind: "estimated",
    basis:
      "Assumption: 4 minutes to read, check availability and confirm a booking by hand, 0.5 minutes with the bot. 40 x 3.5 = 140 minutes.",
    confirmed: false,
    viz: { type: "compare", before: 160, after: 20, unit: "min per week" },
  },
];

export function getMetric(id: string): Metric {
  const metric = metrics.find((item) => item.id === id);
  if (!metric) {
    throw new Error(`Unknown metric id: ${id}`);
  }
  return metric;
}
