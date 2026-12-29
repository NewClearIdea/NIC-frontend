import type { Metadata } from "next";
import { ideaParams } from "@/lib/ideaParams";
import { IdeaDetail } from "@/components/ideas/IdeaDetail";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = ideaParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idea = await services.ideas.getPreview((await params).slug);
  return { title: `${idea.title} | New Clear Idea`, description: idea.summary };
}

export default async function IdeaPage({ params }: Props) {
  return <IdeaDetail slug={(await params).slug} />;
}
