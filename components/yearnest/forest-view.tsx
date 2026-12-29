'use client'

import Image from 'next/image'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import type { YearFilterValue } from '@/lib/years'
import { YearFilter } from './year-filter'
import { ForestScene } from './forest-scene'

const LightRays = dynamic(() => import('./forest-ambience').then((m) => m.LightRays), {
  ssr: false,
  loading: () => null,
})

export function ForestView() {
  const [filter, setFilter] = useState<YearFilterValue>('all')

  return (
    <section aria-labelledby="forest-view-title" className="relative">
      <div className="relative">
        <Image
          src="/images/forest-sky.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="relative flex flex-col items-center px-5 pb-6 pt-9 text-center sm:pt-10 lg:pb-0 lg:pt-[33px]">
          <h1
            id="forest-view-title"
            className="yn-rise font-serif text-[38px] font-semibold leading-none tracking-[-0.005em] text-foreground sm:text-[43px]"
          >
            Forest View
          </h1>
          <p
            className="yn-rise mt-[11px] max-w-[30ch] text-pretty text-[15px] leading-snug text-[#39362d] sm:max-w-none"
            style={{ animationDelay: '120ms' }}
          >
            Select a year to explore your nests and nurture your intentions
          </p>
          <YearFilter
            value={filter}
            onChange={setFilter}
            className="yn-rise mt-[12px]"
          />
        </div>
      </div>

      <ForestScene filter={filter} />

      <div className="absolute inset-0 pointer-events-none yn-motion">
        <LightRays />
      </div>
    </section>
  )
}
