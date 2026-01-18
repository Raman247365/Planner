"use client";

import Link from "next/link";
import type { Plan } from "@/lib/types";
import { computePlanProgress } from "@/lib/planLogic";

function statusLabel(status: Plan["status"]): string {
  switch (status) {
    case "idea":
      return "Idea";
    case "active":
      return "Active";
    case "paused":
      return "Paused";
    case "completed":
      return "Completed";
  }
}

function priorityLabel(priority: Plan["priority"]): string {
  switch (priority) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
  }
}

export function PlanCard(props: { plan: Plan }) {
  const progress = computePlanProgress(props.plan);

  return (
    <Link
      href={`/plans/${props.plan.id}`}
      className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] transition hover:border-white/20"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 bg-[radial-gradient(90%_60%_at_20%_0%,rgba(34,211,238,0.25),transparent_55%),radial-gradient(80%_80%_at_100%_10%,rgba(168,85,247,0.20),transparent_55%)]" />
      <div className="relative">
        <div className="relative h-40 w-full overflow-hidden">
          {props.plan.coverImage ? (
            <img
              src={props.plan.coverImage.dataUrl}
              alt={props.plan.title}
              className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(80%_70%_at_30%_20%,rgba(34,211,238,0.22),transparent_60%),radial-gradient(80%_80%_at_70%_0%,rgba(168,85,247,0.18),transparent_55%),linear-gradient(to_bottom,rgba(255,255,255,0.03),rgba(255,255,255,0.00))]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-base font-semibold tracking-tight">
                {props.plan.title}
              </div>
              <div className="mt-0.5 truncate text-sm text-white/70">
                {props.plan.summary ?? ""}
              </div>
            </div>
            <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-white/10 bg-black/40 text-xs font-semibold">
              {progress}%
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/80">
              {statusLabel(props.plan.status)}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/80">
              {priorityLabel(props.plan.priority)}
            </span>
          </div>
          <div className="text-xs text-white/50">Updated {new Date(props.plan.updatedAt).toLocaleDateString()}</div>
        </div>
      </div>
    </Link>
  );
}
