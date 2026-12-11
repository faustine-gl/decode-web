export function Monogramme({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M16 2.5 28.5 29.5h-5.1L16 12.8 8.6 29.5H3.5L16 2.5Zm-4.85 17.7h9.7l-1.5 3.4h-6.7l-1.5-3.4Z"
      />
    </svg>
  );
}
