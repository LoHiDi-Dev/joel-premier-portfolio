import { expect, test } from "@playwright/test";

const pages = ["/", "/about", "/work", "/resume", "/contact"];
const studies = [
  "/work/jillamy",
  "/work/ulta-beauty",
  "/work/tractor-supply-co",
  "/work/aetna",
  "/work/american-airlines",
];

test("homepage presents the original hero and résumé path", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#hero");
  await expect(hero.getByText("Senior Product Designer · Dallas, TX")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Designing complex products people can actually use" })).toBeVisible();
  await expect(
    hero.getByText(
      "I create intuitive digital experiences that connect business goals with human needs.",
    ),
  ).toBeVisible();
  await expect(hero.getByRole("link", { name: "Explore My Work" })).toHaveAttribute("href", "/work");
  await expect(hero.getByRole("link", { name: "View Résumé" })).toHaveAttribute("href", "/resume");
  await expect(hero.getByRole("link", { name: "Get in Touch" })).toHaveCount(0);
  await expect(hero.getByRole("link", { name: "Download Résumé" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Featured Work" })).toBeVisible();
  await expect(
    page.getByText(
      "A selection of work exploring how product strategy, thoughtful design, and technology come together to solve complex challenges.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Jillamy" }).first()).toBeVisible();
  await expect(
    page.getByText("Enterprise SaaS · Warehouse Management · Mobile Product Design").first(),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Streamlining warehouse operations through connected workflows, real-time inventory management, and workforce accountability.",
    ),
  ).toBeVisible();
  await expect(page.getByText("Role · Senior Product Designer")).toHaveCount(0);
  await expect(
    page.getByText(
      "A connected operational system spanning users, inventory, receiving, picking, shipping, returns, and activity history.",
    ),
  ).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Ulta Beauty" }).first()).toBeVisible();
  await expect(
    page.getByText("E-commerce Strategy · Digital Commerce · Personalization & Loyalty").first(),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Enhancing the shopping experience through product discovery, personalization, and streamlined purchasing journeys.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Improved continuity across key shopping flows, helping customers move with less friction and more confidence.",
    ),
  ).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "More Selected Work" })).toBeVisible();
  await expect(
    page.getByText(
      "A broader look at my work across healthcare, retail, and travel, addressing distinct user needs and business challenges.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Aetna" })).toBeVisible();
  await expect(page.getByText("Healthcare · Accessibility")).toHaveCount(0);
  await expect(page.getByText("Senior UX Strategist")).toBeVisible();
  await expect(page.getByText("Simplifying Medicare plan comparison and enrollment.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tractor Supply" })).toBeVisible();
  await expect(page.getByText("E-commerce · Design Systems")).toHaveCount(0);
  await expect(page.getByText("User Experience Designer")).toBeVisible();
  await expect(
    page.getByText("Improving product discovery and scaling digital commerce experiences."),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "American Airlines" })).toBeVisible();
  await expect(page.getByText("Information Architecture · Travel")).toHaveCount(0);
  await expect(page.getByText("Senior Information Architect")).toBeVisible();
  await expect(
    page.getByText("Simplifying booking, fare selection and travel management."),
  ).toBeVisible();
  await expect(page.getByText("Role · Senior UX Strategist")).toHaveCount(0);
  await expect(page.getByText("JIM Operations")).toHaveCount(0);
  await expect(page.getByText("Medicare Plan Comparison & Enrollment")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "View All Work" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Designing for Clarity" })).toBeVisible();
  await expect(
    page.getByText(
      "Combining product strategy, systems thinking, and technical fluency to simplify complex digital experiences.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "End-to-End Product Design" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Technical Fluency" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cross-Functional Leadership" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Professional Experience" })).toHaveCount(0);
  await expect(page.getByText("Core areas of expertise")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Strategy, commerce, enterprise systems, and technical fluency." }),
  ).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Let's design better digital experiences" })).toBeVisible();
  await expect(
    page.getByText(
      "Open to product design, UX strategy, and design leadership opportunities that turn complex challenges into better products.",
    ),
  ).toBeVisible();
  await expect(page.locator("#about").getByRole("link", { name: "Get in Touch" })).toHaveAttribute("href", "/contact");
  await expect(page.locator("#about").getByRole("link", { name: "Download Résumé" })).toHaveAttribute(
    "href",
    "/Joel_Premier_Senior_Product_Designer.pdf",
  );
  await expect(page.locator("#about")).toHaveCount(1);
  await expect(page.getByText("Selected work presented for portfolio purposes.")).toBeVisible();
  await expect(page.getByText("Designed & developed with ❤️ in Dallas, Texas 🇺🇸.")).toBeVisible();
});

for (const path of [...pages, ...studies]) {
  test(`loads ${path}`, async ({ page }) => {
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
  });
}

const PROJECT_IDENTITY = [
  {
    slug: "/work/jillamy",
    company: "Jillamy",
    specialization: "Enterprise SaaS · Warehouse Management · Mobile Product Design",
    role: "Senior Product Designer",
  },
  {
    slug: "/work/ulta-beauty",
    company: "Ulta Beauty",
    specialization: "E-commerce Strategy · Digital Commerce · Personalization & Loyalty",
    role: "Senior Product Designer",
  },
  {
    slug: "/work/tractor-supply-co",
    company: "Tractor Supply Company",
    specialization: "E-commerce Optimization · UX Strategy · Design Systems",
    role: "User Experience Designer",
  },
  {
    slug: "/work/aetna",
    company: "Aetna",
    specialization: "Healthcare UX Strategy · Medicare Enrollment · Accessibility",
    role: "Senior UX Strategist",
  },
  {
    slug: "/work/american-airlines",
    company: "American Airlines",
    specialization: "Information Architecture · Digital Product Design · Transactional Experiences",
    role: "Senior Information Architect",
  },
] as const;

test("about page tells the professional story without reproducing the résumé", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "About", exact: true })).toBeVisible();
  await expect(
    page.getByText(
      "I’m Joel Premier, a Senior Product Designer based in Dallas, Texas. I bring together design, strategy, and technology to create digital products that work better for people and businesses.",
    ),
  ).toBeVisible();
  await expect(page.getByText(/12\+ years/i)).toHaveCount(0);
  await expect(page.getByText("MY JOURNEY")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A journey shaped by curiosity, complexity, and design." }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "My career began with information architecture and a curiosity about how people navigate complex digital experiences.",
    ),
  ).toBeVisible();
  await expect(page.getByText("American Airlines.").first()).toBeVisible();
  await expect(page.getByText("Aetna.").first()).toBeVisible();
  await expect(page.getByText("Tractor Supply.").first()).toBeVisible();
  await expect(page.getByText("Ulta Beauty.").first()).toBeVisible();
  await expect(page.getByText("Jillamy.").first()).toBeVisible();
  await expect(
    page.getByText(
      "Today, I approach product design with a combination of strategic thinking, systems thinking, visual craft, and technical fluency.",
    ),
  ).toBeVisible();
  await expect(page.getByText("Those tools extend professional judgment")).toHaveCount(0);
  await expect(page.getByText("EXPERIENCE", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Nov 2025 – Dec 2026")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "How I Work" })).toBeVisible();
  await expect(
    page.getByText(
      "Guided by curiosity, informed by research, and grounded in the needs of people and businesses.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Understand Before Designing" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Clarity Over Complexity" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Systems Before Screens" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Design Through Collaboration" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Validate and Iterate" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Design for Real People" })).toBeVisible();
  await expect(page.getByText("The principles that guide my approach to product design.")).toHaveCount(0);
  await expect(page.getByText("Clarity over noise")).toHaveCount(0);
  await expect(page.getByText("The work behind the thinking")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Let's create something meaningful together" })).toBeVisible();
  await expect(
    page.getByText(
      "I'm open to opportunities and collaborations that bring together people, strategy, design, and technology.",
    ),
  ).toBeVisible();
  await expect(page.locator("#about").getByRole("link", { name: "Get in Touch" })).toHaveAttribute(
    "href",
    "/contact",
  );
  await expect(page.locator("#about").getByRole("link", { name: "Download Résumé" })).toHaveAttribute(
    "href",
    "/Joel_Premier_Senior_Product_Designer.pdf",
  );
  await expect(page.locator("#about")).toHaveCount(1);
});

test("work page uses the approved company names and specializations", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("heading", { name: "Work", exact: true })).toBeVisible();
  await expect(
    page.getByText(
      "Selected product design work across enterprise SaaS, e-commerce, healthcare, and travel.",
    ),
  ).toBeVisible();
  await expect(page.getByText("Selected Case Studies")).toHaveCount(0);
  await expect(page.getByText("Role ·")).toHaveCount(0);
  await expect(page.getByText("Senior Product Designer (Contract)")).toHaveCount(0);

  const workProjects = [
    {
      company: "Jillamy",
      specialization: "Enterprise SaaS · Warehouse Management · Mobile Product Design",
      role: "Senior Product Designer",
      description:
        "Streamlining warehouse operations through connected workflows, real-time inventory management, and workforce accountability.",
      href: "/work/jillamy",
    },
    {
      company: "Ulta Beauty",
      specialization: "E-commerce Strategy · Digital Commerce · Personalization & Loyalty",
      role: "Senior Product Designer",
      description:
        "Enhancing the shopping experience through product discovery, personalization, and streamlined purchasing journeys.",
      href: "/work/ulta-beauty",
    },
    {
      company: "Tractor Supply",
      specialization: "E-commerce Optimization · Product Discovery · Design Systems",
      role: "User Experience Designer",
      description:
        "Improving product discovery and scaling digital commerce experiences through UX research and reusable design systems.",
      href: "/work/tractor-supply-co",
    },
    {
      company: "Aetna",
      specialization: "Healthcare Product Design · Accessibility · Consumer Decision-Making",
      role: "Senior UX Strategist",
      description:
        "Simplifying Medicare plan comparison and enrollment through accessible, consumer-centered digital experiences.",
      href: "/work/aetna",
    },
    {
      company: "American Airlines",
      specialization: "Information Architecture · Digital Product Design · Transactional Experiences",
      role: "Senior Information Architect",
      description:
        "Simplifying booking, fare selection, and travel management through intuitive information architecture and transactional experiences.",
      href: "/work/american-airlines",
    },
  ] as const;

  for (const project of workProjects) {
    await expect(page.getByRole("heading", { name: project.company, exact: true }).first()).toBeVisible();
    await expect(page.getByText(project.specialization).first()).toBeVisible();
    await expect(page.getByText(project.role).first()).toBeVisible();
    await expect(page.getByText(project.description)).toBeVisible();
  }
  const caseStudyLinks = page.getByRole("link", { name: "View Case Study" });
  await expect(caseStudyLinks).toHaveCount(5);
  for (const [index, project] of workProjects.entries()) {
    await expect(caseStudyLinks.nth(index)).toHaveAttribute("href", project.href);
  }
  await expect(page.getByText("Medicare Plan Comparison & Enrollment")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Let's turn complex challenges into better products" })).toBeVisible();
  await expect(
    page.getByText(
      "Bring strategic thinking, thoughtful design, and technical expertise to your next product initiative.",
    ),
  ).toBeVisible();
  await expect(page.locator("#about").getByRole("link", { name: "Get in Touch" })).toHaveAttribute("href", "/contact");
  await expect(page.locator("#about").getByRole("link", { name: "Download Résumé" })).toHaveAttribute(
    "href",
    "/Joel_Premier_Senior_Product_Designer.pdf",
  );
  await expect(page.locator("#about")).toHaveCount(1);
});

for (const project of PROJECT_IDENTITY) {
  test(`case study endcap for ${project.company} omits Download Résumé and Get in Touch`, async ({ page }) => {
    await page.goto(project.slug);
    await expect(page.getByRole("link", { name: "View Next Case Study" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Download Résumé" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Get in Touch" })).toHaveCount(0);
  });
}

for (const project of PROJECT_IDENTITY) {
  test(`case study header for ${project.company} uses specialization rather than a product name`, async ({ page }) => {
    await page.goto(project.slug);
    await expect(page.getByRole("heading", { name: project.company, exact: true })).toBeVisible();
    await expect(page.getByText(project.specialization).first()).toBeVisible();
    await expect(page.getByText(project.role).first()).toBeVisible();
    await expect(page.getByText("Medicare Plan Comparison & Enrollment")).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://joel-premier-portfolio.vercel.app${project.slug}`,
    );
  });
}

test("contact page presents positioning, availability, and conversion actions", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { name: "Let's Connect" })).toBeVisible();
  await expect(
    page.getByText(
      "I'm open to product design, UX strategy, and design leadership opportunities where strategic thinking, design expertise, and technical fluency can help shape better digital products.",
    ),
  ).toBeVisible();
  await expect(page.getByText("GET IN TOUCH", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Call +1 (214) 243-4649" })).toHaveAttribute(
    "href",
    "tel:+12142434649",
  );
  await expect(page.getByRole("link", { name: "Email jojo.s.1er@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:jojo.s.1er@gmail.com",
  );
  await expect(page.getByText("Dallas, Texas, United States")).toBeVisible();
  await expect(page.getByText("Remote · Hybrid")).toBeVisible();
  await expect(page.getByText("Full-time · Contract · International Consulting")).toBeVisible();
  await expect(page.getByText("PORTFOLIO", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Open portfolio" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Where I Can Make an Impact" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Product Design & Design Leadership" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "UX Strategy & Product Strategy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Enterprise SaaS & Digital Platforms" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Digital Commerce & Customer Experience" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Design Systems & Accessibility" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Digital Innovation & Transformation" }),
  ).toBeVisible();
  await expect(page.getByText("BEST FIT", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Let's build something meaningful." })).toHaveCount(0);
  await expect(page.locator("main section").last()).toHaveAttribute("id", "about");
  await expect(page.getByRole("link", { name: "Explore my work", exact: true })).toHaveAttribute(
    "href",
    "/work",
  );
  await expect(page.getByRole("heading", { name: "Let's start a conversation" })).toBeVisible();
  await expect(
    page.getByText(
      "Whether you're hiring, building a new product, or exploring a consulting engagement, I'd love to hear from you.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Call +1 (214) 243-4649" })).not.toHaveAttribute(
    "target",
    "_blank",
  );
  await expect(page.getByRole("link", { name: "Email jojo.s.1er@gmail.com" })).not.toHaveAttribute(
    "target",
    "_blank",
  );
  await expect(page.locator("#about").getByRole("link", { name: "Email Me" })).toHaveAttribute(
    "href",
    "mailto:jojo.s.1er@gmail.com",
  );
  await expect(page.getByRole("link", { name: "Email Me" })).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Email Me" })).not.toHaveAttribute("target", "_blank");
  await expect(page.locator("#about").getByRole("link", { name: "Download Résumé" })).toHaveAttribute(
    "href",
    "/Joel_Premier_Senior_Product_Designer.pdf",
  );
  await expect(page.getByRole("link", { name: "Download Résumé" })).toHaveCount(1);
  await expect(page.locator("#about")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Explore My Work", exact: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Get in Touch", exact: true })).toHaveCount(0);
});

test("online résumé matches authoritative employment facts", async ({ page }) => {
  await page.goto("/resume");
  await expect(page.getByRole("heading", { name: "Résumé", exact: true })).toBeVisible();
  await expect(page.getByText("Joel Stefano Premier")).toBeVisible();
  await expect(page.locator("#resume-heading").locator("xpath=following-sibling::p[1]")).toHaveText(
    "Senior Product Designer",
  );
  await expect(
    page.getByText("UX Strategy · Enterprise SaaS · Digital Products · E-commerce"),
  ).toBeVisible();
  await expect(page.getByText("Dallas, Texas, United States")).toBeVisible();
  const download = page.getByRole("link", { name: "Download Résumé" }).first();
  await expect(download).toHaveAttribute("href", "/Joel_Premier_Senior_Product_Designer.pdf");
  await expect(page.getByRole("link", { name: "View PDF" })).toHaveAttribute(
    "href",
    "/Joel_Premier_Senior_Product_Designer.pdf",
  );
  await expect(page.getByText("PROFESSIONAL SUMMARY")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Connecting strategy, design, and technology." }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Senior Product Designer with a multidisciplinary background in enterprise SaaS, digital commerce, healthcare, and travel.",
    ),
  ).toBeVisible();
  await expect(page.getByText(/12\+/)).toHaveCount(0);
  await expect(page.getByText(/years of experience/i)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /12\+ years across enterprise/i })).toHaveCount(0);
  await expect(page.getByText("The experience in one place")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Jillamy, Inc." })).toBeVisible();
  await expect(page.getByText("Senior Product Designer (Contract)", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Nov 2025 – Dec 2026").filter({ visible: true })).toBeVisible();
  await expect(page.getByText("Mesquite, TX")).toBeVisible();
  await expect(
    page.getByText("Enterprise SaaS · Warehouse Management · Mobile Product Design"),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ulta Beauty, Inc." })).toBeVisible();
  await expect(page.getByText("Nov 2022 – Sept 2025").filter({ visible: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tractor Supply" })).toBeVisible();
  await expect(page.getByText("User Experience Designer", { exact: true })).toBeVisible();
  await expect(page.getByText("Aug 2021 – Oct 2022").filter({ visible: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Aetna Inc." })).toBeVisible();
  await expect(page.getByText("Senior UX Strategist", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Mar 2019 – Jul 2021").filter({ visible: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "American Airlines Group Inc." })).toBeVisible();
  await expect(page.getByText("Senior Information Architect", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Apr 2014 – Dec 2018").filter({ visible: true })).toBeVisible();
  await expect(page.getByText("Dallas-Fort Worth")).toBeVisible();
  await expect(page.getByRole("link", { name: "View Case Study: Jillamy, Inc." })).toHaveAttribute(
    "href",
    "/work/jillamy",
  );
  await expect(page.getByRole("link", { name: "View Case Study: Ulta Beauty, Inc." })).toHaveAttribute(
    "href",
    "/work/ulta-beauty",
  );
  await expect(
    page.getByRole("link", { name: "View Case Study: Tractor Supply" }),
  ).toHaveAttribute("href", "/work/tractor-supply-co");
  await expect(page.getByRole("link", { name: "View Case Study: Aetna Inc." })).toHaveAttribute(
    "href",
    "/work/aetna",
  );
  await expect(
    page.getByRole("link", { name: "View Case Study: American Airlines Group Inc." }),
  ).toHaveAttribute("href", "/work/american-airlines");
  await expect(page.getByRole("heading", { name: "Core Competencies" })).toBeVisible();
  await expect(
    page.getByText("A multidisciplinary skill set spanning product strategy, design, and technology."),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Product Design & UX Strategy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Digital Commerce & Growth" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Enterprise SaaS, Mobile & Accessibility" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "AI, Design Tools & Technical Fluency" })).toBeVisible();
  await expect(
    page.getByText(
      "B2B/B2C platforms, complex workflows, role-based access control, dashboards, responsive design, mobile-first design, design systems, component libraries, design tokens, and WCAG accessibility.",
    ),
  ).toBeVisible();
  await expect(page.getByText("EDUCATION", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "M.A., Design Management" })).toBeVisible();
  await expect(page.getByText("Savannah College of Art and Design")).toBeVisible();
  await expect(page.getByRole("heading", { name: "B.A., Digital Arts" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A.S., Web and Multimedia Technology" })).toBeVisible();
  await expect(page.getByText("New England Institute of Technology").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Let's put experience into action" })).toBeVisible();
  await expect(
    page.getByText(
      "Explore how my background in product design, strategy, and technology can contribute to your team's next chapter.",
    ),
  ).toBeVisible();
  await expect(page.locator("#about").getByRole("link", { name: "Get in Touch" })).toHaveAttribute(
    "href",
    "/contact",
  );
  await expect(page.locator("#about").getByRole("link", { name: "Explore My Work" })).toHaveAttribute(
    "href",
    "/work",
  );
  await expect(page.locator("#about").getByRole("link", { name: "Download Résumé" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Download Résumé" })).toHaveCount(1);
  await expect(page.locator("#about")).toHaveCount(1);
  await expect(page.getByText("17%")).toHaveCount(0);
  await expect(page.getByText(/\bPresent\b/)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "https://joel-premier-portfolio.vercel.app" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "jojo.s.1er@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:jojo.s.1er@gmail.com",
  );
  await expect(page.getByRole("link", { name: "+1 (214) 243-4649" })).toHaveAttribute(
    "href",
    "tel:+12142434649",
  );
  await expect(page.getByRole("link", { name: "jojo.s.1er@gmail.com" })).not.toHaveAttribute(
    "target",
    "_blank",
  );
  await expect(page.getByRole("link", { name: "+1 (214) 243-4649" })).not.toHaveAttribute(
    "target",
    "_blank",
  );
});

test("legacy résumé URL redirects to the canonical PDF", async ({ request }) => {
  const response = await request.get("/Joel_Premier_Senior_Product_Designer_Resume.pdf", {
    maxRedirects: 0,
  });
  expect([301, 308]).toContain(response.status());
  expect(response.headers().location).toContain("/Joel_Premier_Senior_Product_Designer.pdf");
});

test("unknown routes return 404", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
});

test("privacy page is removed", async ({ page }) => {
  const response = await page.goto("/privacy");
  expect(response?.status()).toBe(404);
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Privacy" })).toHaveCount(0);
});

test("retired admin and custom analytics routes are gone", async ({ page }) => {
  for (const route of ["/admin/analytics", "/admin/login", "/admin/campaigns", "/api/analytics/events"]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
  }
});

test("UTM campaign query does not break the public homepage", async ({ page }) => {
  const response = await page.goto(
    "/?utm_source=application&utm_medium=portfolio&utm_campaign=qa-native",
  );
  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole("heading", { name: /Designing complex/i })).toBeVisible();
});

for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test(`homepage has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBeFalsy();
  });
}

for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
  test(`work page has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/work");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBeFalsy();
  });
}

for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
  test(`about page has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBeFalsy();
  });
}

for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
  test(`contact page has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/contact");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBeFalsy();
  });
}

for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
  test(`résumé page has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/resume");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBeFalsy();
  });
}
