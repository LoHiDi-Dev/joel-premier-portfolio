import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { AnalyticsDashboard } from "@/components/admin/AnalyticsDashboard";
import { rangeFromPreset, getDashboardSnapshot, type DateRangePreset } from "@/lib/analytics/queries";
import { isDatabaseConfigured } from "@/lib/db/prisma";
import { isAuthConfigured, readAdminSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portfolio Intelligence",
  robots: { index: false, follow: false },
};

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; start?: string; end?: string }>;
}) {
  if (!(await readAdminSession())) {
    redirect("/admin/login?next=/admin/analytics");
  }
  const params = await searchParams;
  const preset = (params.range ?? "30d") as DateRangePreset;
  const range = rangeFromPreset(
    ["today", "7d", "30d", "90d", "custom"].includes(preset) ? preset : "30d",
    params.start,
    params.end,
  );
  const snapshot = await getDashboardSnapshot(range);

  return (
    <AdminShell>
      <AnalyticsDashboard
        snapshot={snapshot}
        configured={isDatabaseConfigured()}
        authConfigured={isAuthConfigured()}
        preset={preset}
      />
    </AdminShell>
  );
}
