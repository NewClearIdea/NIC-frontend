import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/AuthForms";
import { Loading } from "@/components/ui/States";

export const metadata: Metadata = {
  title: "Set a new password | New Clear Idea",
  robots: { index: false },
  referrer: "no-referrer", // the URL holds the reset token
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<Loading rows={1} />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
