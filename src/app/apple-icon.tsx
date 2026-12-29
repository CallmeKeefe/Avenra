import { ImageResponse } from 'next/og'

export const size = {
  width: 180,
  height: 180,
}

export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#6244A7',
        }}
      >
        <svg width="180" height="180" viewBox="0 0 512 512">
          <path
            d="M167.84 354.8 256 155.68 344.16 354.8"
            fill="none"
            stroke="#FBF9F4"
            strokeWidth="25.84"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M198.24 304.64 Q256 266.64 313.76 304.64"
            fill="none"
            stroke="#FBF9F4"
            strokeWidth="25.84"
            strokeLinecap="round"
          />
          <circle cx="256" cy="222.56" r="19" fill="#FBF9F4" />
        </svg>
      </div>
    ),
    size
  )
}
