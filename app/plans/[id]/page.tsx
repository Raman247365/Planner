"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { GlassPanel } from "@/components/GlassPanel";
import { SubPlanTree } from "@/components/SubPlanTree";
import type { Plan, PlanPriority, PlanStatus, StoredImage } from "@/lib/types";
import { deletePlan, loadPlans, upsertPlan } from "@/lib/planStore";
import { computePlanProgress } from "@/lib/planLogic";
import { ImagePicker } from "@/components/ImagePicker";
import { nowIso } from "@/lib/ids";

function findPlan(planId: string): Plan | null {
  const plans = loadPlans();
  return plans.find((p) => p.id === planId) ?? null;
}

export default function PlanDetailPage(props: { params: { id: string } }) {
  const router = useRouter();
  const [plan, setPlan] = useState<Plan | null>(() => findPlan(props.params.id));

  const progress = useMemo(() => (plan ? computePlanProgress(plan) : 0), [plan]);

  if (!plan) {
    return (
      <div>
        <AppHeader
          title="Plan not found"
          right={
            <button
              type="button"
              onClick={() => router.push("/")}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 hover:border-white/20"
            >
              Back
            </button>
          }
        />
        <main className="mx-auto w-full max-w-3xl px-6 py-10">
          <GlassPanel className="p-6">
            <div className="text-sm text-white/70">
              This plan doesn’t exist (or was deleted).
            </div>
          </GlassPanel>
        </main>
      </div>
    );
  }

  const persist = (next: Plan) => {
    setPlan(next);
    upsertPlan(next);
  };

  const setField = <K extends keyof Plan>(key: K, value: Plan[K]) => {
    const now = nowIso();
    persist({ ...plan, [key]: value, updatedAt: now });
  };

  const addToGallery = (imgs: StoredImage[]) => {
    const now = nowIso();
    persist({ ...plan, gallery: [...imgs, ...plan.gallery], updatedAt: now });
  };

  return (
    <div>
      <AppHeader
        title={plan.title}
        subtitle={`${progress}% complete · ${plan.status} · ${plan.priority}`}
        right={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 hover:border-white/20"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                deletePlan(plan.id);
                router.push("/");
              }}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 hover:border-white/20"
            >
              Delete
            </button>
          </div>
        }
      />

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6">
            <GlassPanel>
              <div className="p-6">
                <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
                  <div className="space-y-4">
                    <label className="block">
                      <div className="mb-2 text-sm text-white/70">Title</div>
                      <input
                        value={plan.title}
                        onChange={(e) => setField("title", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none placeholder:text-white/30 focus:border-white/20"
                      />
                    </label>

                    <label className="block">
                      <div className="mb-2 text-sm text-white/70">Summary</div>
                      <input
                        value={plan.summary ?? ""}
                        onChange={(e) => setField("summary", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
                      />
                    </label>

                    <label className="block">
                      <div className="mb-2 text-sm text-white/70">Description</div>
                      <textarea
                        value={plan.description ?? ""}
                        onChange={(e) => setField("description", e.target.value)}
                        className="min-h-[120px] w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
                      />
                    </label>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block">
                        <div className="mb-2 text-sm text-white/70">Status</div>
                        <select
                          value={plan.status}
                          onChange={(e) => setField("status", e.target.value as PlanStatus)}
                          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
                        >
                          <option value="idea">Idea</option>
                          <option value="active">Active</option>
                          <option value="paused">Paused</option>
                          <option value="completed">Completed</option>
                        </select>
                      </label>

                      <label className="block">
                        <div className="mb-2 text-sm text-white/70">Priority</div>
                        <select
                          value={plan.priority}
                          onChange={(e) => setField("priority", e.target.value as PlanPriority)}
                          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-semibold">Progress</div>
                          <div className="text-xs text-white/60">Auto from sub-plans</div>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-sm font-semibold">
                          {progress}%
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <ImagePicker
                        label="Set/replace cover image"
                        onAdd={(imgs) => setField("coverImage", imgs[0])}
                      />
                      {plan.coverImage ? (
                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                          <img
                            src={plan.coverImage.dataUrl}
                            alt={plan.coverImage.name}
                            className="h-44 w-full object-cover"
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Gallery</div>
                    <div className="text-xs text-white/60">Attach photos to the plan</div>
                  </div>
                  <div className="w-[260px] max-w-full">
                    <ImagePicker label="Add images" multiple onAdd={addToGallery} />
                  </div>
                </div>

                {plan.gallery.length ? (
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {plan.gallery.map((img) => (
                      <div
                        key={img.id}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                      >
                        <img src={img.dataUrl} alt={img.name} className="h-40 w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const now = nowIso();
                            persist({
                              ...plan,
                              gallery: plan.gallery.filter((x) => x.id !== img.id),
                              updatedAt: now,
                            });
                          }}
                          className="absolute right-2 top-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs text-white/80 opacity-0 transition group-hover:opacity-100"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/70">
                    No gallery images yet.
                  </div>
                )}
              </div>
            </GlassPanel>

            <GlassPanel className="p-6">
              <SubPlanTree
                nodes={plan.subPlans}
                onChange={(next) => {
                  const now = nowIso();
                  persist({ ...plan, subPlans: next, updatedAt: now });
                }}
              />
            </GlassPanel>
          </div>

          <div className="space-y-6">
            <GlassPanel className="p-6">
              <div className="space-y-3">
                <div>
                  <div className="text-sm font-semibold">Meta</div>
                  <div className="text-xs text-white/60">Dates, tags, quick edits</div>
                </div>

                <label className="block">
                  <div className="mb-2 text-sm text-white/70">Category</div>
                  <input
                    value={plan.category ?? ""}
                    onChange={(e) => setField("category", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
                  />
                </label>

                <label className="block">
                  <div className="mb-2 text-sm text-white/70">Tags (comma separated)</div>
                  <input
                    value={plan.tags.join(", ")}
                    onChange={(e) => {
                      const parts = e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean);
                      setField("tags", Array.from(new Set(parts)));
                    }}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
                  />
                </label>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <div className="mb-2 text-sm text-white/70">Start date</div>
                    <input
                      type="date"
                      value={plan.startDate ?? ""}
                      onChange={(e) => setField("startDate", e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-2 text-sm text-white/70">Target date</div>
                    <input
                      type="date"
                      value={plan.targetDate ?? ""}
                      onChange={(e) => setField("targetDate", e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
                    />
                  </label>
                </div>

                <div className="pt-2 text-xs text-white/50">
                  Created {new Date(plan.createdAt).toLocaleString()}
                  <br />
                  Updated {new Date(plan.updatedAt).toLocaleString()}
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </main>
    </div>
  );
}
