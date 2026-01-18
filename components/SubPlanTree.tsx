"use client";

import { newId, nowIso } from "@/lib/ids";
import type { PlanPriority, SubPlan } from "@/lib/types";

function nextPriority(priority: PlanPriority): PlanPriority {
  if (priority === "low") return "medium";
  if (priority === "medium") return "high";
  return "low";
}

export function SubPlanTree(props: {
  nodes: SubPlan[];
  onChange: (next: SubPlan[]) => void;
}) {
  const addRoot = () => {
    const now = nowIso();
    const node: SubPlan = {
      id: newId(),
      title: "New sub-plan",
      description: "",
      status: "todo",
      priority: "medium",
      dueDate: undefined,
      images: [],
      children: [],
      createdAt: now,
      updatedAt: now,
    };

    props.onChange([node, ...props.nodes]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Sub-Plans</div>
          <div className="text-xs text-white/60">Nest features under your plan.</div>
        </div>
        <button
          type="button"
          onClick={addRoot}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90 hover:border-white/20"
        >
          Add sub-plan
        </button>
      </div>

      <div className="space-y-3">
        {props.nodes.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/70">
            No sub-plans yet.
          </div>
        ) : (
          props.nodes.map((n) => (
            <Node
              key={n.id}
              node={n}
              depth={0}
              onUpdate={(updated) => {
                const next = props.nodes.map((x) => (x.id === updated.id ? updated : x));
                props.onChange(next);
              }}
              onDelete={() => {
                props.onChange(props.nodes.filter((x) => x.id !== n.id));
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

function Node(props: {
  node: SubPlan;
  depth: number;
  onUpdate: (node: SubPlan) => void;
  onDelete: () => void;
}) {
  const addChild = () => {
    const now = nowIso();
    const child: SubPlan = {
      id: newId(),
      title: "New sub-plan",
      description: "",
      status: "todo",
      priority: "medium",
      dueDate: undefined,
      images: [],
      children: [],
      createdAt: now,
      updatedAt: now,
    };

    props.onUpdate({
      ...props.node,
      updatedAt: now,
      children: [child, ...props.node.children],
    });
  };

  const pad = Math.min(props.depth * 14, 56);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3" style={{ paddingLeft: 16 + pad }}>
        <select
          className="rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-xs text-white/90"
          value={props.node.status}
          onChange={(e) => {
            const now = nowIso();
            props.onUpdate({
              ...props.node,
              status: e.target.value as SubPlan["status"],
              updatedAt: now,
            });
          }}
        >
          <option value="todo">Todo</option>
          <option value="doing">Doing</option>
          <option value="done">Done</option>
        </select>

        <button
          type="button"
          onClick={() => {
            const now = nowIso();
            props.onUpdate({
              ...props.node,
              priority: nextPriority(props.node.priority),
              updatedAt: now,
            });
          }}
          className="rounded-lg border border-white/10 bg-black/30 px-2 py-1 text-xs text-white/80 hover:border-white/20"
          title="Cycle priority"
        >
          {props.node.priority}
        </button>

        <input
          value={props.node.title}
          onChange={(e) => {
            const now = nowIso();
            props.onUpdate({ ...props.node, title: e.target.value, updatedAt: now });
          }}
          className="min-w-[220px] flex-1 rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-white/20"
        />

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={addChild}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white/80 hover:border-white/20"
          >
            Add child
          </button>
          <button
            type="button"
            onClick={props.onDelete}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white/80 hover:border-white/20"
          >
            Delete
          </button>
        </div>
      </div>

      {props.node.children.length ? (
        <div className="space-y-2 pb-3">
          {props.node.children.map((c) => (
            <Node
              key={c.id}
              node={c}
              depth={props.depth + 1}
              onUpdate={(childUpdated) => {
                const now = nowIso();
                const nextChildren = props.node.children.map((x) =>
                  x.id === childUpdated.id ? childUpdated : x
                );
                props.onUpdate({
                  ...props.node,
                  children: nextChildren,
                  updatedAt: now,
                });
              }}
              onDelete={() => {
                const now = nowIso();
                props.onUpdate({
                  ...props.node,
                  children: props.node.children.filter((x) => x.id !== c.id),
                  updatedAt: now,
                });
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
