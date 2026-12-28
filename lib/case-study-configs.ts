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
    heroHideRolePrefix: true,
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
      eyebrow: "IMPACT & REFLECTION",
      title: "Designing clarity through structure, not just interface.",
      editorialMeasure: true,
      paragraphs: [
        "At American Airlines, the most useful improvements came from how clearly information, actions, and next steps were organized across a high-stakes travel journey.",
        "That information-architecture foundation later informed UX strategy and senior product design work in healthcare, commerce, and enterprise operations. No unpublished conversion or revenue metrics are claimed.",
      ],
    },
    showInlineBackToTop: true,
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
  };
}

export function getAetnaCaseStudyConfig(): CaseStudyPageConfig {
  return {
    heroEyebrow: "CASE STUDY",
    heroTitle: "Aetna",
    heroSpecialization: "Healthcare UX Strategy · Medicare Enrollment · Accessibility",
    heroHideRolePrefix: true,
    heroSupportingLine:
      "Simplifying Medicare plan discovery, comparison, and enrollment through accessible digital experiences that help people make informed healthcare decisions.",
    heroMetaRow: [
      { label: "ROLE", value: "Senior UX Strategist" },
      { label: "PRODUCT", value: "Medicare Shop, Buy & Enroll" },
      { label: "PLATFORMS", value: "Desktop · Responsive Web · Mobile" },
      {
        label: "FOCUS",
        value: "Accessibility, Compliance & Enrollment",
      },
    ],
    overview: {
      eyebrow: "OVERVIEW",
      title: "Helping people make informed Medicare decisions.",
      editorialMeasure: true,
      paragraphs: [
        "Choosing a Medicare plan involves understanding coverage, costs, benefits, and personal healthcare needs. For many Medicare-eligible individuals, navigating these decisions online can feel overwhelming.",
        "As Senior UX Strategist at Aetna, I led UX strategy and experience design for the Medicare Shop, Buy & Enroll journey, spanning Medicare Advantage, Medicare Supplement, and prescription drug plans.",
        "The initiative brought together design, research, product management, engineering, content, legal, and compliance teams to balance customer needs, accessibility, enrollment objectives, and federal regulatory requirements.",
      ],
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Making complex healthcare information easier to understand.",
      editorialMeasure: true,
      paragraphs: [
        "Medicare shoppers must evaluate premiums, deductibles, provider networks, prescription drug coverage, and plan benefits while considering their individual healthcare and financial circumstances.",
        "Older adults and individuals with varying levels of digital literacy faced additional challenges navigating unfamiliar terminology, dense information, and multistep enrollment processes.",
        "The experience also needed to accommodate Centers for Medicare & Medicaid Services (CMS) requirements, mandatory disclosures, and accessibility standards while making information easier to understand and act upon.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Understanding how people choose a Medicare plan.",
      paragraphs: [
        "Usability testing and interviews with Medicare-eligible individuals, supported by Adobe Analytics and UserTesting insights, revealed challenges in understanding coverage, comparing plans, and navigating enrollment.",
        "Working alongside UX researchers, designers, and content strategists, I translated these findings into customer journeys, information architecture, and interactive prototypes using Sketch. I also contributed to the team's early transition to Figma.",
        "Collaboration with accessibility specialists, engineering, and compliance teams guided design decisions around readability, keyboard navigation, screen reader compatibility, and accessible form interactions.",
      ],
      image: {
        src: AETNA_ASSETS.entryAfter,
        alt: "Aetna Find plans menu showing Medicare pathways, including Explore Medicare and Shop Medicare plans.",
        caption:
          "The Find plans menu organizes Medicare entry points, including Explore Medicare and Shop Medicare plans.",
        label: "Medicare shopping entry",
        aspectClass: "aspect-[1024/495]",
        captionNowrap: false,
      },
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Three critical moments in the Medicare enrollment journey.",
    },
    evidenceChapters: [
      {
        label: "PLAN DISCOVERY & INFORMATION ARCHITECTURE",
        title: "Making relevant Medicare plans easier to find.",
        paragraphs: [
          "The shopping journey began with identifying plans available in a customer's location. ZIP code-based searches, provider lookup, pharmacy selection, and prescription drug searches helped customers narrow their options.",
          "I reorganized plan listings and detail pages around the information people needed most, including monthly premiums, deductibles, coverage, and out-of-pocket costs.",
          "Consistent information hierarchy and accessible navigation supported customers as they explored plans relevant to their healthcare needs.",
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
        title: "Helping people compare what matters most.",
        paragraphs: [
          "Plans that appear similar can differ significantly in coverage, provider networks, prescription benefits, and overall costs.",
          "Reusable plan cards and side-by-side comparison patterns allowed customers to evaluate selected plans without repeatedly navigating between individual detail pages.",
          "Consistent terminology, aligned information, and predictable interactions helped make important differences easier to identify while reducing the cognitive effort required to compare options.",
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
        label: "REVIEW & ENROLLMENT",
        title: "Building confidence before enrollment.",
        paragraphs: [
          "Choosing a Medicare plan is a consequential personal decision. Customers need to understand their selection, review important information, and confirm their details before proceeding.",
          "The redesigned review experience brought together selected plan information, enrollment requirements, mandatory disclosures, and next steps.",
          "Accessible form controls, clear instructions, and validation feedback supported customers through the enrollment process while accommodating regulatory requirements.",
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
      title: "Four decisions that shaped the Medicare experience.",
      numbered: true,
      items: [
        {
          title: "Information Architecture",
          description:
            "Organized complex healthcare information around the questions customers needed answered when evaluating coverage, costs, providers, and prescription benefits.",
        },
        {
          title: "Accessible Plan Comparison",
          description:
            "Established consistent comparison patterns that made differences between Medicare plans easier to identify and evaluate.",
        },
        {
          title: "Accessibility & Inclusive Design",
          description:
            "Applied WCAG 2.1 AA principles and Section 508 considerations to support older adults and people with visual, motor, and cognitive accessibility needs.",
        },
        {
          title: "Regulatory Compliance & Trust",
          description:
            "Integrated CMS requirements, mandatory disclosures, and approved healthcare terminology into the shopping and enrollment journey.",
        },
      ],
    },
    reflection: {
      eyebrow: "IMPACT & REFLECTION",
      title: "Designing for trust in a regulated industry.",
      editorialMeasure: true,
      paragraphs: [
        "The redesigned Medicare shopping and enrollment experiences were implemented and released to customers, connecting plan discovery, comparison, and enrollment through a more consistent digital journey.",
        "Working closely with accessibility, research, content, legal, compliance, and engineering teams reinforced the importance of addressing customer needs and regulatory requirements throughout product development.",
        "One of the most valuable lessons was understanding how design decisions can influence a person's confidence when making consequential healthcare choices. Accessibility, transparency, and comprehension became fundamental measures of design quality.",
      ],
    },
    showInlineBackToTop: true,
  };
}

function mkScreenshot(input: ScreenshotConfig): ScreenshotConfig {
  return input;
}

export function getTractorSupplyCaseStudyConfig(): CaseStudyPageConfig {
  return {
    heroEyebrow: "CASE STUDY",
    heroTitle: "Tractor Supply Company",
    heroSpecialization: "E-commerce Optimization · UX Strategy · Design Systems",
    heroHideRolePrefix: true,
    heroSupportingLine:
      "Translating UX research into e-commerce improvements while leading the migration from Adobe XD to Figma.",
    heroMetaRow: [
      { label: "ROLE", value: "User Experience Designer" },
      { label: "PRODUCT", value: "E-commerce" },
      { label: "PLATFORMS", value: "Desktop · Responsive Web · Mobile" },
      {
        label: "SCOPE",
        value: "UX Audit Remediation & Design System Migration",
      },
    ],
    overview: {
      eyebrow: "OVERVIEW",
      title: "Turning UX research into product improvements.",
      editorialMeasure: true,
      paragraphs: [
        "Tractor Supply Company engaged Baymard Institute, a UX research organization specializing in e-commerce usability, to conduct a comprehensive evaluation of its digital shopping experience across desktop and mobile.",
        "I joined the team as a User Experience Designer to translate these findings into a prioritized design roadmap, addressing product discovery, navigation, filtering, product evaluation, and purchasing decisions.",
        "Alongside the e-commerce redesign, I led the migration of the design system from Adobe XD to Figma, establishing reusable components and interaction patterns to support consistency across the platform.",
      ],
      inlineLink: {
        phrase: "Baymard Institute",
        href: "https://baymard.com/",
      },
    },
    challenge: {
      eyebrow: "CHALLENGE",
      title: "Making a complex product assortment easier to navigate.",
      editorialMeasure: true,
      paragraphs: [
        "Tractor Supply serves customers shopping across a diverse assortment of products, from agricultural equipment and outdoor tools to pet supplies and everyday essentials.",
        "Customers needed to narrow their choices, compare product specifications, evaluate purchasing options, and make informed decisions across different devices.",
        "The challenge was to translate extensive audit recommendations into practical design improvements while maintaining consistency across the shopping experience and modernizing the underlying design system.",
      ],
    },
    approach: {
      eyebrow: "APPROACH",
      title: "Translating audit findings into design priorities.",
      paragraphs: [
        "Baymard Institute's UX evaluation identified usability challenges across product discovery, filtering, product evaluation, and mobile shopping.",
        "I translated these findings into design priorities, focusing on how customers search for products, compare options, evaluate recommendations, and make purchasing decisions.",
        "Working closely with product and engineering teams, I developed responsive design solutions while establishing reusable components in Figma to support consistency across the shopping experience.",
      ],
      image: {
        src: TSC_ASSETS.auditWebPlp,
        alt: "Baymard Institute Product Lists & Filtering area summary for Tractor Supply.",
        caption:
          "Baymard Institute's evaluation of product listings and filtering informed redesign priorities across the shopping experience.",
        label: "Product Lists & Filtering",
        aspectClass: "aspect-[1024/498]",
        captionNowrap: false,
        captionFullWidth: true,
        treatment: "support",
      },
      lightboxVisuals: [
        mkScreenshot({
          src: TSC_ASSETS.auditWebPlp,
          alt: "Baymard Institute Product Lists & Filtering area summary for Tractor Supply.",
          caption:
            "Baymard Institute's evaluation of product listings and filtering informed redesign priorities across the shopping experience.",
          label: "Product Lists & Filtering",
          aspectClass: "aspect-[1024/498]",
          treatment: "support",
        }),
      ],
    },
    evidenceSection: {
      eyebrow: "DESIGN EVOLUTION",
      title: "Three redesigns informed by usability research.",
    },
    evidenceChapters: [
      {
        label: "PRODUCT LISTING PAGE (PLP)",
        title: "Making product discovery and comparison easier.",
        paragraphs: [
          "The product listing experience needed to support efficient browsing across a large assortment while helping customers narrow their options through relevant filters and product information.",
          "The redesign simplified visual hierarchy, refined filtering interactions, and reorganized product cards to make important attributes easier to scan and compare.",
          "These decisions addressed usability concerns identified during the audit and supported a more focused path from browsing to product evaluation.",
        ],
        visuals: [
          mkScreenshot({
            src: TSC_ASSETS.webPlpBefore,
            alt: "Tractor Supply product list page before redesign with heavier filtering and denser cards.",
            caption:
              "Dense product cards and competing filtering controls made comparison more demanding.",
            label: "Before",
            badgeLabel: "BEFORE",
            treatment: "before",
          }),
          mkScreenshot({
            src: TSC_ASSETS.webPlpAfter,
            alt: "Tractor Supply product list page after redesign with lighter browsing and stronger hierarchy.",
            caption:
              "Refined filtering and a clearer product hierarchy support browsing and comparison.",
            label: "After",
            badgeLabel: "AFTER",
            treatment: "after",
          }),
        ],
      },
      {
        label: "PRODUCT DETAIL PAGE (PDP)",
        title: "Organizing product information around purchase decisions.",
        paragraphs: [
          "Customers evaluating a product need to understand its specifications, pricing, availability, and purchasing options before committing to a purchase.",
          "I reorganized the product detail experience around these decisions, strengthening information hierarchy and establishing clearer relationships between product details, available options, product recommendations, and primary purchasing actions.",
          "The resulting layout gives customers a more structured way to evaluate products and determine their next step.",
        ],
        visuals: [
          mkScreenshot({
            src: TSC_ASSETS.webPdpBefore,
            alt: "Tractor Supply product detail page before redesign showing sparse grouping and weaker decision support.",
            caption:
              "Product information and purchasing actions lacked a clear visual relationship.",
            label: "Before",
            badgeLabel: "BEFORE",
            treatment: "before",
          }),
          mkScreenshot({
            src: TSC_ASSETS.webPdpAfter,
            alt: "Tractor Supply product detail page after redesign with clearer hierarchy and stronger buy flow.",
            caption:
              "Improved information hierarchy brings product evaluation and purchasing decisions together.",
            label: "After",
            badgeLabel: "AFTER",
            treatment: "after",
          }),
        ],
      },
      {
        label: "MOBILE SHOPPING EXPERIENCE",
        title: "Bringing essential purchase information forward.",
        paragraphs: [
          "On smaller screens, customers need to evaluate products and identify purchasing options without navigating excessive content or losing their place.",
          "The mobile redesign prioritized essential product information, simplified content grouping, and positioned key purchasing actions earlier in the experience.",
          "This approach maintained consistency with the desktop experience while accommodating the constraints of mobile shopping.",
        ],
        visuals: [
          mkScreenshot({
            src: TSC_ASSETS.mobilePdpBefore,
            alt: "Tractor Supply mobile product detail page before redesign with text-heavy flow.",
            caption:
              "Essential purchasing information appeared later in a lengthy mobile experience.",
            label: "Before",
            badgeLabel: "BEFORE",
            treatment: "before",
          }),
          mkScreenshot({
            src: TSC_ASSETS.mobilePdpAfter,
            alt: "Tractor Supply mobile product detail page after redesign with earlier decision support.",
            caption:
              "Prioritized product information and clearer purchasing actions support mobile decision-making.",
            label: "After",
            badgeLabel: "AFTER",
            treatment: "after",
          }),
        ],
      },
    ],
    designAreas: {
      eyebrow: "KEY DESIGN DECISIONS",
      title: "Four decisions that shaped the redesign.",
      numbered: true,
      items: [
        {
          title: "Research-Led Prioritization",
          description:
            "Translating Baymard Institute findings into a focused design roadmap addressing product discovery, evaluation, and purchasing friction.",
        },
        {
          title: "Product Information Hierarchy",
          description:
            "Organizing product attributes, specifications, and purchasing options around the decisions customers need to make.",
        },
        {
          title: "Responsive Shopping Experiences",
          description:
            "Adapting navigation, content hierarchy, and purchasing interactions to accommodate desktop and mobile shopping behaviors.",
        },
        {
          title: "Design System Migration",
          description:
            "Leading the transition from Adobe XD to Figma and establishing reusable components and interaction patterns to support consistent product development.",
        },
      ],
    },
    reflection: {
      eyebrow: "IMPACT & REFLECTION",
      title: "From individual redesigns to a scalable design system.",
      editorialMeasure: true,
      paragraphs: [
        "The project translated Baymard Institute's independent UX audit into focused improvements across product listing, product detail, filtering, and mobile shopping experiences.",
        "Leading the migration from Adobe XD to Figma also created an opportunity to address consistency beyond individual screens. Reusable components and shared interaction patterns established a foundation for future design and engineering collaboration.",
        "One of the most valuable lessons was learning how to balance established usability research with the realities of an existing product. Effective recommendations need to account for customer behavior, business priorities, technical constraints, and the design system supporting the experience.",
      ],
    },
    showInlineBackToTop: true,
    nextCaseStudySummary:
      "Simplifying Medicare plan discovery, comparison, and enrollment through accessible healthcare experiences.",
  };
}

function withAuthoritativeIdentity(config: CaseStudyPageConfig, project: CaseStudy): CaseStudyPageConfig {
  return {
    ...config,
    heroTitle: config.heroTitle ?? project.title,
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
