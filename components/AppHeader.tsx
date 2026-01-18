"use client";

import Link from "next/link";

export function AppHeader(props: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
          >
            <div className="absolute inset-0 rounded-xl bg-[radial-gradient(120%_120%_at_0%_0%,rgba(34,211,238,0.35),transparent_60%)] opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative font-mono text-sm text-white/90">PV</span>
          </Link>
          <div>
            <div className="text-base font-semibold tracking-tight">{props.title}</div>
            {props.subtitle ? (
              <div className="text-sm text-white/60">{props.subtitle}</div>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-3">{props.right}</div>
      </div>
    </header>
  );
}
