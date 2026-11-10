import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope } from 'next/font/google'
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

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-cormorant', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], weight: ['400','500','600','700','800'], variable: '--font-manrope', display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400','500'], variable: '--font-plex-mono', display: 'swap' })

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#111310' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={cormorant.variable + ' ' + manrope.variable + ' ' + plexMono.variable + ' antialiased'}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
