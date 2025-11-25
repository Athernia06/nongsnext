import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Nongslab - Digital Agency'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#FFF3EC',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 'bold', color: '#EF7A2D' }}>
          Nongslab
        </div>
        <div style={{ fontSize: 32, color: '#454951', marginTop: 20 }}>
          Transform Your Digital Challenges
        </div>
        <div style={{ fontSize: 24, color: '#454951', marginTop: 10 }}>
          into Lasting Business Growth
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}