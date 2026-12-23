/**
 * Case study page content configs. Uses Ulta as the design reference.
 * Each project maps to a CaseStudyPageConfig for the shared template.
 */

import type { CaseStudy } from "./projects";
import type {
  CardGridItem,
  CaseStudyPageConfig,
  EvidenceChapter,
  ScreenshotConfig,
} from "@/components/case-study/types";

const ULTA_ASSETS = {
  homepageBefore: "/ulta/00-ulta-homepage-before.png",
  homepageAfter: "/ulta/00-ulta-homepage-after.png",
  navigationBefore: "/ulta/1-ulta-shop-navigation-before.png",
  navigationAfter: "/ulta/1-ulta-shop-navigation-after.png",
  shopPageBefore: "/ulta/2-ulta-shoppage-before.png",
  shopPageAfter: "/ulta/2-ulta-shoppage-after.png",
  loginBefore: "/ulta/3-ulta-login-before.png",
  loginAfter: "/ulta/3-ulta-login-after.png",
} as const;

const AETNA_ASSETS = {
  entryBefore: "/aetna/entry-before.png",
  entryAfter: "/aetna/entry-after.png",
  planDetailMobile: "/aetna/plan-detail-mobile.png",
  planComparisonDesktop: "/aetna/plan-comparison-desktop-cropped.png",
  stickyCompare: "/aetna/sticky-compare-cropped.png",
  enrollmentReview: "/aetna/enrollment-review.png",
} as const;

const TSC_ASSETS = {
  webPlpBefore: "/tsc/01-web-plp_before.png",
  webPlpAfter: "/tsc/01-web-plp_after.png",
  webPdpBefore: "/tsc/02-web-pdp_before.png",
  webPdpAfter: "/tsc/02-web-pdp_after.png",
  mobilePdpBefore: "/tsc/03-mobile-pdp_before.png",
  mobilePdpAfter: "/tsc/03-mobile-pdp_after.png",
  auditWebPlp: "/tsc/audit-web_plp.png",
  auditWebPdp: "/tsc/audit_web-pdp.png",
  auditMobileWeb: "/tsc/audit-mobile_web.png",
  auditMobileApp: "/tsc/audit-mobile_app.png",
} as const;

const AA_ASSETS = {
  admiralsClub: "/aa/aa-admirals-club-current.png",
  airsideWebExistingVsNew: "/aa/aa-airside-web-existing-vs-new.png",
  airsideWebDetail: "/aa/aa-airside-web-detail.png",
  airsideMobileConcepts: "/aa/aa-airside-mobile-concepts.png",
  airsideAppConcept: "/aa/aa-airside-app-concept.png",
  accountOwnershipLocalization: "/aa/aa-account-ownership-localization.png",
  reviewPayWireframes: "/aa/aa-review-pay-wireframes.png",
} as const;

const JILLAMY_ASSETS = {
  overview: "/jillamy/overview.jpg",
  signIn:
    "/jillamy/JIM-%E2%80%94-sitesperations%C2%AE-Activity-Tracking-09-30-2026_12_59_AM.png",
  usersHub: "/jillamy/user%20managment%20.png",
  addUser: "/jillamy/users%20managment.png",
  inventory: "/jillamy/inventory%20count.png",
  incoming: "/jillamy/recors%20incoming%20filled.png",
  picking: "/jillamy/picking%20created.png",
  shipment: "/jillamy/shipment%20report.png",
  reviewActivity: "/jillamy/review%20activity.png",
  tracking: "/jillamy/tracking.png",
} as const;

export function getJillamyCaseStudyConfig(): CaseStudyPageConfig {
  const evidenceChapters: EvidenceChapter[] = [
    {
      label: "ACCESS, IDENTITY & WORKFORCE MANAGEMENT",
      title: "Establishing who is working, where, and with what access.",
      paragraphs: [
        "Warehouse work begins with context: location, identity, and the responsibilities attached to each role.",
        "I designed sign-in, user management, and permissions as one access model so associates, supervisors, and managers could enter the same product without seeing the same tools. Role and employment type determine interface visibility, while activity history keeps operational actions attributable.",
      ],
      visuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.addUser,
          alt: "JIM Operations Add User screen with role, employment type, and generated User ID and PIN fields.",
          caption:
            "Role and employment type determine access level, dashboard visibility, and generated credentials.",
          label: "Add User",
          treatment: "support",
          aspectClass: "aspect-[4/3]",
        }),
      ],
    },
    {
      label: "INVENTORY & RECEIVING",
      title: "Making inventory state and inbound verification visible.",
      paragraphs: [
        "Inventory needed to communicate more than a quantity. SKU identity, location, count, status, notes, and activity had to sit in one operational view.",
        "Receiving followed the same principle: expected quantities, scanning, and verification created a clear path from arrival to confirmed inventory, so accuracy was designed into the workflow rather than checked after the fact.",
      ],
      visuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.inventory,
          alt: "JIM Operations Inventory Count screen showing SKU details, bin location, quantity, notes, and activity history.",
          caption:
            "SKU details bring quantity, location, status, notes, and activity together in one operational view.",
          label: "Inventory Count",
          treatment: "support",
          aspectClass: "aspect-[4/3]",
        }),
      ],
    },
    {
      label: "PICKING, SHIPPING & TASK COMPLETION",
      title: "Connecting assigned work to sequence, status, and completion.",
      paragraphs: [
        "Picking turns available inventory into assigned work. Shipping depends on several actions happening in the correct order.",
        "I designed these workflows so users could see what was assigned, what was currently actionable, and what remained locked until the required step was finished. Activity tracking closes the loop by preserving who completed the work and when.",
      ],
      visuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.shipment,
          alt: "JIM Operations Create Shipment Report screen with sequential pallet steps, locked future states, and generated pallet ID.",
          caption:
            "Sequential states make dependencies visible as a shipment moves toward completion.",
          label: "Create Shipment Report",
          treatment: "support",
          aspectClass: "aspect-[4/3]",
        }),
      ],
    },
  ];

  return {
    heroEyebrow: "CASE STUDY",
    heroTitle: "Jillamy",
    heroSupportingLine:
      "Designing an enterprise warehouse management platform that simplifies complex operational workflows and supports workforce accountability.",
    heroMetaRow: [
      { label: "ROLE", value: "Senior Product Designer (Contract)" },
      { label: "PERIOD", value: "Nov 2025 – Dec 2026" },
      {
        label: "SCOPE",
        value: "Product architecture, UX/UI,\nand engineering collaboration",
      },
      {
        label: "FOCUS",
        value: "Role-based workflows, operational clarity, and system scalability",
      },
    ],
    overview: {
      eyebrow: "OVERVIEW",
      title: "Designing the product and the system behind it.",
      editorialMeasure: true,
      paragraphs: [
        "As Senior Product Designer (Contract) at Jillamy from November 2025 to December 2026, I designed JIM (Jillamy Inventory Management), an enterprise warehouse platform covering receiving, inventory, picking, packing, shipping, and workforce operations.",
        "I owned end-to-end product design, from workflow architecture through interface design, and partnered with engineering on implementation, usability testing, and iteration. Role-based permissions, interface visibility, and activity history were treated as product architecture.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Complexity came from the system–not a single screen.",
      editorialMeasure: true,
      paragraphs: [
        "Warehouse operations involve different people performing different responsibilities across shared inventory, locations, devices, and workflows.",
        "The design challenge was to make those experiences feel like parts of one product without forcing every user into the same interface, while preserving inventory visibility, sequential dependencies, and operational accountability.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Designing the operating model before the individual screens.",
      paragraphs: [
        "Before designing individual workflows, I structured JIM as one connected system covering access, warehouse tasks, and operational activity.",
        "I partnered with engineering through implementation, usability testing, and iteration so permissions, inventory records, and workflow states stayed consistent with the underlying system.",
      ],
      bullets: [
        "Defined a shared model for access, operations, and accountability across inventory, receiving, picking, shipping, returns, and user management.",
      ],
      image: {
        src: JILLAMY_ASSETS.overview,
        alt: "JIM Operations Manager Hub showing inventory KPIs, workflow cards for inventory, receiving, picking, shipping, returns, and activity review.",
        caption:
          "The Manager Hub connects role context, operational workflows, inventory status, and activity visibility in one workspace.",
        label: "Manager Hub",
        aspectClass: "aspect-[1024/735]",
        captionNowrap: false,
      },
      lightboxVisuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.overview,
          alt: "JIM Operations Manager Hub showing inventory KPIs, workflow cards for inventory, receiving, picking, shipping, returns, and activity review.",
          caption:
            "The Manager Hub connects role context, operational workflows, inventory status, and activity visibility in one workspace.",
          label: "Manager Hub",
          aspectClass: "aspect-[1024/735]",
          treatment: "support",
        }),
      ],
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Three operational chapters that show how the system holds together.",
      paragraphs: [
        "Rather than documenting every module, these chapters show the access model, inventory accuracy, and task completion patterns that shaped JIM.",
      ],
    },
    evidenceChapters,
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "The decisions that made a complex operational system feel coherent.",
      numbered: true,
      items: [
        {
          title: "Role-Based Without Becoming Fragmented",
          description:
            "Shared navigation, status language, and visual structure keep JIM consistent while roles and permissions determine what each user can access.",
        },
        {
          title: "Operational Context Before Action",
          description:
            "Key actions are paired with the information needed to make them confidently, including SKU details, location, expected counts, and user identity.",
        },
        {
          title: "Explicit States and Dependencies",
          description:
            "Locked steps, completion states, generated identifiers, and visible status make sequence and next actions clear during fulfillment.",
        },
        {
          title: "Accountability as a Product Pattern",
          description:
            "Identity, timestamps, assignments, and activity history make traceability part of the everyday workflow rather than a separate reporting layer.",
        },
      ],
    },
    reflection: {
      eyebrow: "REFLECTION",
      title: "Designing the system behind the screens.",
      editorialMeasure: true,
      paragraphs: [
        "JIM reinforced that the interface is only the visible layer of a product. Designing for warehouse operations meant thinking beyond individual screens to people, permissions, inventory, workflow states, and accountability.",
        "Engineering collaboration, usability testing, and user feedback kept those decisions grounded in a working operational product. The goal was shared structure: simplify what users see without removing the context they need to act.",
      ],
    },
  };
}

export function getAmericanAirlinesCaseStudyConfig(): CaseStudyPageConfig {
  return {
    heroMetaRow: [
      { label: "ROLE", value: "Senior Information Architect" },
      { label: "PERIOD", value: "Apr 2014 – Dec 2018" },
      {
        label: "SCOPE",
        value: "aa.com, mobile apps, kiosks, booking, and payment",
      },
      {
        label: "FOCUS",
        value: "Information architecture, transactional flows, and clarity",
      },
    ],
    heroEyebrow: "CASE STUDY",
    heroSupportingLine:
      "Designing intuitive information architectures and transactional experiences across a complex digital travel ecosystem.",
    overview: {
      eyebrow: "OVERVIEW",
      title: "Designing structure across\na complex airline ecosystem.",
      editorialMeasure: true,
      paragraphs: [
        "As Senior Information Architect at American Airlines Group Inc., I led information architecture and interaction design across aa.com, mobile applications, and airport kiosks, supporting booking, payment, check-in, and travel management.",
        "I defined navigation structures, content hierarchies, user flows, and interaction patterns for complex transactional experiences, including the 2017 Basic Economy experience, baggage tracking, customer notifications, Review & Pay, and Finish Booking.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Making high-stakes travel tasks easier to understand.",
      editorialMeasure: true,
      paragraphs: [
        "Travelers often had to compare fares, complete payment, and manage a trip under time pressure, across devices, and with incomplete context.",
        "The challenge was information architecture: helping people orient, decide, and proceed through booking and post-booking tasks with clearer hierarchy and fewer ambiguous next steps.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Using information architecture to bring order to the journey.",
      paragraphs: [
        "I treated fare selection, booking, payment, and travel management as connected transactional journeys rather than isolated pages.",
        "The work focused on content hierarchy, task sequencing, and explicit guidance at decision points, while remaining grounded in the technical and operational constraints of a large airline platform.",
      ],
      image: {
        src: AA_ASSETS.airsideWebExistingVsNew,
        alt: "Low-fidelity wireframes comparing existing and proposed web structure for Airside Mobile Passport within the Mobile and app section.",
        caption:
          "Documented IA explorations compared existing page structure with clearer hierarchy and pathways into travel-support tools.",
        label: "Web structure exploration",
        aspectClass: "aspect-[1024/460]",
        captionNowrap: false,
        treatment: "support",
        badgeLabel: "WEB IA",
      },
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Three transactional chapters across fare selection, booking, and travel management.",
      paragraphs: [
        "Where original production screenshots are unavailable, the narrative stays text-led rather than using fabricated interfaces.",
      ],
    },
    evidenceChapters: [
      {
        label: "BASIC ECONOMY & FARE SELECTION",
        title: "Making fare differences and restrictions comparable before commitment.",
        paragraphs: [
          "As information architect for the 2017 Basic Economy experience, I focused on simplifying fare selection, travel restrictions, and customer decision-making.",
          "Travelers needed to understand what each fare included, what it restricted, and how those tradeoffs affected the rest of the trip before they continued into booking.",
          "Original Basic Economy production screenshots are not available in this portfolio, so this chapter remains text-led.",
        ],
        visuals: [],
      },
      {
        label: "BOOKING & PAYMENT",
        title: "Making payment flows easier to parse and trust.",
        paragraphs: [
          "Review & Pay and Finish Booking sat at the point of commitment, where information structure directly affected confidence.",
          "These wireframes grouped payment options, clarified loading and redirect behavior, and made alternative or international payment paths easier to understand before travelers completed the booking.",
        ],
        visuals: [
          mkScreenshot({
            src: AA_ASSETS.reviewPayWireframes,
            alt: "Three wireframes of the Review and pay flow showing buffering state, payment method selection, and redirect messaging before paying with Alipay.",
            caption:
              "States addressed option grouping, loading feedback, and explicit redirect guidance for international payment paths.",
            label: "Review & pay flow",
            aspectClass: "aspect-[1024/353]",
            badgeLabel: "PAYMENT",
            treatment: "support",
          }),
        ],
      },
      {
        label: "TRAVEL MANAGEMENT & POST-BOOKING EXPERIENCES",
        title: "Turning travel support into structured, actionable information.",
        paragraphs: [
          "After booking, travelers still needed to manage trips, understand services, and recover from interruptions such as localization or account constraints.",
          "Service pages such as Admirals Club were structured so benefits, eligibility, and available actions could be scanned quickly. The same principle supported check-in, baggage tracking, and customer notifications: travelers needed a clear path from information to the next task.",
        ],
        visuals: [
          mkScreenshot({
            src: AA_ASSETS.admiralsClub,
            alt: "American Airlines Admirals Club service page with tabbed sub-navigation for amenities, membership, locations, and access, and scannable amenity sections.",
            caption:
              "Structured hierarchy and grouped actions helped post-booking support content function as a usable service tool.",
            label: "Service information structure",
            aspectClass: "aspect-[1024/527]",
            badgeLabel: "SERVICE PAGE",
            treatment: "support",
          }),
        ],
      },
    ],
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "The decisions that made fare, booking, and travel management easier to follow.",
      numbered: true,
      items: [
        {
          title: "Fare tradeoffs needed to be comparable",
          description:
            "Basic Economy required travelers to understand restrictions and inclusions before continuing, so fare choice had to be structured as a decision rather than a label.",
        },
        {
          title: "Payment needed reassurance at commitment",
          description:
            "Review & Pay had to show what was happening, what came next, and whether an alternate payment path was still on track.",
        },
        {
          title: "Post-booking content needed to support action",
          description:
            "Travel-management pages were organized so travelers could scan services, eligibility, and next steps without treating support content as static reference.",
        },
        {
          title: "Structure had to hold across channels",
          description:
            "aa.com, mobile, and kiosk experiences needed consistent wayfinding so booking and trip-management tasks remained understandable across contexts.",
        },
      ],
    },
    reflection: {
      eyebrow: "REFLECTION",
      title: "Designing clarity through structure, not just interface.",
      editorialMeasure: true,
      paragraphs: [
        "At American Airlines, the most useful improvements came from how clearly information, actions, and next steps were organized across a high-stakes travel journey.",
        "That information-architecture foundation later informed UX strategy and senior product design work in healthcare, commerce, and enterprise operations. No unpublished conversion or revenue metrics are claimed.",
      ],
    },
  };
}

export function getUltaCaseStudyConfig(): CaseStudyPageConfig {
  const evidenceChapters: EvidenceChapter[] = [
    {
      label: "HOMEPAGE & MERCHANDISING",
      title: "Creating a clearer homepage entry into shopping.",
      paragraphs: [
        "The homepage shifted from a crowded promotional surface to a clearer merchandising hierarchy.",
        "Stronger organization made it easier to scan offers, orient quickly, and move into the shopping journey.",
      ],
      visuals: [
        mkScreenshot({
          src: ULTA_ASSETS.homepageBefore,
          alt: "Ulta Beauty homepage before redesign showing a dense promotional layout with multiple competing merchandising areas.",
          caption:
            "Promotions, navigation, and hero messaging competed more heavily for attention.",
          label: "Before – Competing promotional signals",
          badgeLabel: "BEFORE",
          treatment: "before",
        }),
        mkScreenshot({
          src: ULTA_ASSETS.homepageAfter,
          alt: "Ulta Beauty homepage after redesign showing clearer merchandising hierarchy and more structured promotional organization.",
          caption:
            "A cleaner structure created clearer pathways into shopping and a more modern promotional rhythm.",
          label: "After – Clearer merchandising hierarchy",
          badgeLabel: "AFTER",
          treatment: "after",
        }),
      ],
    },
    {
      label: "NAVIGATION & PRODUCT DISCOVERY",
      title: "Creating clearer paths from intent into the assortment.",
      paragraphs: [
        "Navigation and category entry were simplified so customers could move from browse intent into the right part of the catalog with less friction.",
        "Clearer pathways, search, filtering, and subcategory structure supported product discovery without requiring customers to decode a dense browse model.",
      ],
      visuals: [
        mkScreenshot({
          src: ULTA_ASSETS.navigationBefore,
          alt: "Ulta Beauty shop navigation before redesign showing a dense browse structure with many competing navigation options.",
          caption:
            "The earlier navigation placed more decision weight on users at the start of the journey.",
          label: "Before – Dense browse structure",
          badgeLabel: "BEFORE",
          treatment: "before",
        }),
        mkScreenshot({
          src: ULTA_ASSETS.navigationAfter,
          alt: "Ulta Beauty shop navigation after redesign showing cleaner category pathways and clearer browse entry points.",
          caption:
            "Clearer entry points and a more structured browse model made navigation easier to scan and act on.",
          label: "After – Cleaner category access",
          badgeLabel: "AFTER",
          treatment: "after",
        }),
      ],
    },
    {
      label: "ACCOUNT, PERSONALIZATION & LOYALTY",
      title: "Clarifying sign-in, personalization, and loyalty entry.",
      paragraphs: [
        "Account access was clarified so sign-in, account creation, and loyalty value felt more focused and easier to act on.",
        "The same journey also had to support personalized shopping, recommendations, and purchasing decisions, including cart and checkout, without overwhelming customers with competing messages.",
      ],
      visuals: [
        mkScreenshot({
          src: ULTA_ASSETS.loginBefore,
          alt: "Ulta Beauty sign-in modal before redesign showing multiple competing account actions and benefit messages.",
          caption:
            "Sign-in, account creation, and benefit messaging competed within a more crowded modal flow.",
          label: "Before – Split attention across account actions",
          badgeLabel: "BEFORE",
          treatment: "before",
        }),
        mkScreenshot({
          src: ULTA_ASSETS.loginAfter,
          alt: "Ulta Beauty sign-in experience after redesign showing a more focused and trustworthy account access flow.",
          caption:
            "A more focused sign-in experience created stronger clarity, better trust, and a clearer path into loyalty.",
          label: "After – More focused account access",
          badgeLabel: "AFTER",
          treatment: "after",
        }),
      ],
    },
  ];

  return {
    heroMetaRow: [
      { label: "ROLE", value: "Senior Product Designer" },
      { label: "PERIOD", value: "Nov 2022 – Sept 2025" },
      {
        label: "SCOPE",
        value: "Browse-to-buy, personalization,\nloyalty, cart, and checkout",
      },
      {
        label: "FOCUS",
        value: "Digital commerce strategy,\npersonalization, and loyalty",
      },
    ],
    heroSupportingLine:
      "Designing connected digital commerce experiences that help customers discover, evaluate and purchase products while supporting personalization and loyalty.",
    overview: {
      eyebrow: "OVERVIEW",
      title: "Designing a more coherent browse-to-buy journey for Ulta Beauty.",
      editorialMeasure: true,
      paragraphs: [
        "As Senior Product Designer at Ulta Beauty, Inc. from November 2022 to September 2025, I led product design across desktop, responsive web, and mobile commerce, spanning discovery, personalized shopping, loyalty, cart, and checkout.",
        "I used FullStory, customer research, behavioral analytics, and A/B testing insights to inform product decisions, and partnered with product, engineering, analytics, and merchandising while contributing to scalable Figma design systems. This case study does not claim unpublished conversion, revenue, or retention improvements.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Balancing merchandising complexity with customer clarity.",
      editorialMeasure: true,
      paragraphs: [
        "Ulta needed to support high-volume promotions, broad product discovery, personalization, and loyalty value without creating too much decision friction.",
        "The challenge was continuity across discovery, evaluation, cart, and checkout, so customers could keep moving while merchandising and commercial objectives remained visible.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Designing for continuity across the shopping journey.",
      paragraphs: [
        "Before refining individual screens, I looked at the shopping experience as a connected journey–reviewing how homepage, browse, category entry, and account access worked together to shape discovery, consideration, and purchase.",
      ],
      bullets: [
        "Audited key entry points and shopping moments to identify friction in hierarchy, navigation, and merchandising",
      ],
      image: {
        src: ULTA_ASSETS.shopPageAfter,
        alt: "Ulta Beauty category page showing more direct subcategory entry and clearer discovery pathways.",
        caption:
          "Category entry was refined so discovery, browse, and purchase paths felt more continuous across the journey.",
        label: "Category discovery",
        aspectClass: "aspect-[1024/498]",
        captionNowrap: true,
      },
    },
    evidenceChapters,
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Key moments that improved clarity across the shopping journey.",
      paragraphs: [
        "These chapters show merchandising, discovery, and loyalty decisions that shaped the browse-to-buy experience.",
      ],
    },
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Key moments where hierarchy, trust, and task flow had to align.",
      items: [
        {
          title: "Homepage & Merchandising Hierarchy",
          description:
            "Reduced visual competition across promotional content so customers could scan priorities faster and enter shopping with more clarity.",
        },
        {
          title: "Navigation & Product Discovery",
          description:
            "Simplified category access, browse structure, and subcategory entry so customers could move from intent into the assortment with less friction.",
        },
        {
          title: "Account, Personalization & Loyalty",
          description:
            "Clarified sign-in, loyalty value, and personalized shopping cues so account and purchasing decisions felt more focused and easier to act on.",
        },
        {
          title: "Continuity Across Browse-to-Buy",
          description:
            "Treated discovery, evaluation, cart, and checkout as one journey, using research and testing insights to keep commercial content and customer decisions aligned.",
        },
      ],
      numbered: true,
    },
    reflection: {
      eyebrow: "REFLECTION",
      title: "Designing across the journey, not just the screens.",
      editorialMeasure: true,
      paragraphs: [
        "The strongest decisions came from treating homepage, navigation, product discovery, personalization, and loyalty as connected parts of one commerce experience.",
        "Validation drew on FullStory, customer research, behavioral analytics, and A/B testing insights. No conversion, revenue, engagement, or retention percentages are claimed.",
      ],
    },
  };
}

export function getAetnaCaseStudyConfig(): CaseStudyPageConfig {
  return {
    heroTitle: "Aetna",
    heroMetaRow: [
      { label: "ROLE", value: "Senior UX Strategist" },
      { label: "PERIOD", value: "Mar 2019 – Jul 2021" },
      {
        label: "SCOPE",
        value: "Medicare Shop, Buy & Enroll,\ncomparison, and plan detail",
      },
      {
        label: "FOCUS",
        value: "Accessibility, inclusive design,\nand consumer decision-making",
      },
    ],
    heroSupportingLine:
      "Simplifying complex Medicare decisions through accessible, inclusive and consumer-centered digital experiences.",
    overview: {
      eyebrow: "OVERVIEW",
      title: "Designing clearer Medicare plan shopping\nand enrollment.",
      editorialMeasure: true,
      paragraphs: [
        "As Senior UX Strategist at Aetna Inc. from March 2019 to July 2021, I led UX strategy and experience design for Medicare Shop, Buy & Enroll journeys, helping eligible consumers discover, understand, compare, and enroll in Medicare plans.",
        "I designed plan listing, comparison, and detail experiences, and applied behavioral insights, inclusive design principles, and WCAG accessibility standards for older adults. This case study does not claim formal accessibility certification.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Reducing decision friction in a high-stakes healthcare journey.",
      editorialMeasure: true,
      wideBodyMeasure: true,
      paragraphs: [
        "The challenge was helping people navigate dense plan details, understand tradeoffs, and move toward enrollment without losing confidence or context.",
        "Because Medicare users often include older adults with varying levels of digital comfort, the experience needed clear hierarchy, readable content, accessibility, and trustworthy guidance across search, comparison, and review.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Designing for clarity across the Medicare decision journey.",
      paragraphs: [
        "I looked at the Medicare experience through the lens of the people using it, focusing on decision pain points, information overload, and clarity for members with varying levels of digital comfort.",
      ],
      bullets: [
        "Treated plan search, comparison, and review as one connected journey, identifying where structure, hierarchy, and decision support mattered most.",
      ],
      image: {
        src: AETNA_ASSETS.entryAfter,
        alt: "Aetna Medicare shopping entry showing clearer pathways into plan shopping.",
        caption:
          "Homepage Medicare pathways were restructured to create a clearer, more direct entry into plan search.",
        label: "Medicare shopping entry",
        aspectClass: "aspect-[1024/495]",
        captionNowrap: true,
      },
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Key moments that improved clarity across Medicare plan shopping.",
      paragraphs: [
        "These chapters show how plan information, comparison, and enrollment review were structured for consumer decision-making.",
      ],
    },
    evidenceChapters: [
      {
        label: "PLAN DISCOVERY & INFORMATION HIERARCHY",
        title: "Structuring plan information so consumers could scan what mattered first.",
        paragraphs: [
          "Medicare shopping began with discovery, then quickly became a hierarchy problem: premium, deductible, coverage, provider, pharmacy, and drug information had to be understandable without overwhelming older adults.",
          "I structured plan details into a clearer scan order so consumers could evaluate coverage with less cognitive load while regulated plan information remained available.",
        ],
        visuals: [
          mkScreenshot({
            src: AETNA_ASSETS.planDetailMobile,
            alt: "Mobile Medicare plan detail card with structured cost, coverage, provider, pharmacy, and drug information.",
            caption:
              "Mobile plan detail patterns surfaced cost, coverage, and provider information in a clearer scan order.",
            label: "Mobile plan detail",
            badgeLabel: "MOBILE",
            treatment: "support",
          }),
        ],
      },
      {
        label: "MEDICARE PLAN COMPARISON",
        title: "Supporting comparison without losing decision context.",
        paragraphs: [
          "Plan selection was rarely linear. Consumers needed to compare coverage, cost, and benefits while keeping selected plans in view.",
          "Reusable plan cards and a persistent compare pattern made side-by-side evaluation easier to revisit as members moved through the journey.",
        ],
        visuals: [
          mkScreenshot({
            src: AETNA_ASSETS.planComparisonDesktop,
            alt: "Cropped design-system view of reusable Medicare plan-card variants for desktop comparison.",
            caption:
              "Reusable desktop plan-card variants standardized comparison across plan states and decision moments.",
            label: "Desktop comparison system",
            badgeLabel: "DESKTOP SYSTEM",
            treatment: "support",
          }),
        ],
      },
      {
        label: "REVIEW BEFORE ENROLLMENT",
        title: "Carrying trust and clarity into review before enrollment.",
        paragraphs: [
          "Plan selection was only part of the journey.",
          "Review screens helped members confirm requirements, understand plan details, and move toward enrollment with more confidence in a regulated healthcare context.",
        ],
        visuals: [
          mkScreenshot({
            src: AETNA_ASSETS.enrollmentReview,
            alt: "Aetna review-before-enrollment screen showing plan details, cost and coverage, and requirements checklist before starting the application.",
            caption:
              "Review screens helped members confirm requirements and plan details before enrollment.",
            label: "Review before enrollment",
            badgeLabel: "REVIEW BEFORE ENROLLMENT",
            treatment: "support",
          }),
        ],
      },
    ],
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Key moments where hierarchy, trust, and task flow had to align.",
      items: [
        {
          title: "Plan discovery and information hierarchy",
          description:
            "Structured premiums, deductibles, benefits, provider, pharmacy, and Rx details into a more predictable scan order for consumer decision-making.",
        },
        {
          title: "Medicare plan comparison",
          description:
            "Designed reusable comparison patterns so members could evaluate multiple plans without losing decision context.",
        },
        {
          title: "Review before enrollment",
          description:
            "Extended clarity into review screens so members could confirm requirements and plan details before enrollment.",
        },
        {
          title: "Accessibility and inclusive design",
          description:
            "Applied inclusive design and WCAG-oriented patterns to support older adults and varying levels of digital comfort. No formal certification is claimed.",
        },
      ],
      numbered: true,
    },
    reflection: {
      eyebrow: "REFLECTION",
      title: "Designing for trust, not just transactions.",
      editorialMeasure: true,
      wideBodyMeasure: true,
      paragraphs: [
        "Healthcare plan shopping requires helping people, including older members with varying levels of digital comfort, understand complex tradeoffs through clearer hierarchy, stronger structure, and more trustworthy interactions.",
        "The strongest work treated search, comparison, and enrollment as one connected journey. Accessibility was applied as a design standard; this portfolio does not claim a formal WCAG certification.",
      ],
    },
  };
}

function mkScreenshot(input: ScreenshotConfig): ScreenshotConfig {
  return input;
}

export function getTractorSupplyCaseStudyConfig(): CaseStudyPageConfig {
  return {
    layoutVariant: "audit-led",
    heroMetaRow: [
      { label: "ROLE", value: "User Experience Designer" },
      { label: "PERIOD", value: "Aug 2021 – Oct 2022" },
      {
        label: "SCOPE",
        value: "UX audit, PLP/PDP,\nsearch, and design systems",
      },
      {
        label: "FOCUS",
        value: "Audit-driven optimization\nand design system migration",
      },
    ],
    heroEyebrow: "CASE STUDY",
    heroSupportingLine:
      "Translating UX audit findings into actionable digital commerce improvements and scalable design system foundations.",
    overview: {
      eyebrow: "OVERVIEW",
      title: "Designing clearer product discovery\nand purchase decisions for TSC.",
      editorialMeasure: true,
      paragraphs: [
        "As User Experience Designer at Tractor Supply Company from August 2021 to October 2022, I translated Nielsen Norman Group UX audit findings into a prioritized e-commerce optimization roadmap.",
        "The work addressed product discovery, navigation, and purchasing journeys, including redesigned product listing pages, product detail pages, search, and filtering. I also led the Adobe XD-to-Figma design system migration, establishing reusable components and scalable interaction patterns.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Reducing decision friction across product discovery and purchase.",
      editorialMeasure: true,
      wideBodyMeasure: true,
      paragraphs: [
        "Tractor Supply needed to support broad product discovery, comparison, and purchase decisions without making shoppers work too hard at key points in the journey.",
        "The challenge was not simply modernizing the interface. It was reducing friction across product listing, product evaluation, and mobile decision-making so shoppers could compare options and move toward purchase with more confidence.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Using UX audit findings to shape the redesign.",
      paragraphs: [
        "Nielsen Norman Group UX audit findings surfaced where Tractor Supply's browse-to-buy experience was creating the most friction. I used those findings to focus the redesign on product lists, product pages, search, filtering, and mobile shopping.",
      ],
      bullets: [
        "Turned the most critical issues into clearer hierarchy, easier comparison, and stronger purchase flows.",
      ],
      image: {
        src: TSC_ASSETS.auditWebPlp,
        alt: "Baymard Institute Product Lists & Filtering area summary showing performance metrics for Tractor Supply Co.",
        caption:
          "Benchmark findings helped identify where browse, evaluation, and mobile decision-making needed clearer support.",
        label: "Product Lists & Filtering",
        aspectClass: "aspect-[1024/498]",
        captionNowrap: false,
        captionFullWidth: true,
        treatment: "support",
      },
      lightboxVisuals: [
        mkScreenshot({
          src: TSC_ASSETS.auditWebPlp,
          alt: "Baymard Institute Product Lists & Filtering area summary showing performance metrics for Tractor Supply Co.",
          caption: "Product Lists & Filtering",
          label: "Product Lists & Filtering",
        }),
        mkScreenshot({
          src: TSC_ASSETS.auditWebPdp,
          alt: "Baymard Institute Product Page area summary showing performance metrics for Tractor Supply Co.",
          caption: "Product Page",
          label: "Product Page",
        }),
        mkScreenshot({
          src: TSC_ASSETS.auditMobileWeb,
          alt: "Baymard Institute Key Findings Summarized (Mobile Web) for Tractor Supply Co.",
          caption: "Mobile Web",
          label: "Mobile Web",
        }),
        mkScreenshot({
          src: TSC_ASSETS.auditMobileApp,
          alt: "Baymard Institute Mobile App area summary for Tractor Supply Co.",
          caption: "Mobile App",
          label: "Mobile App",
        }),
      ],
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Key redesigns that improved clarity across browse and purchase.",
    },
    evidenceChapters: [
      {
        label: "PRODUCT LISTING PAGE",
        title: "Creating a clearer path through product discovery.",
        paragraphs: [
          "The product list needed to support faster scanning, easier comparison, and more confident filtering across a dense retail catalog.",
          "The redesign reduced visual competition, clarified product-card hierarchy, and created a lighter browsing experience.",
        ],
        visuals: [
          mkScreenshot({
            src: TSC_ASSETS.webPlpBefore,
            alt: "Tractor Supply product list page before redesign with heavier filtering and denser cards.",
            caption:
              "Filtering and product scanning competed too heavily for attention, making comparison feel denser and less direct.",
            label: "Before",
            badgeLabel: "BEFORE",
            treatment: "before",
          }),
          mkScreenshot({
            src: TSC_ASSETS.webPlpAfter,
            alt: "Tractor Supply product list page after redesign with lighter browsing and stronger hierarchy.",
            caption:
              "A lighter structure made discovery, comparison, and product hierarchy easier to follow.",
            label: "After",
            badgeLabel: "AFTER",
            treatment: "after",
          }),
        ],
      },
      {
        label: "PRODUCT DETAIL PAGE",
        title: "Restructuring the product page around purchase decisions.",
        paragraphs: [
          "The product detail page needed to help shoppers evaluate options and move toward purchase without unnecessary friction.",
          "The redesign reorganized the page around key decisions, creating a clearer path to purchase.",
        ],
        visuals: [
          mkScreenshot({
            src: TSC_ASSETS.webPdpBefore,
            alt: "Tractor Supply product detail page before redesign showing sparse grouping and weaker decision support.",
            caption:
              "Sparser grouping, weaker decision support, and less clarity around package and purchase options.",
            label: "Before",
            badgeLabel: "BEFORE",
            treatment: "before",
          }),
          mkScreenshot({
            src: TSC_ASSETS.webPdpAfter,
            alt: "Tractor Supply product detail page after redesign with clearer hierarchy and stronger buy flow.",
            caption:
              "Clearer hierarchy, stronger purchase flow, and better visibility into package and purchase options.",
            label: "After",
            badgeLabel: "AFTER",
            treatment: "after",
          }),
        ],
      },
      {
        label: "MOBILE SHOPPING EXPERIENCE",
        title: "Strengthening purchase clarity on mobile.",
        paragraphs: [
          "The mobile shopping experience needed to support quick product understanding and purchase decisions within a tighter viewport.",
          "The redesign surfaced key choices earlier, improved information grouping, and clarified the add-to-cart flow on mobile.",
        ],
        visuals: [
          mkScreenshot({
            src: TSC_ASSETS.mobilePdpBefore,
            alt: "Tractor Supply mobile product detail page before redesign with text-heavy flow.",
            caption:
              "Important decisions appeared later in the flow, weakening purchase momentum on mobile.",
            label: "Before",
            badgeLabel: "BEFORE",
            treatment: "before",
          }),
          mkScreenshot({
            src: TSC_ASSETS.mobilePdpAfter,
            alt: "Tractor Supply mobile product detail page after redesign with earlier decision support.",
            caption:
              "Earlier decision support and clearer structure created a stronger mobile purchase path.",
            label: "After",
            badgeLabel: "AFTER",
            treatment: "after",
          }),
        ],
      },
    ],
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Key moments where audit insight, redesign, and validation came together.",
      items: [
        {
          title: "UX Audit as Design Input",
          description:
            "Used Nielsen Norman Group UX audit findings to identify where browse-to-buy friction was most visible across product lists, product pages, and mobile experiences.",
        },
        {
          title: "Focused Redesign Response",
          description:
            "Translated those findings into targeted redesigns that improved hierarchy, comparison, purchase options, and decision flow across PLP, PDP, and mobile PDP.",
        },
        {
          title: "Validation Through Testing",
          description:
            "Tested revised concepts against the original pain points to assess whether the new patterns created clearer and more confident shopping decisions.",
        },
        {
          title: "Validation & Design Confidence",
          description:
            "Refined the work through validation feedback to better support user acceptance and create a stronger foundation for measuring design impact.",
        },
      ],
      numbered: true,
    },
    reflection: {
      eyebrow: "REFLECTION",
      title: "Designing for clarity, not just conversion.",
      editorialMeasure: true,
      wideBodyMeasure: true,
      paragraphs: [
        "This project reinforced that effective commerce design is not just about showcasing products.\nIt is about helping shoppers understand options, compare with confidence, and move toward purchase through clearer structure, stronger hierarchy, and more usable decision flows.",
        "The strongest outcomes came from treating PLP, PDP, and mobile shopping as one connected journey – using audit insight to focus the redesign, then validating whether the new patterns made purchase decisions clearer and easier to act on.",
        "The Adobe XD-to-Figma migration was a strategic contribution: it created reusable components and interaction patterns the team could apply beyond a single redesign.",
      ],
    },
  };
}

function withAuthoritativeIdentity(config: CaseStudyPageConfig, project: CaseStudy): CaseStudyPageConfig {
  return {
    ...config,
    heroTitle: project.title,
    heroMetaRow: config.heroMetaRow?.map((item) =>
      item.label === "ROLE" ? { ...item, value: project.role } : item,
    ),
    metaCards: config.metaCards?.map((item) =>
      item.label === "ROLE" ? { ...item, value: project.role } : item,
    ),
  };
}

export function getCaseStudyPageConfig(project: CaseStudy): CaseStudyPageConfig {
  if (project.slug === "jillamy") {
    return withAuthoritativeIdentity(getJillamyCaseStudyConfig(), project);
  }

  if (project.slug === "ulta-beauty") {
    return withAuthoritativeIdentity(getUltaCaseStudyConfig(), project);
  }

  if (project.slug === "aetna") {
    return withAuthoritativeIdentity(getAetnaCaseStudyConfig(), project);
  }

  if (project.slug === "tractor-supply-co") {
    return withAuthoritativeIdentity(getTractorSupplyCaseStudyConfig(), project);
  }

  if (project.slug === "american-airlines") {
    return withAuthoritativeIdentity(getAmericanAirlinesCaseStudyConfig(), project);
  }

  const context = project.context;
  const challenge = project.challenge;
  const approach = project.approach;
  const keyDecisions = project.keyDesignDecisions;
  const outcomes = project.outcomes;
  const reflection = project.reflection;

  const overviewParagraphs = context.paragraphs?.length
    ? context.paragraphs
    : [project.description];

  const challengeParagraphs = challenge.paragraphs?.length
    ? challenge.paragraphs
    : ["This project required balancing user needs with business and technical constraints."];

  const hasApproachParagraphs = Boolean(approach.paragraphs?.length);
  const hasApproachBullets = Boolean(approach.bullets?.length);

  const approachParagraphs = hasApproachParagraphs
    ? approach.paragraphs!
    : hasApproachBullets
      ? [approach.bullets![0]]
      : [project.description];

  const approachBullets = hasApproachParagraphs
    ? approach.bullets
    : hasApproachBullets
      ? approach.bullets!.slice(1)
      : undefined;

  const designItems = toDesignItems(keyDecisions.bullets, outcomes.paragraphs, project);

  return {
    heroSupportingLine: project.summary,
    metaCards: [
      { label: "ROLE", value: project.role },
      { label: "FOCUS", value: project.description },
      { label: "OUTCOME", value: project.outcome ?? project.summary },
    ],
    overview: {
      eyebrow: "OVERVIEW",
      title: project.summary,
      paragraphs: overviewParagraphs,
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Balancing complexity with clarity.",
      paragraphs: challengeParagraphs,
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Designing for continuity and clarity.",
      paragraphs: approachParagraphs,
      bullets: approachBullets,
    },
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Decisions that shaped the experience.",
      items: designItems.slice(0, 4),
      numbered: true,
    },
    outcomes: {
      eyebrow: "OUTCOMES",
      title: "How the work improved the experience.",
      paragraphs: outcomes.paragraphs && outcomes.paragraphs.length > 0
        ? outcomes.paragraphs
        : [project.outcome ?? project.summary],
    },
    reflection: {
      eyebrow: "REFLECTION",
      title: "Designing across the journey.",
      paragraphs: reflection.paragraphs && reflection.paragraphs.length > 0
        ? reflection.paragraphs
        : [
            "This work reinforced the importance of designing for the full journey, not isolated screens.",
          ],
    },
  };
}

function toDesignItems(
  bullets: string[] | undefined,
  outcomeParagraphs: string[] | undefined,
  project: CaseStudy,
): CardGridItem[] {
  if (bullets && bullets.length > 0) {
    return bullets.map((bullet) => ({
      title:
        bullet.length > 60 ? `${bullet.slice(0, 57).trim()}...` : bullet,
      description: bullet,
    }));
  }

  if (outcomeParagraphs && outcomeParagraphs.length > 0) {
    return outcomeParagraphs.slice(0, 4).map((paragraph, index) => ({
      title: `Outcome ${index + 1}`,
      description: paragraph,
    }));
  }

  return [
    {
      title: "Key outcome",
      description: project.outcome ?? project.summary,
    },
  ];
}
