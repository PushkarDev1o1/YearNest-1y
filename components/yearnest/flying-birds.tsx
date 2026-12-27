const BIRDS = [
  { left: 68.38, top: 9.16, width: 0.62, delay: 0.1, speed: 0.9 },
  { left: 62.58, top: 10.91, width: 1.63, delay: 0.4, speed: 1.1 },
  { left: 70.67, top: 12.0, width: 1.1, delay: 0.7, speed: 0.95 },
  { left: 64.22, top: 14.83, width: 1.63, delay: 0.2, speed: 1.05 },
  { left: 60.13, top: 15.16, width: 1.76, delay: 0.55, speed: 1.15 },
  { left: 66.5, top: 17.56, width: 1.63, delay: 0.85, speed: 1 },
  { left: 63.11, top: 22.14, width: 0.94, delay: 0.3, speed: 0.9 },
]

function Bird() {
  return (
    <svg viewBox="0 0 40 16" className="block h-auto w-full overflow-visible" aria-hidden>
      <path
        d="M0 9 C6 1.5 14 1 19.5 9 C24 1.5 33 -1 40 2 C32 3 26 8 20.5 15.5 C15 8 8 5 0 9 Z"
        fill="#b8b6a2"
      />
    </svg>
  )
}

export function FlyingBirds() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ animation: 'yn-glide 18s ease-in-out infinite' }}
    >
      {BIRDS.map((bird, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${bird.left}%`,
            top: `${bird.top}%`,
            width: `${bird.width}%`,
            animation: `yn-glide ${9 + i}s ease-in-out ${-bird.delay * 4}s infinite reverse`,
          }}
        >
          <div
            className="origin-center"
            style={{ animation: `yn-flap ${bird.speed}s ease-in-out ${-bird.delay}s infinite` }}
          >
            <Bird />
          </div>
        </div>
      ))}
    </div>
  )
}
