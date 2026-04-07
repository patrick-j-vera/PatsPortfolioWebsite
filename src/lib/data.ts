import { FeaturedProject, OrganizationExperience } from "@/types";

export const heroData = {
  greeting: "Hi there, I'm",
  name: "Patrick Vera.",
  tagline: "Here's how I made it better.",
  bio: "Every interaction is an opportunity to leave things better than it was found. My story shows how I've lifted those around me through technology, leadership, and community impact.",
  cta: "Learn My Story",
};

export const myStoryData = {
  paragraphs: [
    "I like seeing the impact of the work I do. More specifically, I like seeing how it helps people. My background spans customer service, sales, team leadership, UX design, and full-stack engineering, giving me a cross-functional perspective that allows me to collaborate effectively across technical and non-technical teams.",
    "I am a full-stack developer with a strong emphasis on accessible UX design. I care deeply about creating intuitive experiences that work seamlessly for users of all generations and technical ability.",
    "Beyond engineering, I enjoy developing people and communities. I bring a practical mindset to troubleshooting client challenges, automating business workflows, and building durable consensus across diverse stakeholders.",
  ],
  skills: [
    "JavaScript (ES6+)",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Kafka",
    "Neon",
    "Vercel",
  ],
};

export const experiencesData: OrganizationExperience[] = [
  {
    organization: "Easier HOA Management",
    url: "",
    roles: [
      {
        title: "General Manager/Community Managing Agent",
        range: "May 2024 - Present",
        points: [
          "Managed annual community budget of $200k, ensuring financial health and sustainability",
          "Migrated homeowners to an online platform, improving payment collection rates by 8% and reducing administrative overhead",
          "Performed financial audits and recovered $100k in delinquent payments through persistent outreach and payment plans",
          "Served as a point of contact for homeowners, state/municipal authorities, and vendors, creating a paper trail and ensuring compliance with state laws and community covenants",
          "Actively engaged with insurance and HOA attorneys to resolve claims and legal issues, protecting the community's interests and assets",
        ],
      },
    ],
  },
  {
    organization: "Bloomberg L.P.",
    url: "https://www.bloomberg.com/",
    roles: [
      {
        title: "Software Engineer",
        range: "June 2019 — December 2025",
        points: [
          "Engaged in greenfield initiatives to redesign client workflows unlocking new revenue streams in ETF Primary Markets and Order Management Space",
          "Implemented and rolled out REST APIs tasked with ingesting ~$300M in daily portfolio data volume",
          "Designed internal tools to streamline client data feed access, reducing operational complexity and enabling handoff from engineers to the implementation team, freeing ~4% of engineering capacity",
          "Built a curriculum for non-technical staff to move to technical roles that was adopted by HR, resulting in 8+ internal promotions to engineering roles",
        ],
      },
      {
        title: "Acquisitions and Integration Specialist",
        range: "Feb 2018 — June 2019",
        points: [
          "Served as a technical consultant on a high stake $800M acquisition, diagnosing and explaining market value and price discrepancies between portfolio systems",
          "Presented findings to senior stakeholders, influencing engineering and product decisions",
          "Reconciled $250M+ in valuation discrepancies through personally developed technical solutions",
        ],
      },
      {
        title: "Product Experience Lead",
        range: "May 2015 — Feb 2018",
        points: [
          "Led a firm-wide initiative to provide a consistent user experience across 95% of products",
          "Collaborated with business, engineers, and designers to agree on a 300+ item UX checklist",
          "Developed new design patterns with the help of UX and engineering counterparts that were successfully adopted in 78% of situations inside 4 months, according to an internal study",
        ],
      },
      {
        title: "Financial Sales and Analytics Specialist",
        range: "Aug 2014 — May 2015",
        points: [
          "Balanced engaging 4 financial clients at once to resolve issues quickly, while seeking additional opportunities to provide value, all while maintaining a 96%+ client satisfaction rating",
          "Specialized in broad equity and fixed income products, serving as a technical consultant for my team",
        ],
      },
    ],
  },
  {
    organization: "Idaho White Glove LLC",
    url: "https://www.idahowhiteglove.com/",
    roles: [
      {
        title: "General Manager",
        range: "Aug 2020 — May 2021",
        points: [
          "Managed a team of 60+ employees across 5+ locations to coordinate end of term apartment cleaning for students",
          "Hired, trained, and organized teams to provide a high quality service, while maintaining a 4.9/5 average customer rating",
          "Through reputation and sales efforts, new business contracts were added growing annual revenue by 11%",
        ],
      },
    ],
  },
  {
    organization: "Church of Jesus Christ of Latter-day Saints",
    url: "https://www.churchofjesuschrist.org/",
    roles: [
      {
        title: "Volunteer in Rosario, Argentina",
        range: "October 2009 — October 2011",
        points: [
          "Provided community service and humanitarian aid to those in Santa Fe, Entre Rios, and Buenos Aires provinces of Argentina",
          "Responsible for weekly newsletters, passport and visa processing, and coordinating logistics for a team of 50+ volunteers",
          "Worked with local leaders to organize service projects and community engagement efforts",
          "Strived to go about doing good",
        ],
      },
    ],
  },
];

export const featuredProjectsData: FeaturedProject[] = [
  {
    title: "Stewards HOA - HOA Platform",
    description:
      "A platform specifically for NJ HOA communities that gives small to medium HOA community leaders the tools to manage their communities more efficiently and effectively. Features include online payments, document management, communication tools, and a resident portal.",
    tech: ["React 19", "TypeScript", "Prisma + Neon", "better-auth"],
    external: "https://stewardshoa.com/",
    image: "/images/stewardshoa-landingpage.png",
  },
  {
    title: "Wellness E-commerce Website",
    description:
      "An ecommerce yoga and wellness store focused on personal growth and self-care. Features a curated product catalog that links to stripe and cal.com.",
    tech: ["Next.js", "Tailwind CSS", "Stripe API", "Cal.com API"],
    external: "https://wellnessbytiara.com",
    image: "/images/wellness-by-tiara.png",
  },
  {
    title: "Engineer the Sale Portfolio",
    description:
      "A website dedicated to GTM engineering work. It serves as a portfolio of GTM engineering projects, a blog for sharing insights and best practices, and a resource hub for sales engineers looking to level up their technical skills.",
    tech: ["Web3Forms", "Vercel", "HTML", "Tailwind CSS"],
    external: "https://engineerthesale.com",
    image: "/images/engineer-the-sale-landingpage.png",
  },
];

export const connectData = {
  heading: "Let's Connect",
  message:
    "I'm always looking for new opportunities to make a positive impact. Whether you have a project idea, want to collaborate, or just want to say hello — my inbox is always open.",
  cta: "Say Hello",
};
