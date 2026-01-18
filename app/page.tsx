"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { GlassPanel } from "@/components/GlassPanel";
import { PlanCard } from "@/components/PlanCard";
import type { PlanPriority, PlanStatus } from "@/lib/types";
import { usePlans } from "@/lib/usePlans";

export default function Home() {
  const { plans } = usePlans();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<PlanStatus | "all">("all");
  const [priority, setPriority] = useState<PlanPriority | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plans
      .filter((p) => (status === "all" ? true : p.status === status))
      .filter((p) => (priority === "all" ? true : p.priority === priority))
      .filter((p) => {
        if (!q) return true;
        const hay = [p.title, p.summary ?? "", p.description ?? "", ...p.tags]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
  }, [plans, priority, query, status]);

  return (
    <div>
      <AppHeader
        title="Plan Vault"
        subtitle="Your futuristic workspace for plans, photos, and sub-plans"
        right={
          <Link
            href="/plans/new"
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 hover:border-white/20"
          >
            New Plan
          </Link>
        }
      />

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="grid gap-6">
          <GlassPanel className="p-5">
            <div className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
              <label className="block">
                <div className="mb-2 text-sm text-white/70">Search</div>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
                  placeholder="Search plans, tags, descriptions..."
                />
              </label>

              <label className="block">
                <div className="mb-2 text-sm text-white/70">Status</div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PlanStatus | "all")}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/90"
                >
                  <option value="all">All</option>
                  <option value="idea">Idea</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                </select>
              </label>

              <label className="block">
                <div className="mb-2 text-sm text-white/70">Priority</div>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as PlanPriority | "all")}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/90"
                >
                  <option value="all">All</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
            </div>
          </GlassPanel>

          {filtered.length === 0 ? (
            <GlassPanel className="p-10">
              <div className="mx-auto max-w-xl text-center">
                <div className="text-lg font-semibold tracking-tight">
                  Your vault is empty.
                </div>
                <div className="mt-2 text-sm text-white/60">
                  Create a plan, add a cover photo, and break it down into sub-plans.
                </div>
                <div className="mt-6">
                  <Link
                    href="/plans/new"
                    className="inline-flex rounded-xl border border-white/10 bg-white/10 px-5 py-2.5 text-sm font-medium text-white/90 hover:border-white/20"
                  >
                    Create your first plan
                  </Link>
                </div>
              </div>
            </GlassPanel>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <PlanCard key={p.id} plan={p} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
