import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const AUTHORITATIVE_SHA =
  "5abf521b652288e70aaac6dc1e0bfaab67b7363138ca078d2f87d37ee6234f1b";

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (["node_modules", ".next", ".git", "output", "test-results", "playwright-report"].includes(entry)) continue;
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

test("professional identity is synchronized to the approved résumé", () => {
  const source = readFileSync(join(ROOT, "lib/professional.ts"), "utf8");
  assert.match(source, /12\+/);
  assert.match(source, /Senior Product Designer \(Contract\)/);
  assert.match(source, /Nov 2025 – Dec 2026/);
  assert.match(source, /Senior UX Strategist/);
  assert.match(source, /Senior Information Architect/);
  assert.match(source, /Joel_Premier_Senior_Product_Designer\.pdf/);
  assert.match(source, /Senior Product Designer with 12\+ years of experience/);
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

test("admin pages stay dynamic so runtime secrets can enable login", () => {
  for (const file of [
    "app/admin/login/page.tsx",
    "app/admin/analytics/page.tsx",
    "app/admin/campaigns/page.tsx",
  ]) {
    const source = readFileSync(join(ROOT, file), "utf8");
    assert.match(source, /export const dynamic = "force-dynamic"/);
  }
  const session = readFileSync(join(ROOT, "lib/auth/session.ts"), "utf8");
  const readFn = session.slice(session.indexOf("export async function readAdminSession"));
  assert.ok(readFn.indexOf("await cookies()") < readFn.indexOf("if (!isAuthConfigured())"));
});

test("CSV helper strips formula injection prefixes", async () => {
  const { toCsv } = await import("../lib/analytics/csv.ts").catch(() => ({ toCsv: null }));
  if (!toCsv) {
    const source = readFileSync(join(ROOT, "lib/analytics/csv.ts"), "utf8");
    assert.match(source, /\^\[=\+\\-@\]/);
    return;
  }
  const csv = toCsv(["Company"], [["=CMD"]]);
  assert.equal(csv.includes("=CMD"), false);
});
