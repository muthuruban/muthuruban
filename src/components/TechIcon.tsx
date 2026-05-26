import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

type TechIconProps = {
  name: string;
  iconUrl?: string;
  fallback?: string;
  className?: string;
};

function fallbackFromName(name: string) {
  return name
    .split(/[\s/-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 5)
    .toUpperCase();
}

function FallbackBadge({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-5 min-w-8 items-center justify-center rounded border border-neonGreen/25 bg-neonGreen/10 px-1 font-mono text-[10px] font-bold leading-none text-neonGreen"
    >
      {label}
    </span>
  );
}

export function TechIcon({ name, iconUrl, fallback, className }: TechIconProps) {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const fallbackLabel = fallback ?? fallbackFromName(name);

  useEffect(() => {
    setHasLoaded(false);
    setHasFailed(false);
  }, [iconUrl]);

  if (!iconUrl || hasFailed) {
    return <FallbackBadge label={fallbackLabel} />;
  }

  return (
    <span className="relative inline-flex shrink-0 items-center justify-center">
      {!hasLoaded && <FallbackBadge label={fallbackLabel} />}
      <img
        src={iconUrl}
        alt={`${name} logo`}
        loading="lazy"
        onLoad={() => setHasLoaded(true)}
        onError={() => setHasFailed(true)}
        className={cn(
          "h-5 w-5 shrink-0 object-contain",
          !hasLoaded && "absolute h-px w-px opacity-0",
          className,
        )}
      />
    </span>
  );
}
