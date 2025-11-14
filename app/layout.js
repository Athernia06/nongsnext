import './globals.css'
import { Roboto } from 'next/font/google'

const roboto = Roboto({ 
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'Nongslab - Digital Agency | Web Development & IT Solutions',
  description: 'We Turn Your Digital Challenges into Lasting Business Growth. Expert web development, digitalization consulting, and data management services.',
  keywords: 'web development, digital agency, IT solutions, Next.js development',
  authors: [{ name: 'Nongslab' }],
  openGraph: {
    title: 'Nongslab - Digital Agency',
    description: 'Expert web development and IT solutions',
    type: 'website',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={roboto.className}>{children}</body>
    </html>
  )
}