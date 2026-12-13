"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  Building2,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FolderKanban,
  HardHat,
  LayoutDashboard,
  Menu,
  Package,
  ReceiptText,
  TriangleAlert,
  Users,
  X,
  LogOut,
} from "lucide-react";

import { logout } from "@/lib/auth";
import { can } from "@/lib/permissions";
import type { User } from "@/lib/types";
import { RoleBadge } from "@/components/ui/badge";

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  permission?: Parameters<typeof can>[0];
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban, permission: "createProject" },
  { href: "/tasks", label: "Tasks", icon: ClipboardCheck },
  { href: "/reports", label: "Daily Reports", icon: ClipboardList },
  { href: "/materials", label: "Materials", icon: Package, permission: "manageMaterial" },
  { href: "/expenses", label: "Expenses", icon: ReceiptText },
  { href: "/issues", label: "Issues", icon: TriangleAlert },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings/company", label: "Company", icon: Building2, permission: "manageCompany" },
  { href: "/settings/users", label: "Team", icon: Users, permission: "manageUsers" },
];

export function DashboardLayout({ user, children }: { user: User; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    logout()
      .then(() => {
        router.replace("/login");
      })
      .catch(() => {
        router.replace("/login");
      });
  }

  const visibleItems = NAV_ITEMS.filter((item) => !item.permission || can(item.permission, user.role));

  return (
    <div className="min-h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-[#20211e] text-[#f7f6f1] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e85d04] text-white">
              <HardHat className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span>
              <span className="block text-[13px] font-bold uppercase tracking-[0.12em]">Construction</span>
              <span className="block text-xs text-white/55">Operations</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => { setSidebarOpen(false); }}
            className="rounded p-1 text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-1 px-3 py-4">
          {visibleItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { setSidebarOpen(false); }}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-[#e85d04] text-white" : "text-white/65 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                <item.icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden" onClick={() => { setSidebarOpen(false); }} aria-hidden />
      ) : null}

      {/* Main */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#dddcd6] bg-[#f4f3ef]/95 px-4 backdrop-blur lg:px-8">
          <button
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => { setSidebarOpen(true); }}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{user.name}</p>
              <div className="flex justify-end">
                <RoleBadge role={user.role} />
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <LogOut className="mr-1.5 h-4 w-4" />
              Sign out
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-[1500px] px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
