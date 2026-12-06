import {
  CaseStudy,
  ExperienceEntry,
  LeadershipResult,
  TechnicalProject,
} from "@/types";

export const heroData = {
  name: "Patrick Vera",
  headline: "I lead people and projects that fix messy systems.",
  subheadline:
    "Hardware and software engineer supporting work at an Air Force base, with 11 years at Bloomberg behind me.",
  primaryCta: {
    label: "See my results",
    url: "#leadership-results",
  },
  secondaryCta: {
    label: "Get in touch",
    url: "#connect",
  },
};

export const leadershipResultsData: LeadershipResult[] = [
  {
    value: "$250M+",
    label: "Valuation discrepancies resolved during an acquisition",
  },
  {
    value: "11 years",
    label: "At Bloomberg across engineering, product and client roles",
  },
  {
    value: "Up to 60",
    label: "Employees coordinated as a general manager",
  },
  {
    value: "$100K",
    label: "Delinquent dues recovered",
  },
];

export const experiencesData: ExperienceEntry[] = [
  {
    organization: "STS Systems Defense",
    roles: [
      {
        title: "Hardware/Software Engineer",
        range: "June 2026 — Present",
        description:
          "Work on hardware and software challenges at an Air Force base, using both modern and older technologies and filling gaps where the team needs support.",
      },
    ],
  },
  {
    organization: "Bloomberg L.P.",
    url: "https://www.bloomberg.com/",
    range: "2014 — 2025",
    roles: [
      {
        title: "Order Exception Management",
        range: "June 2024 — December 2025",
        description:
          "Modernized order-management workflows used daily in high-volume trading, improving reliability, performance and delivery speed.",
      },
      {
        title: "Software Engineer, ETF Primary Markets",
        range: "June 2019 — June 2024",
        description:
          "Delivered data intake and internal tools for a platform connecting portfolio managers, authorized participants and custodians.",
      },
      {
        title: "Technical Systems Analyst, Acquisition Support",
        range: "February 2018 — June 2019",
        description:
          "Reconciled two portfolio systems and translated findings into engineering and product changes.",
      },
      {
        title: "Product Experience Lead, UX Consistency",
        range: "May 2015 — June 2019",
        description:
          "Worked across product, engineering and design to raise interface consistency firm-wide.",
      },
      {
        title: "Financial Analytics Representative",
        range: "August 2014 — May 2015",
        description: "Trained and supported Bloomberg Terminal clients.",
      },
    ],
  },
  {
    organization: "Easier HOA Management",
    roles: [
      {
        title: "General Manager / Community Managing Agent",
        range: "May 2024 — Present",
        description:
          "Managed a $200K+ annual budget, recovered $100K in delinquent payments and moved homeowners online.",
      },
    ],
  },
  {
    organization: "Idaho White Glove LLC",
    url: "https://www.idahowhiteglove.com/",
    roles: [
      {
        title: "General Manager",
        range: "September 2013 — June 2014",
        description:
          "Coordinated up to 60 employees, completing projects under cost and ahead of schedule; introduced management practices to retain experienced staff and raise morale.",
      },
    ],
  },
];

export const caseStudiesData: CaseStudy[] = [
  {
    title: "Firm-wide UX consistency",
    organization: "Bloomberg",
    challenge:
      "Inconsistent interfaces, with a six-month target and no slowdown to product delivery.",
    role: "Product Experience Lead. Helped define a consistency checklist, guided teams and led development of a reusable \u201cupdate\u201d pattern.",
    result: "The initiative hit its target and led to a dedicated firm-wide team.",
  },
  {
    title: "Acquisition integration",
    organization: "Bloomberg",
    challenge:
      "Two portfolio systems produced different results, threatening an $800M acquisition.",
    role: "Analyzed the differences and partnered with engineering and product on fixes.",
    result: "Helped resolve more than $250M in valuation discrepancies.",
  },
  {
    title: "HOA turnaround",
    organization: "Easier HOA Management",
    challenge: "Unpaid dues and weak financial discipline.",
    role: "General Manager.",
    result: "Recovered $100K and moved the community to an online platform.",
  },
];

export const myStoryData = {
  paragraphs: [
    "Every interaction is an opportunity to leave things better than I found them. I\u2019ve done that across customer service, sales, team leadership, UX design, and engineering, learning to collaborate with both technical and non-technical teams. I care about building intuitive experiences that work for people of every background.",
    "Beyond engineering, I like developing people and communities \u2014 troubleshooting client challenges, automating workflows, and building agreement across stakeholders. I spent two years volunteering with a church mission in Argentina, and I speak Spanish. That time shaped how I listen, serve, and take ownership of results.",
  ],
};

export const technicalBackgroundData = {
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Kafka",
    "Prisma",
    "Neon",
    "Tailwind CSS",
    "HTML",
    "Vercel",
    "Stripe",
    "Cal.com",
    "Web3Forms",
    "better-auth",
  ],
};

export const technicalProjectsData: TechnicalProject[] = [
  {
    title: "Stewards HOA \u2014 HOA Platform",
    description:
      "A platform for small to medium New Jersey HOA communities, with online payments, document management, communication tools, and a resident portal.",
    external: "https://stewardshoa.com/",
  },
  {
    title: "Wellness E-commerce Website",
    description:
      "A yoga and wellness e-commerce store with a curated product catalog linked to Stripe and Cal.com.",
    external: "https://wellnessbytiara.com",
  },
  {
    title: "Engineer the Sale Portfolio",
    description:
      "A portfolio, blog, and resource hub for sales engineers focused on GTM engineering.",
    external: "https://engineerthesale.com",
  },
];

export const connectData = {
  heading: "Let's Connect",
  message:
    "I\u2019m always looking for new opportunities to make a positive impact. Whether you have a project idea, want to collaborate, or just want to say hello \u2014 my inbox is always open.",
  emailCta: "Email me",
};
