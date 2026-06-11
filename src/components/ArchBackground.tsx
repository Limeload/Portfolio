import React from "react";

export function ArchBackground({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 900 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ── Connection lines ─────────────────────────────────────────── */}
      {/* Client → API GW */}
      <line x1="130" y1="100" x2="250" y2="100" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* API GW → Auth */}
      <line x1="330" y1="84" x2="390" y2="60" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* API GW → Service A */}
      <line x1="330" y1="100" x2="390" y2="100" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* API GW → Service B */}
      <line x1="330" y1="116" x2="390" y2="150" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Service A → DB */}
      <line x1="530" y1="100" x2="600" y2="100" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Service B → DB */}
      <line x1="530" y1="150" x2="600" y2="130" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Service A → Cache */}
      <line x1="530" y1="92" x2="600" y2="55" stroke="#14ae5c" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Service B → ML */}
      <line x1="530" y1="158" x2="600" y2="195" stroke="#14ae5c" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* DB → CDN */}
      <line x1="720" y1="100" x2="780" y2="100" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Bottom tier connections */}
      <line x1="130" y1="310" x2="250" y2="310" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="330" y1="310" x2="390" y2="310" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="530" y1="310" x2="600" y2="310" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="720" y1="310" x2="780" y2="310" stroke="#0d99ff" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Vertical cross-links */}
      <line x1="460" y1="150" x2="460" y2="250" stroke="#0d99ff" strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />
      <line x1="660" y1="100" x2="660" y2="250" stroke="#0d99ff" strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />
      <line x1="290" y1="100" x2="290" y2="250" stroke="#0d99ff" strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />

      {/* ── Arrowheads ───────────────────────────────────────────────── */}
      <polygon points="250,96 244,100 250,104" fill="#0d99ff" />
      <polygon points="390,96 384,100 390,104" fill="#0d99ff" />
      <polygon points="600,96 594,100 600,104" fill="#0d99ff" />
      <polygon points="780,96 774,100 780,104" fill="#0d99ff" />
      <polygon points="250,306 244,310 250,314" fill="#0d99ff" />
      <polygon points="390,306 384,310 390,314" fill="#0d99ff" />
      <polygon points="600,306 594,310 600,314" fill="#0d99ff" />
      <polygon points="780,306 774,310 780,314" fill="#0d99ff" />

      {/* ── NODE BOXES (top tier) ─────────────────────────────────────── */}

      {/* Client */}
      <rect x="30" y="78" width="100" height="44" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="80" y="97" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">CLIENT</text>
      <text x="80" y="110" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Browser / App</text>

      {/* API Gateway */}
      <rect x="250" y="78" width="80" height="44" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="290" y="97" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">API GW</text>
      <text x="290" y="110" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Gateway</text>

      {/* Auth Service */}
      <rect x="390" y="40" width="80" height="40" rx="6" fill="#f5f5f5" stroke="#14ae5c" strokeWidth="1.5" />
      <text x="430" y="57" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">AUTH</text>
      <text x="430" y="70" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">JWT / OAuth</text>

      {/* Service A */}
      <rect x="390" y="80" width="80" height="40" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="430" y="97" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">SERVICE A</text>
      <text x="430" y="110" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">FastAPI</text>

      {/* Service B */}
      <rect x="390" y="130" width="80" height="40" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="430" y="147" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">SERVICE B</text>
      <text x="430" y="160" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Next.js</text>

      {/* Cache (Redis cylinder shape) */}
      <ellipse cx="650" cy="42" rx="36" ry="8" fill="#f5f5f5" stroke="#14ae5c" strokeWidth="1.5" />
      <rect x="614" y="42" width="72" height="26" fill="#f5f5f5" stroke="#14ae5c" strokeWidth="1.5" />
      <ellipse cx="650" cy="68" rx="36" ry="8" fill="#ebebeb" stroke="#14ae5c" strokeWidth="1.5" />
      <text x="650" y="59" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500">CACHE</text>
      <line x1="614" y1="42" x2="614" y2="68" stroke="#14ae5c" strokeWidth="1.5" />
      <line x1="686" y1="42" x2="686" y2="68" stroke="#14ae5c" strokeWidth="1.5" />

      {/* Database (cylinder) */}
      <ellipse cx="650" cy="90" rx="36" ry="8" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <rect x="614" y="90" width="72" height="30" fill="#f5f5f5" />
      <rect x="614" y="90" width="72" height="30" fill="none" stroke="#0d99ff" strokeWidth="1.5" />
      <ellipse cx="650" cy="120" rx="36" ry="8" fill="#ebebeb" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="650" y="108" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500">DATABASE</text>
      <line x1="614" y1="90" x2="614" y2="120" stroke="#0d99ff" strokeWidth="1.5" />
      <line x1="686" y1="90" x2="686" y2="120" stroke="#0d99ff" strokeWidth="1.5" />

      {/* ML Model */}
      <rect x="600" y="178" width="80" height="40" rx="6" fill="#f5f5f5" stroke="#14ae5c" strokeWidth="1.5" />
      <text x="640" y="195" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">ML MODEL</text>
      <text x="640" y="208" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">PyTorch / LLM</text>

      {/* CDN */}
      <rect x="780" y="80" width="80" height="40" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="820" y="97" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">CDN</text>
      <text x="820" y="110" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Vercel / CF</text>

      {/* ── BOTTOM TIER ──────────────────────────────────────────────── */}
      {/* Queue */}
      <rect x="30" y="288" width="100" height="44" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="80" y="307" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">QUEUE</text>
      <text x="80" y="320" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Kafka / SQS</text>

      {/* Worker */}
      <rect x="250" y="288" width="80" height="44" rx="6" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="290" y="307" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">WORKER</text>
      <text x="290" y="320" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Celery</text>

      {/* Storage */}
      <ellipse cx="450" cy="298" rx="36" ry="8" fill="#f5f5f5" stroke="#0d99ff" strokeWidth="1.5" />
      <rect x="414" y="298" width="72" height="26" fill="#f5f5f5" />
      <rect x="414" y="298" width="72" height="26" fill="none" stroke="#0d99ff" strokeWidth="1.5" />
      <ellipse cx="450" cy="324" rx="36" ry="8" fill="#ebebeb" stroke="#0d99ff" strokeWidth="1.5" />
      <text x="450" y="315" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500">STORAGE</text>
      <line x1="414" y1="298" x2="414" y2="324" stroke="#0d99ff" strokeWidth="1.5" />
      <line x1="486" y1="298" x2="486" y2="324" stroke="#0d99ff" strokeWidth="1.5" />

      {/* Monitoring */}
      <rect x="600" y="288" width="80" height="44" rx="6" fill="#f5f5f5" stroke="#14ae5c" strokeWidth="1.5" />
      <text x="640" y="307" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">MONITOR</text>
      <text x="640" y="320" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">Grafana</text>

      {/* Deploy */}
      <rect x="780" y="288" width="80" height="44" rx="6" fill="#f5f5f5" stroke="#14ae5c" strokeWidth="1.5" />
      <text x="820" y="307" textAnchor="middle" fill="#5e5e5e" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="500" letterSpacing="0.04em">CI/CD</text>
      <text x="820" y="320" textAnchor="middle" fill="#8c8c8c" fontSize="8" fontFamily="'JetBrains Mono',monospace">GitHub Actions</text>

      {/* ── Tier labels ──────────────────────────────────────────────── */}
      <text x="30" y="240" fill="#b3b3b3" fontSize="8" fontFamily="'JetBrains Mono',monospace" letterSpacing="0.06em">PRESENTATION TIER</text>
      <line x1="30" y1="244" x2="870" y2="244" stroke="#e0e0e0" strokeWidth="1" strokeDasharray="6 4" />
      <text x="30" y="270" fill="#b3b3b3" fontSize="8" fontFamily="'JetBrains Mono',monospace" letterSpacing="0.06em">DATA &amp; ASYNC TIER</text>
      <line x1="30" y1="274" x2="870" y2="274" stroke="#e0e0e0" strokeWidth="1" strokeDasharray="6 4" />

      {/* ── Decorative geometric circles ─────────────────────────────── */}
      <circle cx="460" cy="420" r="60" fill="none" stroke="#0d99ff" strokeWidth="1" strokeDasharray="5 5" opacity="0.4" />
      <circle cx="460" cy="420" r="40" fill="none" stroke="#0d99ff" strokeWidth="1" opacity="0.3" />
      <circle cx="460" cy="420" r="6" fill="#0d99ff" opacity="0.25" />

      <circle cx="820" cy="430" r="45" fill="none" stroke="#14ae5c" strokeWidth="1" strokeDasharray="5 5" opacity="0.35" />
      <circle cx="820" cy="430" r="22" fill="none" stroke="#14ae5c" strokeWidth="1" opacity="0.25" />

      <circle cx="80" cy="440" r="50" fill="none" stroke="#0d99ff" strokeWidth="1" strokeDasharray="3 6" opacity="0.3" />

      {/* Corner grid dots */}
      {[600,630,660,690,720,750,780,810,840,870].map((x) =>
        [380,400,420,440,460,480].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="#0d99ff" opacity="0.12" />
        ))
      )}
    </svg>
  );
}
