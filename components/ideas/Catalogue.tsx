"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { budgets, categories, readFilters, sorts, toQuery } from "@/lib/catalogue";
import { states } from "@/lib/content";
import { services } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { buttonClass } from "../ui/Button";
import { Field, SelectField } from "../ui/Form";
import { EmptyState, ErrorState, Loading } from "../ui/States";
import { IdeaCard } from "./IdeaCard";
import { SampleNotice } from "./SampleNotice";
import { useOwned } from "./useOwned";

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

/** Updates the address bar without a page request. Next keeps useSearchParams in step. */
function setParam(name: string, value: string) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(name, value);
  else params.delete(name);
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

export function Catalogue() {
  const filters = readFilters(useSearchParams());
  const ideas = useAsync(JSON.stringify(filters), () => services.ideas.list(toQuery(filters)));
  const owned = useOwned();
  const filtered = !!(filters.q || filters.category || filters.budget || filters.state);
  const count = ideas.data?.length ?? 0;

  const select = (name: "category" | "budget" | "state" | "sort") => ({
    name,
    value: filters[name],
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => setParam(name, e.target.value),
  });

  return (
    <>
      <SampleNotice />
      <form
        role="search"
        aria-label="Filter ideas"
        onSubmit={(e) => e.preventDefault()}
        className="mb-8 grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="sm:col-span-2 lg:col-span-4">
          <SearchBox value={filters.q} />
        </div>
        <SelectField label="Category" {...select("category")}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </SelectField>
        <SelectField label="Start-up budget" {...select("budget")}>
          <option value="">Any budget</option>
          {budgets.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </SelectField>
        <SelectField label="State" {...select("state")}>
          <option value="">Any state</option>
          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </SelectField>
        <SelectField label="Sort by" {...select("sort")}>
          {sorts.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </SelectField>
      </form>

      <p role="status" className="mb-4 min-h-5 text-sm text-mute">
        {ideas.status === "ready" && `${count} ${count === 1 ? "idea" : "ideas"}`}
      </p>

      {ideas.status === "loading" && <Loading label="Loading ideas" rows={6} className={grid} />}
      {ideas.status === "error" && <ErrorState error={ideas.error} onRetry={() => ideas.reload()} />}
      {ideas.status === "ready" &&
        (ideas.data.length ? (
          <div className={grid}>
            {ideas.data.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} owned={owned.has(idea.id)} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={filtered ? "No ideas match these filters" : "No ideas yet"}
            action={
              filtered && (
                <button
                  type="button"
                  className={buttonClass("ghost")}
                  onClick={() => window.history.replaceState(null, "", window.location.pathname)}
                >
                  Clear filters
                </button>
              )
            }
          >
            {filtered ? "Try a wider budget or another state." : "Please check back soon."}
          </EmptyState>
        ))}
    </>
  );
}

function SearchBox({ value }: { value: string }) {
  const [text, setText] = useState(value);
  const written = useRef(value);

  // Follow changes made elsewhere, such as "Clear filters"
  useEffect(() => {
    if (value === written.current) return;
    written.current = value;
    setText(value);
  }, [value]);

  useEffect(() => {
    const next = text.trim().slice(0, 100);
    if (next === written.current) return;
    const id = setTimeout(() => {
      written.current = next;
      setParam("q", next);
    }, 300);
    return () => clearTimeout(id);
  }, [text]);

  return <Field label="Search" name="q" type="search" maxLength={100} value={text} onChange={(e) => setText(e.target.value)} />;
}
