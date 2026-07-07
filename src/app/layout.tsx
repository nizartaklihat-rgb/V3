import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LMAJHOL - Premium Oversized Tees',
  description: 'Premium black and white oversized t-shirts. Moroccan quality, streetwear style.',
  keywords: ['oversized t-shirt', 'streetwear', 'morocco', 'black tee', 'white tee', 'lmajhol'],
  openGraph: {
    title: 'LMAJHOL - Premium Oversized Tees',
    description: 'Premium black and white oversized t-shirts. Moroccan quality, streetwear style.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⬛</text></svg>" />
      </head>
      <body className="bg-brand-black text-brand-light">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  )
}
