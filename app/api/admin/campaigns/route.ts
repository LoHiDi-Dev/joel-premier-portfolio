import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { requireAdmin, assertSameOrigin } from "@/lib/auth/guard";
import { getPrisma, isDatabaseConfigured } from "@/lib/db/prisma";
import { CAMPAIGN_DESTINATIONS } from "@/lib/analytics/events";
import { SITE_URL } from "@/lib/professional";

function generateCampaignId(): string {
  return randomBytes(8).toString("hex");
}

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ configured: false, campaigns: [] });
  }
  const prisma = getPrisma();
  if (!prisma) return NextResponse.json({ configured: false, campaigns: [] });
  const campaigns = await prisma.campaign.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ configured: true, campaigns });
}

export async function POST(request: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!assertSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const body = (await request.json()) as {
    companyName?: string;
    position?: string;
    source?: string;
    applicationDate?: string;
    label?: string;
    destinationPath?: string;
    notes?: string;
  };

  const companyName = body.companyName?.trim() ?? "";
  const position = body.position?.trim() ?? "";
  const source = body.source?.trim() ?? "";
  const destinationPath = body.destinationPath?.trim() ?? "/";
  if (!companyName || companyName.length > 80 || !position || position.length > 80) {
    return NextResponse.json({ error: "Company and position are required." }, { status: 400 });
  }
  if (!CAMPAIGN_DESTINATIONS.some((destination) => destination.path === destinationPath)) {
    return NextResponse.json({ error: "Invalid destination." }, { status: 400 });
  }

  const id = generateCampaignId();
  const campaign = await prisma.campaign.create({
    data: {
      id,
      companyName,
      position,
      source: source.slice(0, 80) || "Other",
      applicationDate: body.applicationDate ? new Date(body.applicationDate) : new Date(),
      label: body.label?.trim().slice(0, 80) || `${companyName} – ${position}`,
      destinationPath,
      notes: body.notes?.trim().slice(0, 240) || null,
      status: "active",
    },
  });

  const url = `${SITE_URL}${destinationPath === "/" ? "/" : destinationPath}?ref=${id}`;
  return NextResponse.json({ campaign, url });
}

export async function PATCH(request: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!assertSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }
  const body = (await request.json()) as { id?: string; status?: "active" | "archived"; delete?: boolean };
  if (!body.id || !/^[a-z0-9]{8,32}$/.test(body.id)) {
    return NextResponse.json({ error: "Invalid campaign." }, { status: 400 });
  }
  if (body.delete) {
    await prisma.analyticsEvent.deleteMany({ where: { campaignId: body.id } }).catch(() => undefined);
    await prisma.campaign.delete({ where: { id: body.id } }).catch(() => undefined);
    return NextResponse.json({ ok: true });
  }
  if (body.status !== "active" && body.status !== "archived") {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }
  const campaign = await prisma.campaign.update({
    where: { id: body.id },
    data: { status: body.status },
  });
  return NextResponse.json({ campaign });
}
