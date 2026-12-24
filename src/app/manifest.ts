import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Avenra — Think independently. Learn deeply.',
    short_name: 'Avenra',
    description:
      'A guided thinking workspace for students: form your own position, examine evidence, and reflect on how your thinking changes.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F3EDE2',
    theme_color: '#6244A7',
    icons: [
      { src: '/brand/avenra-app-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/brand/avenra-app-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
    ],
  }
}
