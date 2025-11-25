import './globals.css'
import { Roboto } from 'next/font/google'
import StructuredData from './components/StructuredData'

const roboto = Roboto({ 
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Nongslab - Expert Web Development & IT Solutions',
    template: '%s | Nongslab'
  },
  description: 'Professional web development, digitalization consulting, and data management services in Jakarta. Transform your digital challenges into lasting business growth with Next.js experts.',
  keywords: [
    'web development Jakarta',
    'digital agency Indonesia',
    'Next.js development',
    'IT solutions',
    'digitalization consultant',
    'data management services',
    'custom web applications',
    'business automation'
  ],
  authors: [{ name: 'Nongslab', url: 'https://nongslab.site' }],
  creator: 'Nongslab',
  publisher: 'Nongslab',
  metadataBase: new URL('https://nongslab.site'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nongslab.site',
    siteName: 'Nongslab',
    title: 'Nongslab - Expert Web Development & IT Solutions',
    description: 'Transform your digital challenges into business growth. Professional web development and IT consulting services.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nongslab - Digital Agency'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nongslab - Expert Web Development & IT Solutions',
    description: 'Transform your digital challenges into business growth',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    // google: 'your-google-verification-code', // Nanti tambahkan setelah verify
    // yandex: 'your-yandex-verification-code'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <StructuredData /> 
      </head>
      <body className={roboto.className}>{children}</body>
    </html>
  )
}