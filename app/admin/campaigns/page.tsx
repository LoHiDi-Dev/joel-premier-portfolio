import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { CampaignManager } from "@/components/admin/CampaignManager";
import { readAdminSession } from "@/lib/auth/session";
import { getPrisma, isDatabaseConfigured } from "@/lib/db/prisma";
import { SITE_URL } from "@/lib/professional";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Campaigns",
  robots: { index: false, follow: false },
};

export default async function CampaignsPage() {
  if (!(await readAdminSession())) {
    redirect("/admin/login?next=/admin/campaigns");
  }
  const prisma = getPrisma();
  const campaigns = prisma
    ? await prisma.campaign.findMany({ orderBy: { createdAt: "desc" } })
    : [];

  return (
    <AdminShell>
      <CampaignManager
        configured={isDatabaseConfigured()}
        siteUrl={SITE_URL}
        campaigns={campaigns.map((campaign) => ({
          id: campaign.id,
          companyName: campaign.companyName,
          position: campaign.position,
          source: campaign.source,
          applicationDate: campaign.applicationDate.toISOString().slice(0, 10),
          destinationPath: campaign.destinationPath,
          status: campaign.status,
          label: campaign.label,
        }))}
      />
    </AdminShell>
  );
}
