export type PlanStatus = "idea" | "active" | "paused" | "completed";

export type PlanPriority = "low" | "medium" | "high";

export type SubPlanStatus = "todo" | "doing" | "done";

export type StoredImage = {
  id: string;
  name: string;
  type: string;
  dataUrl: string;
  createdAt: string;
};

export type SubPlan = {
  id: string;
  title: string;
  description?: string;
  status: SubPlanStatus;
  priority: PlanPriority;
  dueDate?: string;
  images: StoredImage[];
  children: SubPlan[];
  createdAt: string;
  updatedAt: string;
};

export type Plan = {
  id: string;
  title: string;
  summary?: string;
  description?: string;
  status: PlanStatus;
  priority: PlanPriority;
  tags: string[];
  category?: string;
  startDate?: string;
  targetDate?: string;
  coverImage?: StoredImage;
  gallery: StoredImage[];
  subPlans: SubPlan[];
  createdAt: string;
  updatedAt: string;
};

export type PlanStore = {
  version: 1;
  plans: Plan[];
};
