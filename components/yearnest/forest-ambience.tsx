const FIREFLIES = [
  { x: 12.4, y: 47, s: 0.32, d: 7, dx: 1.2, dy: -1.4 },
  { x: 19.5, y: 72, s: 0.26, d: 9, dx: -0.8, dy: -1.8 },
  { x: 33.1, y: 49, s: 0.3, d: 8, dx: 1.5, dy: 1 },
  { x: 35.6, y: 31, s: 0.24, d: 11, dx: -1, dy: 1.6 },
  { x: 37.2, y: 63, s: 0.36, d: 10, dx: 0.9, dy: -1.2 },
  { x: 41.8, y: 42, s: 0.22, d: 12, dx: 1.4, dy: 1.2 },
  { x: 43.7, y: 78, s: 0.3, d: 8.5, dx: -1.3, dy: -0.8 },
  { x: 55.3, y: 88, s: 0.28, d: 9.5, dx: 1, dy: -1.6 },
  { x: 57.9, y: 68, s: 0.34, d: 7.5, dx: -1.1, dy: -1.3 },
  { x: 60.4, y: 46, s: 0.26, d: 10.5, dx: 1.2, dy: 1.4 },
  { x: 64.8, y: 82, s: 0.3, d: 11.5, dx: -0.9, dy: -1.5 },
  { x: 70.1, y: 60, s: 0.22, d: 8, dx: 1.3, dy: -1.1 },
  { x: 84.6, y: 72, s: 0.4, d: 9, dx: -1.4, dy: -1.2 },
  { x: 88.3, y: 90, s: 0.3, d: 10, dx: 1, dy: -1.7 },
  { x: 92.7, y: 55, s: 0.24, d: 12.5, dx: -1.2, dy: 1.3 },
  { x: 7.3, y: 80, s: 0.28, d: 8.8, dx: 1.1, dy: -1.4 },
]

const LEAVES = [
  { x: 24.5, y: 25, d: 15, delay: 0, hue: '#9db07e', size: 0.7 },
  { x: 47.5, y: 20, d: 17, delay: 5, hue: '#8fa476', size: 0.6 },
  { x: 55, y: 30, d: 14, delay: 9, hue: '#a9b787', size: 0.55 },
  { x: 76, y: 22, d: 16, delay: 3, hue: '#89a074', size: 0.65 },
  { x: 92, y: 18, d: 19, delay: 11, hue: '#9fb27f', size: 0.6 },
  { x: 10, y: 20, d: 18, delay: 7, hue: '#94a979', size: 0.55 },
]

export function Fireflies() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {FIREFLIES.map((f, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#fff8d6]"
          style={
            {
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: `${f.s}cqw`,
              height: `${f.s}cqw`,
              boxShadow: '0 0 0.6cqw 0.25cqw rgba(255, 246, 196, 0.75)',
              '--dx': `${f.dx}cqw`,
              '--dy': `${f.dy}cqw`,
              animation: `yn-firefly ${f.d}s ease-in-out ${-i * 1.3}s infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function FallingLeaves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {LEAVES.map((leaf, i) => (
        <svg
          key={i}
          viewBox="0 0 20 12"
          className="absolute opacity-0"
          style={{
            left: `${leaf.x}%`,
            top: `${leaf.y}%`,
            width: `${leaf.size}cqw`,
            animation: `yn-leaf ${leaf.d}s linear ${leaf.delay}s infinite`,
          }}
        >
          <path d="M1 6 C5 0 14 0 19 6 C14 12 5 12 1 6 Z" fill={leaf.hue} />
          <path d="M1 6 H17" stroke="#6f8a60" strokeWidth="0.8" opacity="0.6" />
        </svg>
      ))}
    </div>
  )
}

/** Soft sun shafts slanting in from the upper left, matching the light in the artwork. */
export function LightRays() {
  const rays = [
    { left: '6%', width: '7%', delay: 0, dur: 9, opacity: 0.5 },
    { left: '15%', width: '4%', delay: -3, dur: 11, opacity: 0.4 },
    { left: '22%', width: '9%', delay: -6, dur: 13, opacity: 0.35 },
    { left: '34%', width: '5%', delay: -2, dur: 10, opacity: 0.3 },
  ]
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light"
      style={{ maskImage: 'linear-gradient(to bottom, black 0%, black 55%, transparent 85%)' }}
    >
      {rays.map((ray, i) => (
        <span
          key={i}
          className="absolute -top-[10%] h-[120%] origin-top blur-xl"
          style={{
            left: ray.left,
            width: ray.width,
            opacity: ray.opacity,
            background: 'linear-gradient(to bottom, rgba(255,252,232,1), rgba(255,250,225,0.35) 60%, transparent)',
            animation: `yn-ray ${ray.dur}s ease-in-out ${ray.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

/** A thin band of drifting haze over the far hills. */
export function DriftingMist() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[38%] h-[30%] overflow-hidden">
      <div
        className="absolute inset-y-0 -left-[15%] w-[130%] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 22% 55% at 25% 50%, rgba(255,253,240,0.9), transparent 70%), radial-gradient(ellipse 18% 45% at 62% 55%, rgba(255,253,240,0.8), transparent 70%), radial-gradient(ellipse 20% 50% at 88% 45%, rgba(255,253,240,0.8), transparent 70%)',
          animation: 'yn-mist 26s ease-in-out infinite alternate',
        }}
      />
    </div>
  )
}

/** SVG displacement filter used to make the canopies sway in the wind. */
export function WindFilter() {
  return (
    <svg aria-hidden className="absolute size-0" focusable="false">
      <filter id="yn-wind" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="7" result="noise">
          <animate
            attributeName="baseFrequency"
            dur="14s"
            values="0.006 0.018;0.0068 0.02;0.006 0.018"
            repeatCount="indefinite"
          />
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="noise" xChannelSelector="R" yChannelSelector="G" scale="4">
          <animate attributeName="scale" dur="5s" values="2;7;3;6;2" repeatCount="indefinite" />
        </feDisplacementMap>
      </filter>
    </svg>
  )
}
