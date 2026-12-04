import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface DetectionBlip {
  id: string;
  label: string;
  domain: string;
  angleDeg: number; // 0 deg = North/Top, clockwise
  radiusPct: number; // 0..1 of outer ring
  tone: 'lime' | 'cyan';
}

const BLIPS: DetectionBlip[] = [
  {
    id: 'net-sec',
    label: 'NET-SEC',
    domain: 'VLANs · ACLs · Wireshark',
    angleDeg: 35,
    radiusPct: 0.62,
    tone: 'lime',
  },
  {
    id: 'ai-eval',
    label: 'AI-EVAL',
    domain: 'LLM Security Lab',
    angleDeg: 128,
    radiusPct: 0.74,
    tone: 'cyan',
  },
  {
    id: 'db-sys',
    label: 'DB-SYS',
    domain: 'SQL Server · PostgreSQL',
    angleDeg: 224,
    radiusPct: 0.56,
    tone: 'lime',
  },
  {
    id: 'app-sec',
    label: 'APP-SEC',
    domain: 'Risk Triage · Signed Auth',
    angleDeg: 306,
    radiusPct: 0.82,
    tone: 'cyan',
  },
];

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeSweepSector(cx: number, cy: number, radius: number, endAngleDeg: number, spanDeg: number) {
  const startAngle = endAngleDeg - spanDeg;
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngleDeg);
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export function RadarScope() {
  const prefersReducedMotion = useReducedMotion();
  const [angle, setAngle] = useState(52);
  const [hoveredBlip, setHoveredBlip] = useState<DetectionBlip | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisibleRef.current = entry.isIntersecting;
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    let rafId = 0;
    let lastTime = performance.now();
    const degPerSecond = 44; // Calm, deliberate command-console sweep

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (isVisibleRef.current && !document.hidden) {
        setAngle((prev) => (prev + dt * degPerSecond) % 360);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [prefersReducedMotion]);

  const cx = 170;
  const cy = 170;
  const maxR = 128;
  const beamEnd = polarToCartesian(cx, cy, maxR, angle);
  const activeSectorPath = describeSweepSector(cx, cy, maxR, angle, 54);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center rounded-xl border border-[#25364a] bg-[#0a111e]/90 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
    >
      {/* Top radar telemetry header */}
      <div className="mb-2 flex w-full items-center justify-between font-mono text-[11px] tracking-wider text-[#8191ab]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c3f85c]" />
          RADAR // TELEMETRY
        </span>
        <span className="text-[#5ce1e6]">{Math.round(angle).toString().padStart(3, '0')}° AZM</span>
      </div>

      <div className="relative w-full max-w-[320px]">
        <svg
          viewBox="0 0 340 340"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Cybersecurity radar sweep highlighting Network Security, AI Evaluation, Database Systems, and Application Security nodes"
        >
          <defs>
            <radialGradient id="radar-ambient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5ce1e6" stopOpacity="0.09" />
              <stop offset="70%" stopColor="#0d1727" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#080d17" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id="sweep-trail"
              gradientUnits="userSpaceOnUse"
              x1={cx}
              y1={cy}
              x2={beamEnd.x}
              y2={beamEnd.y}
            >
              <stop offset="0%" stopColor="#5ce1e6" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#5ce1e6" stopOpacity="0.32" />
            </linearGradient>
          </defs>

          {/* Subtle ambient radial field */}
          <circle cx={cx} cy={cy} r={maxR} fill="url(#radar-ambient)" />

          {/* Concentric range rings */}
          {[0.33, 0.66, 1].map((ratio, idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={maxR * ratio}
              fill="none"
              stroke="#1f3147"
              strokeWidth={ratio === 1 ? '1.25' : '1'}
              strokeDasharray={ratio === 0.66 ? '3 4' : undefined}
            />
          ))}

          {/* Cardinal crosshairs */}
          <line x1={cx - maxR - 12} y1={cy} x2={cx + maxR + 12} y2={cy} stroke="#1d2e43" strokeWidth="1" />
          <line x1={cx} y1={cy - maxR - 12} x2={cx} y2={cy + maxR + 12} stroke="#1d2e43" strokeWidth="1" />

          {/* Outer degree ticks */}
          {Array.from({ length: 24 }, (_, i) => {
            const deg = i * 15;
            const inner = polarToCartesian(cx, cy, maxR + 2, deg);
            const outer = polarToCartesian(cx, cy, deg % 90 === 0 ? maxR + 9 : maxR + 5, deg);
            return (
              <line
                key={deg}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={deg % 90 === 0 ? '#3b5675' : '#1e3046'}
                strokeWidth="1"
              />
            );
          })}

          {/* Cardinal labels */}
          <text x={cx} y={24} textAnchor="middle" fill="#6f82a0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            000°
          </text>
          <text x={321} y={cy + 3} textAnchor="middle" fill="#6f82a0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            090°
          </text>
          <text x={cx} y={322} textAnchor="middle" fill="#6f82a0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            180°
          </text>
          <text x={18} y={cy + 3} textAnchor="middle" fill="#6f82a0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            270°
          </text>

          {/* Rotating conical sweep sector */}
          <path d={activeSectorPath} fill="url(#sweep-trail)" />
          <line
            x1={cx}
            y1={cy}
            x2={beamEnd.x}
            y2={beamEnd.y}
            stroke="#5ce1e6"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx={beamEnd.x} cy={beamEnd.y} r="3.2" fill="#5ce1e6" />

          {/* Detection nodes triggered synchronously as sweep passes */}
          {BLIPS.map((blip) => {
            const pos = polarToCartesian(cx, cy, maxR * blip.radiusPct, blip.angleDeg);
            // Distance behind sweep beam (0..360)
            const delta = (angle - blip.angleDeg + 360) % 360;
            const justSwept = delta < 65;
            const pulseProgress = justSwept ? delta / 65 : 1;
            const coreColor = blip.tone === 'lime' ? '#c3f85c' : '#5ce1e6';
            const isFocused = hoveredBlip?.id === blip.id;

            return (
              <g
                key={blip.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredBlip(blip)}
                onMouseLeave={() => setHoveredBlip(null)}
                onFocus={() => setHoveredBlip(blip)}
                onBlur={() => setHoveredBlip(null)}
                tabIndex={0}
                role="button"
                aria-label={`${blip.label}: ${blip.domain}`}
              >
                {/* Expanding sweep-triggered echo ring */}
                {justSwept && !prefersReducedMotion && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={6 + pulseProgress * 16}
                    fill="none"
                    stroke={coreColor}
                    strokeWidth="1.2"
                    strokeOpacity={(1 - pulseProgress) * 0.75}
                  />
                )}
                {/* Outer halo ring */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isFocused ? 11 : 8.5}
                  fill={coreColor}
                  fillOpacity={justSwept || isFocused ? 0.18 : 0.08}
                  stroke={coreColor}
                  strokeOpacity={justSwept || isFocused ? 0.75 : 0.35}
                  strokeWidth="1"
                />
                {/* Core blip dot */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isFocused ? 4.5 : 3.6}
                  fill={coreColor}
                  opacity={justSwept || isFocused ? 1 : 0.72}
                />
                <text
                  x={pos.x + (pos.x >= cx ? 11 : -11)}
                  y={pos.y + 3}
                  textAnchor={pos.x >= cx ? 'start' : 'end'}
                  fill={isFocused ? '#f0f4fc' : '#8ea0bc'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {blip.label}
                </text>
              </g>
            );
          })}

          {/* Center origin dot */}
          <circle cx={cx} cy={cy} r="3.5" fill="#f0f4fc" />
        </svg>
      </div>

      {/* Interactive domain readout */}
      <div className="mt-1 flex min-h-[24px] w-full items-center justify-between border-t border-[#1c2b3e] pt-2.5 font-mono text-[11px]">
        {hoveredBlip ? (
          <>
            <span className="text-[#c3f85c]">{hoveredBlip.label}</span>
            <span className="text-[#bdc9db]">{hoveredBlip.domain}</span>
          </>
        ) : (
          <>
            <span className="tracking-widest text-[#8191ab]">LEARN / BUILD / REPEAT</span>
            <span className="text-[#5ce1e6]/85">4 NODES LOCKED</span>
          </>
        )}
      </div>
    </div>
  );
}
