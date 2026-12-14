export default function WinLogo({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="9.4" height="9.4" rx="1" fill="currentColor" />
      <rect x="13.1" y="1.5" width="9.4" height="9.4" rx="1" fill="currentColor" />
      <rect x="1.5" y="13.1" width="9.4" height="9.4" rx="1" fill="currentColor" />
      <rect x="13.1" y="13.1" width="9.4" height="9.4" rx="1" fill="currentColor" />
    </svg>
  );
}
