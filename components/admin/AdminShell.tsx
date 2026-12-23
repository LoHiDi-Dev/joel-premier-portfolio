"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin/analytics", label: "Overview" },
  { href: "/admin/campaigns", label: "Campaigns" },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f7f6f4]">
      <header className="border-b border-[#e5e5e5] bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[#525252]">
              Private
            </p>
            <p className="text-[18px] font-medium text-[#171717]">Portfolio Intelligence</p>
          </div>
          <nav className="flex items-center gap-4" aria-label="Admin">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] ${pathname === link.href ? "font-semibold text-[#171717]" : "text-[#525252]"}`}
              >
                {link.label}
              </Link>
            ))}
            <button type="button" onClick={logout} className="text-[14px] text-[#525252]">
              Sign out
            </button>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
