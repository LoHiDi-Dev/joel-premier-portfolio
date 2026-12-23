"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { DateRangePreset } from "@/lib/analytics/queries";

type Snapshot = Awaited<ReturnType<typeof import("@/lib/analytics/queries").getDashboardSnapshot>>;

const RANGES: Array<{ id: DateRangePreset; label: string }> = [
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "90d", label: "Last 90 days" },
];

export function AnalyticsDashboard({
  snapshot,
  configured,
  authConfigured,
  preset,
}: {
  snapshot: Snapshot;
  configured: boolean;
  authConfigured: boolean;
  preset: DateRangePreset;
}) {
  const router = useRouter();
  const [campaignQuery, setCampaignQuery] = useState("");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const filteredCampaigns = useMemo(() => {
    const campaigns = snapshot.configured ? snapshot.campaigns : [];
    const query = campaignQuery.trim().toLowerCase();
    if (!query) return campaigns;
    return campaigns.filter((campaign) =>
      [campaign.companyName, campaign.position, campaign.source, campaign.status]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [campaignQuery, snapshot]);

  if (!authConfigured) {
    return (
      <EmptyState
        title="Authentication is not configured"
        body="Set AUTH_SECRET, ADMIN_ALLOWED_EMAIL, and ADMIN_PASSWORD before using Portfolio Intelligence."
      />
    );
  }

  if (!configured || !snapshot.configured) {
    return (
      <EmptyState
        title="Analytics storage is not configured"
        body="Vercel Analytics can still collect page views. First-party recruitment reports require DATABASE_URL. Public pages remain available without it."
      />
    );
  }

  const { kpis, trend, traffic, devices, landingPages, caseStudies, funnel } = snapshot;
  const maxTrend = Math.max(...trend.map(([, value]) => value), 1);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-medium tracking-[-0.5px] text-[#171717]">Overview</h1>
          <p className="mt-2 max-w-[46rem] text-[14px] leading-[1.6] text-[#525252]">
            Campaign company names reflect the application link that was used. They do not
            identify a visitor&apos;s employer.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => router.push(`/admin/analytics?range=${range.id}`)}
              className={`rounded-full px-3 py-1.5 text-[13px] ${
                preset === range.id ? "bg-[#171717] text-white" : "bg-white text-[#171717]"
              }`}
            >
              {range.label}
            </button>
          ))}
          <a
            href={`/api/admin/analytics?range=${preset}&format=csv`}
            className="rounded-full border border-[#171717] px-3 py-1.5 text-[13px]"
          >
            Export CSV
          </a>
        </div>
      </div>
      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (customStart && customEnd) {
            router.push(`/admin/analytics?range=custom&start=${customStart}&end=${customEnd}`);
          }
        }}
      >
        <label className="text-[12px] text-[#525252]">
          Custom start
          <input type="date" value={customStart} onChange={(event) => setCustomStart(event.target.value)} className="mt-1 block rounded-lg border border-[#e5e5e5] px-2 py-1" />
        </label>
        <label className="text-[12px] text-[#525252]">
          Custom end
          <input type="date" value={customEnd} onChange={(event) => setCustomEnd(event.target.value)} className="mt-1 block rounded-lg border border-[#e5e5e5] px-2 py-1" />
        </label>
        <button type="submit" className="rounded-full bg-white px-3 py-1.5 text-[13px]">
          Apply custom range
        </button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Recorded events" value={kpis.totalEvents} />
        <Kpi label="Case study views" value={kpis.caseStudyViews} />
        <Kpi label="Résumé views" value={kpis.resumeViews} />
        <Kpi label="Résumé download clicks" value={kpis.resumeDownloadClicks} />
        <Kpi label="Contact clicks" value={kpis.contactClicks} />
        <Kpi label="Engaged case studies" value={kpis.engagedCaseStudies} />
        <Kpi label="Campaign-attributed events" value={kpis.campaignAttributedVisits} />
        <Kpi label="Page events" value={kpis.pageViews} />
      </div>

      <section className="rounded-2xl border border-[#e5e5e5] bg-white p-5">
        <h2 className="text-[16px] font-semibold text-[#171717]">Event trend</h2>
        <div className="mt-4 flex h-40 items-end gap-1">
          {trend.length === 0 ? (
            <p className="text-[14px] text-[#737373]">No events in this period.</p>
          ) : (
            trend.map(([day, value]) => (
              <div key={day} className="flex flex-1 flex-col items-center justify-end">
                <div
                  className="w-full rounded-t bg-[#171717]"
                  style={{ height: `${Math.max(8, (value / maxTrend) * 140)}px` }}
                  title={`${day}: ${value}`}
                />
              </div>
            ))
          )}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card title="Traffic classification">
          <ul className="space-y-2 text-[14px] text-[#404040]">
            <li>Campaign-attributed: {traffic.campaign}</li>
            <li>Referrer-attributed: {traffic.referrer}</li>
            <li>Organic search: {traffic.organic}</li>
            <li>Direct or unknown: {traffic.direct}</li>
            <li>Other: {traffic.other}</li>
          </ul>
        </Card>
        <Card title="Device category">
          <ul className="space-y-2 text-[14px] text-[#404040]">
            <li>Desktop: {devices.desktop}</li>
            <li>Mobile: {devices.mobile}</li>
            <li>Tablet: {devices.tablet}</li>
            <li>Unknown: {devices.unknown}</li>
          </ul>
        </Card>
      </section>

      <section className="rounded-2xl border border-[#e5e5e5] bg-white p-5">
        <h2 className="text-[16px] font-semibold text-[#171717]">Recruitment funnel</h2>
        <p className="mt-2 text-[13px] text-[#737373]">
          Observed events in this date range. This is not a unique-visitor funnel.
        </p>
        <ol className="mt-4 grid gap-2 sm:grid-cols-5">
          {[
            ["Landing", funnel.landing],
            ["Case study engagement", funnel.caseStudy],
            ["Résumé view", funnel.resumeView],
            ["Résumé download click", funnel.resumeDownload],
            ["Contact click", funnel.contact],
          ].map(([label, value]) => (
            <li key={label} className="rounded-xl bg-[#f7f6f4] p-3">
              <p className="text-[12px] text-[#525252]">{label}</p>
              <p className="mt-1 text-[22px] font-medium">{value}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-[#e5e5e5] bg-white p-5">
        <h2 className="text-[16px] font-semibold text-[#171717]">Case study engagement</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-[14px]">
            <thead>
              <tr className="text-[#525252]">
                <th className="pb-2 font-medium">Case study</th>
                <th className="pb-2 font-medium">Views</th>
                <th className="pb-2 font-medium">Engaged</th>
                <th className="pb-2 font-medium">Complete</th>
              </tr>
            </thead>
            <tbody>
              {caseStudies.map((row) => (
                <tr key={row.slug} className="border-t border-[#eee]">
                  <td className="py-2">{row.slug}</td>
                  <td>{row.views}</td>
                  <td>{row.engaged}</td>
                  <td>{row.complete}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e5e5e5] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-[#171717]">Campaign performance</h2>
          <Link href="/admin/campaigns" className="text-[14px] underline">
            Manage campaigns
          </Link>
        </div>
        <label className="mt-4 block text-[13px] text-[#525252]">
          Search campaigns
          <input
            value={campaignQuery}
            onChange={(event) => setCampaignQuery(event.target.value)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
          />
        </label>
        {filteredCampaigns.length === 0 ? (
          <p className="mt-4 text-[14px] text-[#737373]">No campaigns match this view.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-[13px]">
              <thead>
                <tr className="text-[#525252]">
                  <th className="pb-2 font-medium">Campaign company</th>
                  <th className="pb-2 font-medium">Position</th>
                  <th className="pb-2 font-medium">Source</th>
                  <th className="pb-2 font-medium">Visits</th>
                  <th className="pb-2 font-medium">Case studies</th>
                  <th className="pb-2 font-medium">Résumé views</th>
                  <th className="pb-2 font-medium">Résumé clicks</th>
                  <th className="pb-2 font-medium">Contact</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-t border-[#eee]">
                    <td className="py-2">{campaign.companyName}</td>
                    <td>{campaign.position}</td>
                    <td>{campaign.source}</td>
                    <td>{campaign.visits}</td>
                    <td>{campaign.caseStudyViews}</td>
                    <td>{campaign.resumeViews}</td>
                    <td>{campaign.resumeDownloadClicks}</td>
                    <td>{campaign.contactClicks}</td>
                    <td>{campaign.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[#e5e5e5] bg-white p-5">
        <h2 className="text-[16px] font-semibold text-[#171717]">Most recorded pages</h2>
        <ul className="mt-4 space-y-2 text-[14px]">
          {landingPages.map(([page, count]) => (
            <li key={page} className="flex justify-between">
              <span>{page}</span>
              <span>{count}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-[#e5e5e5] bg-white p-4">
      <p className="text-[12px] text-[#525252]">{label}</p>
      <p className="mt-2 text-[28px] font-medium text-[#171717]">{value}</p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#e5e5e5] bg-white p-5">
      <h2 className="text-[16px] font-semibold text-[#171717]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-[#e5e5e5] bg-white p-8">
      <h1 className="text-[24px] font-medium text-[#171717]">{title}</h1>
      <p className="mt-3 max-w-[40rem] text-[15px] leading-[1.6] text-[#525252]">{body}</p>
    </div>
  );
}
