import type { Metadata } from "next";
import { Orders } from "@/components/dashboard/Orders";
import { PageTitle } from "@/components/ui/Page";

export const metadata: Metadata = { title: "Orders | New Clear Idea" };

export default function OrdersPage() {
  return (
    <>
      <PageTitle title="Orders" />
      <Orders />
    </>
  );
}
