// Site-wide copy for Navigation, Hero, About, Contact, and Footer.

export const siteMeta = {
  title: "Ahmad Imran | Agentic AI Engineer",
  description:
    "Ahmad Imran, agentic AI engineer. Failure logs and projects from SentryLoop, Triax and CogniLead: agents that know when to ask a human.",
  url: "https://ahmadimran.vercel.app",
};

export const navData = {
  brand: "Ahmad Imran",
  links: [
    { label: "Failures", href: "#failure-log" },
    { label: "Work", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  email: "ahmadimran67208@gmail.com",
};

export const heroData = {
  headline: "I build systems that know when to ask, decide, and hand over.",
  subheadline:
    "Agentic AI engineer in Gujranwala, Pakistan. AI Engineer Intern at MB Stack, where I built AutoPulse from a blank repository. Now building Triax, a support agent that holds low-confidence answers for human review.",
  ctaLabel: "Read the failure log",
  ctaHref: "#failure-log",
};

export const aboutData = {
  heading: "About",
  paragraphs: [
    "My first portfolio was tutorial projects. A mentor told me straight that it had no original work, so I deleted it and started again from blank repositories.",
    "I still work that way: build a rough version, find where it breaks, fix the weakest part, repeat.",
    "I'm 18, based in Gujranwala, and starting a BS in Computer Science with an AI specialization at the University of the Punjab. I began in web development (React, Next.js, Node.js), moved through cloud computing, then into agentic AI after a mentor pointed me there. What I care about now is agents where the model decides what to do at runtime, with guardrails, evals, human approval before anything ships, and memory that survives between runs.",
  ],
};

export const contactData = {
  heading: "Contact",
  intro:
    "I'm looking for an AI engineering role or contract work building agents that need guardrails and human review. Email is the fastest way to reach me.",
  email: "ahmadimran67208@gmail.com",
};

export const footerData = {
  name: "Ahmad Imran",
  year: "2026",
  location: "Pakistan",
  githubLabel: "GitHub",
  githubUrl: "https://github.com/ahmadimrannn",
  linkedinLabel: "LinkedIn",
  linkedinUrl: "TODO_AHMAD",
};
