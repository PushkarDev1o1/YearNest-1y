import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AppFrame } from '@/components/yearnest/app-frame'

export default function GoalNotFound() {
  return (
    <AppFrame>
      <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="font-serif text-[38px] font-semibold text-foreground">This tree hasn&apos;t been planted</h1>
        <p className="max-w-[40ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">
          We couldn&apos;t find that goal in your forest. It may have been moved or never existed.
        </p>
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full bg-moss px-5 py-2.5 text-[15px] font-semibold text-chrome hover:brightness-110"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to the forest
        </Link>
      </div>
    </AppFrame>
  )
}
