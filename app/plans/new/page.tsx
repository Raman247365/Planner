"use client";

import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { GlassPanel } from "@/components/GlassPanel";
import { PlanForm } from "@/components/PlanForm";
import { upsertPlan } from "@/lib/planStore";

export default function NewPlanPage() {
  const router = useRouter();

  return (
    <div>
      <AppHeader
        title="New Plan"
        subtitle="Create a plan with photos and nested sub-plans"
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

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <GlassPanel className="p-6">
          <PlanForm
            submitLabel="Create Plan"
            onSave={(plan) => {
              upsertPlan(plan);
              router.push(`/plans/${plan.id}`);
            }}
          />
        </GlassPanel>
      </main>
    </div>
  );
}
