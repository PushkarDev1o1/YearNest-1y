import { AppFrame } from '@/components/yearnest/app-frame'
import { SiteHeader } from '@/components/yearnest/site-header'
import { ForestView } from '@/components/yearnest/forest-view'

export default function Page() {
  return (
    <AppFrame>
      <SiteHeader />
      <ForestView />
    </AppFrame>
  )
}
