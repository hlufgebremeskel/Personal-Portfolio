interface StatusIndicatorProps {
  status: string;
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  return (
    <p className="inline-flex items-center gap-2.5 font-sans text-[0.9375rem] leading-snug text-mist">
      <span
        aria-hidden="true"
        className="status-dot-pulse inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-ochre"
      />
      <span>{status}</span>
    </p>
  );
}
