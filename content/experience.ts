import type { AgentGraphData } from "@/components/AgentGraph";

// Experience data for MB Stack (AutoPulse, Prospex, WhatsApp Bot).

export const experienceRail = {
  heading: "Experience",
  description: "AI Engineer Intern at MB Stack, Gujranwala. October 2026 to January 2027.",
};

export const autoPulseExperience = {
  slug: "autopulse",
  name: "AutoPulse",
  tag: "MULTI-USER LINKEDIN PUBLISHING",
  summary:
    "Rebuilt from a handover document with no access to the old codebase. I built version 1 end to end, from a blank repository.",
  graph: {
    nodes: [
      { id: "top", label: "topic", fullLabel: "topic_finder", x: 0, y: 0 },
      { id: "gtm", label: "gtm", fullLabel: "gtm_agent", x: 1, y: 0 },
      { id: "dra", label: "drafter", x: 2, y: 0 },
      { id: "slop", label: "slop_check", fullLabel: "slop_detector", x: 2, y: 1 },
      { id: "app", label: "approval", x: 1, y: 1, gate: "human" as const, gateNote: "a person approves" },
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
  } satisfies AgentGraphData,
  metricIds: ["autopulse-agents", "autopulse-slop", "autopulse-hours"],
  rows: [
    {
      label: "SHIPPED",
      dot: "green" as const,
      lead: "Version 1, end to end.",
      text: "Authentication (Neon Auth), onboarding, LinkedIn connect, a daily content loop, and email and Slack approval before anything is published.",
    },
    {
      label: "AGENTS",
      dot: "amber" as const,
      lead: "Four agents in a loop.",
      text: "A topic finder, a GTM agent, a drafter and an AI-slop detector that loop until the score falls below 15 out of 100, using each user's uploaded playbooks, business details and custom instructions.",
    },
    {
      label: "SAFEGUARDS",
      dot: "amber" as const,
      lead: "Three guards on publishing.",
      text: "Atomic database claims so two workers never process the same post. No automatic retry when a LinkedIn publish outcome is unknown. Approval links that open a page, so email scanners cannot approve a post.",
    },
    {
      label: "IMAGES",
      dot: "muted" as const,
      lead: "Image generation on a very low budget.",
      text: "Stored in Cloudflare R2, with per-image cost logging, the user's brand colors, logo and website in each image, and a fallback card when generation fails. I still met management's expectations.",
    },
    {
      label: "PLATFORM",
      dot: "blue" as const,
      lead: "Quotas, billing and an admin panel.",
      text: "Redis caching, plan-based quotas and rate limits, token and cost logging, pricing, checkout (Easypaisa and JazzCash QR payments approved by an admin), and an admin panel with a plan editor, support tickets, payment void and CSV export.",
    },
  ],
  teamLine:
    "Worked in a team repository with branches, carefully written commits, version tags, pull requests, code review and merges.",
  stack: "Next.js, FastAPI, Neon Postgres, Redis, Railway, Vercel",
  confirmed: false,
};

export type SecondaryBuild = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  graph: AgentGraphData;
  rule: string;
  also: string;
  stack: string;
  liveUrl: string | null;
  githubUrl: string | null;
  confirmed: boolean;
};

export const secondaryBuilds: SecondaryBuild[] = [
  {
    slug: "prospex",
    name: "Prospex",
    tag: "LEAD GENERATION",
    summary:
      "Give it an industry and a city. A 5-node LangGraph agent finds businesses with Exa, checks each one against evidence with Gemini, and writes verified leads into HubSpot.",
    graph: {
      nodes: [
        { id: "find", label: "find (Exa)", x: 0, y: 0 },
        { id: "verify", label: "verify", x: 1, y: 0, gate: "rule", gateNote: "needs a source" },
        { id: "write", label: "write", fullLabel: "write (HubSpot)", x: 2, y: 0 },
      ],
      edges: [
        { from: "find", to: "verify" },
        { from: "verify", to: "write" },
      ],
    },
    rule:
      "A search result is only a candidate. A lead is verified only when a source backs it up. Fields with no source stay empty, and WhatsApp is recorded only with public proof such as a wa.me link, never guessed from a phone number.",
    also:
      "Checks existing leads before every run to avoid duplicates, keeps verified leads in the database if HubSpot is down, and uses a separate thread ID per run.",
    stack: "Python, LangGraph, FastAPI, Exa, Gemini, Neon Postgres, HubSpot",
    liveUrl: null,
    githubUrl: null,
    confirmed: false,
  },
  {
    slug: "whatsapp-bot",
    name: "WhatsApp Bot",
    tag: "APPOINTMENT BOOKING",
    summary:
      "Answers service questions, collects client details and books appointments on WhatsApp, 24 hours a day. Replies in English, Roman Urdu or Urdu script, matching the user.",
    graph: {
      nodes: [
        { id: "und", label: "understand", x: 0, y: 0 },
        { id: "step", label: "step_flow", fullLabel: "step_flow (8)", x: 1, y: 0 },
        { id: "slot", label: "claim_slot", x: 1, y: 1, gate: "rule", gateNote: "no double booking" },
        { id: "conf", label: "confirm", x: 0, y: 1 },
      ],
      edges: [
        { from: "und", to: "step" },
        { from: "step", to: "slot" },
        { from: "slot", to: "conf" },
      ],
    },
    rule:
      "Atomic PostgreSQL transactions on 30-minute slots stop double bookings, and the bot suggests free slots when one is taken. The step flow shows progress like Step 1 of 8, and users can type start over or menu at any point.",
    also:
      "Emails the admin through Resend after each confirmed booking, and sends the client a WhatsApp reminder 30 minutes before the session.",
    stack: "n8n, Gemini, PostgreSQL, Resend",
    liveUrl: null,
    githubUrl: null,
    confirmed: false,
  },
];
