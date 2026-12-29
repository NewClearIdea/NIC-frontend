import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/AuthForms";
import { Loading } from "@/components/ui/States";

export const metadata: Metadata = {
  title: "Log in | New Clear Idea",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading rows={1} />}>
      <LoginForm />
    </Suspense>
  );
}
