import type { Metadata } from 'next'
import { Montserrat, Open_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '600', '700', '800', '900'],
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ROTSTAR NPC | Rehabilitating Offenders Through Sports, Training & Recreation',
    template: '%s | ROTSTAR NPC',
  },
  description:
    'ROTSTAR NPC rehabilitates offenders through sports, training and recreation — keeping them away from gangsterism, narcotics and negative behaviour while restoring families and building safer communities in South Africa.',
  keywords: [
    'rehabilitation', 'offenders', 'sports', 'training', 'recreation',
    'South Africa', 'correctional services', 'NPO', 'NPC',
    'gangsterism prevention', 'substance abuse recovery', 'family reintegration',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    siteName: 'ROTSTAR NPC',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
