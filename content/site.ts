// Site-wide copy for Navigation, Hero, About, Contact, and Footer.

export const siteMeta = {
  title: "Ahmad Imran | Agentic AI Engineer",
  description:
    "Ahmad Imran, agentic AI engineer. Failure logs and projects from SentryLoop, Triax, and CogniLead: agents that know when to ask a human.",
  url: "https://ahmadimran.vercel.app",
};

export const navData = {
  brand: "Ahmad Imran",
  links: [
    { label: "Failures", href: "#failure-log", sectionId: "failure-log" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Projects", href: "#projects", sectionId: "projects" },
    { label: "About", href: "#about", sectionId: "about" },
  ],
  resumeLabel: "Resume",
  resumeHref: "/Ahmad_Imran_Resume.pdf",
  ctaLabel: "Book a call",
  callLink: "https://cal.com/ahmad-imran/ai-automation-call",
};

export const heroData = {
  headlinePrefix: "I build AI agents that do the repetitive work, and ",
  headlineAccent: "stop to ask a person when they should.",
  subheadline:
    "Agentic AI engineer in Pakistan. I build agents that decide at runtime and hand the risky calls to a person.",
  primaryCtaLabel: "Read the failure log",
  primaryCtaHref: "#failure-log",
  secondaryCtaLabel: "See projects",
  secondaryCtaHref: "#projects",
  facts: [
    {
      label: "NOW",
      text: "Building Triax, holding low-confidence support replies for human review.",
    },
    {
      label: "AT MB STACK",
      text: "AI Engineer Intern (October 2026 to January 2027): AutoPulse, Prospex, WhatsApp booking bot.",
    },
    {
      label: "LOOKING FOR",
      text: "AI engineering roles or contract work on agents with human review.",
    },
  ],
};

export const aboutData = {
  heading: "About",
  paragraphs: [
    "My first portfolio was tutorial projects. A mentor told me it had no original work, so I deleted it and rebuilt from blank repos. I still work that way: build rough, find where it breaks, fix the weakest part, repeat.",
    "I'm 18, based in Pakistan, currently pursuing a BS in Computer Science at the University of the Punjab. I moved from web development (React, Next.js, Node.js) through cloud computing into agentic AI.",
  ],
};

export const contactData = {
  heading: "Contact",
  intro:
    "Open to AI engineering roles or contract work on agents with guardrails and human review.",
  email: "ahmadimran67208@gmail.com",
};

export const footerData = {
  name: "Ahmad Imran",
  year: "2026",
  location: "Pakistan",
  githubLabel: "GitHub",
  githubUrl: "https://github.com/ahmadimrannn",
  linkedinLabel: "LinkedIn",
  linkedinUrl: "https://www.linkedin.com/in/ahmadimrannn/",
  resumeLabel: "Resume",
  resumeHref: "/Ahmad_Imran_Resume.pdf",
};
