import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/Page";

export const metadata: Metadata = { title: "Privacy notice | New Clear Idea", robots: { index: false } };

export default function PrivacyPage() {
  return (
    <>
      <PageTitle title="Privacy notice" />
      <p className="mb-6 max-w-2xl rounded-xl border border-accent bg-accent/10 px-4 py-3 text-sm">
        Awaiting review. This is placeholder text and is not final.
      </p>
      <p className="mb-3">This page will cover:</p>
      <ul className="list-disc space-y-2 pl-5 text-mute">
        <li>What details we collect and why.</li>
        <li>How long we keep them and who can see them.</li>
        <li>How to ask for a copy or ask us to delete them.</li>
      </ul>
    </>
  );
}
