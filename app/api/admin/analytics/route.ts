import { NextResponse } from "next/server";
import { requireAdmin, assertSameOrigin } from "@/lib/auth/guard";
import { getDashboardSnapshot, rangeFromPreset, type DateRangePreset } from "@/lib/analytics/queries";
import { toCsv } from "@/lib/analytics/csv";

export async function GET(request: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!assertSameOrigin(request) && request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  }

  const url = new URL(request.url);
  const preset = (url.searchParams.get("range") ?? "30d") as DateRangePreset;
  const start = url.searchParams.get("start") ?? undefined;
  const end = url.searchParams.get("end") ?? undefined;
  const format = url.searchParams.get("format");
  const range = rangeFromPreset(
    ["today", "7d", "30d", "90d", "custom"].includes(preset) ? preset : "30d",
    start,
    end,
  );

  const snapshot = await getDashboardSnapshot(range);

  if (format === "csv") {
    if (!("campaigns" in snapshot) || !snapshot.configured) {
      return NextResponse.json({ error: "Analytics are not configured." }, { status: 503 });
    }
    const csv = toCsv(
      [
        "Company",
        "Position",
        "Source",
        "Application date",
        "Attributed visits",
        "Case study views",
        "Resume views",
        "Resume download clicks",
        "Contact clicks",
        "Status",
      ],
      snapshot.campaigns.map((campaign) => [
        campaign.companyName,
        campaign.position,
        campaign.source,
        campaign.applicationDate.slice(0, 10),
        campaign.visits,
        campaign.caseStudyViews,
        campaign.resumeViews,
        campaign.resumeDownloadClicks,
        campaign.contactClicks,
        campaign.status,
      ]),
    );
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=portfolio-intelligence.csv",
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json(snapshot);
}
