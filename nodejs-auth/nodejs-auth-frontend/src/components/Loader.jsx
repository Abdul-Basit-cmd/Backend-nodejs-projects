// ─────────────────────────────────────────────
//  LOADER  –  src/components/Loader.js
// ─────────────────────────────────────────────

export default function Loader({ fullscreen = false, size = "md" }) {
  const sizes = {
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-[3px]",
  };

  const spinner = (
    <div
      className={`
        ${sizes[size]}
        rounded-full
        border-ink-600
        border-t-volt-500
        spin-slow
      `}
    />
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-ink-950 flex flex-col items-center justify-center gap-4 z-50">
        {spinner}
        <p className="text-ash-400 font-display text-sm tracking-wider uppercase">
          Loading
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      {spinner}
    </div>
  );
}
