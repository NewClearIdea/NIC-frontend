import type { Metadata } from "next";
import { Suspense } from "react";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { Loading } from "@/components/ui/States";

export const metadata: Metadata = { title: "Checkout | New Clear Idea", robots: { index: false } };

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <Suspense fallback={<Loading rows={1} />}>{children}</Suspense>
    </RequireAuth>
  );
}
