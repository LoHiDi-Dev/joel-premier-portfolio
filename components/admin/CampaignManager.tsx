"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { APPLICATION_SOURCES, CAMPAIGN_DESTINATIONS } from "@/lib/analytics/events";

interface CampaignRow {
  id: string;
  companyName: string;
  position: string;
  source: string;
  applicationDate: string;
  destinationPath: string;
  status: string;
  label: string | null;
}

export function CampaignManager({
  configured,
  siteUrl,
  campaigns,
}: {
  configured: boolean;
  siteUrl: string;
  campaigns: CampaignRow[];
}) {
  const router = useRouter();
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [source, setSource] = useState(APPLICATION_SOURCES[0]);
  const [destinationPath, setDestinationPath] = useState("/");
  const [applicationDate, setApplicationDate] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!configured) {
    return (
      <div className="rounded-2xl border border-[#e5e5e5] bg-white p-8">
        <h1 className="text-[24px] font-medium">Campaign tracking is not configured</h1>
        <p className="mt-3 max-w-[40rem] text-[15px] leading-[1.6] text-[#525252]">
          Add a PostgreSQL DATABASE_URL compatible with Vercel, then run Prisma migrations.
          Do not create real application records until that connection is in place.
        </p>
      </div>
    );
  }

  async function createCampaign(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const response = await fetch("/api/admin/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName,
        position,
        source,
        destinationPath,
        applicationDate,
        notes,
      }),
    });
    const payload = (await response.json()) as { error?: string; url?: string };
    if (!response.ok) {
      setError(payload.error ?? "Unable to create campaign.");
      return;
    }
    if (payload.url) {
      await navigator.clipboard.writeText(payload.url).catch(() => undefined);
      setCopied(payload.url);
    }
    setCompanyName("");
    setPosition("");
    setNotes("");
    router.refresh();
  }

  async function archive(id: string) {
    await fetch("/api/admin/campaigns", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "archived" }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[28px] font-medium tracking-[-0.5px] text-[#171717]">Campaigns</h1>
        <p className="mt-2 max-w-[46rem] text-[14px] leading-[1.6] text-[#525252]">
          Generate opaque application links. A visit with a campaign identifier means that
          specific link was used. It does not establish the visitor&apos;s identity or employer.
        </p>
      </div>

      <form onSubmit={createCampaign} className="grid gap-4 rounded-2xl border border-[#e5e5e5] bg-white p-5 md:grid-cols-2">
        <label className="text-[13px] font-medium">
          Company name
          <input
            required
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
          />
        </label>
        <label className="text-[13px] font-medium">
          Position
          <input
            required
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
          />
        </label>
        <label className="text-[13px] font-medium">
          Application source
          <select
            value={source}
            onChange={(event) => setSource(event.target.value as typeof source)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
          >
            {APPLICATION_SOURCES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="text-[13px] font-medium">
          Destination
          <select
            value={destinationPath}
            onChange={(event) => setDestinationPath(event.target.value)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
          >
            {CAMPAIGN_DESTINATIONS.map((item) => (
              <option key={item.path} value={item.path}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[13px] font-medium">
          Application date
          <input
            type="date"
            value={applicationDate}
            onChange={(event) => setApplicationDate(event.target.value)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
          />
        </label>
        <label className="text-[13px] font-medium md:col-span-2">
          Notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            className="mt-1 w-full rounded-lg border border-[#e5e5e5] px-3 py-2"
            rows={3}
          />
        </label>
        {error ? <p className="text-[14px] text-[#b42318]">{error}</p> : null}
        {copied ? (
          <p className="md:col-span-2 text-[14px] text-[#171717]">Copied: {copied}</p>
        ) : null}
        <button
          type="submit"
          className="h-11 rounded-full bg-[#171717] px-5 text-[14px] font-medium text-white md:col-span-2"
        >
          Generate tracking URL
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-[#e5e5e5] bg-white p-5">
        <table className="min-w-full text-left text-[13px]">
          <thead>
            <tr className="text-[#525252]">
              <th className="pb-2 font-medium">Company</th>
              <th className="pb-2 font-medium">Position</th>
              <th className="pb-2 font-medium">Link</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => {
              const url = `${siteUrl}${campaign.destinationPath}?ref=${campaign.id}`;
              return (
                <tr key={campaign.id} className="border-t border-[#eee]">
                  <td className="py-2">{campaign.companyName}</td>
                  <td>{campaign.position}</td>
                  <td className="max-w-[240px] truncate">{url}</td>
                  <td>{campaign.status}</td>
                  <td className="space-x-3">
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText(url)}
                      className="underline"
                    >
                      Copy
                    </button>
                    {campaign.status === "active" ? (
                      <button type="button" onClick={() => archive(campaign.id)} className="underline">
                        Archive
                      </button>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
