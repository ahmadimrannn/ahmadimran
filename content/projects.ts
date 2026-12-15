// Project cards for the home page and full case-study data for /projects/[slug].

export type ProjectBug = {
  whatISaw: string;
  realCause: string;
  fix: string;
};

export type ProjectRecord = {
  slug: string;
  name: string;
  cardTitle: string;
  tier: "featured" | "secondary" | "experience-linked";
  statusNote?: string;
  summary: string;
  stack: string;
  metricIds: string[];
  screenshotSrc?: string;
  screenshotAlt: string;
  screenshotPlaceholderNote: string;
  liveUrl?: string;
  githubUrl?: string;
  // Project page template fields (Section 6)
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

export const projectsHeading = "Projects";

export const earlierBuilds = [
  {
    name: "AskMyDocs",
    href: "TODO_AHMAD",
    note: "Earlier build",
  },
  {
    name: "Captur",
    href: "TODO_AHMAD",
    note: "Earlier build",
  },
];

export const projects: Record<string, ProjectRecord> = {
  "sentry-loop": {
    slug: "sentry-loop",
    name: "SentryLoop",
    cardTitle: "SentryLoop: autonomous incident-investigation agent",
    tier: "featured",
    summary:
      "Investigates real logs from Lumen and CogniLead, forms a root-cause hypothesis, and drafts a fix proposal that a human must approve. It never applies anything itself.",
    stack: "TODO_AHMAD: confirm final stack line for SentryLoop",
    metricIds: ["sentryloop-eval-bugs", "sentryloop-distance-gap"],
    screenshotAlt: "SentryLoop graph or Langfuse trace showing root-cause investigation",
    screenshotPlaceholderNote: "Screenshot slot: SentryLoop graph or Langfuse trace (1600px WebP, private data removed).",
    liveUrl: "TODO_AHMAD",
    githubUrl: "TODO_AHMAD",
    whatItIs:
      "SentryLoop is an autonomous incident-investigation agent that inspects real logs from Lumen and CogniLead, forms a root-cause hypothesis, and drafts a fix proposal for human approval. It never applies changes automatically.",
    problem:
      "Reading production logs across services and matching new errors against past incidents takes manual effort, while letting an agent auto-apply fixes is unsafe.",
    howItWorks:
      "Ingests error logs with a cap of 20 auto-triggered investigations per hour and a 20-minute cooldown per error signature, retrieves related past incidents using a 0.5 embedding distance threshold, pauses via LangGraph interrupt() for human approval, reminds 3 times on no response, and auto-rejects after about 12 days.",
    bugs: [
      {
        whatISaw: "On resume after a human decision, the node regenerated a different draft than the one stored in Postgres.",
        realCause: "LangGraph interrupt() replays the whole node from the top on resume.",
        fix: "Checked Postgres by thread ID before calling the LLM, verified byte for byte across pause and resume.",
      },
      {
        whatISaw: "Prompt-only safety instructions are not a hard boundary against invalid state writes.",
        realCause: "Prompts can be bypassed or misread by a model.",
        fix: "Enforced the propose-only rule with a database CHECK constraint on the proposals table.",
      },
      {
        whatISaw: "TODO_AHMAD: add third bug found in SentryLoop.",
        realCause: "TODO_AHMAD: add root cause.",
        fix: "TODO_AHMAD: add fix.",
      },
    ],
    decisionsAndRejected: [
      "Set the incident similarity threshold at 0.5 based on measured embedding distances: related incidents sit at 0.21 to 0.39 and unrelated ones at 0.68 to 0.82.",
      "Capped auto-triggered investigations at 20 per hour with a 20-minute cooldown per error signature to prevent runaway loops.",
      "Rejected auto-applying fixes: every proposal requires explicit human approval.",
    ],
  },
  triax: {
    slug: "triax",
    name: "Triax",
    cardTitle: "Triax: multi-tenant support agent",
    tier: "featured",
    statusNote: "In progress. All 29 planned phases are built. Major flaws are being fixed before a test on a real company.",
    summary:
      "Triages tickets, retrieves from each tenant's own knowledge base, drafts replies, and holds anything low-confidence for human review.",
    stack: "TODO_AHMAD: confirm final stack line for Triax",
    metricIds: ["triax-triage-accuracy", "triax-gate-run"],
    screenshotAlt: "Triax human review queue showing a held-for-review support ticket",
    screenshotPlaceholderNote: "Screenshot slot: Triax review queue showing a held-for-review item (1600px WebP).",
    liveUrl: "TODO_AHMAD",
    githubUrl: "TODO_AHMAD",
    whatItIs:
      "Triax is a multi-tenant support agent that triages incoming tickets, retrieves context from each tenant's knowledge base, drafts replies, and holds low-confidence tickets for human review. All 29 planned phases are built, and major flaws are currently being fixed before testing on a real company.",
    problem:
      "Support agents that auto-send unverified or multi-issue replies erode customer trust, while multi-tenant retrieval needs strict isolation and reliable document chunking.",
    howItWorks:
      "Classifies each ticket, retrieves from tenant-scoped knowledge base chunks, drafts a response with citation validation, and routes low-confidence, uncovered, or multi-issue tickets to a human review queue.",
    bugs: [
      {
        whatISaw: "Garbled section labels and text bleeding between subsections during knowledge-base chunking.",
        realCause: "The heading regex required a trailing period, missing 8.1 and 17.5 while matching checklist items like '6. avoid promising a refund'.",
        fix: "Made the trailing dot optional and rejected numbered headings starting with a lowercase letter.",
      },
      {
        whatISaw: "Triage scored 8 of 10 on the test set.",
        realCause: "Triage prompt ambiguity on edge-case tickets.",
        fix: "Updated the triage prompt, raising test accuracy to 10 of 10.",
      },
      {
        whatISaw: "In the 22-ticket end-to-end gate run (44 requests, 0 HTTP failures), 0 of 16 answerable tickets were auto-sent.",
        realCause: "Drafter citation validation blanked most drafts. TODO_AHMAD: confirm whether this is fixed before publishing.",
        fix: "TODO_AHMAD: document the citation validation fix once verified.",
      },
    ],
    decisionsAndRejected: [
      "Hold uncovered, multi-issue, and low-confidence tickets for human review rather than forcing an auto-reply.",
      "Do not describe Triax as production until the citation validation issue is fixed and tested on a real company.",
    ],
  },
  cognilead: {
    slug: "cognilead",
    name: "CogniLead",
    cardTitle: "CogniLead: inbound lead qualification and CRM enrichment agent",
    tier: "featured",
    summary:
      "Scores inbound leads, enriches the company, routes ambiguous leads to a human, and writes to HubSpot without duplicating records.",
    stack: "TODO_AHMAD: confirm final stack line for CogniLead",
    metricIds: ["cognilead-build-time"],
    screenshotAlt: "CogniLead human-review gate interface",
    screenshotPlaceholderNote: "Screenshot slot: CogniLead human-review gate (1600px WebP, not a dark terminal crop).",
    liveUrl: "TODO_AHMAD",
    githubUrl: "TODO_AHMAD",
    whatItIs:
      "CogniLead is an inbound lead qualification and CRM enrichment agent built in 14 days across 6 phases. It scores leads, enriches company data, routes ambiguous leads to a human, and writes to HubSpot without creating duplicate records.",
    problem:
      "Automated CRM enrichment often writes duplicate contacts on retries or pushes uncertain leads straight into sales pipelines without human review.",
    howItWorks:
      "Scores inbound lead data, enriches company context, pauses at a human-review gate for ambiguous leads, and performs idempotent writes to HubSpot.",
    bugs: [
      {
        whatISaw: "TODO_AHMAD: add first CogniLead bug.",
        realCause: "TODO_AHMAD: add root cause.",
        fix: "TODO_AHMAD: add fix.",
      },
      {
        whatISaw: "TODO_AHMAD: add second CogniLead bug.",
        realCause: "TODO_AHMAD: add root cause.",
        fix: "TODO_AHMAD: add fix.",
      },
      {
        whatISaw: "TODO_AHMAD: add third CogniLead bug.",
        realCause: "TODO_AHMAD: add root cause.",
        fix: "TODO_AHMAD: add fix.",
      },
    ],
    decisionsAndRejected: [
      "Verified three core test paths: auto-accept, re-run with no duplicates, and reject with nothing written to HubSpot.",
    ],
  },
  lumen: {
    slug: "lumen",
    name: "Lumen",
    cardTitle: "Lumen: six-node LangGraph research agent with human approval",
    tier: "secondary",
    summary: "Six-node LangGraph research agent with human approval.",
    stack: "TODO_AHMAD: confirm final stack line for Lumen",
    metricIds: ["lumen-nodes-and-limit"],
    screenshotAlt: "Lumen LangGraph workflow or trace",
    screenshotPlaceholderNote: "Screenshot slot: Lumen graph or Langfuse trace (1600px WebP).",
    liveUrl: "TODO_AHMAD",
    githubUrl: "TODO_AHMAD",
    whatItIs:
      "Lumen is a six-node LangGraph research agent that gathers sources, synthesizes findings, and pauses for human approval before finalizing output.",
    problem:
      "Unbounded multi-step research graphs can truncate structured extraction silently or run without user checkpoints.",
    howItWorks:
      "Executes a six-node LangGraph pipeline with an explicit 8192 output token limit and a human-approval checkpoint.",
    bugs: [
      {
        whatISaw: "Extraction failures that looked like an input-size problem.",
        realCause: "An unset max_tokens output limit silently truncated responses.",
        fix: "Set max_tokens to 8192.",
      },
      {
        whatISaw: "TODO_AHMAD: add second Lumen bug.",
        realCause: "TODO_AHMAD: add root cause.",
        fix: "TODO_AHMAD: add fix.",
      },
      {
        whatISaw: "TODO_AHMAD: add third Lumen bug.",
        realCause: "TODO_AHMAD: add root cause.",
        fix: "TODO_AHMAD: add fix.",
      },
    ],
    decisionsAndRejected: [
      "Kept the graph to six explicit nodes with human approval instead of an open-ended autonomous loop.",
    ],
  },
  autopulse: {
    slug: "autopulse",
    name: "AutoPulse",
    cardTitle: "AutoPulse: LinkedIn post-writing and approval pipeline",
    tier: "experience-linked",
    summary:
      "AI tool built at MB Stack that writes LinkedIn posts for a user and publishes them after the user approves.",
    stack: "Next.js, FastAPI, Neon Postgres, Railway, Vercel, Cloudflare R2",
    metricIds: ["autopulse-agent-count", "autopulse-slop-threshold"],
    screenshotSrc: "/autopulse-image.png",
    screenshotAlt: "AutoPulse branded template and approval workflow",
    screenshotPlaceholderNote: "Screenshot slots: Slack approval message with image, agent activity view, and 2 to 3 branded template images.",
    whatItIs:
      "AutoPulse is an AI tool built at MB Stack from a blank repository and a handover document. It writes LinkedIn posts through a four-agent loop and publishes them only after user approval.",
    problem:
      "Generic AI post generators produce repetitive phrasing and can double-publish or ship poor visuals without strict approval gates and quality loops.",
    howItWorks:
      "Runs a daily content loop with four agents (topic finder, hook strategist, drafter, and AI-slop detector looping until score is under 15 of 100), sends drafts for approval by email or Slack, and publishes to LinkedIn without automatic retries on unknown outcomes.",
    bugs: [
      {
        whatISaw: "The post pipeline kept producing generic posts and passed a bad post scored 7 out of 100.",
        realCause: "topic_hint never reached the agents, the router swapped the typed topic at the round cap, and a failing draft shipped via best_raw_fallback.",
        fix: "TODO_AHMAD: document the pipeline fix.",
      },
      {
        whatISaw: "Unknown publish outcomes such as timeouts create a risk of duplicate posts if retried blindly.",
        realCause: "LinkedIn publish requests can succeed on the server even when the client times out.",
        fix: "Record outcome_unknown and never retry LinkedIn publishing automatically.",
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
        body: "Posts with auto-generated images got almost no impressions while the same text without them did well. Auto-generated images were removed on 23 November while manual upload stayed, and images were later rebuilt as branded templates. TODO_AHMAD: confirm exact sequence and add LinkedIn impressions numbers if available.",
      },
      {
        title: "Image generation on a low budget",
        body: "Every generated image logs its cost, generation falls back to a branded card on failure, and templates reuse the user's colors, logo, and website.",
      },
      {
        title: "Version control workflow",
        body: "Built in a team repository using branches, carefully written commits, version tags, pull requests, code review, and merges. TODO_AHMAD: verify tag list and merged PR history before publishing.",
      },
    ],
  },
};

export const featuredProjectSlugs = ["sentry-loop", "triax", "cognilead"] as const;
export const secondaryProjectSlugs = ["lumen"] as const;
