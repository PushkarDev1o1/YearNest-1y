import { SiteHeader } from '@/components/yearnest/site-header'
import { ForestView } from '@/components/yearnest/forest-view'

export default function Page() {
  return (
    <main className="flex min-h-dvh items-start justify-center px-3 py-3 sm:px-6 sm:py-8 lg:items-center lg:px-[5vw] lg:py-[45px]">
      <div className="yn-fade w-full max-w-[1680px] overflow-hidden rounded-[18px] bg-chrome shadow-[0_24px_60px_-20px_rgba(90,85,55,0.28),0_6px_18px_rgba(90,85,55,0.08)] sm:rounded-[22px]">
        <SiteHeader />
        <ForestView />
      </div>
    </main>
  )
}
