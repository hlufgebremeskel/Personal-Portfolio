interface StatusIndicatorProps {
  status: string;
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  return (
    <p className="inline-flex items-center gap-2.5 font-sans text-[0.875rem] leading-snug text-mist">
      <span
        aria-hidden="true"
        className="status-dot-pulse inline-block h-2 w-2 shrink-0 rounded-full bg-status"
      />
      <span>{status}</span>
    </p>
  );
}
