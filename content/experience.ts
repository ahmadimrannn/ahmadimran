import type { AgentGraphData } from "@/components/AgentGraph";

// Experience data for MB Stack (AutoPulse, Prospex, WhatsApp Bot).

export const experienceRail = {
  heading: "Experience",
  description: "AI Engineer Intern at MB Stack. October 2026 to January 2027.",
};

export const autoPulseExperience = {
  slug: "autopulse",
  name: "AutoPulse - AI System for Linkedin Growth",
  tag: "MULTI-USER LINKEDIN PUBLISHING",
  summary:
    "Rebuilt from a handover document with no old codebase; v1 built end to end from a blank repo.",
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
      text: "Neon Auth, onboarding, LinkedIn connect, daily loop, email and Slack approval.",
      fullText:
        "Authentication (Neon Auth), onboarding, LinkedIn connect, a daily content loop, and email and Slack approval before anything is published.",
    },
    {
      label: "AGENTS",
      dot: "amber" as const,
      lead: "Four agents in a loop.",
      text: "4-agent loop (topic, GTM, drafter, slop check) looping until under 15/100.",
      fullText:
        "A topic finder, a GTM agent, a drafter and an AI-slop detector that loop until the score falls below 15 out of 100, using each user's uploaded playbooks, business details and custom instructions.",
    },
    {
      label: "SAFEGUARDS",
      dot: "amber" as const,
      lead: "Three guards on publishing.",
      text: "Atomic claims, no auto-retry on unknown outcomes, scanner-safe approval links.",
    },
    {
      label: "IMAGES",
      dot: "muted" as const,
      lead: "Low-budget image generation.",
      text: "Cloudflare R2 storage, per-image cost logging, brand templates, and fallback cards.",
      fullText:
        "Stored in Cloudflare R2, with per-image cost logging, the user's brand colors, logo and website in each image, and a fallback card when generation fails. I still met management's expectations.",
    },
    {
      label: "PLATFORM",
      dot: "blue" as const,
      lead: "Quotas, billing, admin panel.",
      text: "Redis quotas, Easypaisa and JazzCash admin-approved billing, and an admin panel.",
      fullText:
        "Redis caching, plan-based quotas and rate limits, token and cost logging, pricing, checkout (Easypaisa and JazzCash QR payments approved by an admin), and an admin panel with a plan editor, support tickets, payment void and CSV export.",
    },
  ],
  teamLine: "Team repo with branches, version tags, pull requests, and code reviews.",
  stack: "Next.js, FastAPI, Neon Postgres, Redis, Railway, Vercel",
  confirmed: false,
};

export type SecondaryBuild = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  graph: AgentGraphData;
  keyGuard: string;
  details: string;
  stack: string;
  liveUrl: string | null;
  githubUrl: string | null;
  confirmed: boolean;
};

export const secondaryBuilds: SecondaryBuild[] = [
  {
    slug: "prospex",
    name: "Prospex - Lead Generation & CRM Enrichment Agent",
    tag: "LEAD GENERATION",
    summary:
      "5-node LangGraph agent that finds businesses with Exa, verifies them with Gemini, and writes to HubSpot.",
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
    keyGuard:
      "Key guard: a lead is only verified when a source backs it, and fields with no source stay empty.",
    details:
      "WhatsApp is recorded only with public proof such as a wa.me link, never guessed from a phone number. Checks existing leads before every run to avoid duplicates, keeps verified leads in the database if HubSpot is down, and uses a separate thread ID per run.",
    stack: "Python, LangGraph, FastAPI, Exa, Gemini, Neon Postgres, HubSpot",
    liveUrl: null,
    githubUrl: null,
    confirmed: false,
  },
  {
    slug: "whatsapp-bot",
    name: "AI Appointment Booking WhatsApp Automation",
    tag: "APPOINTMENT BOOKING",
    summary:
      "24/7 WhatsApp booking agent in English, Roman Urdu, or Urdu script with Resend admin emails and 30-minute reminders.",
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
    keyGuard: "Key guard: atomic PostgreSQL slot claims stop double booking.",
    details:
      "Books 30-minute slots and suggests free slots when one is taken. The step flow shows progress like Step 1 of 8, and users can type start over or menu at any point.",
    stack: "n8n, Gemini, PostgreSQL, Resend",
    liveUrl: null,
    githubUrl: null,
    confirmed: false,
  },
];
