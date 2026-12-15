// Real failures from projects, found in logs and evals.
// Rendered as the home page accordion and referenced on project pages.

export type FailureEntry = {
  id: string;
  title: string;
  projectName: string;
  projectSlug: string;
  whatISaw: string;
  whatIAssumed: string;
  realCause: string;
  fix: string;
  snippetLabel?: string;
  snippetCode?: string;
};

export const failureLogHeading = "What broke, and how I fixed it";
export const failureLogSubheading = "Real failures from my projects, found in logs and evals.";

export const failureEntries: FailureEntry[] = [
  {
    id: "lumen-max-tokens",
    title: "Lumen: silent output truncation from an unset token limit",
    projectName: "Lumen",
    projectSlug: "lumen",
    whatISaw: "Extraction failures that looked like an input-size problem. TODO_AHMAD: add the exact error or truncated output.",
    whatIAssumed: "TODO_AHMAD: add what was tried first.",
    realCause: "An unset output token limit (max_tokens) was silently truncating the model output.",
    fix: "Set max_tokens to 8192 on the extraction call.",
    snippetLabel: "Lumen extraction config",
    snippetCode: "// Fixed output token limit to stop silent truncation\nmax_tokens: 8192",
  },
  {
    id: "sentryloop-interrupt-replay",
    title: "SentryLoop: interrupt() replaying the node and changing the draft",
    projectName: "SentryLoop",
    projectSlug: "sentry-loop",
    whatISaw: "On resume after a human decision, the node regenerated a different draft than the one stored in Postgres.",
    whatIAssumed: "TODO_AHMAD: add initial assumption before checking LangGraph replay behavior.",
    realCause: "LangGraph interrupt() replays the whole node from the top on resume, triggering a fresh LLM call before the database insert check.",
    fix: "Check for an existing proposal by thread ID before the LLM call, not only before the insert. Verified by diffing the proposal text byte for byte across pause and resume. TODO_AHMAD: add the diff output.",
    snippetLabel: "Guard before LLM call",
    snippetCode: "// Check Postgres by thread_id before calling the LLM\nconst existing = await findProposalByThreadId(threadId);\nif (existing) return existing;",
  },
  {
    id: "sentryloop-check-constraint",
    title: "SentryLoop: enforcing propose-only at the database layer",
    projectName: "SentryLoop",
    projectSlug: "sentry-loop",
    whatISaw: "Relying on system prompts alone leaves a path where an agent output could try to write outside proposal states.",
    whatIAssumed: "TODO_AHMAD: add one concrete example of how a prompt-only rule could have been bypassed.",
    realCause: "Prompts are instructions, not hard boundaries. Only a database constraint guarantees invalid state transitions cannot be persisted.",
    fix: "Enforced the propose-only rule with a Postgres CHECK constraint on the proposals table, not by a prompt.",
  },
  {
    id: "triax-heading-regex",
    title: "Triax: chunker regex splitting checklists as headings",
    projectName: "Triax",
    projectSlug: "triax",
    whatISaw: "Garbled section labels and text bleeding between subsections during knowledge-base ingestion. TODO_AHMAD: add before and after chunk output.",
    whatIAssumed: "TODO_AHMAD: add initial assumption.",
    realCause: "The chunker heading regex required a trailing period, so multi-level numbers like 8.1 and 17.5 never matched as headings, while single-level checklist items like '6. avoid promising a refund' did.",
    fix: "Made the trailing dot optional in the heading regex and rejected numbered headings that start with a lowercase letter.",
  },
  {
    id: "autopulse-generic-posts",
    title: "AutoPulse: pipeline dropping topic_hint and shipping fallback drafts",
    projectName: "AutoPulse",
    projectSlug: "autopulse",
    whatISaw: "The post pipeline kept producing generic posts, and an AI-slop detector scored one bad post 7 out of 100 and passed it. TODO_AHMAD: add run logs.",
    whatIAssumed: "TODO_AHMAD: add initial assumption.",
    realCause: "topic_hint never reached the GTM, drafter, detector, or check agents, the router swapped the typed topic at the round cap, and a failing draft shipped through best_raw_fallback.",
    fix: "TODO_AHMAD: add the exact fix applied to the pipeline.",
  },
  {
    id: "autopulse-no-auto-retry",
    title: "AutoPulse: no-auto-retry rule for LinkedIn publishing",
    projectName: "AutoPulse",
    projectSlug: "autopulse",
    whatISaw: "TODO_AHMAD: describe what actually happened, or confirm if this was purely a design rule.",
    whatIAssumed: "TODO_AHMAD: add what was first assumed.",
    realCause: "When a publish call ends with an unknown outcome such as a timeout, it is unclear whether the post went live. A blind retry can publish the same post twice.",
    fix: "Record outcome_unknown and never retry LinkedIn publishing automatically.",
  },
];
