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
      label: "USER MANAGEMENT & ACCESS",
      title: "Giving each user the right level of access.",
      paragraphs: [
        "Warehouse associates, supervisors, and administrators require different tools and levels of authority.",
        "The role-based access model connects employee identity, operational responsibilities, and permissions. Administrators manage accounts and authorization, while individual users access the functionality relevant to their work.",
        "This creates a shared product experience while supporting operational accountability.",
      ],
      visuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.addUser,
          alt: "JIM Operations Add User screen with role, employment type, and generated User ID and PIN fields.",
          caption:
            "Employee identity and role assignment establish access to operational functionality.",
          label: "Add User",
          treatment: "support",
          aspectClass: "aspect-[4/3]",
        }),
      ],
    },
    {
      label: "INVENTORY & RECEIVING",
      title: "Making inventory easier to verify and manage.",
      paragraphs: [
        "An inventory count is only meaningful when the product, location, and quantity can be verified together.",
        "The inventory experience brings SKU information, bin locations, quantities, notes, and activity history into a single view. Associates can review relevant information as they verify stock and investigate discrepancies.",
        "The design prioritizes informed decisions at the point of action.",
      ],
      visuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.inventory,
          alt: "JIM Operations Inventory Count screen showing SKU details, bin location, quantity, notes, and activity history.",
          caption:
            "Product information, location, and inventory history support more informed verification.",
          label: "Inventory Count",
          treatment: "support",
          aspectClass: "aspect-[4/3]",
        }),
      ],
    },
    {
      label: "PICKING & SHIPPING",
      title: "Making the next step clear.",
      paragraphs: [
        "Fulfillment requires activities to happen in the correct sequence. The interface communicates what has been completed, what requires attention, and what becomes available next.",
        "For shipment reporting, I designed a sequential interaction model that keeps completed steps visible and restricts future actions until their prerequisites are satisfied.",
        "This makes operational dependencies explicit while giving users a clear understanding of their progress.",
      ],
      visuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.shipment,
          alt: "JIM Operations Create Shipment Report screen with sequential pallet steps, locked future states, and generated pallet ID.",
          caption:
            "Sequential shipment states communicate progress and prevent premature actions.",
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
    heroHideRolePrefix: true,
    heroSupportingLine:
      "Connecting inventory, fulfillment, and workforce operations through a unified warehouse management platform.",
    heroMetaRow: [
      { label: "ROLE", value: "Senior Product Designer" },
      { label: "PRODUCT", value: "Jillamy Inventory Management (JIM)" },
      { label: "PLATFORMS", value: "Desktop & Mobile" },
      {
        label: "DEPLOYMENT",
        value: "Company-wide · 4 Warehouses",
      },
    ],
    overview: {
      eyebrow: "OVERVIEW",
      title: "Designing for the people behind warehouse operations.",
      editorialMeasure: true,
      paragraphs: [
        "Jillamy Inventory Management (JIM) is an enterprise platform connecting inventory, receiving, picking, packing, shipping, and workforce operations.",
        "As Senior Product Designer, I led the end-to-end design of JIM across desktop and mobile, working directly with warehouse operations, site management, regional leadership, and engineering.",
        "The objective was to simplify everyday warehouse activities while providing management with greater operational visibility and workforce accountability.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Keeping inventory, people, and tasks in sync.",
      editorialMeasure: true,
      paragraphs: [
        "Warehouse operations depend on interconnected decisions. An inaccurate inventory count can disrupt picking, an incomplete assignment can delay fulfillment, and limited visibility can make it difficult to identify where a problem occurred.",
        "Across four facilities, the platform needed to accommodate different operational responsibilities while maintaining consistent processes, inventory visibility, and workforce accountability.",
        "The challenge was to simplify everyday tasks without losing the operational controls required to manage a complex warehouse environment.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Understanding the work on the warehouse floor.",
      paragraphs: [
        "Discovery began on the warehouse floor, observing associates, pickers, packers, and supervisors as they performed their daily activities. Seeing how inventory moved between teams provided valuable context for understanding task dependencies and operational priorities.",
        "Conversations with the Site Manager and the Regional Manager at corporate headquarters helped connect frontline needs with broader business requirements across the four facilities.",
        "Using Figma and UX Pilot, I translated these insights into user flows, information architecture, and interactive prototypes. Close collaboration with engineering continued through implementation, usability testing, and iterative refinement.",
      ],
      image: {
        src: JILLAMY_ASSETS.overview,
        alt: "JIM Operations Manager Hub showing inventory KPIs, workflow cards for inventory, receiving, picking, shipping, returns, and activity review.",
        caption:
          "The Operations Manager Hub centralizes inventory information, operational workflows, and workforce activity.",
        label: "Operations Manager Hub",
        aspectClass: "aspect-[1024/735]",
        captionNowrap: false,
      },
      lightboxVisuals: [
        mkScreenshot({
          src: JILLAMY_ASSETS.overview,
          alt: "JIM Operations Manager Hub showing inventory KPIs, workflow cards for inventory, receiving, picking, shipping, returns, and activity review.",
          caption:
            "The Operations Manager Hub centralizes inventory information, operational workflows, and workforce activity.",
          label: "Operations Manager Hub",
          aspectClass: "aspect-[1024/735]",
          treatment: "support",
        }),
      ],
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Three workflows at the heart of warehouse operations.",
    },
    evidenceChapters,
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Four decisions that shaped the product.",
      numbered: true,
      items: [
        {
          title: "Role-Based Access",
          description:
            "A shared product experience with permissions and interface visibility tailored to individual operational responsibilities.",
        },
        {
          title: "Context Before Action",
          description:
            "Relevant inventory information, locations, quantities, and status presented before users complete a task.",
        },
        {
          title: "Explicit Workflow States",
          description:
            "Clear distinctions between completed, active, and unavailable actions throughout sequential warehouse activities.",
        },
        {
          title: "Accountability by Design",
          description:
            "Employee identity, task ownership, and activity history integrated into everyday operations to support traceability.",
        },
      ],
    },
    reflection: {
      eyebrow: "IMPACT & REFLECTION",
      title: "From warehouse observations to company-wide adoption.",
      editorialMeasure: true,
      paragraphs: [
        "What began with observing daily warehouse operations evolved into a fully developed enterprise platform, deployed and actively used across all four Jillamy warehouses.",
        "One of the most valuable lessons was understanding when to introduce structure and when to allow flexibility. An inventory discrepancy requires room for investigation, while shipment processing depends on a reliable sequence of actions.",
        "Designing JIM reinforced a principle that continues to shape my work today. The best enterprise products are grounded in a deep understanding of the people, processes, and environments they serve.",
      ],
    },
    showInlineBackToTop: true,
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
      label: "HOMEPAGE & DIGITAL MERCHANDISING",
      title: "Turning promotional content into shopping opportunities.",
      paragraphs: [
        "The homepage needed to accommodate seasonal campaigns, product launches, promotional offers, and brand storytelling while providing clear pathways into the product assortment.",
        "The redesigned merchandising hierarchy balanced campaign visibility with category discovery, featured products, and shopping entry points, helping customers move from inspiration to product exploration.",
      ],
      visuals: [
        mkScreenshot({
          src: ULTA_ASSETS.homepageBefore,
          alt: "Ulta Beauty homepage before redesign showing a dense promotional layout with multiple competing merchandising areas.",
          caption:
            "Competing promotional messages and limited hierarchy between shopping entry points.",
          label: "Before – Competing promotional signals",
          badgeLabel: "BEFORE",
          treatment: "before",
        }),
        mkScreenshot({
          src: ULTA_ASSETS.homepageAfter,
          alt: "Ulta Beauty homepage after redesign showing clearer merchandising hierarchy and more structured promotional organization.",
          caption:
            "A more structured balance between digital merchandising, brand storytelling, and product discovery.",
          label: "After – Clearer merchandising hierarchy",
          badgeLabel: "AFTER",
          treatment: "after",
        }),
      ],
    },
    {
      label: "NAVIGATION & PRODUCT DISCOVERY",
      title: "Connecting product discovery with purchase intent.",
      paragraphs: [
        "Customers navigate beauty products through different entry points, including search, categories, brands, and personalized recommendations.",
        "I redesigned navigation and category pathways alongside PLP and PDP experiences, focusing on how customers narrow their choices, compare products, and find the information needed to make purchasing decisions.",
        "Search, filtering, sorting, and product information hierarchy were central to supporting these different shopping behaviors.",
      ],
      visuals: [
        mkScreenshot({
          src: ULTA_ASSETS.navigationBefore,
          alt: "Ulta Beauty shop navigation before redesign showing a dense browse structure with many competing navigation options.",
          caption: "Dense navigation with multiple competing product discovery options.",
          label: "Before – Dense browse structure",
          badgeLabel: "BEFORE",
          treatment: "before",
        }),
        mkScreenshot({
          src: ULTA_ASSETS.navigationAfter,
          alt: "Ulta Beauty shop navigation after redesign showing cleaner category pathways and clearer browse entry points.",
          caption:
            "Clearer category relationships and more direct pathways into the product assortment.",
          label: "After – Cleaner category access",
          badgeLabel: "AFTER",
          treatment: "after",
        }),
      ],
    },
    {
      label: "PERSONALIZATION, ACCOUNT & LOYALTY",
      title: "Making loyalty part of the shopping journey.",
      paragraphs: [
        "Account access connects customers to personalized recommendations, loyalty benefits, purchasing activity, and relevant shopping experiences.",
        "The redesigned sign-in experience established a clearer hierarchy between authentication, account creation, and membership benefits.",
        "The broader design approach connected personalization and product recommendations with relevant shopping moments, supporting customer engagement and retention throughout the browse-to-buy journey.",
      ],
      visuals: [
        mkScreenshot({
          src: ULTA_ASSETS.loginBefore,
          alt: "Ulta Beauty sign-in modal before redesign showing multiple competing account actions and benefit messages.",
          caption:
            "A crowded sign-in experience with competing account actions and benefit messages.",
          label: "Before – Split attention across account actions",
          badgeLabel: "BEFORE",
          treatment: "before",
        }),
        mkScreenshot({
          src: ULTA_ASSETS.loginAfter,
          alt: "Ulta Beauty sign-in experience after redesign showing a more focused and trustworthy account access flow.",
          caption:
            "A focused account experience with clearer actions and access to loyalty benefits.",
          label: "After – More focused account access",
          badgeLabel: "AFTER",
          treatment: "after",
        }),
      ],
    },
  ];

  return {
    heroEyebrow: "CASE STUDY",
    heroTitle: "Ulta Beauty",
    heroHideRolePrefix: true,
    heroSupportingLine:
      "Redesigning the browse-to-buy journey to help customers discover, evaluate, and purchase products through a more intuitive and personalized shopping experience.",
    heroMetaRow: [
      { label: "ROLE", value: "Senior Product Designer" },
      { label: "PRODUCT", value: "E-commerce" },
      { label: "PLATFORMS", value: "Desktop · Responsive Web · Mobile" },
      {
        label: "SCOPE",
        value: "Browse-to-Buy Journey Redesign",
      },
    ],
    overview: {
      eyebrow: "OVERVIEW",
      title: "Redesigning the browse-to-buy experience.",
      editorialMeasure: true,
      paragraphs: [
        "Ulta Beauty's digital commerce experience connects product discovery, personalized recommendations, merchandising, loyalty, and purchasing across multiple customer touchpoints.",
        "As Senior Product Designer, I led design initiatives spanning the browse-to-buy journey across desktop, responsive web, and mobile. My work covered navigation, search, Product Listing Pages (PLP), Product Detail Pages (PDP), personalization, shopping cart, and checkout.",
        "The redesign brought together multidisciplinary design, product, engineering, analytics, and merchandising teams to improve the customer experience while supporting commercial objectives.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Balancing merchandising complexity with customer clarity.",
      editorialMeasure: true,
      paragraphs: [
        "Beauty shopping is highly personal. Some customers arrive with a specific product in mind, while others explore brands, compare ingredients, discover new products, or seek recommendations tailored to their preferences.",
        "Supporting these different shopping behaviors while accommodating seasonal campaigns, promotions, product assortment, and loyalty benefits created a complex digital environment.",
        "The challenge was to reduce friction throughout product discovery, evaluation, and checkout while maintaining opportunities for personalization, conversion, and customer retention.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Understanding how customers shop.",
      paragraphs: [
        "Customer research, FullStory behavioral analytics, usability testing, and A/B testing insights informed design decisions across product discovery, evaluation, and checkout.",
        "Working alongside product designers, UX researchers, and content designers, I translated these insights into user flows, interactive prototypes, and high-fidelity designs in Figma. Design critiques with peers and design leadership helped refine solutions and maintain consistency across experiences.",
        "Collaboration with product management, engineering, analytics, and merchandising teams continued through implementation and release, aligning customer needs with commercial priorities and delivery milestones.",
      ],
      image: {
        src: ULTA_ASSETS.shopPageAfter,
        alt: "Ulta Beauty category page showing more direct subcategory entry and clearer discovery pathways.",
        caption:
          "Category navigation supports different shopping intentions through clearer pathways into products, brands, and collections.",
        label: "Category discovery",
        aspectClass: "aspect-[1024/498]",
        captionNowrap: false,
      },
      lightboxVisuals: [
        mkScreenshot({
          src: ULTA_ASSETS.shopPageAfter,
          alt: "Ulta Beauty category page showing more direct subcategory entry and clearer discovery pathways.",
          caption:
            "Category navigation supports different shopping intentions through clearer pathways into products, brands, and collections.",
          label: "Category discovery",
          aspectClass: "aspect-[1024/498]",
          treatment: "support",
        }),
      ],
    },
    evidenceChapters,
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Three key moments in the browse-to-buy journey.",
    },
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Four decisions that shaped the shopping experience.",
      numbered: true,
      items: [
        {
          title: "Digital Merchandising",
          description:
            "Balancing campaigns, promotional content, and brand storytelling with clear shopping pathways.",
        },
        {
          title: "Product Discovery & Evaluation",
          description:
            "Connecting search, navigation, filtering, PLP, and PDP experiences to support informed purchasing decisions.",
        },
        {
          title: "Personalization & Loyalty",
          description:
            "Integrating product recommendations, customer accounts, and loyalty benefits into relevant shopping moments.",
        },
        {
          title: "Conversion & Checkout",
          description:
            "Addressing friction across shopping cart and checkout experiences while maintaining continuity throughout the purchase journey.",
        },
      ],
    },
    reflection: {
      eyebrow: "IMPACT & REFLECTION",
      title: "Balancing customer needs with commercial goals.",
      editorialMeasure: true,
      paragraphs: [
        "The redesigned experiences were implemented and released as part of Ulta Beauty's digital commerce platform, connecting product discovery, personalization, account access, and purchasing workflows.",
        "One of the most valuable lessons was understanding how individual design decisions influence the broader shopping journey. A promotional placement can encourage discovery, a well-structured product page can build confidence, and a streamlined checkout can remove barriers to purchase.",
        "Working within a multidisciplinary design organization strengthened my ability to balance customer insights, merchandising priorities, design consistency, and technical feasibility throughout product delivery.",
      ],
    },
    showInlineBackToTop: true,
    nextCaseStudySummary:
      "Simplifying Medicare plan discovery, comparison, and enrollment through accessible healthcare experiences.",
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
