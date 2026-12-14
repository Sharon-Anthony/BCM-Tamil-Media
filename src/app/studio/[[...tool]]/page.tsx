import { projectId } from '~sanity/env'
import Studio from './Studio'

export const dynamic = 'force-static'
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!projectId) {
    return (
      <main style={{ maxWidth: 560, margin: '15vh auto', padding: 24, fontFamily: 'system-ui, sans-serif', lineHeight: 1.6 }}>
        <h1 style={{ fontSize: 24 }}>Sanity project ID missing</h1>
        <p>Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> to <code>.env.local</code> (see <code>.env.example</code>) and restart the dev server to open the studio.</p>
      </main>
    )
  }
  return <Studio />
}
