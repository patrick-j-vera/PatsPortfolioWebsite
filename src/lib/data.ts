import {
  CaseStudy,
  ExperienceEntry,
  LeadershipResult,
  TechnicalProject,
} from "@/types";

export const heroData = {
  name: "Patrick Vera",
  headline:
    "I lead people and projects - from messy systems to clear deliverable.",
  subheadline:
    "Problem-solver and organizer - with over 14 years spanning sales, management, and engineering.",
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
    label: "Portfolio valuation discrepancies resolved",
  },
  {
    value: "11 years",
    label: "At Bloomberg across engineering, product and client roles",
  },
  {
    value: "60+",
    label: "Employees coordinated as a general manager",
  },
  {
    value: "$100K",
    label: "Recovered uncollected payments",
  },
];

export const experiencesData: ExperienceEntry[] = [
  {
    organization: "STS Systems Defense",
    roles: [
      {
        title: "Senior Hardware/Software Engineer",
        range: "June 2026 — Present",
        description:
          "Work on hardware and software challenges at an Air Force base, using both modern and older technologies.",
      },
    ],
  },
  {
    organization: "Bloomberg L.P.",
    url: "https://www.bloomberg.com/",
    range: "2014 — 2025",
    roles: [
      {
        title: "Senior Software Engineer, Order Exception Management",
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
        title: "Fixed Income Portfolio Specialist, Acquisition Support",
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
        title: "Community Manager",
        range: "May 2024 — Present",
        description:
          "Managed a $200K+ annual budget, recovered $100K in delinquent payments and modernizing homeowner experience.",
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
      "Inconsistent interfaces lead to customer frustration and caused difficult with adoption and retention. An aggressive six-month target was set with the condition that it not slowdown product delivery.",
    role: "Product Experience Lead",
    result:
      "We hit 95% UX consistency with 3 days to spare. While the focus was on improving the user experience, we found great success in collaborating with engineers to standardize the UX-compliant widgets and processes in the engineering toolkit, making compliant design easy.",
  },
  {
    title: "Acquisition integration",
    organization: "Bloomberg",
    challenge:
      "An acquisition required two portfolio systems to be reconciled. However they produced different results, threatening an $800M acquisition.",
    role: "Fixed Income Portfolio Specialist, Acquisition Support",
    result:
      "By resolving the more than $250M in valuation discrepancies, the acquisition could proceed. Many issues were brought up to both engineering teams and many unknown issues were corrected. C-suite was regularly informed through weekly meetings.",
  },
  {
    title: "HOA turnaround",
    organization: "Easier HOA Management",
    challenge:
      "Poor previous management left a community with poor records, uncollected HOA dues, and unpaid vendors.",
    role: "General Manager",
    result:
      "Community set on the correct course. An online platform was implemented, regular meetings were held, unpaid vendors were addressed, and a large majority of uncollected HOA dues were paid.",
  },
];

export const myStoryData = {
  paragraphs: [
    "I learned early on that I enjoy working with people and solving complex problems. I\u2019ve done that across customer service, sales, team leadership, UX design, and engineering, learning to collaborate with both technical and non-technical teams. I care about building intuitive experiences that work for people of every background.",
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
    title: "WhatWasThatNow: See Who Said What, and When",
    description:
      "Open-source project that contextualizes a large collection of documents to make interacting with an LLM easier.",
    external: "https://github.com/patrick-j-vera/WhatWasThatNow",
  },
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
