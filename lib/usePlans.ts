"use client";

import { useEffect, useState } from "react";
import type { Plan } from "@/lib/types";
import { loadPlans } from "@/lib/planStore";

export function usePlans(): { plans: Plan[]; refresh: () => void } {
  const [plans, setPlans] = useState<Plan[]>([]);

  const refresh = () => {
    setPlans(loadPlans());
  };

  useEffect(() => {
    refresh();

    const onStorage = (e: StorageEvent) => {
      if (e.key) refresh();
    };

    const onCustom = () => {
      refresh();
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("plan_vault:changed", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("plan_vault:changed", onCustom);
    };
  }, []);

  return { plans, refresh };
}
