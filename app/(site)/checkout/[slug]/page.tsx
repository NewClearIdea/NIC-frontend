import { ideaParams } from "@/lib/ideaParams";
import { Checkout } from "@/components/checkout/Checkout";

export const dynamicParams = false;
export const generateStaticParams = ideaParams;

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Checkout slug={(await params).slug} />;
}
