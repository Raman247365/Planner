export function GlassPanel(props: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.05)_inset] " +
        (props.className ?? "")
      }
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_30%_10%,rgba(168,85,247,0.16),transparent_55%),radial-gradient(80%_80%_at_90%_0%,rgba(34,211,238,0.14),transparent_50%)]" />
      <div className="relative">{props.children}</div>
    </div>
  );
}
