import { VideoCard } from '@/components/cards'
import { Empty, PageHead } from '@/components/ui'
import { getVideos } from '~sanity/lib/data'
import { pageMeta } from '@/lib/seo'

export const revalidate = 60
export const metadata = pageMeta('தமிழ் காணொளிகள்', '/videos')

export default async function VideosPage() {
  const videos = await getVideos(40)
  return (
    <>
      <PageHead ta="காணொளிகள்" en="Videos" intro="நேர்காணல்கள், நிகழ்வுகள் மற்றும் வழிகாட்டிக் காணொளிகள்." />
      <div className="wrap py-10">
        {videos.length ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => <VideoCard key={v._id} video={v} />)}</div>
        ) : <Empty title="காணொளிகள் இன்னும் இல்லை" />}
      </div>
    </>
  )
}
