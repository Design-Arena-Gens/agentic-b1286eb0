export default function Page() {
  return (
    <main style={{ minHeight: "100vh", background: "#0f172a", color: "#e2e8f0" }}>
      <section style={{ display: "grid", placeItems: "center", padding: "24px" }}>
        <div style={{ width: "100%", maxWidth: 1100 }}>
          <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.45)" }}>
            <svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autoparts shop counter cluttered with papers, calculator and ledger; stressed owner scratching head">
              <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0b1022" />
                  <stop offset="100%" stopColor="#121a38" />
                </linearGradient>
                <linearGradient id="light" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0" />
                </linearGradient>
                <filter id="blur2" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" />
                </filter>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000" floodOpacity="0.35" />
                </filter>
                <pattern id="paperTex" patternUnits="userSpaceOnUse" width="12" height="12" patternTransform="rotate(35)">
                  <rect width="12" height="12" fill="#f8fafc" />
                  <path d="M0 12 L12 0" stroke="#e2e8f0" strokeWidth="0.5" opacity="0.35" />
                </pattern>
              </defs>

              <rect width="1440" height="900" fill="url(#bg)" />

              {/* Shop shelves silhouette */}
              <g opacity="0.35">
                <rect x="80" y="140" width="1280" height="260" fill="#111827" />
                <rect x="80" y="420" width="1280" height="12" fill="#0b1229" />
                {Array.from({ length: 12 }).map((_, i) => (
                  <rect key={i} x={110 + i * 100} y="160" width="72" height="200" rx="8" fill="#1f2937" />
                ))}
              </g>

              {/* Overhead light */}
              <ellipse cx="720" cy="80" rx="520" ry="60" fill="url(#light)" />

              {/* Counter */}
              <rect x="60" y="540" width="1320" height="260" rx="18" fill="#0b1229" />
              <rect x="60" y="540" width="1320" height="260" rx="18" fill="#0b1229" filter="url(#shadow)" opacity="0.7" />

              {/* Papers */}
              <g filter="url(#shadow)">
                <rect x="160" y="570" width="220" height="150" rx="10" fill="url(#paperTex)" transform="rotate(-8 160 570)" />
                <rect x="240" y="610" width="240" height="160" rx="10" fill="#fff" transform="rotate(7 240 610)" />
                <rect x="430" y="570" width="200" height="140" rx="10" fill="#f1f5f9" transform="rotate(-3 430 570)" />
                <rect x="380" y="650" width="220" height="120" rx="10" fill="#fff" transform="rotate(4 380 650)" />
              </g>

              {/* Ledger */}
              <g filter="url(#shadow)">
                <rect x="580" y="585" width="300" height="170" rx="12" fill="#1e293b" />
                <rect x="590" y="595" width="280" height="150" rx="10" fill="#0ea5e9" opacity="0.08" />
                <line x1="600" y1="610" x2="860" y2="610" stroke="#94a3b8" strokeWidth="2" opacity="0.5" />
                <line x1="600" y1="640" x2="860" y2="640" stroke="#94a3b8" strokeWidth="2" opacity="0.4" />
                <line x1="600" y1="670" x2="860" y2="670" stroke="#94a3b8" strokeWidth="2" opacity="0.35" />
              </g>

              {/* Calculator */}
              <g filter="url(#shadow)">
                <rect x="910" y="600" width="160" height="210" rx="18" fill="#111827" />
                <rect x="930" y="620" width="120" height="36" rx="6" fill="#0ea5e9" opacity="0.2" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const col = i % 3;
                  const row = Math.floor(i / 3);
                  return (
                    <rect key={i} x={930 + col * 40} y={670 + row * 40} width="28" height="28" rx="6" fill="#1f2937" />
                  );
                })}
              </g>

              {/* Pen and cup */}
              <g filter="url(#shadow)">
                <rect x="820" y="720" width="110" height="10" rx="4" fill="#334155" />
                <circle cx="1060" cy="720" r="26" fill="#1f2937" />
                <rect x="1046" y="695" width="28" height="40" rx="6" fill="#0b1229" stroke="#334155" />
              </g>

              {/* Owner silhouette */}
              <g>
                <circle cx="1180" cy="420" r="60" fill="#0b1229" filter="url(#shadow)" />
                <path d="M1120 520 C1180 480 1240 480 1300 520 L1300 620 L1120 620 Z" fill="#0b1229" filter="url(#shadow)" />
                {/* Hand scratching head */}
                <path d="M1230 400 C1260 360 1280 360 1290 390" stroke="#334155" strokeWidth="10" strokeLinecap="round" fill="none" filter="url(#blur2)" />
              </g>

              {/* On-image text block */}
              <g>
                <rect x="120" y="120" rx="14" width="820" height="160" fill="#0b1229" opacity="0.65" />
                <rect x="120" y="120" rx="14" width="820" height="160" fill="#0b1229" filter="url(#shadow)" opacity="0.45" />
                <foreignObject x="140" y="135" width="780" height="130">
                  <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, \"Apple Color Emoji\", \"Segoe UI Emoji\"; color: #f8fafc; line-height: 1.25;">
                    <div style="font-size: 18px; opacity: 0.85; letter-spacing: 0.02em;">Every evening? the same question ?</div>
                    <div style="font-size: 44px; font-weight: 800; margin-top: 6px;">?Aaj ka hisaab kidhar gaya?? ??</div>
                    <div style="font-size: 16px; opacity: 0.75; margin-top: 10px;">Manual stock = confusion, late nights, missing entries.</div>
                  </div>
                </foreignObject>
              </g>

              {/* Subtle grain */}
              <g opacity="0.08">
                {Array.from({ length: 120 }).map((_, i) => (
                  <circle key={i} cx={(i * 97) % 1440} cy={(i * 53) % 900} r={(i % 3) + 1} fill="#94a3b8" />
                ))}
              </g>
            </svg>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 24 }}>
            <a
              href="#" 
              onClick={(e) => e.preventDefault()}
              style={{
                padding: "12px 18px",
                borderRadius: 12,
                background: "#0ea5e9",
                color: "#0b1022",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 10px 30px rgba(14,165,233,0.35)",
              }}
              aria-disabled
            >
              This pain is real.
            </a>
          </div>
        </div>
      </section>
      <footer style={{ textAlign: "center", padding: "16px", opacity: 0.6 }}>
        ? {new Date().getFullYear()} Everyday Frustrations ? Manual stock management
      </footer>
    </main>
  );
}
