import { Analytics } from '@vercel/analytics/next'
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Syne } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AYM Cars | The Art of the Right Drive',
  description: 'Discover a considered collection of premium automobiles at AYM Cars. Explore vehicle details and arrange a personal inspection.',
  applicationName: 'AYM Cars',
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'AYM Cars | The Art of the Right Drive',
    description: 'A considered collection of exceptional automobiles. Discover the right vehicle, then experience it in person.',
    type: 'website',
  },
}

const syne = Syne({ subsets: ['latin'], weight: ['400','500','600','700','800'], variable: '--font-syne', display: 'swap' })
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400','500','600','700','800'], variable: '--font-plus-jakarta', display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400','500'], variable: '--font-plex-mono', display: 'swap' })

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#121212' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://api.fontshare.com" /><link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&display=swap" rel="stylesheet" /></head><body className={syne.variable + ' ' + plusJakarta.variable + ' ' + plexMono.variable + ' antialiased'}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
