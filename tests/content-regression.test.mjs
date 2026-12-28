import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const AUTHORITATIVE_SHA =
  "0dda5cfb54cb12e49d692d5d81bb2d205690e7220ee63f6c2bbbff461238082a";

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (
      ["node_modules", ".next", ".git", "output", "test-results", "playwright-report", "tmp", "docs"].includes(
        entry,
      )
    ) {
      continue;
    }
    const full = join(dir, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) walk(full, files);
    else if (/\.(ts|tsx|js|mjs|md|json)$/.test(entry)) files.push(full);
  }
  return files;
}

test("authoritative résumé PDF matches checksum, page count, and filename", () => {
  const pdf = readFileSync(join(ROOT, "public/Joel_Premier_Senior_Product_Designer.pdf"));
  const sha = createHash("sha256").update(pdf).digest("hex");
  assert.equal(sha, AUTHORITATIVE_SHA);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? [];
  assert.ok(pages.length >= 2);
});

test("online résumé page omits numerical years-of-experience copy", () => {
  const resumePage = readFileSync(join(ROOT, "app/resume/page.tsx"), "utf8");
  const resumeContent = readFileSync(join(ROOT, "components/ResumePageContent.tsx"), "utf8");
  const experience = readFileSync(join(ROOT, "components/ResumeExperienceList.tsx"), "utf8");
  for (const [file, text] of [
    ["app/resume/page.tsx", resumePage],
    ["components/ResumePageContent.tsx", resumeContent],
    ["components/ResumeExperienceList.tsx", experience],
  ]) {
    assert.equal(text.includes("12+"), false, file);
    assert.equal(text.includes("years of experience"), false, file);
    assert.equal(text.includes("yearsOfExperience"), false, file);
  }
  assert.match(resumePage, /CTASection/);
  assert.equal(resumePage.includes("The experience in one place"), false);
  assert.equal(resumeContent.includes("rounded-full border"), false);
});

test("shared recruitment CTA configs stay page-specific and omit years of experience", () => {
  const source = readFileSync(join(ROOT, "lib/recruitment-cta.ts"), "utf8");
  const contact = readFileSync(join(ROOT, "app/contact/page.tsx"), "utf8");
  const contactContent = readFileSync(join(ROOT, "components/ContactPageContent.tsx"), "utf8");
  assert.match(source, /Let's design better digital experiences/);
  assert.match(source, /Let's turn complex challenges into better products/);
  assert.match(source, /Let's create something meaningful together/);
  assert.match(source, /Let's start a conversation/);
  assert.match(source, /Let's put experience into action/);
  assert.equal(source.includes("12+"), false);
  assert.equal(source.includes("years of experience"), false);
  assert.match(contact, /CTASection page="contact"/);
  assert.equal(contactContent.includes("Email Me"), false);
  assert.equal(contactContent.includes("Download Résumé"), false);
});

test("professional identity is synchronized to the approved résumé", () => {
  const source = readFileSync(join(ROOT, "lib/professional.ts"), "utf8");
  assert.doesNotMatch(source, /12\+/);
  assert.match(source, /Baymard Institute/);
  assert.doesNotMatch(source, /Nielsen Norman Group/);
  assert.match(source, /Senior Product Designer \(Contract\)/);
  assert.match(source, /Nov 2025 – Dec 2026/);
  assert.match(source, /Senior UX Strategist/);
  assert.match(source, /Senior Information Architect/);
  assert.match(source, /Joel_Premier_Senior_Product_Designer\.pdf/);
  assert.match(source, /Senior Product Designer with experience/);
  assert.match(source, /jojo\.s\.1er@gmail\.com/);
  assert.match(source, /\+1 \(214\) 243-4649/);
  assert.doesNotMatch(source, /Present/);
});

test("obsolete claims and filenames are not reintroduced in application source", () => {
  const files = walk(ROOT).filter(
    (file) =>
      !file.includes("/docs/") &&
      !file.includes("/tests/") &&
      !file.includes("/e2e/") &&
      !file.endsWith("lib/professional.ts") &&
      !file.endsWith("package-lock.json"),
  );
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    assert.equal(text.includes("17% conversion"), false, file);
    assert.equal(text.includes("10+ years"), false, file);
    assert.equal(text.includes("Irving, TX"), false, file);
    if (!file.endsWith("next.config.ts")) {
      assert.equal(text.includes("Joel_Premier_Senior_Product_Designer_Resume.pdf"), false, file);
    }
  }
});

test("project identity is sourced from the approved résumé experience data", () => {
  const projects = readFileSync(join(ROOT, "lib/projects.ts"), "utf8");
  const professional = readFileSync(join(ROOT, "lib/professional.ts"), "utf8");
  assert.match(projects, /specialization: entry\.industry/);
  assert.match(projects, /role: entry\.title/);
  assert.match(projects, /title: entry\.shortName/);
  for (const specialization of [
    "Enterprise SaaS · Warehouse Management · Mobile Product Design",
    "E-commerce Strategy · Digital Commerce · Personalization & Loyalty",
    "E-commerce Optimization · Product Discovery · Design Systems",
    "Healthcare Product Design · Accessibility · Consumer Decision-Making",
    "Information Architecture · Digital Product Design · Transactional Experiences",
  ]) {
    assert.match(professional, new RegExp(specialization.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.equal(projects.includes("category:"), false);
  assert.equal(projects.includes("hideCategory"), false);
  assert.match(projects, /homepageSpecialization: "Healthcare · Accessibility"/);
  assert.match(projects, /homepageSpecialization: "E-commerce · Design Systems"/);
  assert.match(projects, /homepageSpecialization: "Information Architecture · Travel"/);
  assert.match(projects, /Simplifying Medicare plan comparison and enrollment\./);
  assert.match(
    projects,
    /Improving product discovery and scaling digital commerce experiences\./,
  );
  assert.match(projects, /Simplifying booking, fare selection and travel management\./);
});

test("all five professional case studies remain published", () => {
  const projects = readFileSync(join(ROOT, "lib/projects.ts"), "utf8");
  for (const slug of [
    "jillamy",
    "ulta-beauty",
    "tractor-supply-co",
    "aetna",
    "american-airlines",
  ]) {
    assert.match(projects, new RegExp(`slug: "${slug}"`));
  }
  assert.equal(projects.includes('status: "coming-soon"'), false);
});

test("custom analytics storage and admin authentication are removed", () => {
  const pkg = readFileSync(join(ROOT, "package.json"), "utf8");
  assert.equal(pkg.includes("prisma"), false);
  assert.equal(pkg.includes("jose"), false);
  assert.match(pkg, /"build": "next build"/);
  assert.equal(pkg.includes("postinstall"), false);

  const files = walk(ROOT).filter(
    (file) =>
      !file.includes("/docs/") &&
      !file.includes("/tests/") &&
      !file.includes("/e2e/") &&
      !file.endsWith("package-lock.json"),
  );
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    assert.equal(text.includes("DATABASE_URL"), false, file);
    assert.equal(text.includes("AUTH_SECRET"), false, file);
    assert.equal(text.includes("ADMIN_ALLOWED_EMAIL"), false, file);
    assert.equal(text.includes("ADMIN_PASSWORD"), false, file);
    assert.equal(text.includes("@prisma/client"), false, file);
    assert.equal(text.includes("/api/analytics/events"), false, file);
  }
});

test("native Vercel analytics and UTM helpers remain available", () => {
  const layout = readFileSync(join(ROOT, "app/layout.tsx"), "utf8");
  const provider = readFileSync(join(ROOT, "components/AnalyticsProvider.tsx"), "utf8");
  const client = readFileSync(join(ROOT, "lib/analytics/client.ts"), "utf8");
  const events = readFileSync(join(ROOT, "lib/analytics/events.ts"), "utf8");
  assert.match(layout, /AnalyticsProvider/);
  assert.match(provider, /@vercel\/analytics\/next/);
  assert.match(provider, /@vercel\/speed-insights\/next/);
  assert.match(client, /track\(/);
  assert.match(events, /utm_campaign/);
  assert.match(events, /utm_source/);
});
