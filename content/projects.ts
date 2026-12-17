import type { AgentGraphData } from "@/components/AgentGraph";

// Four featured project rows (SentryLoop, Triax, CogniLead, Lumen) + AutoPulse case study.

export const projectsRail = {
  heading: "Projects",
  description:
    "Amber marks where the system stops and asks a person, or won't go on without proof.",
};

export type ProjectBug = {
  whatISaw: string;
  realCause: string;
  fix: string;
};

export type ProjectRecord = {
  slug: string;
  name: string;
  status?: string;
  statusNote?: string;
  sentence: string;
  metrics: string[];
  stack: string;
  liveUrl: string | null;
  githubUrl: string | null;
  graph: AgentGraphData;
  confirmed: boolean;
  // Project detail page fields
  whatItIs: string;
  problem: string;
  howItWorks: string;
  bugs: ProjectBug[];
  decisionsAndRejected: string[];
  extraSections?: {
    title: string;
    body: string;
  }[];
};

export const projects: ProjectRecord[] = [
  {
    slug: "sentry-loop",
    name: "SentryLoop - Autonomous Incident Investigation Agent",
    sentence:
      "Investigates real Lumen and CogniLead logs and drafts fixes for human approval. Never applies anything itself.",
    metrics: ["sentryloop-eval", "sentryloop-bugs"],
    stack: "Python, LangGraph, FastAPI, Postgres and pgvector on Neon, Next.js, Gemini, Langfuse, Vercel",
    liveUrl: "https://sentryloop.vercel.app",
    githubUrl: "https://github.com/ahmadimrannn/sentry-loop",
    graph: {
      nodes: [
        { id: "sev", label: "severity", fullLabel: "classify_severity", x: 0, y: 0 },
        { id: "mem", label: "memory", fullLabel: "retrieve_memory", x: 1, y: 0 },
        { id: "dec", label: "decide", x: 2, y: 0 },
        { id: "exe", label: "execute", x: 2, y: 1 },
        { id: "sum", label: "summarize", x: 1, y: 1 },
        { id: "fix", label: "propose_fix", x: 0, y: 1, gate: "human", gateNote: "human approves" },
      ],
      edges: [
        { from: "sev", to: "mem" },
        { from: "mem", to: "dec" },
        { from: "dec", to: "exe" },
        { from: "exe", to: "sum" },
        { from: "sum", to: "dec", loop: true },
        { from: "sum", to: "fix" },
      ],
    },
    confirmed: true,
    whatItIs:
      "SentryLoop is an autonomous incident-investigation agent that inspects real logs from Lumen and CogniLead, forms a root-cause hypothesis, and drafts a fix proposal for human approval. It never applies changes automatically.",
    problem:
      "Reading production logs across services and matching new errors against past incidents takes manual effort, while letting an agent auto-apply fixes is unsafe.",
    howItWorks:
      "Ingests error logs with a cap of 20 auto-triggered investigations per hour and a 20-minute cooldown per error signature, retrieves related past incidents using a 0.5 embedding distance threshold, pauses via LangGraph interrupt() for human approval, reminds 3 times on no response, and auto-rejects after about 12 days.",
    bugs: [
      {
        whatISaw: "When a human decision resumed a paused run, the draft could differ from the one already stored in Postgres.",
        realCause: "LangGraph interrupt() replays the whole node from the top on resume, calling the LLM again.",
        fix: "Checked Postgres by thread ID before calling the LLM, verified byte for byte across pause and resume.",
      },
      {
        whatISaw: "Prompt-only safety instructions are not a hard boundary against invalid state writes.",
        realCause: "A model can ignore a prompt, and a code change can break it.",
        fix: "Enforced the propose-only rule with a database CHECK constraint on the proposals table and single-use status updates.",
      },
      {
        whatISaw: "Running the Langfuse-tracked eval surfaced a 24-hour lookback window, a stale proposal cache, and a missing incident anchor in two prompts.",
        realCause: "Eval queries exposed assumptions hidden during single-run manual testing.",
        fix: "Fixed the lookback window, cache invalidation, and incident anchor across the affected prompts.",
      },
    ],
    decisionsAndRejected: [
      "Set the incident similarity threshold at 0.5 based on measured embedding distances: related incidents sit at 0.21 to 0.39 and unrelated ones at 0.68 to 0.82.",
      "Capped auto-triggered investigations at 20 per hour with a 20-minute cooldown per error signature to prevent runaway loops.",
      "Rejected auto-applying fixes: every proposal requires explicit human approval.",
    ],
  },
  {
    slug: "triax",
    name: "Triax Agent - Multi Tenant AI Customer Support Agent",
    status: "IN PROGRESS",
    statusNote: "29 phases built; fixing major flaws before a real company test.",
    sentence:
      "Multi-tenant support agent drafting replies from tenant docs and holding low-confidence tickets for human review.",
    metrics: ["triax-triage", "triax-gate-run"],
    stack: "Python, LangGraph, FastAPI, Postgres and pgvector on Neon, Next.js, Gemini, Langfuse, Cloudflare R2",
    liveUrl: null,
    githubUrl: "https://github.com/ahmadimrannn/triax-agent",
    graph: {
      nodes: [
        { id: "tri", label: "triage", x: 0, y: 0 },
        { id: "ret", label: "retrieval", x: 1, y: 0 },
        { id: "dra", label: "draft", x: 2, y: 0 },
        { id: "gate", label: "gate", fullLabel: "confidence_gate", x: 2, y: 1, gate: "rule", gateNote: "hard rules" },
        { id: "send", label: "auto_send", x: 1, y: 1 },
        { id: "rev", label: "human_review", x: 0, y: 1, gate: "human", gateNote: "a person decides" },
      ],
      edges: [
        { from: "tri", to: "ret" },
        { from: "ret", to: "dra" },
        { from: "dra", to: "gate" },
        { from: "gate", to: "send" },
        { from: "gate", to: "rev" },
      ],
    },
    confirmed: true,
    whatItIs:
      "Triax is a multi-tenant support agent that triages incoming tickets, retrieves context from each tenant's knowledge base, drafts replies, and holds low-confidence tickets for human review. All 29 planned phases are built, and major flaws are currently being fixed before testing on a real company.",
    problem:
      "Support agents that auto-send unverified or multi-issue replies erode customer trust, while multi-tenant retrieval needs strict isolation and reliable document chunking.",
    howItWorks:
      "Classifies each ticket, retrieves from tenant-scoped knowledge base chunks, drafts a response with citation validation, and routes low-confidence, uncovered, or multi-issue tickets through hard rules to a human review queue.",
    bugs: [
      {
        whatISaw: "Garbled section labels and text bleeding between subsections during knowledge-base chunking.",
        realCause: "The heading regex required a trailing period, missing 8.1 and 17.5 while matching checklist items like '6. avoid promising a refund before verification'.",
        fix: "Made the trailing dot optional and rejected numbered headings starting with a lowercase letter.",
      },
      {
        whatISaw: "Triage scored 8 of 10 on the test set.",
        realCause: "Technical issues merged into integration issues due to prompt ambiguity.",
        fix: "Updated the triage prompt, raising test accuracy to 10 of 10.",
      },
      {
        whatISaw: "In the 22-ticket end-to-end gate run (44 requests, 0 HTTP failures), 0 of 16 answerable tickets were auto-sent.",
        realCause: "Drafter citation validation blanked most drafts.",
        fix: "Currently being fixed and verified before testing on a real company.",
      },
    ],
    decisionsAndRejected: [
      "Hold uncovered, multi-issue, and low-confidence tickets for human review using hard rules rather than LLM self-rating.",
      "Do not describe Triax as production until the citation validation issue is fixed and tested on a real company.",
    ],
  },
  {
    slug: "cognilead",
    name: "CogniLead - Inbound Lead Qualification & CRM Enrichment Agent",
    sentence:
      "Qualifies inbound leads, routes ambiguous ones to human review, and writes to HubSpot without duplicates.",
    metrics: ["cognilead-dupes", "cognilead-build"],
    stack: "Python, LangGraph, FastAPI, Postgres (PostgresSaver) on Neon, Gemini, Tavily, HubSpot, Railway, Vercel",
    liveUrl: "https://cogni-lead.vercel.app",
    githubUrl: "https://github.com/ahmadimrannn/CogniLead",
    graph: {
      nodes: [
        { id: "ext", label: "extract", x: 0, y: 0 },
        { id: "sco", label: "score", x: 1, y: 0 },
        { id: "enr", label: "enrich", fullLabel: "enrich_company", x: 2, y: 0 },
        { id: "rev", label: "review_gate", x: 2, y: 1, gate: "human", gateNote: "person reviews" },
        { id: "crm", label: "crm_write", x: 1, y: 1 },
        { id: "ret", label: "retrier", fullLabel: "crm_retrier", x: 0, y: 1 },
      ],
      edges: [
        { from: "ext", to: "sco" },
        { from: "sco", to: "enr" },
        { from: "enr", to: "rev" },
        { from: "rev", to: "crm" },
        { from: "crm", to: "ret", loop: true },
      ],
    },
    confirmed: true,
    whatItIs:
      "CogniLead is an inbound lead qualification and CRM enrichment agent built in 14 days across 6 phases. It scores leads, enriches company data, routes ambiguous leads to a human, and writes to HubSpot without creating duplicate records.",
    problem:
      "Automated CRM enrichment often writes duplicate contacts on retries or pushes uncertain leads straight into sales pipelines without human review.",
    howItWorks:
      "Extracts and scores inbound lead data, enriches company context via Tavily, pauses at a human-review gate for ambiguous leads, and performs crash-safe, idempotent writes to HubSpot using PostgresSaver checkpoints.",
    bugs: [
      {
        whatISaw: "Retries after a crash during CRM writes risk creating duplicate HubSpot records.",
        realCause: "Without step-level checkpointing and idempotent lookups, re-running from the start repeats completed API writes.",
        fix: "Persisted graph state in PostgresSaver on Neon so retries resume from the last completed step with zero duplicates.",
      },
    ],
    decisionsAndRejected: [
      "Verified three core test paths: auto-accept, re-run with no duplicates, and reject with nothing written to HubSpot.",
    ],
  },
  {
    slug: "lumen",
    name: "Lumen - Multi Agent Research Assistant",
    sentence:
      "Multi-agent research system with human evidence review and persistent checkpointing.",
    metrics: ["lumen-tests", "lumen-recovery"],
    stack: "Python, LangGraph, FastAPI, PostgreSQL, Gemini, React, Railway, LangSmith, Vercel",
    liveUrl: "https://lumenai-multi-agent-research-assistant-production.up.railway.app/",
    githubUrl: "https://github.com/ahmadimrannn/LumenAI-Multi-Agent-Research-Assistant",
    graph: {
      nodes: [
        { id: "cls", label: "classifier", fullLabel: "query_classifier", x: 0, y: 0, gate: "human", gateNote: "confirm pause node" },
        { id: "res", label: "researcher", x: 1, y: 0 },
        { id: "crit", label: "critic", fullLabel: "source_critic", x: 2, y: 0 },
        { id: "evi", label: "extractor", fullLabel: "evidence_extractor", x: 2, y: 1 },
        { id: "con", label: "conflicts", fullLabel: "conflict_detector", x: 1, y: 1 },
        { id: "rep", label: "report", fullLabel: "report_writer", x: 0, y: 1 },
      ],
      edges: [
        { from: "cls", to: "res" },
        { from: "res", to: "crit" },
        { from: "crit", to: "evi" },
        { from: "evi", to: "con" },
        { from: "con", to: "rep" },
      ],
    },
    confirmed: false,
    whatItIs:
      "Lumen is a multi-agent LangGraph research system with human evidence review and persistent checkpointing.",
    problem:
      "Unbounded research pipelines can silently truncate structured extraction or pass zero evidence downstream to produce confident-looking but ungrounded reports.",
    howItWorks:
      "Classifies the query, gathers and critiques sources, extracts evidence with an explicit 8192 output token limit, checks for conflicts, and writes the final report.",
    bugs: [
      {
        whatISaw: "Evidence extraction failed on some runs while the conflict detector ran on zero evidence.",
        realCause: "An unset max_tokens output limit silently cut off model responses.",
        fix: "Set max_tokens to 8192 and marked failed extractions as degraded instead of passing zero evidence downstream.",
      },
    ],
    decisionsAndRejected: [
      "Covered the pipeline with 28 evaluation tests across 5 categories and verified 100 percent workflow recovery across restarts.",
    ],
  },
];

export const earlierBuilds = [
  { name: "AskMyDocs - RAG System", href: "https://huggingface.co/spaces/ahmadimran/ask-my-docs" },
  { name: "Captur - AI Meeting Transcriptor", href: "https://github.com/ahmadimrannn/captur" },
];

export const autoPulseProject: ProjectRecord = {
  slug: "autopulse",
  name: "AutoPulse - AI System for Linkedin Growth",
  sentence:
    "Rebuilt from a handover document with no access to the old codebase. Writes LinkedIn posts through a four-agent loop and publishes after human approval.",
  metrics: ["autopulse-agents", "autopulse-slop"],
  stack: "Next.js, FastAPI, Neon Postgres, Redis, Railway, Vercel",
  liveUrl: null,
  githubUrl: null,
  graph: {
    nodes: [
      { id: "top", label: "topic", fullLabel: "topic_finder", x: 0, y: 0 },
      { id: "gtm", label: "gtm", fullLabel: "gtm_agent", x: 1, y: 0 },
      { id: "dra", label: "drafter", x: 2, y: 0 },
      { id: "slop", label: "slop_check", fullLabel: "slop_detector", x: 2, y: 1 },
      { id: "app", label: "approval", x: 1, y: 1, gate: "human", gateNote: "a person approves" },
      { id: "pub", label: "publish", fullLabel: "linkedin_publish", x: 0, y: 1 },
    ],
    edges: [
      { from: "top", to: "gtm" },
      { from: "gtm", to: "dra" },
      { from: "dra", to: "slop" },
      { from: "slop", to: "dra", loop: true },
      { from: "slop", to: "app" },
      { from: "app", to: "pub" },
    ],
  },
  confirmed: true,
  whatItIs:
    "AutoPulse is a multi-user LinkedIn publishing tool built at MB Stack from a blank repository and a handover document. It writes posts through a four-agent loop and publishes only after user approval.",
  problem:
    "Generic AI post generators produce repetitive phrasing and can double-publish or ship poor visuals without strict approval gates and quality loops.",
  howItWorks:
    "Runs a daily content loop with four agents (topic finder, GTM agent, drafter, and AI-slop detector looping until score falls under 15 of 100), sends approval links by email or Slack that open a confirmation page, and publishes to LinkedIn without automatic retries on unknown outcomes.",
  bugs: [
    {
      whatISaw: "Posts came out generic and the AI-slop detector scored a bad post 7 out of 100 and let it through.",
      realCause: "topic_hint never reached the agents, the router swapped the typed topic at the round cap, and a failing draft shipped via best_raw_fallback.",
      fix: "Passed the topic through every agent, stopped the router from swapping the typed topic, and removed the failing fallback path.",
    },
    {
      whatISaw: "Unknown publish outcomes such as timeouts create a risk of duplicate posts if retried blindly.",
      realCause: "Publishing is not repeatable; a blind retry can publish the same post twice.",
      fix: "Marked unknown outcomes as outcome_unknown for human check and enforced atomic database claims so two workers never process the same post.",
    },
    {
      whatISaw: "Posts with auto-generated images received almost no impressions compared to text-only posts.",
      realCause: "Auto-generated visuals hurt feed distribution.",
      fix: "Removed auto-generated images on 23 November while keeping manual upload, then rebuilt images as branded templates.",
    },
  ],
  decisionsAndRejected: [
    "Removed auto-generated images on 23 November after observing poor impressions, then rebuilt images as branded templates using the user's colors, logo, and website.",
    "Built low-budget image generation with per-image cost logging and a branded card fallback when generation fails.",
    "Rejected automatic retries on LinkedIn publish timeouts.",
  ],
  extraSections: [
    {
      title: "Removing auto-generated images",
      body: "Posts with auto-generated images got almost no impressions while the same text without them did well. Auto-generated images were removed on 23 November while manual upload stayed, and images were later rebuilt as branded templates.",
    },
    {
      title: "Image generation on a low budget",
      body: "Every generated image logs its cost in Cloudflare R2, generation falls back to a branded card on failure, and templates reuse the user's colors, logo, and website.",
    },
    {
      title: "Version control workflow",
      body: "Built in a team repository using branches, carefully written commits, version tags, pull requests, code review, and merges.",
    },
  ],
};

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  if (slug === "autopulse") return autoPulseProject;
  return projects.find((p) => p.slug === slug);
}
