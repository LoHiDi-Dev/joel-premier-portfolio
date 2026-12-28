import { EXPERIENCE } from "@/lib/professional";

export interface CaseStudySection {
  paragraphs?: string[];
  bullets?: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  companyName?: string;
  specialization: string;
  /** Concise homepage supporting-card specialization. Detailed `specialization` remains authoritative elsewhere. */
  homepageSpecialization?: string;
  status?: "published" | "coming-soon";
  role: string;
  /** Homepage featured-card role label. Detailed `role` remains authoritative elsewhere. */
  homepageRole?: string;
  description: string;
  /** Concise homepage card description. Detailed `description` remains authoritative elsewhere. */
  homepageDescription?: string;
  /** Work page project description. Falls back to `homepageDescription` or `description`. */
  workDescription?: string;
  summary: string;
  outcome?: string;
  image: string;
  imageAlt: string;
  /** Case study page hero only; work cards and listings use `image`. */
  caseStudyHeroImage?: string;
  /** Alt text for `caseStudyHeroImage`; defaults to `imageAlt`. */
  caseStudyHeroImageAlt?: string;
  /** Optional hero `object-position` for Next/Image cover (e.g. service-page screenshots). */
  heroObjectPosition?: string;
  /** Optional responsive Tailwind object-position classes for the case study hero image. */
  heroImagePositionClass?: string;
  /** When true, add a left-side fade so hero copy stays readable over busy photography. */
  heroLeftFade?: boolean;
  emphasis: "primary" | "secondary";
  context: CaseStudySection;
  challenge: CaseStudySection;
  myRole: CaseStudySection;
  approach: CaseStudySection;
  keyDesignDecisions: CaseStudySection;
  outcomes: CaseStudySection;
  reflection: CaseStudySection;
}

const IMAGES = {
  jillamy: "/jillamy/jillamy-warehouse-truck.jpg",
  jillamyCaseStudyHero: "/jillamy/jillamy-facility-exterior.png",
  ultaBeauty: "/heroes/ulta-beauty.jpg",
  aetna: "/heroes/aetna.jpg",
  tractorSupply: "/heroes/tractor-supply.jpg",
  tractorSupplyCaseStudyHero: "/heroes/tractor-supply-ashland-city-storefront.jpg",
  americanAirlines: "/heroes/american-airlines-thumb.png",
  americanAirlinesCaseStudyHero: "/heroes/american-airlines-flagship-suite-seats-scaled.jpg",
};

function projectIdentity(slug: string) {
  const entry = EXPERIENCE.find((item) => item.caseStudySlug === slug);
  if (!entry) {
    throw new Error(`Missing résumé identity for project ${slug}`);
  }
  return {
    title: entry.shortName,
    companyName: entry.company,
    specialization: entry.industry,
    role: entry.title,
  };
}

export const PRIMARY_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "jillamy",
    ...projectIdentity("jillamy"),
    role: "Senior Product Designer",
    homepageRole: "Senior Product Designer",
    homepageDescription:
      "Streamlining warehouse operations through connected workflows, real-time inventory management, and workforce accountability.",
    workDescription:
      "Streamlining warehouse operations through connected workflows, real-time inventory management, and workforce accountability.",
    description:
      "Designing an enterprise warehouse management platform that simplifies complex operational workflows and supports workforce accountability.",
    summary:
      "Owned end-to-end product design for JIM across receiving, inventory, picking, packing, shipping, and workforce operations.",
    outcome:
      "A connected operational system spanning users, inventory, receiving, picking, shipping, returns, and activity history.",
    image: IMAGES.jillamy,
    imageAlt:
      "Jillamy Freightliner truck and trailers parked at a warehouse, branded for transportation, warehousing, fulfillment, and packaging.",
    caseStudyHeroImage: IMAGES.jillamyCaseStudyHero,
    caseStudyHeroImageAlt:
      "Jillamy Packaging & Warehouse facility exterior with company signage and parking lot.",
    heroObjectPosition: "50% 35%",
    emphasis: "primary",
    context: {
      paragraphs: [
        "JIM is Jillamy Inventory Management, an enterprise warehouse platform connecting people, inventory, and workflows across receiving, picking, packing, shipping, and workforce operations.",
        "I owned end-to-end product design and partnered with engineering from discovery through implementation, usability testing, and iteration.",
      ],
    },
    challenge: {
      paragraphs: [
        "Warehouse operations involve different people performing different responsibilities across shared inventory, locations, devices, and workflows.",
        "The design challenge was to make these experiences feel like parts of one product without forcing every user or workflow into the same interface.",
      ],
    },
    myRole: {
      paragraphs: [
        "As Senior Product Designer, I owned the product experience and collaborated with engineering throughout discovery, prototyping, implementation, and validation.",
      ],
      bullets: [
        "Product design and UX architecture across access, operations, and accountability.",
        "Role-based workflows for inventory, receiving, picking, shipping, and returns.",
        "Engineering collaboration across requirements, implementation, usability testing, and iterative improvements.",
      ],
    },
    approach: {
      bullets: [
        "Structured the product around access, operations, and accountability before designing individual screens.",
        "Designed shared patterns that could scale across distinct warehouse workflows.",
        "Validated design decisions with engineering through implementation, usability testing, and user feedback.",
      ],
    },
    keyDesignDecisions: {
      bullets: [
        "Role-based access without fragmenting the product into unrelated tools.",
        "Operational context before action across inventory and fulfillment workflows.",
        "Explicit states and sequential dependencies for controlled execution.",
        "Accountability as a product pattern through identity, status, and activity history.",
      ],
    },
    outcomes: {
      paragraphs: [
        "The result was a coherent B2B operations platform that connects users, inventory, fulfillment workflows, and operational traceability in one system.",
      ],
    },
    reflection: {
      paragraphs: [
        "JIM reinforced that the interface is only the visible layer of the system. Designing warehouse operations meant thinking simultaneously about people, permissions, inventory, locations, workflow states, dependencies, and accountability.",
      ],
    },
  },
  {
    slug: "ulta-beauty",
    ...projectIdentity("ulta-beauty"),
    homepageDescription:
      "Enhancing the shopping experience through product discovery, personalization, and streamlined purchasing journeys.",
    workDescription:
      "Enhancing the shopping experience through product discovery, personalization, and streamlined purchasing journeys.",
    description:
      "Designing connected digital commerce experiences that help customers discover, evaluate and purchase products while supporting personalization and loyalty.",
    summary:
      "Led product design across Ulta Beauty’s browse-to-buy journey, including discovery, personalization, loyalty, cart, and checkout.",
    outcome:
      "Improved continuity across key shopping flows, helping customers move with less friction and more confidence.",
    image: IMAGES.ultaBeauty,
    imageAlt: "Ulta Beauty e-commerce experience featuring makeup products",
    emphasis: "primary",
    context: {
      paragraphs: [
        "Ulta's digital experience had to support fast product discovery, rich merchandising, and loyalty-driven decision-making across a large catalog and a wide range of shopper intents.",
        "The work sat inside a commerce environment where small moments of friction could quickly add up across search, browsing, product detail, cart, checkout, and post-add-to-cart recommendations.",
      ],
    },
    challenge: {
      paragraphs: [
        "The challenge was not a single screen. It was the continuity of the full shopping journey. Promotional messaging, assortment density, and loyalty value all needed to feel clear without slowing customers down.",
        "That meant simplifying decision-making across responsive breakpoints while preserving the business needs that shaped merchandising, offers, and conversion paths.",
      ],
    },
    myRole: {
      paragraphs: [
        "As Senior Product Designer, I owned end-to-end design across key commerce moments and worked closely with product, engineering, content, and merchandising partners to align customer needs with business priorities.",
      ],
      bullets: [
        "Led experience design across discovery, product detail, cart, checkout, and recommendation moments.",
        "Helped translate commerce goals into clearer interaction patterns and more consistent responsive behavior.",
        "Worked cross-functionally to keep the journey coherent from entry point through purchase.",
      ],
    },
    approach: {
      bullets: [
        "Audited the browse-to-buy journey to identify where choice overload, competing messages, or weak hierarchy created friction.",
        "Mapped how information, actions, and loyalty incentives should appear across discovery, evaluation, and checkout.",
        "Refined reusable patterns so key moments felt more consistent across desktop and mobile.",
        "Partnered with engineering and product to balance speed of delivery with interaction quality and implementation realism.",
      ],
    },
    keyDesignDecisions: {
      bullets: [
        "Reduced competing emphasis so primary actions, price context, and loyalty value were easier to scan together.",
        "Simplified the relationship between merchandising content and task-focused shopping actions to keep momentum through the journey.",
        "Made responsive hierarchy more intentional so essential content stayed readable and actionable at smaller breakpoints.",
      ],
    },
    outcomes: {
      paragraphs: [
        "The result was a more cohesive commerce experience that better supported discovery, comparison, and purchase confidence.",
        "The work helped reduce unnecessary friction across connected shopping moments rather than optimizing screens in isolation.",
      ],
    },
    reflection: {
      paragraphs: [
        "What made this work senior was the need to design across an interconnected system, not just a set of pages. The strongest decisions came from treating merchandising, loyalty, and purchase flow as one experience.",
        "It reinforced the importance of protecting clarity in high-volume commerce environments where business demands can easily overwhelm customer intent.",
      ],
    },
  },
  {
    slug: "tractor-supply-co",
    ...projectIdentity("tractor-supply-co"),
    homepageSpecialization: "E-commerce · Design Systems",
    homepageDescription:
      "Improving product discovery and scaling digital commerce experiences.",
    workDescription:
      "Improving product discovery and scaling digital commerce experiences through UX research and reusable design systems.",
    description:
      "Translating UX audit findings into actionable digital commerce improvements and scalable design system foundations.",
    summary:
      "Translated Baymard Institute UX audit findings into e-commerce improvements and led the Adobe XD-to-Figma design system migration.",
    outcome:
      "Helped modernize core patterns and improve consistency across commerce touchpoints.",
    image: IMAGES.tractorSupply,
    imageAlt: "Tractor Supply store exterior",
    caseStudyHeroImage: IMAGES.tractorSupplyCaseStudyHero,
    caseStudyHeroImageAlt:
      "Tractor Supply Co. Ashland City storefront at sunset, with the company sign, water tower, and entrance.",
    heroImagePositionClass:
      "object-[90%_48%] md:object-[88%_46%] lg:object-[50%_36%]",
    heroLeftFade: true,
    emphasis: "primary",
    context: {
      paragraphs: [
        "Tractor Supply's commerce experience served customers with practical, task-oriented shopping needs across a broad catalog and a mix of desktop and mobile behaviors.",
        "At the same time, the team was evolving how design work was created and shared, including a transition of system components from Adobe XD to Figma.",
      ],
    },
    challenge: {
      paragraphs: [
        "The work required improving the usability of existing commerce experiences while also helping stabilize the foundations the team used to design and scale them.",
        "That meant balancing near-term UX fixes with longer-term system consistency instead of treating them as separate tracks.",
      ],
    },
    myRole: {
      paragraphs: [
        "As User Experience Designer, I applied audit findings to commerce flows and supported the transition of shared design components into a more scalable Figma-based system.",
      ],
      bullets: [
        "Assessed experience gaps across web and mobile shopping moments.",
        "Helped prioritize practical usability improvements based on audit signals.",
        "Supported design system component migration from Adobe XD to Figma.",
      ],
    },
    approach: {
      bullets: [
        "Reviewed audit findings and translated them into concrete opportunities for clearer flows and interactions.",
        "Focused on usability improvements that could strengthen shopping tasks without requiring unnecessary redesign.",
        "Worked on shared component foundations so design decisions could be repeated more consistently over time.",
      ],
    },
    keyDesignDecisions: {
      bullets: [
        "Prioritized improvements that addressed recurring friction instead of isolated visual issues.",
        "Used system migration work to reinforce consistency, reuse, and delivery efficiency.",
        "Kept the work grounded in customer tasks so updates felt practical and measurable in day-to-day use.",
      ],
    },
    outcomes: {
      paragraphs: [
        "The work strengthened commerce usability while also helping the team move toward a more maintainable design foundation.",
        "It created a clearer bridge between evaluative audit work and actual product improvements.",
      ],
    },
    reflection: {
      paragraphs: [
        "This project highlighted the value of pairing UX refinement with system stewardship. The design impact was stronger because the team was not only fixing issues, but improving how future work could be built.",
      ],
    },
  },
  {
    slug: "aetna",
    ...projectIdentity("aetna"),
    homepageSpecialization: "Healthcare · Accessibility",
    homepageDescription: "Simplifying Medicare plan comparison and enrollment.",
    workDescription:
      "Simplifying Medicare plan comparison and enrollment through accessible, consumer-centered digital experiences.",
    description:
      "Simplifying complex Medicare decisions through accessible, inclusive and consumer-centered digital experiences.",
    summary:
      "Simplifying a regulated healthcare journey through greater clarity, trust, and accessibility.",
    outcome:
      "Reduced friction in a complex, regulated journey and helped members make more confident decisions.",
    image: IMAGES.aetna,
    imageAlt: "Aetna Medicare Extra Benefits Card",
    heroImagePositionClass:
      "scale-[1.14] object-[0%_40%] origin-[50%_25%] sm:scale-[1.12] sm:object-[2%_40%] md:scale-[1.12] md:object-[12%_46%] md:origin-center lg:scale-[1.16] lg:object-[0%_0%] lg:origin-[0%_50%] xl:scale-[1.12] xl:object-[0%_24%] xl:origin-[15%_50%] 2xl:object-[0%_35%] 2xl:origin-[30%_50%]",
    heroLeftFade: true,
    emphasis: "primary",
    context: {
      paragraphs: [
        "The Medicare experience needed to support people making consequential healthcare decisions in a digital environment shaped by regulation, benefit complexity, and variable health literacy.",
        "For many users, comparing plans and understanding eligibility or coverage details was a high-stakes task that required clarity, accessibility, and trust at every step.",
      ],
    },
    challenge: {
      paragraphs: [
        "The core challenge was making dense plan information easier to compare without oversimplifying the detail people needed to make informed choices.",
        "This meant designing for older audiences, accessibility requirements, and tightly constrained content structures while still creating a guided and understandable experience.",
      ],
    },
    myRole: {
      paragraphs: [
        "As Senior UX Strategist, I led experience strategy and design across comparison and enrollment flows, shaping how information was organized, prioritized, and experienced across the journey.",
      ],
      bullets: [
        "Owned UX strategy for plan comparison and enrollment moments.",
        "Worked with product, engineering, and content partners in a regulated environment.",
        "Applied accessibility and systems thinking to improve comprehension and decision support.",
      ],
    },
    approach: {
      bullets: [
        "Reviewed the end-to-end journey to surface where terminology, hierarchy, and task flow created confusion.",
        "Structured comparison patterns to make differences between plans easier to understand at a glance.",
        "Used accessible content and interaction patterns to better support readability, navigation, and confidence.",
        "Iterated with cross-functional partners to keep the experience compliant while improving usability.",
      ],
    },
    keyDesignDecisions: {
      bullets: [
        "Clarified the hierarchy of plan details so the most decision-critical information was easier to find first.",
        "Designed comparison views that reduced cognitive load without removing needed depth.",
        "Used simpler interaction patterns and content framing to make the enrollment path feel more guided and less intimidating.",
      ],
    },
    outcomes: {
      paragraphs: [
        "The resulting experience made plan evaluation more understandable and better supported informed enrollment behavior.",
        "The work improved the overall feel of the journey by reducing ambiguity in a space where users needed reassurance as much as efficiency.",
      ],
    },
    reflection: {
      paragraphs: [
        "This project reinforced that accessibility and clarity are not finishing steps in healthcare design. They are foundational product decisions.",
        "The most valuable contribution was helping complex information feel more navigable without compromising accuracy or trust.",
      ],
    },
  },
  {
    slug: "american-airlines",
    ...projectIdentity("american-airlines"),
    status: "published",
    homepageSpecialization: "Information Architecture · Travel",
    homepageDescription:
      "Simplifying booking, fare selection and travel management.",
    workDescription:
      "Simplifying booking, fare selection, and travel management through intuitive information architecture and transactional experiences.",
    description:
      "Designing intuitive information architectures and transactional experiences across a complex digital travel ecosystem.",
    summary:
      "Led information architecture across aa.com, mobile applications, and airport kiosks, including the 2017 Basic Economy experience.",
    outcome:
      "Clarified fare selection, booking, payment, and travel-management tasks across a complex airline ecosystem.",
    image: IMAGES.americanAirlines,
    imageAlt:
      "American Airlines tail fin with the airline logo against a clear blue sky",
    caseStudyHeroImage: IMAGES.americanAirlinesCaseStudyHero,
    caseStudyHeroImageAlt:
      "American Airlines flagship suite cabin with lie-flat seats",
    heroObjectPosition: "50% 45%",
    emphasis: "primary",
    context: {
      paragraphs: [
        "Air travel involves interconnected tasks before, during, and after booking, with customers moving across desktop, mobile, and airport touchpoints depending on context and urgency.",
        "American's digital ecosystem needed stronger structural clarity so people could understand where they were, what they could do next, and how to manage travel changes with less friction.",
      ],
    },
    challenge: {
      paragraphs: [
        "The challenge was architectural: aligning content, navigation, and task pathways across a large travel system where booking, post-booking, and service moments often intersected.",
        "Customers were not moving through a single linear flow, so the information architecture had to support multiple entry points and changing traveler intent.",
      ],
    },
    myRole: {
      paragraphs: [
        "As Senior Information Architect, I focused on how complex travel tasks were organized across channels and how the structure could better support orientation and task completion.",
      ],
      bullets: [
        "Defined information architecture for booking and post-booking experiences.",
        "Worked across web, mobile, and kiosk considerations.",
        "Partnered with cross-functional teams to clarify pathways, labels, and decision points within the travel journey.",
      ],
    },
    approach: {
      bullets: [
        "Mapped key traveler scenarios across planning, booking, and trip-management contexts.",
        "Evaluated where navigation and information models created ambiguity or forced unnecessary backtracking.",
        "Built clearer structures for related tasks so users could move across the ecosystem with better orientation.",
      ],
    },
    keyDesignDecisions: {
      bullets: [
        "Focused on task architecture rather than surface-level visual treatment, recognizing that clearer structure would unlock better end-to-end usability.",
        "Designed for multiple traveler entry points instead of assuming a single ideal flow.",
        "Reduced ambiguity in labels and pathways so customers could better predict where actions lived and what would happen next.",
      ],
    },
    outcomes: {
      paragraphs: [
        "The work improved structural clarity across connected travel journeys and better supported wayfinding through a complex service ecosystem.",
        "It helped simplify how customers navigated between planning, booking, and managing their trips.",
      ],
    },
    reflection: {
      paragraphs: [
        "This project demonstrated the strategic value of information architecture in experience design. Often the most meaningful UX improvement is not a new interface, but a better underlying structure.",
      ],
    },
  },
];

export const SECONDARY_CASE_STUDIES: CaseStudy[] = [];

export const ALL_CASE_STUDIES: CaseStudy[] = [...PRIMARY_CASE_STUDIES];

export type Project = CaseStudy;
export type PersonalProject = CaseStudy;

export const FEATURED_PROJECTS: Project[] = PRIMARY_CASE_STUDIES.slice(0, 2);

export const ADDITIONAL_PROJECTS: Project[] = PRIMARY_CASE_STUDIES.slice(2);

export const PERSONAL_PROJECTS: PersonalProject[] = [];

const PROJECT_MAP: Record<string, CaseStudy> = {};
ALL_CASE_STUDIES.forEach((project) => {
  PROJECT_MAP[project.slug] = project;
});

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECT_MAP[slug];
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const navigableCaseStudies = ALL_CASE_STUDIES.filter(
    (project) => project.status !== "coming-soon",
  );

  const currentIndex = navigableCaseStudies.findIndex((project) => project.slug === slug);

  if (currentIndex === -1) {
    return undefined;
  }

  return navigableCaseStudies[(currentIndex + 1) % navigableCaseStudies.length];
}

export const APPROACH_ITEMS = [
  {
    title: "Product Strategy",
    description:
      "Aligning user needs, business objectives, and product opportunities.",
  },
  {
    title: "Design Systems",
    description:
      "Building scalable foundations that strengthen consistency and accelerate delivery.",
  },
  {
    title: "Accessibility",
    description:
      "Creating inclusive, intuitive experiences that work for everyone.",
  },
  {
    title: "End-to-End Product Design",
    description:
      "Shaping digital experiences from discovery through implementation.",
  },
  {
    title: "Technical Fluency",
    description:
      "Bridging design and technology to deliver scalable digital products.",
  },
  {
    title: "Cross-Functional Leadership",
    description:
      "Partnering across product, engineering, and business teams to drive meaningful outcomes.",
  },
];
