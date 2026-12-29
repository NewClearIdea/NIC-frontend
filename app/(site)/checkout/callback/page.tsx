import type { Metadata } from "next";
import { PaymentResult } from "@/components/checkout/PaymentResult";

export const metadata: Metadata = { title: "Payment result | New Clear Idea" };

export default function CallbackPage() {
  return <PaymentResult />;
}
