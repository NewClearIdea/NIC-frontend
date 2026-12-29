"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { formatNaira } from "@/lib/money";
import { services, type IdeaPreview, type TestOutcome } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "../auth/AuthProvider";
import { IdeaNotFound } from "../ideas/IdeaNotFound";
import { PackNotice } from "../ideas/PackNotice";
import { StateSlots, useSlots } from "../ideas/StateSlots";
import { useOwned } from "../ideas/useOwned";
import { Button } from "../ui/Button";
import { FormMessage, SubmitButton, useForm } from "../ui/Form";
import { PageTitle } from "../ui/Page";
import { EmptyState, ErrorState, Loading } from "../ui/States";

const outcomes: { value: TestOutcome; label: string }[] = [
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "pending", label: "Pending" },
];

export function Checkout({ slug }: { slug: string }) {
  const idea = useAsync(slug, () => services.ideas.getPreview(slug));
  const owned = useOwned();

  if (idea.status === "error") {
    return idea.error.code === "NOT_FOUND" ? <IdeaNotFound /> : <ErrorState error={idea.error} onRetry={() => idea.reload()} />;
  }
  if (idea.status === "loading" || !owned.ready) return <Loading label="Loading your order" rows={2} />;

  return (
    <div className="mx-auto max-w-xl">
      <PageTitle title="Checkout" />
      {owned.has(idea.data.id) ? (
        <EmptyState title="You already own this pack" action={<Button href={`/dashboard/ideas/${slug}`}>Open pack</Button>}>
          There is nothing to pay.
        </EmptyState>
      ) : (
        <OrderForm idea={idea.data} />
      )}
    </div>
  );
}

function OrderForm({ idea }: { idea: IdeaPreview }) {
  const [state, setState] = useState(useSearchParams().get("state") ?? "");
  const { user } = useAuth();
  const view = useSlots(idea, state);
  const [leaving, setLeaving] = useState(false);

  const { formError, busy, formProps } = useForm(
    () => ({}),
    async ({ outcome }) => {
      const order = await services.orders.create({ ideaId: idea.id, state: view.limited ? state : null });
      const { redirectUrl } = await services.payments.start({
        reference: order.reference,
        testOutcome: services.payments.testMode ? (outcome as TestOutcome) : undefined,
      });
      setLeaving(true);
      window.location.assign(redirectUrl);
    },
  );

  return (
    <form {...formProps} className="space-y-6 rounded-2xl border border-line bg-surface p-5 md:p-8">
      <section>
        <h2 className="mb-4 text-lg font-semibold">Order summary</h2>
        <dl className="space-y-3">
          <Row label="Pack">{idea.title}</Row>
          <Row label="Account">{user?.email}</Row>
          <div className="border-t border-line pt-3 text-lg font-semibold">
            <Row label="Total">{formatNaira(idea.priceKobo)}</Row>
          </div>
        </dl>
      </section>

      {view.limited && <StateSlots idea={idea} state={state} onChange={setState} view={view} />}

      {services.payments.testMode && (
        <fieldset className="rounded-xl border border-dashed border-mute/50 p-4">
          <legend className="px-1 text-sm font-medium">Test payment result</legend>
          <p className="mb-3 text-sm text-mute">This is a test checkout. No money is taken.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {outcomes.map((o, i) => (
              <label key={o.value} className="flex items-center gap-2 text-sm">
                <input type="radio" name="outcome" value={o.value} defaultChecked={i === 0} className="h-5 w-5 accent-accent" />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <PackNotice />
      <FormMessage>{formError}</FormMessage>
      <SubmitButton busy={busy || leaving} disabled={!view.ok}>
        Pay {formatNaira(idea.priceKobo)}
      </SubmitButton>
    </form>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
      <dt className="text-mute">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  );
}
