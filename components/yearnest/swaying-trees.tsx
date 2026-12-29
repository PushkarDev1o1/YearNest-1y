import type { CSSProperties } from 'react'
import { memo } from 'react'

type Depth = 'bg' | 'fg' | 'hero'

type TreeLayer = {
  id: string
  depth: Depth
  left: number
  top: number
  width: number
  height: number
  originX: number
  originY: number
  duration: number
  delay: number
}

// Geometry is in % of the 2448x917 scene; origin is the trunk base inside each layer.
const TREES: TreeLayer[] = [
  { id: 'bg-left', depth: 'bg', left: 6.904, top: 22.137, width: 7.966, height: 34.896, originX: 49.23, originY: 106.88, duration: 11, delay: -3 },
  { id: 'bg-midl', depth: 'bg', left: 28.105, top: 34.242, width: 8.742, height: 27.699, originX: 40.65, originY: 108.66, duration: 12.5, delay: -7 },
  { id: 'bg-midr', depth: 'bg', left: 63.603, top: 34.133, width: 8.456, height: 27.263, originX: 59.42, originY: 110.8, duration: 11.8, delay: -1.5 },
  { id: 'bg-right', depth: 'bg', left: 84.069, top: 22.028, width: 8.701, height: 35.005, originX: 54.93, originY: 106.85, duration: 13, delay: -5 },
  { id: 'edge-left', depth: 'fg', left: 0, top: 6.761, width: 11.724, height: 51.581, originX: 34.84, originY: 105.29, duration: 9.4, delay: -2 },
  { id: 'edge-right', depth: 'fg', left: 88.317, top: 6.543, width: 11.683, height: 51.254, originX: 62.24, originY: 105.32, duration: 10.2, delay: -6 },
  { id: 'y2026', depth: 'hero', left: 11.683, top: 14.504, width: 20.792, height: 54.853, originX: 49.9, originY: 105.17, duration: 8.6, delay: -1 },
  { id: 'y2027', depth: 'hero', left: 37.051, top: 7.415, width: 25.94, height: 65.867, originX: 49.61, originY: 104.64, duration: 9.8, delay: -4.2 },
  { id: 'y2028', depth: 'hero', left: 68.301, top: 13.195, width: 18.015, height: 56.27, originX: 53.06, originY: 104.84, duration: 9.1, delay: -6.6 },
]

const AMPLITUDE: Record<Depth, string> = { bg: '0.55deg', fg: '0.85deg', hero: '1.05deg' }

export const SwayingTrees = /*#__PURE__*/ memo(function SwayingTrees() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {TREES.map((tree) => (
        <div
          key={tree.id}
          className="yn-tree absolute"
          style={
            {
              left: `${tree.left}%`,
              top: `${tree.top}%`,
              width: `${tree.width}%`,
              height: `${tree.height}%`,
              transformOrigin: `${tree.originX}% ${tree.originY}%`,
              '--amp': AMPLITUDE[tree.depth],
              animation: `yn-sway ${tree.duration}s ease-in-out ${tree.delay}s infinite`,
            } as CSSProperties
          }
        >
          <div
            className={tree.depth === 'hero' ? 'yn-rustle size-full' : 'size-full'}
            style={{
              transformOrigin: `${tree.originX}% ${tree.originY}%`,
              animation: `yn-flutter ${(tree.duration / 3.1).toFixed(2)}s ease-in-out ${tree.delay}s infinite`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-cut alpha layers aligned to the scene */}
            <img
              src={`/images/trees/${tree.id}.webp`}
              alt=""
              draggable={false}
              decoding="async"
              className="size-full select-none"
            />
          </div>
        </div>
      ))}
    </div>
  )
})
