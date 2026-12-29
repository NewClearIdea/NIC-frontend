"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { Button, buttonClass } from "../ui/Button";
import { PageTitle } from "../ui/Page";
import { ErrorState, Loading } from "../ui/States";

const MAX_CHECKS = 5;
const CHECK_EVERY_MS = 3000;

export function PaymentResult() {
  // The URL only says which order to look up. The service decides its status.
  const reference = useSearchParams().get("reference");
  const [checks, setChecks] = useState(0);
  const result = useAsync(reference, async () => {
    const order = await services.orders.getByReference(reference!);
    const [idea] = await services.ideas.list({ ids: [order.ideaId] });
    return { order, idea };
  });
  const { reload } = result;
  const pending = result.data?.order.status === "pending";

  useEffect(() => {
    if (!pending || checks >= MAX_CHECKS) return;
    const id = setTimeout(() => {
      setChecks((n) => n + 1);
      reload(true);
    }, CHECK_EVERY_MS);
    return () => clearTimeout(id);
  }, [pending, checks, reload]);

  const orders = (
    <Button href="/dashboard/orders" variant="ghost">
      View orders
    </Button>
  );

  if (!reference || result.error?.code === "NOT_FOUND") {
    return (
      <Result title="Order not found" actions={orders}>
        We could not find this order on your account. If you have paid, check your orders before you try again.
      </Result>
    );
  }
  if (result.status === "loading") return <Loading label="Checking your payment" rows={1} />;
  if (result.status === "error") return <ErrorState error={result.error} onRetry={() => reload()} />;

  const { order, idea } = result.data;
  const ref = <p className="mt-4 text-sm">Reference: {order.reference}</p>;

  if (order.status === "paid") {
    return (
      <Result
        title="Payment received"
        actions={
          <>
            <Button href={idea ? `/dashboard/ideas/${idea.slug}` : "/dashboard"}>Open pack</Button>
            {orders}
          </>
        }
      >
        {idea ? `${idea.title} is now in your account.` : "Your pack is now in your account."}
        {ref}
      </Result>
    );
  }
  if (order.status === "pending") {
    return (
      <Result
        title="Payment pending"
        actions={
          <>
            <button type="button" className={buttonClass()} onClick={() => reload()}>
              Check again
            </button>
            {orders}
          </>
        }
      >
        We are waiting for confirmation of your payment. This can take a few minutes. Please do not pay again yet.
        {ref}
      </Result>
    );
  }
  if (order.status === "refunded") {
    return (
      <Result title="Payment refunded" actions={orders}>
        This order was refunded, so the pack is no longer in your account.
        {ref}
      </Result>
    );
  }
  const retry = idea && `/checkout/${idea.slug}${order.state ? `?state=${encodeURIComponent(order.state)}` : ""}`;
  return (
    <Result
      title="Payment failed"
      actions={
        <>
          {retry && <Button href={retry}>Try again</Button>}
          {orders}
        </>
      }
    >
      Your payment did not go through and the pack was not added to your account.
      {ref}
    </Result>
  );
}

function Result({ title, children, actions }: { title: string; children: React.ReactNode; actions: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-xl">
      <div role="status">
        <PageTitle title={title}>{children}</PageTitle>
      </div>
      <div className="flex flex-wrap gap-3">{actions}</div>
    </div>
  );
}
