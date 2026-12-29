'use client'

import Link from 'next/link'
import { memo, useState, type CSSProperties } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CalendarWeek } from '@/lib/calendar'
import { getWeekTasks, weekProgress, type WeekPlan } from '@/lib/goals'
import { ProgressRing } from '@/components/goal-tree/tree-glyphs'

type WeekBranchSlot = {
  /** Junction node position in SVG coordinates (1600x760) */
  nodeX: number
  nodeY: number
  /** Card anchor position in % of container */
  cardLeft: string
  cardTop: string
  /** Connector line end in SVG coordinates */
  lineEndX: number
  lineEndY: number
  /** Direction of the branch sway origin */
  originX: string
  originY: string
  swayDur: string
  swayDelay: string
  amp: string
}

const WEEK_SLOTS: WeekBranchSlot[] = [
  // Week 1 (upper-left)
  {
    nodeX: 432,
    nodeY: 312,
    cardLeft: '30.5%',
    cardTop: '36%',
    lineEndX: 488,
    lineEndY: 312,
    originX: '390px',
    originY: '420px',
    swayDur: '7.8s',
    swayDelay: '0s',
    amp: '0.42deg',
  },
  // Week 2 (lower-left)
  {
    nodeX: 566,
    nodeY: 488,
    cardLeft: '39%',
    cardTop: '59.5%',
    lineEndX: 622,
    lineEndY: 488,
    originX: '500px',
    originY: '445px',
    swayDur: '8.6s',
    swayDelay: '0.9s',
    amp: '0.38deg',
  },
  // Week 3 (upper-middle)
  {
    nodeX: 814,
    nodeY: 342,
    cardLeft: '54.5%',
    cardTop: '40.5%',
    lineEndX: 870,
    lineEndY: 342,
    originX: '735px',
    originY: '435px',
    swayDur: '7.4s',
    swayDelay: '1.6s',
    amp: '0.45deg',
  },
  // Week 4 (lower-right-middle)
  {
    nodeX: 976,
    nodeY: 512,
    cardLeft: '56.5%',
    cardTop: '75.5%',
    lineEndX: 976,
    lineEndY: 572,
    originX: '895px',
    originY: '462px',
    swayDur: '8.9s',
    swayDelay: '0.5s',
    amp: '0.35deg',
  },
  // Week 5 (upper-right)
  {
    nodeX: 1236,
    nodeY: 332,
    cardLeft: '79.5%',
    cardTop: '45.5%',
    lineEndX: 1278,
    lineEndY: 368,
    originX: '1125px',
    originY: '395px',
    swayDur: '8.1s',
    swayDelay: '1.2s',
    amp: '0.4deg',
  },
]

function Bud({
  cx,
  cy,
  angle,
  scale = 1,
  delay = '0s',
}: {
  cx: number
  cy: number
  angle: number
  scale?: number
  delay?: string
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle}) scale(${scale})`}>
      <g
        className="yn-leaf-float"
        style={{ '--float-dur': '4.4s', '--float-delay': delay } as CSSProperties}
      >
        <path
          d="M0 2 C-6 -7 -6 -20 0 -27 C6 -20 6 -7 0 2 Z"
          fill="url(#yn-bud-grad)"
          stroke="#6b583f"
          strokeWidth="1.4"
        />
        <path
          d="M0 2 C-4 -6 -2 -16 0 -24"
          fill="none"
          stroke="#7b684b"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <path
          d="M-3 0 C-5 -5 -4 -10 0 -13 C4 -10 5 -5 3 0 Z"
          fill="#8c7a56"
          opacity="0.45"
        />
      </g>
    </g>
  )
}

type MonthBranchSceneProps = {
  goalId: string
  milestoneId: string
  monthName: string
  calendarWeeks: CalendarWeek[]
  weekPlans: WeekPlan[]
}

export const MonthBranchScene = /*#__PURE__*/ memo(function MonthBranchScene({
  goalId,
  milestoneId,
  monthName,
  calendarWeeks,
  weekPlans,
}: MonthBranchSceneProps) {
  // Highlight the middle week (Week 3) gently by default on hover/focus, matching the reference feel.
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null)
  const hasWeek5 = calendarWeeks.length >= 5

  const getWeekMeta = (week: CalendarWeek) => {
    const plan = weekPlans.find((w) => w.id === week.id || w.title === week.label)
    const tasks = getWeekTasks(plan)
    const done = tasks.filter((t) => t.done).length
    const progress = weekProgress(plan)
    return {
      href: `/goals/${goalId}/months/${milestoneId}/weeks/${week.weekNumber}`,
      progress,
      done,
      total: tasks.length,
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[#e3decb] bg-[#f6f3e8] shadow-[0_18px_46px_-24px_rgba(88,78,52,0.3)]">
      {/* Desktop / Tablet Animated Organic Branch Scene */}
      <div className="hidden md:block">
        <div className="@container relative aspect-[1600/740] w-full">
          {/* Warm radial glow + subtle corner watermarks */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 58% 64% at 52% 46%, rgba(255,253,245,0.96) 0%, rgba(246,243,232,0.85) 60%, rgba(235,229,211,0.7) 100%)',
            }}
          />

          <svg
            viewBox="0 0 1600 740"
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
            aria-hidden
          >
            <defs>
              <linearGradient id="yn-bark-main" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#856546" />
                <stop offset="35%" stopColor="#9f7d5b" />
                <stop offset="75%" stopColor="#b08f6b" />
                <stop offset="100%" stopColor="#9c7b59" />
              </linearGradient>
              <linearGradient id="yn-bark-hi" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d5bc9d" stopOpacity="0.68" />
                <stop offset="55%" stopColor="#a98866" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#5e442c" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="yn-bud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f5f1d8" />
                <stop offset="55%" stopColor="#d7dab4" />
                <stop offset="100%" stopColor="#9aa377" />
              </linearGradient>
              <linearGradient id="yn-ribbon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fcfaf0" />
                <stop offset="55%" stopColor="#f1ead3" />
                <stop offset="100%" stopColor="#e2d9bc" />
              </linearGradient>
              <filter id="yn-soft-shadow" x="-15%" y="-15%" width="130%" height="140%">
                <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#5c4a32" floodOpacity="0.16" />
              </filter>
            </defs>

            {/* Bottom-left concentric tree-ring contours */}
            <g fill="none" stroke="rgba(165,152,124,0.16)" strokeWidth="1.6">
              <ellipse cx="145" cy="705" rx="110" ry="70" />
              <ellipse cx="145" cy="705" rx="155" ry="102" />
              <ellipse cx="145" cy="705" rx="205" ry="138" />
              <ellipse cx="145" cy="705" rx="260" ry="176" />
              <ellipse cx="145" cy="705" rx="318" ry="215" />
            </g>

            {/* Top-right concentric tree-ring contours & soft leaf shadows */}
            <g fill="none" stroke="rgba(165,152,124,0.15)" strokeWidth="1.5">
              <circle cx="1475" cy="78" r="78" />
              <circle cx="1475" cy="78" r="118" />
              <circle cx="1475" cy="78" r="160" />
              <circle cx="1475" cy="78" r="204" />
              <circle cx="1475" cy="78" r="248" />
            </g>
            <g fill="rgba(154,142,116,0.08)">
              <path d="M1260 0 C1235 65 1190 120 1120 155 C1165 100 1205 50 1230 0 Z" />
              <path d="M1365 20 C1315 80 1255 110 1195 115 C1245 75 1300 40 1365 20 Z" />
              <path d="M1210 115 C1170 160 1110 190 1055 190 C1105 150 1155 125 1210 115 Z" />
            </g>

            {/* Subtle 4-pointed sparkle in bottom-right */}
            <path
              d="M1422 575 Q1426 595 1446 599 Q1426 603 1422 623 Q1418 603 1398 599 Q1418 595 1422 575 Z"
              fill="rgba(255,253,245,0.8)"
            />

            {/* Main horizontal organic tree branch */}
            <g
              className="yn-branch-sway"
              style={{ '--sway-dur': '11s', '--sway-delay': '0s', '--amp': '0.16deg', transformOrigin: '0px 535px' } as CSSProperties}
            >
              {/* Main trunk & horizontal bough */}
              <path
                d={
                  hasWeek5
                    ? 'M -10 538 C 120 470, 260 412, 415 410 C 560 408, 690 426, 840 434 C 990 442, 1110 398, 1225 322 L 1365 212 L 1372 222 C 1255 325, 1125 426, 945 466 C 785 498, 625 456, 465 446 C 305 436, 155 496, -10 582 Z'
                    : 'M -10 538 C 120 470, 260 412, 415 410 C 560 408, 690 426, 840 434 C 960 440, 1065 418, 1165 372 L 1172 384 C 1070 435, 975 466, 945 466 C 785 498, 625 456, 465 446 C 305 436, 155 496, -10 582 Z'
                }
                fill="url(#yn-bark-main)"
                stroke="#63482f"
                strokeWidth="2.2"
                strokeLinejoin="round"
                filter="url(#yn-soft-shadow)"
              />
              {/* Top bark highlight */}
              <path
                d="M 0 546 C 145 472, 280 418, 425 416 C 580 414, 710 434, 855 440 C 985 446, 1095 406, 1215 330"
                fill="none"
                stroke="url(#yn-bark-hi)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Lower-left small stub twig */}
              <path
                d="M 105 516 C 138 518, 172 522, 200 508 C 176 530, 145 538, 102 534 Z"
                fill="#8f6e4e"
                stroke="#63482f"
                strokeWidth="1.8"
              />
              {/* Bark grain details */}
              <g fill="none" stroke="#5d422a" strokeWidth="1.3" strokeLinecap="round" opacity="0.55">
                <path d="M 35 545 C 85 518, 125 496, 165 480" />
                <path d="M 285 442 C 340 432, 395 430, 445 436" />
                <path d="M 605 442 C 660 448, 725 456, 785 458" />
                <path d="M 970 436 C 1025 426, 1075 404, 1125 376" />
              </g>

              {/* Week 1 Branch (Upper-Left) */}
              <g
                className="yn-branch-sway"
                style={{ '--sway-dur': '7.8s', '--sway-delay': '0s', '--amp': '0.42deg', transformOrigin: '390px 420px' } as CSSProperties}
              >
                <path
                  d="M 378 418 C 402 368, 424 316, 445 256 C 460 218, 472 192, 480 176 L 486 180 C 474 214, 456 266, 434 326 C 420 365, 405 398, 394 422 Z"
                  fill="#9b7958"
                  stroke="#63482f"
                  strokeWidth="1.9"
                />
                {/* Small side twigs on Week 1 */}
                <path d="M 412 356 C 398 326, 392 304, 390 286 L 395 286 C 400 306, 406 326, 419 348 Z" fill="#9b7958" stroke="#63482f" strokeWidth="1.5" />
                <path d="M 454 246 C 474 232, 490 220, 504 206 L 508 210 C 494 226, 476 240, 456 254 Z" fill="#9b7958" stroke="#63482f" strokeWidth="1.5" />
                <Bud cx={392} cy={286} angle={-12} scale={0.95} delay="0.2s" />
                <Bud cx={483} cy={176} angle={14} scale={1.15} delay="0.8s" />
                <Bud cx={507} cy={206} angle={46} scale={0.8} delay="1.3s" />
              </g>

              {/* Week 2 Branch (Lower-Left) */}
              <g
                className="yn-branch-sway"
                style={{ '--sway-dur': '8.6s', '--sway-delay': '0.9s', '--amp': '0.38deg', transformOrigin: '500px 445px' } as CSSProperties}
              >
                <path
                  d="M 494 445 C 534 475, 578 518, 622 558 C 646 578, 666 592, 682 602 L 676 608 C 652 595, 626 574, 594 544 C 556 508, 520 474, 482 452 Z"
                  fill="#967453"
                  stroke="#63482f"
                  strokeWidth="1.9"
                />
                <path d="M 556 498 C 536 516, 528 532, 526 548 L 532 548 C 536 534, 544 518, 562 504 Z" fill="#967453" stroke="#63482f" strokeWidth="1.5" />
                <path d="M 594 532 C 602 554, 610 572, 618 586 L 623 583 C 616 568, 608 550, 600 530 Z" fill="#967453" stroke="#63482f" strokeWidth="1.5" />
                <Bud cx={529} cy={550} angle={186} scale={1} delay="0.4s" />
                <Bud cx={621} cy={586} angle={156} scale={0.78} delay="1.1s" />
                <Bud cx={681} cy={605} angle={124} scale={1.1} delay="1.7s" />
              </g>

              {/* Week 3 Branch (Upper-Middle) */}
              <g
                className="yn-branch-sway"
                style={{ '--sway-dur': '7.4s', '--sway-delay': '1.6s', '--amp': '0.45deg', transformOrigin: '735px 435px' } as CSSProperties}
              >
                <path
                  d="M 730 434 C 770 390, 814 334, 856 266 C 876 232, 892 204, 906 180 L 912 184 C 896 218, 874 260, 844 308 C 814 356, 780 400, 746 438 Z"
                  fill="#a2815e"
                  stroke="#63482f"
                  strokeWidth="1.9"
                />
                <path d="M 792 362 C 774 336, 766 312, 764 290 L 770 290 C 774 312, 782 332, 799 354 Z" fill="#a2815e" stroke="#63482f" strokeWidth="1.5" />
                <path d="M 852 276 C 870 264, 886 254, 900 242 L 904 246 C 890 260, 874 272, 855 284 Z" fill="#a2815e" stroke="#63482f" strokeWidth="1.5" />
                <Bud cx={767} cy={288} angle={-10} scale={0.9} delay="0.6s" />
                <Bud cx={910} cy={180} angle={26} scale={1.18} delay="1.2s" />
                <Bud cx={903} cy={244} angle={50} scale={0.82} delay="1.9s" />
              </g>

              {/* Week 4 Branch (Lower-Right-Middle) */}
              <g
                className="yn-branch-sway"
                style={{ '--sway-dur': '8.9s', '--sway-delay': '0.5s', '--amp': '0.35deg', transformOrigin: '895px 462px' } as CSSProperties}
              >
                <path
                  d="M 896 462 C 950 492, 1020 528, 1094 558 C 1130 572, 1162 584, 1188 594 L 1184 602 C 1148 590, 1104 574, 1052 552 C 992 526, 938 498, 886 468 Z"
                  fill="#9b7958"
                  stroke="#63482f"
                  strokeWidth="1.9"
                />
                <path d="M 1038 534 C 1072 524, 1102 518, 1126 512 L 1128 518 C 1104 526, 1076 534, 1044 542 Z" fill="#9b7958" stroke="#63482f" strokeWidth="1.5" />
                <Bud cx={1129} cy={514} angle={76} scale={0.85} delay="0.3s" />
                <Bud cx={1188} cy={598} angle={108} scale={1.12} delay="1.4s" />
              </g>

              {/* Week 5 Branch (Upper-Right, only when 5 weeks in calendar) */}
              {hasWeek5 && (
                <g
                  className="yn-branch-sway"
                  style={{ '--sway-dur': '8.1s', '--sway-delay': '1.2s', '--amp': '0.4deg', transformOrigin: '1125px 395px' } as CSSProperties}
                >
                  <path
                    d="M 1186 354 C 1222 332, 1264 304, 1304 274 L 1308 282 C 1272 312, 1232 340, 1196 364 Z"
                    fill="#a48360"
                    stroke="#63482f"
                    strokeWidth="1.7"
                  />
                  <path d="M 1226 318 C 1224 282, 1226 254, 1232 232 L 1238 234 C 1234 256, 1232 284, 1234 316 Z" fill="#a48360" stroke="#63482f" strokeWidth="1.5" />
                  <path d="M 1272 344 C 1304 352, 1332 362, 1356 374 L 1352 380 C 1328 368, 1300 358, 1268 350 Z" fill="#a48360" stroke="#63482f" strokeWidth="1.5" />
                  <Bud cx={1235} cy={231} angle={10} scale={0.95} delay="0.5s" />
                  <Bud cx={1368} cy={216} angle={44} scale={1.18} delay="1.0s" />
                  <Bud cx={1356} cy={377} angle={108} scale={0.85} delay="1.6s" />
                </g>
              )}

              {/* Cream Parchment Month Ribbon */}
              <g filter="url(#yn-soft-shadow)">
                {/* Back ribbon curl */}
                <path
                  d="M 142 480 C 130 492, 146 502, 170 494 L 166 474 Z"
                  fill="#dcd2b5"
                  stroke="#8b7657"
                  strokeWidth="1.4"
                />
                <path
                  d="M 282 430 C 304 428, 314 440, 296 452 L 284 446 Z"
                  fill="#dcd2b5"
                  stroke="#8b7657"
                  strokeWidth="1.4"
                />
                {/* Main ribbon scroll */}
                <path
                  d="M 128 456 C 175 430, 240 422, 298 428 C 292 444, 292 460, 298 474 C 242 468, 180 476, 136 500 C 130 486, 128 470, 128 456 Z"
                  fill="url(#yn-ribbon-grad)"
                  stroke="#8b7657"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <text
                  x="213"
                  y="461"
                  textAnchor="middle"
                  className="font-serif text-[31px] font-semibold fill-[#2f3528]"
                  transform="rotate(-7, 213, 461)"
                >
                  {monthName}
                </text>
              </g>
            </g>

            {/* Connector lines + Junction Nodes */}
            {calendarWeeks.map((week, idx) => {
              const slot = WEEK_SLOTS[idx]
              if (!slot) return null
              const active = hoveredWeek === week.weekNumber
              const meta = getWeekMeta(week)
              const hasProgress = meta.total > 0
              const strokeColor = active || (hoveredWeek === null && week.weekNumber === 3) ? '#5d7856' : '#a99d81'

              return (
                <g key={week.id}>
                  <line
                    x1={slot.nodeX}
                    y1={slot.nodeY}
                    x2={slot.lineEndX}
                    y2={slot.lineEndY}
                    stroke={strokeColor}
                    strokeWidth={active ? '2.2' : '1.8'}
                    strokeDasharray={active ? undefined : '4 4'}
                  />
                  {/* Outer subtle halo when active or has progress */}
                  <circle
                    cx={slot.nodeX}
                    cy={slot.nodeY}
                    r={active ? 19 : 14}
                    fill={active ? 'rgba(93,120,86,0.18)' : 'rgba(251,249,242,0.75)'}
                    className="transition-all duration-300"
                  />
                  <circle
                    cx={slot.nodeX}
                    cy={slot.nodeY}
                    r="11.5"
                    fill="#fbf9f2"
                    stroke={active ? '#5d7856' : hasProgress ? '#7b946f' : '#9c8b6e'}
                    strokeWidth="2.4"
                  />
                  <circle
                    cx={slot.nodeX}
                    cy={slot.nodeY}
                    r="5.5"
                    fill={active ? '#5d7856' : hasProgress ? '#6f8a60' : '#b29b76'}
                  />
                </g>
              )
            })}
          </svg>

          {/* Interactive Week Cards positioned next to each branch node */}
          {calendarWeeks.map((week, idx) => {
            const slot = WEEK_SLOTS[idx]
            if (!slot) return null
            const meta = getWeekMeta(week)
            const active = hoveredWeek === week.weekNumber
            const isDefaultHighlight = hoveredWeek === null && week.weekNumber === 3

            return (
              <Link
                key={week.id}
                href={meta.href}
                onMouseEnter={() => setHoveredWeek(week.weekNumber)}
                onMouseLeave={() => setHoveredWeek(null)}
                onFocus={() => setHoveredWeek(week.weekNumber)}
                onBlur={() => setHoveredWeek(null)}
                aria-label={`${week.dateRange}, ${week.label}${meta.total > 0 ? `, ${meta.progress}% complete (${meta.done} of ${meta.total} tasks)` : ''}`}
                style={{ left: slot.cardLeft, top: slot.cardTop }}
                className={cn(
                  'yn-rise group absolute flex min-w-[max(122px,9.2cqw)] flex-col overflow-hidden rounded-[12px] border bg-[#fbf9f2]/95 px-[max(14px,1.15cqw)] py-[max(9px,0.75cqw)] shadow-[0_10px_24px_-12px_rgba(78,68,45,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(75,98,68,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss',
                  active || isDefaultHighlight
                    ? 'border-[#6f8a60] ring-1 ring-[#6f8a60]/25'
                    : 'border-[#dcd5c1] hover:border-[#6f8a60]',
                )}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <span className="whitespace-nowrap text-[max(14px,1.15cqw)] font-bold tracking-tight text-foreground">
                    {week.dateRange}
                  </span>
                  {meta.total > 0 && (
                    <span className="relative flex size-[max(20px,1.5cqw)] shrink-0 items-center justify-center">
                      <ProgressRing value={meta.progress} className="size-full" />
                    </span>
                  )}
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2 text-[max(11.5px,0.9cqw)] text-ink-soft">
                  <span>{week.label}</span>
                  {meta.total > 0 && (
                    <span className="font-medium text-moss tabular-nums">
                      {meta.done}/{meta.total}
                    </span>
                  )}
                </div>
                {/* Subtle progress hairline */}
                <span
                  aria-hidden
                  className="mt-1.5 block h-[2px] w-full overflow-hidden rounded-full bg-[#e8e3d3]"
                >
                  <span
                    className="block h-full rounded-full bg-moss transition-[width] duration-500"
                    style={{ width: `${meta.progress}%` }}
                  />
                </span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Responsive Mobile Vertical Branch Timeline */}
      <div className="flex flex-col gap-5 p-5 md:hidden">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9bea1] bg-[#f7f3e3] px-4 py-1.5 shadow-sm">
            <span className="font-serif text-[22px] font-semibold text-foreground">{monthName}</span>
          </div>
          <span className="text-[12.5px] font-medium text-ink-soft">
            {calendarWeeks.length} weeks
          </span>
        </div>

        <ol aria-label={`${monthName} weeks`} className="relative flex flex-col gap-3 pl-2">
          <span
            aria-hidden
            className="absolute bottom-6 left-[21px] top-6 w-[3px] rounded-full bg-gradient-to-b from-[#8c6b4a] to-[#c9b08f]"
          />
          {calendarWeeks.map((week) => {
            const meta = getWeekMeta(week)
            return (
              <li key={week.id} className="relative flex items-center gap-3.5">
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-[#8c7a5c] bg-[#fbf9f2]">
                  {meta.total > 0 ? (
                    <ProgressRing value={meta.progress} className="size-6" />
                  ) : (
                    <span className="size-2.5 rounded-full bg-[#b29b76]" />
                  )}
                </span>
                <Link
                  href={meta.href}
                  className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-[14px] border border-[#dcd5c1] bg-[#fbf9f2] px-4 py-3 shadow-sm transition-colors hover:border-moss"
                >
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-foreground">{week.dateRange}</p>
                    <p className="text-[12.5px] text-ink-soft">
                      {week.label}
                      {meta.total > 0 ? ` • ${meta.done}/${meta.total} tasks` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {meta.total > 0 && (
                      <span className="rounded-full bg-moss/12 px-2 py-0.5 text-[12px] font-semibold text-moss tabular-nums">
                        {meta.progress}%
                      </span>
                    )}
                    <ChevronRight className="size-4 text-ink-soft" aria-hidden />
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
})
