// Experience data for MB Stack and other builds.
// All copy and bullets live here rather than inside components.

export type OtherBuild = {
  id: string;
  name: string;
  description: string;
  clearedToShow: string;
  stack: string;
  jarvisRelation: string;
  failureAndFix: string;
  metricIds: string[];
  status: string;
};

export const experienceHeading = "Experience";

export const mbStackExperience = {
  role: "AI Engineer Intern, MB Stack",
  locationAndDates: "Gujranwala, Pakistan. October 2026 to January 2027.",
  summary:
    "Built AutoPulse, an AI tool that writes LinkedIn posts for a user and publishes them after the user approves, from a blank repository and a handover document. Shipped version 1 end to end.",
  bullets: [
    "Built version 1 end to end: sign-in, onboarding, LinkedIn connect, a daily content loop, approval by email and Slack, LinkedIn publishing, plan quotas and billing, and an admin panel.",
    "Built the post-writing agents: a topic finder, a hook strategist, a drafter, and an AI-slop detector that makes the pipeline loop until a post scores under 15 out of 100.",
    "Built image generation on a very low budget and still met management's expectations. Every image's cost is logged, the system falls back to a branded card when generation fails, and images follow a brand template using the user's colors, logo and website.",
    "Measured the result of images and acted on it. Posts with auto-generated images got almost no impressions while the same text without them did well, so I removed them from the pipeline, then rebuilt images as branded templates.",
    "Worked in a team repository with branches, carefully written commits, version tags, pull requests, code review and merges.",
    "Version 2 (due 23 December): image quality, an image-taste learner, and per-day post templates.",
  ],
  // Show at most two metrics here.
  metricIds: ["autopulse-agent-count", "autopulse-slop-threshold"],
  stack: "Next.js, FastAPI, Neon Postgres, Railway, Vercel, Cloudflare R2",
  failureLinkText: "Two failure log entries come from this work.",
  projectLinkText: "Read the AutoPulse case study",
  projectSlug: "autopulse",
};

export const otherBuildsHeading = "Other builds at MB Stack";

export const otherBuilds: OtherBuild[] = [
  {
    id: "lead-generation-agent",
    name: "Lead generation agent",
    description: "TODO_AHMAD: one-sentence description of what it does and for whom.",
    clearedToShow: "TODO_AHMAD: confirm MB Stack permission to show publicly.",
    stack: "TODO_AHMAD: list only tools actually used.",
    jarvisRelation: "Separate project from CogniLead.",
    failureAndFix: "TODO_AHMAD: one thing that broke and how it was fixed.",
    metricIds: ["leadgen-time-saved"],
    status: "TODO_AHMAD: in use, in test, or handed over.",
  },
  {
    id: "whatsapp-booking-bot",
    name: "WhatsApp booking bot",
    description: "TODO_AHMAD: one-sentence description of what it does and for whom.",
    clearedToShow: "TODO_AHMAD: confirm MB Stack permission to show publicly.",
    stack: "TODO_AHMAD: list only tools actually used.",
    jarvisRelation: "TODO_AHMAD: confirm whether this is the same project as the n8n Jarvis bot from day 1.",
    failureAndFix: "TODO_AHMAD: one thing that broke and how it was fixed.",
    metricIds: ["whatsapp-response-time", "whatsapp-time-saved"],
    status: "TODO_AHMAD: in use, in test, or handed over.",
  },
];
