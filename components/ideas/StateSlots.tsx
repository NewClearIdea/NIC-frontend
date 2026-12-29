"use client";
import { services, type IdeaPreview } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { StateField } from "../ui/Form";

/** State choice for ideas with a limit. `ok` is true once the user can buy. */
export function useSlots(idea: IdeaPreview | undefined, state: string) {
  const limited = !!idea && idea.slotsPerState !== null;
  const chosen = limited && idea.states.includes(state);
  const slots = useAsync(chosen ? `${idea.slug}:${state}` : null, () => services.ideas.getSlotsLeft(idea!.slug, state));
  return { limited, chosen, slots, ok: !!idea && (!limited || (chosen && (slots.data ?? 0) > 0)) };
}

export function StateSlots({
  idea,
  state,
  onChange,
  view: { chosen, slots },
}: {
  idea: IdeaPreview;
  state: string;
  onChange: (state: string) => void;
  view: ReturnType<typeof useSlots>;
}) {
  return (
    <div>
      <StateField
        label="State you will open in"
        options={idea.states}
        value={idea.states.includes(state) ? state : ""}
        onChange={(e) => onChange(e.target.value)}
      />
      <div role="status" className="mt-2 min-h-5 text-sm">
        {!chosen && <span className="text-mute">We limit this pack in each state. Choose one to see the slots left.</span>}
        {chosen && slots.status === "loading" && <span className="text-mute">Checking slots…</span>}
        {slots.status === "ready" &&
          (slots.data > 0
            ? `${slots.data} of ${idea.slotsPerState} slots left in ${state}.`
            : `No slots left in ${state}. Choose another state.`)}
        {slots.status === "error" && (
          <>
            {slots.error.message}{" "}
            <button type="button" className="font-medium underline" onClick={() => slots.reload()}>
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
