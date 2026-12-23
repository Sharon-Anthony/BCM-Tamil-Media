import { ImageResponse } from 'next/og'

export const alt = 'BCM Tamil Media'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#063b78', color: 'white' }}>
      <div style={{ fontSize: 180 }}>BCM</div>
      <div style={{ fontSize: 64 }}>TAMIL MEDIA</div>
      <div style={{ fontSize: 32, marginTop: 24 }}>The voice of Tamils in British Columbia</div>
    </div>,
    size,
  )
}