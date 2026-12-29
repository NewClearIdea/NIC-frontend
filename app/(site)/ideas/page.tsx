import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue } from "@/components/ideas/Catalogue";
import { PageTitle } from "@/components/ui/Page";
import { Loading } from "@/components/ui/States";

export const metadata: Metadata = {
  title: "Business ideas | New Clear Idea",
  description: "Browse business idea packs by category, start-up budget and state.",
};

export default function IdeasPage() {
  return (
    <>
      <PageTitle title="Business ideas">Find an idea that fits your budget and your state, then buy the full pack.</PageTitle>
      <Suspense fallback={<Loading label="Loading ideas" />}>
        <Catalogue />
      </Suspense>
    </>
  );
}
