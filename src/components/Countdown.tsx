import { useEffect, useState } from "react";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeParts(target: number): TimeParts {
  const now = Date.now();
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

interface CountdownProps {
  targetIso: string;
  size?: "lg" | "md";
}

export default function Countdown({ targetIso, size = "lg" }: CountdownProps) {
  const target = new Date(targetIso).getTime();
  const [parts, setParts] = useState<TimeParts>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setParts(getTimeParts(target));
    const interval = setInterval(() => setParts(getTimeParts(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  const units = [
    { label: "DAYS", v: parts.days },
    { label: "HRS", v: parts.hours },
    { label: "MIN", v: parts.minutes },
    { label: "SEC", v: parts.seconds },
  ];

  const numberSize = size === "lg" ? "text-4xl sm:text-5xl md:text-6xl" : "text-2xl sm:text-3xl";
  const labelSize = size === "lg" ? "text-[10px] sm:text-xs" : "text-[9px]";

  return (
    <div
      role="timer"
      aria-label="Countdown to release"
      className="flex items-end justify-center gap-3 sm:gap-5"
    >
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-end gap-3 sm:gap-5">
          <div className="flex flex-col items-center">
            <span
              className={`font-display font-bold leading-none tabular-nums text-primary ${numberSize}`}
            >
              {String(unit.v).padStart(2, "0")}
            </span>
            <span
              className={`mt-1 font-display uppercase tracking-[0.3em] text-foreground/70 ${labelSize}`}
            >
              {unit.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span
              aria-hidden
              className={`pb-6 font-display leading-none text-secondary ${
                size === "lg" ? "text-3xl sm:text-4xl" : "text-xl"
              }`}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
