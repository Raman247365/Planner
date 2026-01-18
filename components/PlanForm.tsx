"use client";

import { useMemo, useState } from "react";
import type { Plan, PlanPriority, PlanStatus, StoredImage } from "@/lib/types";
import { newId, nowIso } from "@/lib/ids";
import { ImagePicker } from "@/components/ImagePicker";

function parseTags(input: string): string[] {
  const parts = input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return Array.from(new Set(parts));
}

export function PlanForm(props: {
  initial?: Partial<Plan>;
  onSave: (plan: Plan) => void;
  submitLabel: string;
}) {
  const initial = props.initial ?? {};

  const [title, setTitle] = useState(initial.title ?? "");
  const [summary, setSummary] = useState(initial.summary ?? "");
  const [description, setDescription] = useState(initial.description ?? "");
  const [status, setStatus] = useState<PlanStatus>(initial.status ?? "active");
  const [priority, setPriority] = useState<PlanPriority>(initial.priority ?? "medium");
  const [tagText, setTagText] = useState((initial.tags ?? []).join(", "));
  const [category, setCategory] = useState(initial.category ?? "");
  const [startDate, setStartDate] = useState(initial.startDate ?? "");
  const [targetDate, setTargetDate] = useState(initial.targetDate ?? "");
  const [cover, setCover] = useState<StoredImage | undefined>(initial.coverImage);
  const [gallery, setGallery] = useState<StoredImage[]>(initial.gallery ?? []);

  const canSave = useMemo(() => title.trim().length > 0, [title]);

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSave) return;

        const now = nowIso();
        const plan: Plan = {
          id: initial.id ?? newId(),
          title: title.trim(),
          summary: summary.trim() || undefined,
          description: description.trim() || undefined,
          status,
          priority,
          tags: parseTags(tagText),
          category: category.trim() || undefined,
          startDate: startDate || undefined,
          targetDate: targetDate || undefined,
          coverImage: cover,
          gallery,
          subPlans: initial.subPlans ?? [],
          createdAt: initial.createdAt ?? now,
          updatedAt: now,
        };

        props.onSave(plan);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <div className="mb-2 text-sm text-white/70">Title</div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none placeholder:text-white/30 focus:border-white/20"
            placeholder="e.g. Build my 2026 roadmap"
          />
        </label>

        <label className="block md:col-span-2">
          <div className="mb-2 text-sm text-white/70">Summary</div>
          <input
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
            placeholder="One-line description"
          />
        </label>

        <label className="block md:col-span-2">
          <div className="mb-2 text-sm text-white/70">Description</div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[120px] w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
            placeholder="Add details, links, constraints, notes..."
          />
        </label>

        <label className="block">
          <div className="mb-2 text-sm text-white/70">Status</div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as PlanStatus)}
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
            value={priority}
            onChange={(e) => setPriority(e.target.value as PlanPriority)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label className="block">
          <div className="mb-2 text-sm text-white/70">Category</div>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
            placeholder="Personal / Work / Fitness"
          />
        </label>

        <label className="block">
          <div className="mb-2 text-sm text-white/70">Tags (comma separated)</div>
          <input
            value={tagText}
            onChange={(e) => setTagText(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
            placeholder="2026, deep-work, learning"
          />
        </label>

        <label className="block">
          <div className="mb-2 text-sm text-white/70">Start date</div>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
          />
        </label>

        <label className="block">
          <div className="mb-2 text-sm text-white/70">Target date</div>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
          />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <ImagePicker
            label="Cover image"
            onAdd={(imgs) => setCover(imgs[0])}
          />
          {cover ? (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <img src={cover.dataUrl} alt={cover.name} className="h-44 w-full object-cover" />
            </div>
          ) : null}
        </div>

        <div className="space-y-3">
          <ImagePicker
            label="Gallery images"
            multiple
            onAdd={(imgs) => setGallery((g) => [...imgs, ...g])}
          />
          {gallery.length ? (
            <div className="grid grid-cols-3 gap-2">
              {gallery.slice(0, 9).map((img) => (
                <div
                  key={img.id}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5"
                >
                  <img src={img.dataUrl} alt={img.name} className="h-20 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setGallery((g) => g.filter((x) => x.id !== img.id))}
                    className="absolute right-1 top-1 rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-xs text-white/80 opacity-0 transition group-hover:opacity-100"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={!canSave}
          className="rounded-xl border border-white/10 bg-white/10 px-5 py-2.5 text-sm font-medium text-white/90 hover:border-white/20 disabled:opacity-50"
        >
          {props.submitLabel}
        </button>
      </div>
    </form>
  );
}
