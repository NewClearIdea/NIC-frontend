import type { Metadata } from "next";
import { MyIdeas } from "@/components/dashboard/MyIdeas";
import { PageTitle } from "@/components/ui/Page";

export const metadata: Metadata = { title: "My ideas | New Clear Idea" };

export default function MyIdeasPage() {
  return (
    <>
      <PageTitle title="My ideas" />
      <MyIdeas />
    </>
  );
}
