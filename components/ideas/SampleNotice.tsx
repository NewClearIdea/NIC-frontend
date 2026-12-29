import { services } from "@/lib/services";

export function SampleNotice() {
  if (!services.sampleData) return null;
  return (
    <p className="mb-6 rounded-xl border border-accent bg-accent/10 px-4 py-3 text-sm">
      Sample content. All ideas, figures, dates and suppliers shown here are examples, not checked research.
    </p>
  );
}
