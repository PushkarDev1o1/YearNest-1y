import { Plus } from 'lucide-react'
import type { CSSProperties } from 'react'
import { memo } from 'react'
import { cn } from '@/lib/utils'
import { milestoneProgress, type BranchSlot, type Milestone } from '@/lib/goals'
import { Leaf, ProgressRing } from './tree-glyphs'

// Leaves sit on the branch beside the node; more than three would reach the opposite side's leaves.
const MAX_VISIBLE_LEAVES = 3

/** Anchors its child at a branch tip; the node's centre sits exactly on the tip. */
const BranchAnchor = /*#__PURE__*/ memo(({ slot, children }: { slot: BranchSlot; children: React.ReactNode }) => (
  <div className="absolute" style={{ left: `${slot.x}%`, top: `${slot.y}%` }}>
    {children}
  </div>
))

const sideOffset = (isLeft: boolean): CSSProperties =>
  isLeft ? { right: 'calc(var(--node) / -2)' } : { left: 'calc(var(--node) / -2)' }

type MilestoneBranchProps = {
  milestone: Milestone
  slot: BranchSlot
  selected: boolean
  index: number
  delay: number
  onSelect: (milestoneId: string) => void
}

export const MilestoneBranch = /*#__PURE__*/ memo(function MilestoneBranch({
  milestone,
  slot,
  selected,
  index,
  delay,
  onSelect,
}: MilestoneBranchProps) {
  const progress = milestoneProgress(milestone)
  const isLeft = slot.side === 'left'
  const done = milestone.tasks.filter((t) => t.done).length
  const visibleLeaves = milestone.tasks.slice(0, MAX_VISIBLE_LEAVES)
  const hiddenLeaves = milestone.tasks.length - visibleLeaves.length

  // Organic, per-branch wind motion: amplitude, duration and stagger derive from slot position
  // and index so no two branches move identically, but all stay subtle and performant.
  const swayDur = 7.2 + (index % 3) * 1.4
  const swayDelay = index * 0.85
  const amp = 0.3 + (slot.x % 7) * 0.06

  return (
    <BranchAnchor slot={slot}>
      <div
        className="yn-branch-sway"
        data-selected={selected}
        style={{
          '--sway-dur': `${swayDur}s`,
          '--sway-delay': `${swayDelay}s`,
          '--amp': `${amp}deg`,
        } as CSSProperties}
      >
        <button
          type="button"
          onClick={() => onSelect(milestone.id)}
          aria-pressed={selected}
          aria-label={`${milestone.title}: ${progress}% complete, ${done} of ${milestone.tasks.length} tasks done`}
          className={cn(
            'yn-rise group absolute top-0 flex -translate-y-1/2 items-center',
            isLeft ? 'flex-row-reverse' : 'flex-row',
          )}
          style={{ ...sideOffset(isLeft), animationDelay: `${delay}ms` } as CSSProperties}
        >
          <span
            className={cn(
              'yn-bud relative z-10 flex size-[var(--node)] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#a7ab90] transition-transform duration-300 group-hover:scale-105',
              selected && 'scale-110 border-moss',
            )}
            style={{ background: 'radial-gradient(circle at 50% 45%, #fbf9ec 0%, #eceac9 55%, #cfd6b0 100%)' }}
          >
            <ProgressRing value={progress} className="absolute inset-[2px]" />
            <span className="relative text-[max(10px,0.92cqw)] font-bold leading-none text-moss tabular-nums">
              {progress}%
            </span>
          </span>

          <span
            className={cn(
              'flex h-[calc(var(--node)*0.84)] items-center whitespace-nowrap rounded-full bg-moss font-serif text-[max(15px,1.5cqw)] font-semibold leading-none text-chrome shadow-[0_3px_10px_-2px_rgba(60,80,50,0.35),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300',
              isLeft ? '-mr-[calc(var(--node)/2)]' : '-ml-[calc(var(--node)/2)]',
              selected
                ? 'bg-foreground ring-2 ring-[#e8e2a8] ring-offset-2 ring-offset-chrome'
                : 'group-hover:brightness-110',
            )}
            style={
              isLeft
                ? { paddingLeft: 'max(14px,1.4cqw)', paddingRight: 'calc(var(--node) / 2 + max(9px,0.9cqw))' }
                : { paddingRight: 'max(14px,1.4cqw)', paddingLeft: 'calc(var(--node) / 2 + max(9px,0.9cqw))' }
            }
          >
            <span className="max-w-[max(118px,12cqw)] truncate">{milestone.title}</span>
          </span>

          {milestone.tasks.length > 0 && (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center gap-[max(2px,0.22cqw)]',
                isLeft ? 'left-full ml-[max(4px,0.4cqw)]' : 'right-full mr-[max(4px,0.4cqw)] flex-row-reverse',
              )}
            >
              {visibleLeaves.map((task, i) => (
                <span
                  key={task.id}
                  className="yn-leaf-float"
                  style={{
                    '--float-dur': `${3.2 + i * 0.9}s`,
                    '--float-delay': `${i * 0.5}s`,
                  } as CSSProperties}
                >
                  <Leaf
                    done={task.done}
                    className={cn('w-[max(11px,1.05cqw)]', i % 2 ? 'rotate-[18deg]' : '-rotate-[14deg]', isLeft && 'scale-x-[-1]')}
                  />
                </span>
              ))}
              {hiddenLeaves > 0 && (
                <span className="text-[max(10px,0.9cqw)] font-semibold text-[#4e5438]">+{hiddenLeaves}</span>
              )}
            </span>
          )}
        </button>
        </div>
    </BranchAnchor>
  )
})

export const EmptyBranchBud = /*#__PURE__*/ memo(function EmptyBranchBud({
  slot,
  onAdd,
  delay,
  index,
}: {
  slot: BranchSlot
  onAdd: () => void
  delay: number
  index: number
}) {
  const isLeft = slot.side === 'left'
  const budSwayDur = 8 + (index % 2) * 1.5
  const budSwayDelay = index * 0.9
  const budAmp = 0.25 + (slot.x % 5) * 0.05
  return (
    <BranchAnchor slot={slot}>
      <div
        className="yn-branch-sway"
        style={{
          '--sway-dur': `${budSwayDur}s`,
          '--sway-delay': `${budSwayDelay}s`,
          '--amp': `${budAmp}deg`,
        } as CSSProperties}
      >
        <button
          type="button"
          onClick={onAdd}
          className={cn(
            'yn-rise group absolute top-0 flex -translate-y-1/2 items-center gap-[max(6px,0.6cqw)]',
            isLeft ? 'flex-row-reverse' : 'flex-row',
          )}
          style={{ ...sideOffset(isLeft), animationDelay: `${delay}ms` } as CSSProperties}
        >
          <span className="flex size-[var(--node)] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#a7ab90] bg-[rgba(251,249,236,0.85)] text-moss transition-all duration-300 group-hover:border-moss group-hover:bg-pill">
            <Plus className="size-[max(14px,1.3cqw)]" aria-hidden />
          </span>
          <span className="whitespace-nowrap rounded-full border border-dashed border-pill-border px-[max(10px,1cqw)] py-[max(4px,0.4cqw)] font-serif text-[max(14px,1.35cqw)] font-semibold text-[#4e5438] transition-colors group-hover:text-foreground">
            Grow a branch
          </span>
        </button>
        </div>
    </BranchAnchor>
  )
})
