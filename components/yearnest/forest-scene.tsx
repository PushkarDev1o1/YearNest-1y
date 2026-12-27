'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef } from 'react'
import { FOREST_YEARS, type YearFilterValue } from '@/lib/years'
import { TreeHotspot, YearMarker } from './year-marker'
import { FlyingBirds } from './flying-birds'
import { DriftingMist, FallingLeaves, Fireflies, WindFilter } from './forest-ambience'
import { SwayingTrees } from './swaying-trees'

export function ForestScene({ filter }: { filter: YearFilterValue }) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    let lastWidth = -1
    const center = () => {
      if (el.clientWidth === lastWidth) return
      lastWidth = el.clientWidth
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
    }
    center()
    const observer = new ResizeObserver(center)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={scrollerRef}
      className="yn-no-scrollbar relative overflow-x-auto overflow-y-hidden overscroll-x-contain"
    >
      <WindFilter />
      <div className="@container yn-motion relative aspect-[2448/917] w-full min-w-[880px]">
        <Image
          src="/images/forest-scene.webp"
          alt="An illustrated forest meadow with three trees representing the years 2026, 2027 and 2028"
          fill
          priority
          sizes="(min-width: 1024px) 90vw, 880px"
          className="select-none object-cover"
          draggable={false}
        />
        <SwayingTrees />

        <DriftingMist />
        <FlyingBirds />
        <FallingLeaves />
        <Fireflies />

        {FOREST_YEARS.map((year) => (
          <TreeHotspot key={`hotspot-${year.year}`} data={year} />
        ))}

        {FOREST_YEARS.map((year, i) => (
          <YearMarker
            key={year.year}
            data={year}
            dimmed={filter !== 'all' && filter !== year.phase}
            delay={500 + i * 140}
          />
        ))}
      </div>
    </div>
  )
}
