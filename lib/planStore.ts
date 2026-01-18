"use client";

import type { Plan, PlanStore } from "@/lib/types";

const STORAGE_KEY = "plan_vault.v1";
const EVENT_NAME = "plan_vault:changed";

function emptyStore(): PlanStore {
  return { version: 1, plans: [] };
}

export function loadStore(): PlanStore {
  if (typeof window === "undefined") return emptyStore();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();

    const parsed = JSON.parse(raw) as PlanStore;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.plans)) {
      return emptyStore();
    }

    return parsed;
  } catch {
    return emptyStore();
  }
}

export function saveStore(store: PlanStore): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function loadPlans(): Plan[] {
  return loadStore().plans;
}

export function savePlans(plans: Plan[]): void {
  saveStore({ version: 1, plans });
}

export function upsertPlan(plan: Plan): void {
  const plans = loadPlans();
  const idx = plans.findIndex((p) => p.id === plan.id);
  if (idx >= 0) plans[idx] = plan;
  else plans.unshift(plan);
  savePlans(plans);
}

export function deletePlan(planId: string): void {
  const plans = loadPlans().filter((p) => p.id !== planId);
  savePlans(plans);
}
