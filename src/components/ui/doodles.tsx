"use client";

const C = {
  yellow:  "#F2C94C",
  magenta: "#BE185D",
  cyan:    "#0EA5E9",
  orange:  "#EA580C",
  lime:    "#65A30D",
  purple:  "#7C3AED",
};

type DoodleProps = { color?: string; opacity?: number; className?: string };

export function DoodleStar({ color = C.magenta, opacity = 0.18, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="44" height="44" viewBox="0 0 44 44" style={{ opacity }}>
      <line x1="22" y1="2" x2="22" y2="42" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="2" y1="22" x2="42" y2="22" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="5" y1="5" x2="39" y2="39" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="39" y1="5" x2="5" y2="39" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function DoodleCircle({ color = C.cyan, opacity = 0.14, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="64" height="64" viewBox="0 0 64 64" style={{ opacity }}>
      <path d="M 32 5 C 52 3, 61 19, 59 34 C 57 50, 43 60, 28 58 C 13 55, 3 42, 5 27 C 7 11, 19 4, 32 5"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function DoodleWave({ color = C.yellow, opacity = 0.20, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="96" height="20" viewBox="0 0 96 20" style={{ opacity }}>
      <path d="M 0 10 C 10 2, 18 18, 28 10 C 38 2, 48 18, 58 10 C 68 2, 78 18, 88 10 C 92 7, 94 8, 96 10"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function DoodleArrow({ color = C.orange, opacity = 0.18, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="52" height="52" viewBox="0 0 52 52" style={{ opacity }}>
      <path d="M 8 42 C 14 22, 30 12, 42 18" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M 37 11 L 44 20 L 33 21" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function DoodleSpiral({ color = C.purple, opacity = 0.16, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="52" height="52" viewBox="0 0 52 52" style={{ opacity }}>
      <path d="M 26 26 C 26 23, 29 21, 32 21 C 38 21, 41 26, 41 32 C 41 39, 35 43, 28 43 C 19 43, 13 37, 13 28 C 13 17, 21 11, 32 11 C 44 11, 50 20, 50 32"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function DoodleZigzag({ color = C.lime, opacity = 0.18, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="88" height="24" viewBox="0 0 88 24" style={{ opacity }}>
      <path d="M 0 20 L 14 4 L 28 20 L 42 4 L 56 20 L 70 4 L 84 20 L 88 17"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function DoodleCross({ color = C.magenta, opacity = 0.18, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="26" height="26" viewBox="0 0 26 26" style={{ opacity }}>
      <line x1="3" y1="3" x2="23" y2="23" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="23" y1="3" x2="3" y2="23" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function DoodleDots({ color = C.cyan, opacity = 0.20, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="40" height="40" viewBox="0 0 40 40" style={{ opacity }}>
      {[8, 20, 32].flatMap(x => [8, 20, 32].map(y => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill={color} />
      )))}
    </svg>
  );
}

export function DoodleCornerBracket({ color = C.yellow, opacity = 0.22, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="40" height="40" viewBox="0 0 40 40" style={{ opacity }}>
      <path d="M 36 4 L 4 4 L 4 36" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function DoodleUnderline({ color = C.yellow, opacity = 0.22, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="80" height="12" viewBox="0 0 80 12" style={{ opacity }}>
      <path d="M 1 6 C 15 2, 25 10, 40 6 C 55 2, 65 10, 79 6"
        stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function DoodleSmallStar({ color = C.orange, opacity = 0.22, className = "" }: DoodleProps) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none ${className}`} width="22" height="22" viewBox="0 0 22 22" style={{ opacity }}>
      <line x1="11" y1="2" x2="11" y2="20" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="2" y1="11" x2="20" y2="11" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="4" y1="4" x2="18" y2="18" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="18" y1="4" x2="4" y2="18" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
