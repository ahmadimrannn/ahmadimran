// One record per number shown anywhere on the site.
// Components read from this file so no number is hardcoded inside UI code.

export type Metric = {
  id: string;
  label: string;
  value: string;
  scope: string;
  kind: "measured" | "estimated";
  basis: string;
  source?: string;
};

export const metrics: Record<string, Metric> = {
  // SentryLoop measured metrics
  "sentryloop-eval-bugs": {
    id: "sentryloop-eval-bugs",
    label: "Real bugs used as eval ground truth",
    value: "8",
    scope: "eval set",
    kind: "measured",
    basis: "Counted from the 8 real bugs collected from Lumen and CogniLead logs for evaluation.",
    source: "eval records",
  },
  "sentryloop-distance-gap": {
    id: "sentryloop-distance-gap",
    label: "Embedding distance gap",
    value: "0.21 to 0.39 vs 0.68 to 0.82",
    scope: "related vs unrelated incidents",
    kind: "measured",
    basis: "Measured across related and unrelated incident pairs with the matching threshold set at 0.5.",
    source: "eval records",
  },

  // Triax measured metrics
  "triax-triage-accuracy": {
    id: "triax-triage-accuracy",
    label: "Test tickets triaged correctly",
    value: "10 of 10",
    scope: "up from 8 of 10 after prompt fix",
    kind: "measured",
    basis: "Measured on the 10-ticket triage test set before and after updating the triage prompt.",
    source: "eval records",
  },
  "triax-gate-run": {
    id: "triax-gate-run",
    label: "End-to-end gate run",
    value: "44 requests, 0 HTTP failures",
    scope: "22 tickets run twice",
    kind: "measured",
    basis: "Measured across two full passes over 22 test tickets with zero uncovered or multi-issue tickets auto-sent.",
    source: "gate run log",
  },
  "triax-phases-built": {
    id: "triax-phases-built",
    label: "Planned build phases completed",
    value: "29",
    scope: "pre-company test",
    kind: "measured",
    basis: "Counted from the 29 planned build phases completed in the repository.",
    source: "project plan",
  },

  // CogniLead measured metrics
  "cognilead-build-time": {
    id: "cognilead-build-time",
    label: "Build time and phases",
    value: "14 days, 6 phases",
    scope: "3 test paths passed",
    kind: "measured",
    basis: "Measured from repository history and passing runs for auto-accept, duplicate-safe re-run, and reject.",
    source: "project records",
  },

  // AutoPulse measured metrics
  "autopulse-slop-threshold": {
    id: "autopulse-slop-threshold",
    label: "AI-slop detector threshold",
    value: "Under 15 of 100",
    scope: "per generated post",
    kind: "measured",
    basis: "Configured loop exit threshold in the post-writing pipeline before a draft can proceed.",
    source: "pipeline config",
  },
  "autopulse-agent-count": {
    id: "autopulse-agent-count",
    label: "Agents in post-writing loop",
    value: "4",
    scope: "topic, hook, drafter, detector",
    kind: "measured",
    basis: "Counted from the four agents in the AutoPulse post-writing loop.",
    source: "pipeline code",
  },
  "autopulse-image-cost": {
    id: "autopulse-image-cost",
    label: "Average cost per generated image",
    value: "TODO_AHMAD",
    scope: "per generated image",
    kind: "measured",
    basis: "TODO_AHMAD: pull from the per-image cost log.",
    source: "per-image cost log",
  },
  "autopulse-image-impressions": {
    id: "autopulse-image-impressions",
    label: "Impressions with and without auto-generated image",
    value: "TODO_AHMAD",
    scope: "LinkedIn post comparison",
    kind: "measured",
    basis: "TODO_AHMAD: pull from LinkedIn analytics.",
    source: "LinkedIn analytics",
  },

  // Lumen measured metrics
  "lumen-nodes-and-limit": {
    id: "lumen-nodes-and-limit",
    label: "Graph nodes and output token limit",
    value: "6 nodes, 8192 max_tokens",
    scope: "research pipeline",
    kind: "measured",
    basis: "Counted from the six-node LangGraph workflow and the configured 8192 output token limit.",
    source: "pipeline code",
  },

  // WhatsApp booking bot measured metrics
  "whatsapp-response-time": {
    id: "whatsapp-response-time",
    label: "Bot response time before and after",
    value: "TODO_AHMAD",
    scope: "per booking inquiry",
    kind: "measured",
    basis: "TODO_AHMAD: pull from n8n execution logs.",
    source: "n8n execution logs",
  },

  // Estimated time-savings metrics (inputs must be confirmed by Ahmad)
  "autopulse-time-saved": {
    id: "autopulse-time-saved",
    label: "Hours saved",
    value: "TODO_AHMAD",
    scope: "per user per week",
    kind: "estimated",
    basis: "TODO_AHMAD: replace with confirmed assumption and formula volume x (manual minutes minus tool minutes) / 60.",
  },
  "leadgen-time-saved": {
    id: "leadgen-time-saved",
    label: "Hours saved",
    value: "TODO_AHMAD",
    scope: "per week",
    kind: "estimated",
    basis: "TODO_AHMAD: replace with confirmed assumption and formula volume x (manual minutes minus tool minutes) / 60.",
  },
  "whatsapp-time-saved": {
    id: "whatsapp-time-saved",
    label: "Hours saved",
    value: "TODO_AHMAD",
    scope: "per week",
    kind: "estimated",
    basis: "TODO_AHMAD: replace with confirmed assumption and formula volume x (manual minutes minus tool minutes) / 60.",
  },
  "triax-time-saved": {
    id: "triax-time-saved",
    label: "Hours saved",
    value: "TODO_AHMAD",
    scope: "per 100 tickets",
    kind: "estimated",
    basis: "TODO_AHMAD: replace with confirmed assumption and formula volume x (manual minutes minus tool minutes) / 60.",
  },
  "cognilead-time-saved": {
    id: "cognilead-time-saved",
    label: "Hours saved",
    value: "TODO_AHMAD",
    scope: "per 100 leads",
    kind: "estimated",
    basis: "TODO_AHMAD: replace with confirmed assumption and formula volume x (manual minutes minus tool minutes) / 60.",
  },
  "sentryloop-time-saved": {
    id: "sentryloop-time-saved",
    label: "Time saved",
    value: "TODO_AHMAD",
    scope: "per incident",
    kind: "estimated",
    basis: "TODO_AHMAD: replace with confirmed assumption and formula volume x (manual minutes minus tool minutes) / 60.",
  },
};

export function getMetric(id: string): Metric {
  const metric = metrics[id];
  if (!metric) {
    throw new Error(`Unknown metric id: ${id}`);
  }
  return metric;
}
