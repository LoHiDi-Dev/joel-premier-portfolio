import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAuthConfigured, readAdminSession } from "@/lib/auth/session";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portfolio Intelligence",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await readAdminSession();
  if (session) redirect("/admin/analytics");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f6f4] px-4">
      <div className="w-full max-w-[420px] rounded-2xl border border-[#e5e5e5] bg-white p-8 shadow-sm">
        <p className="text-[12px] font-semibold uppercase tracking-[1.6px] text-[#525252]">
          Private
        </p>
        <h1 className="mt-3 text-[28px] font-medium tracking-[-0.6px] text-[#171717]">
          Portfolio Intelligence
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-[#525252]">
          Owner-only access. This route is not part of the public portfolio.
        </p>
        {!isAuthConfigured() ? (
          <p className="mt-6 rounded-xl bg-[#f7f6f4] p-4 text-[14px] leading-[1.6] text-[#404040]">
            Authentication is not configured. Set AUTH_SECRET, ADMIN_ALLOWED_EMAIL,
            and ADMIN_PASSWORD in the environment.
          </p>
        ) : (
          <Suspense fallback={null}>
            <AdminLoginForm />
          </Suspense>
        )}
      </div>
    </main>
  );
}
