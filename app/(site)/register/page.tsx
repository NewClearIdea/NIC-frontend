import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/auth/AuthForms";
import { Loading } from "@/components/ui/States";

export const metadata: Metadata = {
  title: "Create an account | New Clear Idea",
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<Loading rows={1} />}>
      <RegisterForm />
    </Suspense>
  );
}
