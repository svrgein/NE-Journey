type ProgressBarProps = {
  percent: number;
  className?: string;
  barClassName?: string;
};

export function ProgressBar({ percent, className, barClassName }: ProgressBarProps) {
  return (
    <div
      className={`clay-inset h-3 w-full overflow-hidden ${className ?? ""}`}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${barClassName ?? "bg-emerald-500"}`}
        style={{
          width: `${percent}%`,
          boxShadow: "inset 0 2px 3px rgba(255,255,255,0.55)",
        }}
      />
    </div>
  );
}
