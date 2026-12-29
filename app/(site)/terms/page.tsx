import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/Page";

export const metadata: Metadata = { title: "Terms | New Clear Idea", robots: { index: false } };

export default function TermsPage() {
  return (
    <>
      <PageTitle title="Terms" />
      <p className="mb-6 max-w-2xl rounded-xl border border-accent bg-accent/10 px-4 py-3 text-sm">
        Awaiting review. This is placeholder text and is not final.
      </p>
      <p className="mb-3">This page will cover:</p>
      <ul className="list-disc space-y-2 pl-5 text-mute">
        <li>How accounts and purchases work.</li>
        <li>Packs are not exclusive and income is not guaranteed.</li>
        <li>How refunds are handled.</li>
      </ul>
    </>
  );
}
