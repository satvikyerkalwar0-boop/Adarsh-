import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Marcellus, Karla } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import { SHOP } from '@/lib/shop'
import './globals.css'

const display = Marcellus({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
})

const body = Karla({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: {
    default: `${SHOP.name} — Hallmarked Gold Jewellery in Allapalli`,
    template: `%s — ${SHOP.name}`,
  },
  description:
    'Hallmarked gold ornaments made and finished in our own workshop at Veer Baburao Chowk, Allapalli, Dist. Gadchiroli. Browse the collection and book a visit.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#4a1420',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster position="top-center" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
