import './globals.css'
import { Roboto } from 'next/font/google'

const roboto = Roboto({ 
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'Nongslab - Expert Web Development & IT Solutions',
  description: 'Professional web development, digitalization consulting, and data management services. Transform your digital challenges into business growth.',
  keywords: ['web development', 'IT solutions', 'digital agency', 'Next.js', 'Jakarta'],
  openGraph: {
    title: 'Nongslab - Digital Agency',
    description: 'Transform your digital challenges into business growth',
    url: 'https://nongslab.site',
    siteName: 'Nongslab',
    images: ['/og-image.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nongslab - Digital Agency',
    description: 'Transform your digital challenges into business growth',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={roboto.className}>{children}</body>
    </html>
  )
}