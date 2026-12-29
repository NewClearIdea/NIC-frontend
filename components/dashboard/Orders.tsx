"use client";
import Link from "next/link";
import { formatDate } from "@/lib/dates";
import { formatNaira } from "@/lib/money";
import { services, type OrderStatus } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { Button } from "../ui/Button";
import { EmptyState, ErrorState, Loading } from "../ui/States";

const statuses: Record<OrderStatus, { label: string; dot: string }> = {
  paid: { label: "Paid", dot: "bg-ok" },
  pending: { label: "Pending", dot: "bg-brand" },
  failed: { label: "Failed", dot: "bg-accent" },
  refunded: { label: "Refunded", dot: "bg-mute" },
};

const linkClass = "text-sm font-medium underline decoration-accent decoration-2 underline-offset-4";

export function Orders() {
  const orders = useAsync("orders", async () => {
    const list = await services.orders.list();
    const ideas = await services.ideas.list({ ids: [...new Set(list.map((o) => o.ideaId))] });
    return list.map((order) => ({ order, idea: ideas.find((i) => i.id === order.ideaId) }));
  });

  if (orders.status === "loading") return <Loading label="Loading your orders" />;
  if (orders.status === "error") return <ErrorState error={orders.error} onRetry={() => orders.reload()} />;
  if (!orders.data.length) {
    return (
      <EmptyState title="You have no orders yet" action={<Button href="/ideas">Browse all ideas</Button>}>
        Your payments and their status will appear here.
      </EmptyState>
    );
  }
  return (
    <ul className="space-y-4">
      {orders.data.map(({ order, idea }) => (
        <li key={order.id} className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-semibold">{idea?.title ?? "Idea no longer listed"}</h2>
              <p className="mt-1 break-all text-sm text-mute">Reference: {order.reference}</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm">
              <span aria-hidden className={`h-2 w-2 rounded-full ${statuses[order.status].dot}`} />
              {statuses[order.status].label}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="font-semibold">{formatNaira(order.amountKobo)}</span>
            <time dateTime={order.createdAt} className="text-mute">
              {formatDate(order.createdAt)}
            </time>
            {order.state && <span className="text-mute">{order.state}</span>}
            {order.status === "paid" && idea && (
              <Link href={`/dashboard/ideas/${idea.slug}`} className={linkClass}>
                Open pack
              </Link>
            )}
            {order.status === "pending" && (
              <Link href={`/checkout/callback?reference=${encodeURIComponent(order.reference)}`} className={linkClass}>
                Check payment
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
