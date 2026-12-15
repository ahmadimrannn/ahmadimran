// Real failures from projects, found in logs and evals.
// Rendered as log rows with project filters in the Failure Log section.

export type Failure = {
  id: string;
  project: "Lumen" | "SentryLoop" | "Triax" | "AutoPulse";
  projectSlug: string;
  kind: "bug" | "rule";
  title: string;
  saw: string;
  assumed: string;
  cause: string;
  fix: string;
  code?: { caption: string; body: string };
  confirmed: boolean;
};

export const failureLogRail = {
  heading: "What broke",
  description: "Real failures from my projects, found in logs and evals, with the fix.",
};

export const failures: Failure[] = [
  {
    id: "F-01",
    project: "Lumen",
    projectSlug: "lumen",
    kind: "bug",
    title: "Silent output truncation from an unset token limit",
    saw: "Evidence extraction kept failing on some runs. The pipeline then carried on anyway: the conflict detector ran on [[r:zero evidence]] and the report still came out looking polished.",
    assumed: "That the input was too big for the model, so extraction was breaking on long source text.",
    cause: "The extraction call had no `max_tokens` set. The default output ceiling cut the model's output off partway, so it could not be parsed. Input size was never the problem.",
    fix: "Set `max_tokens` to [[g:8192]] on the extraction call. Also closed the silent bypass: a failed extraction now marks the run as degraded instead of passing zero evidence downstream, and the report no longer shows a confident note on a degraded run.",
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
    kind: "bug",
    title: "interrupt() replayed the node and changed the draft",
    saw: "When a human decision resumed a paused run, the draft could differ from the one already stored in Postgres and shown to the human.",
    assumed: "That resuming continues from the `interrupt()` line, so the draft step above it runs only once.",
    cause: "`interrupt()` replays the whole node from the top on resume. The node called the LLM again and produced a [[r:different draft]] than the stored one.",
    fix: "Check for an existing proposal by `thread_id` before the LLM call, not only before the database insert. Verified by diffing the proposal text [[g:byte for byte]] across a pause and a resume.",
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
    kind: "rule",
    title: "Enforcing propose-only in the database, not the prompt",
    saw: "The rule that the agent only proposes fixes and never applies them was the most important guardrail in the project, and a prompt is only a request.",
    assumed: "That a clear instruction in the prompt was enough to keep the agent from acting on its own.",
    cause: "A model can ignore a prompt, and a later code change can break it without anyone noticing. A rule that matters has to hold even when the model or the code is wrong.",
    fix: "The `proposals` table has a [[g:CHECK constraint]] on `status`, and the agent's tools are read only. Decisions are single use: the update runs with `WHERE status = 'pending_approval'`, so a second approval finds zero rows and fails instead of succeeding twice.",
    confirmed: false,
  },
  {
    id: "F-04",
    project: "Triax",
    projectSlug: "triax",
    kind: "bug",
    title: "Chunker regex splitting checklists as headings",
    saw: "Retrieval results showed [[r:garbled section labels]] such as 'Section: 6. determine whether the request-per-minute limit was exceeded', and text bleeding between neighboring subsections.",
    assumed: "That stripping the evaluation appendix out of the knowledge base and re-ingesting it was the whole fix.",
    cause: "The heading regex required a trailing period, so multi-level numbers like 8.1 and 17.5 never matched as headings. Single-level checklist items like '6. avoid promising a refund before verification' did match, so they were treated as headings.",
    fix: "Made the trailing dot optional and rejected numbered headings whose title starts with a lowercase letter, since real headings are Title Case. On the same 9-query batch the garbled labels were [[g:gone]], subsections split cleanly, and a multi-issue ticket surfaced a relevant billing chunk for the first time.",
    confirmed: false,
  },
  {
    id: "F-05",
    project: "AutoPulse",
    projectSlug: "autopulse",
    kind: "bug",
    title: "Pipeline dropping topic_hint and shipping fallback drafts",
    saw: "Posts came out generic. One run produced a jargon-heavy post with invented claims, and the AI-slop detector scored a bad post [[r:7 out of 100]] and let it through.",
    assumed: "That a passing AI-slop score meant the post was good.",
    cause: "`topic_hint` never reached the GTM, drafter, detector or check agents. The router swapped the typed topic when the round cap was hit, and a failing draft could ship through `best_raw_fallback`.",
    fix: "Pass `topic_hint` through every agent, stop the router from swapping the typed topic, and [[g:remove the fallback path]] where a failing draft ships. The pipeline now runs more rounds and returns the best draft, and never shows pipeline internals to the user.",
    confirmed: false,
  },
  {
    id: "F-06",
    project: "AutoPulse",
    projectSlug: "autopulse",
    kind: "rule",
    title: "No auto-retry when a LinkedIn publish outcome is unknown",
    saw: "A publish call can end without a clear answer, for example a timeout after the request was sent. The post may or may not be live.",
    assumed: "That retrying is safe, the way retrying a failed database write is safe.",
    cause: "Publishing is not repeatable. A blind retry can put the same post on a real person's profile twice, in public, before anyone can stop it.",
    fix: "The post is marked `outcome_unknown`, the system stops, and a person checks it. Related rule: claims are [[g:atomic]], so one `UPDATE` or `INSERT ... ON CONFLICT` decides which worker publishes, and two workers never process the same post.",
    confirmed: false,
  },
];
