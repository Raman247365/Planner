import type { Plan, SubPlan } from "@/lib/types";

export function flattenSubPlans(nodes: SubPlan[]): SubPlan[] {
  const out: SubPlan[] = [];
  const walk = (items: SubPlan[]) => {
    for (const item of items) {
      out.push(item);
      if (item.children.length) walk(item.children);
    }
  };
  walk(nodes);
  return out;
}

export function computePlanProgress(plan: Plan): number {
  const all = flattenSubPlans(plan.subPlans);
  if (all.length === 0) return plan.status === "completed" ? 100 : 0;
  const done = all.filter((s) => s.status === "done").length;
  return Math.round((done / all.length) * 100);
}

export function findSubPlan(
  nodes: SubPlan[],
  id: string
): { parent: SubPlan | null; node: SubPlan } | null {
  const walk = (items: SubPlan[], parent: SubPlan | null): any => {
    for (const item of items) {
      if (item.id === id) return { parent, node: item };
      const found = walk(item.children, item);
      if (found) return found;
    }
    return null;
  };

  return walk(nodes, null);
}

export function updateSubPlan(
  nodes: SubPlan[],
  id: string,
  updater: (node: SubPlan) => SubPlan
): SubPlan[] {
  const map = (items: SubPlan[]): SubPlan[] =>
    items.map((item) => {
      if (item.id === id) return updater(item);
      if (!item.children.length) return item;
      return { ...item, children: map(item.children) };
    });

  return map(nodes);
}

export function deleteSubPlan(nodes: SubPlan[], id: string): SubPlan[] {
  const filter = (items: SubPlan[]): SubPlan[] =>
    items
      .filter((i) => i.id !== id)
      .map((i) => ({ ...i, children: filter(i.children) }));

  return filter(nodes);
}
