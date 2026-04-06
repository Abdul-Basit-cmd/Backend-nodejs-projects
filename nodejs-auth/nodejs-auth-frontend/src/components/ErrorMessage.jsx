// ─────────────────────────────────────────────
//  ERROR MESSAGE  –  src/components/ErrorMessage.js
// ─────────────────────────────────────────────

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="flex items-start gap-3 bg-ember-500/10 border border-ember-500/30 text-ember-400 rounded-lg px-4 py-3 text-sm font-body animate-fade-in">
      {/* Icon */}
      <svg
        className="w-4 h-4 mt-0.5 shrink-0"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8z"
          fill="currentColor"
          opacity="0.4"
        />
        <path
          d="M7.25 4.75a.75.75 0 011.5 0v3.5a.75.75 0 01-1.5 0v-3.5zM8 10a1 1 0 100 2 1 1 0 000-2z"
          fill="currentColor"
        />
      </svg>
      <span>{message}</span>
    </div>
  );
}
