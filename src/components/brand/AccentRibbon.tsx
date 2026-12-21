export function AccentRibbon({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`h-[3px] w-full bg-[linear-gradient(90deg,#1E3A8A_0%,#1E3A8A_40%,#DC2626_62%,#E11D74_82%,#0D9488_100%)] ${className}`}
    />
  );
}
