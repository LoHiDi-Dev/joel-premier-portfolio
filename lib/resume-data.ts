/** Resume page content. Source of truth: public/Joel_Premier_Senior_Product_Designer_Resume.pdf */

export const RESUME_PDF_URL = "/Joel_Premier_Senior_Product_Designer_Resume.pdf";
export const RESUME_DOWNLOAD_NAME = "Joel_Premier_Senior_Product_Designer.pdf";

export const IDENTITY = {
  name: "Joel Stefano Premier",
  role: "Senior Product Designer",
  positioning:
    "Senior Product Designer | UX Strategy, Digital Products, Enterprise SaaS & E-commerce",
  location: "Dallas, TX",
  phone: "+1 (214) 243-4649",
  email: "jojo.s.1er@gmail.com",
  portfolio: "https://joel-premier-portfolio.vercel.app",
} as const;

export const PROFESSIONAL_SUMMARY_HEADLINE =
  "Senior Product Designer\nUX Strategy, Digital Products,\nEnterprise SaaS & E-commerce";

export const PROFESSIONAL_SUMMARY_PARAGRAPHS = [
  "Senior Product Designer with 12+ years of experience designing complex digital products across enterprise SaaS, e-commerce, healthcare and travel. Expertise in end-to-end product design, UX strategy, B2B/B2C platforms, mobile experiences, accessibility and scalable design systems. Combines strategic thinking, behavioral insights, visual design and technical fluency to translate complex business challenges into intuitive, accessible and scalable digital solutions, from product discovery through engineering implementation and validation.",
] as const;

export const CORE_COMPETENCIES = [
  {
    "label": "Product Design & UX Strategy",
    "items": [
      "End-to-end product design",
      "product discovery",
      "UX strategy",
      "information architecture",
      "interaction design",
      "journey mapping",
      "prototyping",
      "usability testing"
    ]
  },
  {
    "label": "Digital Commerce & Growth",
    "items": [
      "E-commerce strategy",
      "product discovery",
      "PLP/PDP",
      "search",
      "personalization",
      "recommendations",
      "loyalty",
      "checkout",
      "conversion optimization",
      "experimentation"
    ]
  },
  {
    "label": "Enterprise SaaS, Mobile & Accessibility",
    "items": [
      "B2B/B2C platforms",
      "complex workflows",
      "role-based access (RBAC)",
      "dashboards",
      "responsive and mobile-first design",
      "design systems",
      "component libraries",
      "design tokens",
      "WCAG"
    ]
  },
  {
    "label": "AI, Design Tools & Technical Fluency",
    "items": [
      "Figma",
      "FigJam",
      "Miro",
      "Jira",
      "Confluence",
      "Notion",
      "AI-assisted product design",
      "AI-powered prototyping",
      "AI-assisted software development",
      "design-to-code workflows",
      "HTML/CSS",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ]
  }
] as const;

export const EXPERIENCE = [
  {
    company: "Jillamy, Inc.",
    title: "Senior Product Designer (Contract)",
    dates: "Nov 2025 – Dec 2026",
    location: "Mesquite, TX",
    bullets: [
      "Owned the end-to-end product design of JIM (Jillamy Inventory Management), an enterprise warehouse management platform supporting receiving, inventory management, picking, packing, shipping and workforce operations.",
      "Translated complex operational requirements into intuitive desktop and mobile experiences tailored to warehouse associates, supervisors, administrators and operations managers.",
      "Defined role-based access control (RBAC), authorization levels, user permissions and interface visibility based on individual operational responsibilities.",
      "Designed activity tracking, audit trails, task ownership and operational accountability features, providing visibility into user actions, task completion and operational status.",
      "Designed inventory search, task management and exception-handling workflows to simplify warehouse operations and support workforce productivity.",
      "Partnered closely with engineering throughout the product development lifecycle, from discovery, requirements and prototyping to design implementation, usability testing, user feedback and iterative improvements.",
    ],
  },
  {
    company: "Ulta Beauty",
    title: "Senior Product Designer",
    dates: "Nov 2022 – Sep 2025",
    location: "Remote",
    bullets: [
      "Led product design initiatives across desktop, responsive web and mobile commerce, shaping the end-to-end browse-to-buy customer journey and supporting broader e-commerce strategies.",
      "Designed and optimized product discovery experiences, including navigation, product search, filtering, sorting, product listing pages (PLP) and product detail pages (PDP).",
      "Designed personalized shopping experiences, product recommendations and loyalty touchpoints to support customer engagement, product discovery, retention and purchasing decisions.",
      "Optimized shopping cart and checkout experiences, addressing friction, interaction complexity and customer decision-making throughout the purchase journey.",
      "Leveraged FullStory, customer research, behavioral analytics and A/B testing insights to identify customer pain points, evaluate design opportunities and inform product decisions.",
      "Partnered with product management, engineering, analytics and merchandising teams to align customer experience improvements with business objectives while contributing to scalable Figma design systems.",
    ],
  },
  {
    company: "Tractor Supply Company",
    title: "User Experience Designer",
    dates: "Aug 2021 – Oct 2022",
    location: "Remote",
    bullets: [
      "Translated Nielsen Norman Group UX audit findings into a prioritized e-commerce optimization roadmap, addressing product discovery, navigation and customer purchasing journeys.",
      "Redesigned product listing pages (PLP), product detail pages (PDP), search and filtering experiences across responsive digital commerce platforms.",
      "Led the Adobe XD-to-Figma design system migration, establishing reusable components and scalable interaction patterns while partnering with product and engineering on implementation.",
    ],
  },
  {
    company: "Aetna",
    title: "Senior UX Strategist",
    dates: "Mar 2019 – Jul 2021",
    location: "Remote",
    bullets: [
      "Led UX strategy and experience design for Medicare Shop, Buy & Enroll journeys, helping eligible consumers discover, understand, compare and enroll in Medicare plans.",
      "Designed plan listing, comparison and detail experiences, simplifying complex healthcare information, coverage options and consumer decision-making.",
      "Applied behavioral insights, inclusive design principles and WCAG accessibility standards to address the needs and technology adoption challenges of older adults.",
      "Partnered with product, engineering, research, content and compliance teams to translate complex Medicare requirements into accessible digital solutions.",
    ],
  },
  {
    company: "American Airlines",
    title: "Senior Information Architect",
    dates: "Apr 2014 – Dec 2018",
    location: "Dallas–Fort Worth, TX",
    bullets: [
      "Led information architecture and interaction design across aa.com, mobile applications and airport kiosks, supporting booking, payment, check-in and travel management.",
      "Defined navigation structures, content hierarchies, user flows and interaction patterns for complex transactional experiences.",
      "Served as information architect for the 2017 Basic Economy experience, simplifying fare selection, travel restrictions and customer decision-making.",
      "Designed baggage tracking, customer notifications, Review & Pay and Finish Booking experiences, translating complex operational requirements into intuitive digital journeys.",
    ],
  },
] as const;

/** Tools tabs reuse finalized competency content rather than maintaining separate claims. */
export const TOOLS_AND_TECHNOLOGY = [
  { label: "Design", items: ["Figma", "FigJam", "Miro"], muted: false },
  { label: "Research & Analytics", items: ["FullStory", "customer research", "behavioral analytics", "A/B testing"], muted: false },
  { label: "AI-Assisted Product Design", items: ["AI-assisted product design", "AI-powered prototyping", "AI-assisted software development", "design-to-code workflows"], muted: false },
  { label: "Tools & Technical Fluency", items: ["Jira", "Confluence", "Notion", "HTML/CSS", "React", "TypeScript", "Tailwind CSS"], muted: false },
] as const;

export const EDUCATION = [
  {
    degree: "M.A. Design Management",
    institution: "Savannah College of Art and Design",
    dates: "",
    notes: [] as const,
  },
  {
    degree: "B.A. Digital Arts",
    institution: "New England Institute of Technology",
    dates: "",
    notes: [] as const,
  },
  {
    degree: "A.S. Web and Multimedia Technology",
    institution: "New England Institute of Technology",
    dates: "",
    notes: [] as const,
  },
] as const;
