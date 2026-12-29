import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { DashboardNav } from "@/components/dashboard/DashboardNav";

export const metadata: Metadata = { title: "My account | New Clear Idea", robots: { index: false } };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <DashboardNav />
      {children}
    </RequireAuth>
  );
}
