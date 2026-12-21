const PATHS = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  tuner: "M4 10v4M8 7v10M12 3v18M16 7v10M20 10v4",
  metronome: "M9 2h6M12 14V9M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16",
  chords: "M3 6h12M3 11h12M3 16h7M18 16V7h3M18 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  repertoire: "M7 3h14v14H7zM3 7v14h14M12 12h5M12 8h5",
  recorder: "M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3M6 11a6 6 0 0 0 12 0M12 17v4",
  play: "M7 4.5v15l12-7.5z",
  stop: "M6 6h12v12H6z",
  arrow: "M4 12h16M13 5l7 7-7 7",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6L6 18",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  download: "M12 4v11M7 11l5 5 5-5M5 20h14",
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const solid = name === "play" || name === "stop";
  return (
    <svg viewBox="0 0 24 24" className={className} fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
