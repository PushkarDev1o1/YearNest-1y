'use client'

import Image from 'next/image'
import { useCallback, useLayoutEffect, useMemo, useRef, type CSSProperties } from 'react'
import { BRANCH_SLOTS, goalProgress, type Goal } from '@/lib/goals'
import { EmptyBranchBud, MilestoneBranch } from './milestone-branch'

type GoalTreeSceneProps = {
  goal: Goal
  selectedId: string | null
  revealSide: 'left' | 'right' | null
  canAddMilestone: boolean
  onSelect: (milestoneId: string) => void
  onAddBranch: () => void
}

export function GoalTreeScene({
  goal,
  selectedId,
  revealSide,
  canAddMilestone,
  onSelect,
  onAddBranch,
}: GoalTreeSceneProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const progress = useMemo(() => goalProgress(goal), [goal])
  const leafCount = useMemo(
    () => goal.milestones.reduce((sum, m) => sum + m.tasks.length, 0),
    [goal],
  )
  const nextSlot = useMemo(() => BRANCH_SLOTS[goal.milestones.length], [goal.milestones.length])

  const revealRef = useRef(revealSide)
  revealRef.current = revealSide

  const onSelectMilestone = useCallback((id: string) => onSelect(id), [onSelect])

  // When the panel narrows the scene, keep the active side of the tree in view instead of the centre.
  useLayoutEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollLeft = revealSide === 'left' ? 0 : revealSide === 'right' ? max : max / 2
  }, [revealSide])

  // Re-centre the scroller when the container resizes while keeping the active side in view.
  useLayoutEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    let lastWidth = -1
    const align = () => {
      if (el.clientWidth === lastWidth) return
      lastWidth = el.clientWidth
      const max = el.scrollWidth - el.clientWidth
      const side = revealRef.current
      el.scrollLeft = side === 'left' ? 0 : side === 'right' ? max : max / 2
    }
    align()
    const observer = new ResizeObserver(align)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={scrollerRef} className="yn-no-scrollbar relative overflow-x-auto overflow-y-hidden overscroll-x-contain">
      <div
        className="@container relative aspect-[1613/768] w-full min-w-[820px]"
        style={{ '--node': 'max(34px, 3.3cqw)' } as CSSProperties}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 30% 55% at 50% 18%, rgba(255,250,222,0.95), transparent 70%), radial-gradient(ellipse 55% 30% at 50% 92%, rgba(232,229,196,0.35), transparent 70%)',
          }}
        />

        <div className="absolute inset-y-0 left-[8.33%] w-[83.34%]">
          <Image
            src="/images/goal-tree.webp"
            alt={`A bare tree whose trunk is the goal "${goal.title}" and whose branches are its milestones`}
            fill
            priority
            sizes="(min-width: 1024px) 75vw, 820px"
            className="select-none object-contain mix-blend-multiply"
            style={{
              maskImage: 'radial-gradient(ellipse 52% 56% at 50% 50%, #000 72%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 52% 56% at 50% 50%, #000 72%, transparent 100%)',
            }}
            draggable={false}
          />

          {goal.milestones.map((milestone, i) => (
            <MilestoneBranch
              key={milestone.id}
              milestone={milestone}
              slot={BRANCH_SLOTS[i]}
              selected={milestone.id === selectedId}
              index={i}
              delay={200 + i * 70}
              onSelect={onSelectMilestone}
            />
          ))}

          {canAddMilestone && nextSlot && (
            <EmptyBranchBud
              key={`bud-${goal.milestones.length}`}
              slot={nextSlot}
              onAdd={onAddBranch}
              index={goal.milestones.length}
              delay={200 + goal.milestones.length * 70}
            />
          )}

          <div
            className="yn-rise absolute left-1/2 top-[71%] flex -translate-x-1/2 flex-col items-center"
            style={{ animationDelay: '120ms' }}
          >
            <span className="rounded-full bg-[rgba(253,250,232,0.8)] p-[2px] shadow-[0_2px_10px_rgba(110,120,70,0.18)]">
              <span className="flex h-[max(30px,2.9cqw)] items-center rounded-full bg-[rgba(232,229,196,0.6)] p-[max(2px,0.25cqw)]">
                <span className="flex h-full items-center gap-[max(8px,0.8cqw)] rounded-full border-[1.5px] border-[#a7ab90] bg-[#fbf9ec] pl-[max(12px,1.15cqw)] pr-[max(6px,0.5cqw)]">
                  <h1 className="whitespace-nowrap font-serif text-[max(16px,1.6cqw)] font-semibold leading-none text-foreground">
                    {goal.title}
                  </h1>
                  <span className="rounded-full bg-moss px-[max(8px,0.7cqw)] py-[max(3px,0.3cqw)] text-[max(12px,1.05cqw)] font-bold leading-none text-chrome tabular-nums">
                    {progress}%
                  </span>
                </span>
              </span>
            </span>
            <span className="mt-[max(6px,0.6cqw)] whitespace-nowrap rounded-full bg-[rgba(251,249,236,0.88)] px-[max(8px,0.8cqw)] py-[max(3px,0.3cqw)] text-[max(12px,1.1cqw)] leading-none text-[#4e5438]">
              {goal.milestones.length} branches • {leafCount} leaves
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
