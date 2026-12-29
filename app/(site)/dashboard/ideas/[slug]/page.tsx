import type { Metadata } from "next";
import { ideaParams } from "@/lib/ideaParams";
import { Pack } from "@/components/dashboard/Pack";

export const metadata: Metadata = { title: "Your pack | New Clear Idea" };
export const dynamicParams = false;
export const generateStaticParams = ideaParams;

export default async function PackPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Pack slug={(await params).slug} />;
}
