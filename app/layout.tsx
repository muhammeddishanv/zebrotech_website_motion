import './globals.css'
import type { Metadata } from 'next'
import { Inter, DM_Sans, Questrial } from 'next/font/google'
import { SiteNavbar } from '@/components/site/navbar'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const questrial = Questrial({ subsets: ['latin'], weight: '400', variable: '--font-questrial' })

export const metadata: Metadata = {
  title: 'Zybrotech | Custom Software, Web & Mobile App Development',
  description: 'Zybrotech designs and engineers custom software, web platforms and mobile apps that help growing businesses automate work and scale with confidence.',
  icons: {
    icon: '/logo.webp',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="overflow-x-hidden">
      <body className={cn(inter.variable, dmSans.variable, questrial.variable, "font-sans overflow-x-hidden bg-white text-slate-900 selection:bg-brand selection:text-white")}>
        <ThemeProvider attribute="class" forcedTheme="light" defaultTheme="light" enableSystem={false}>
          <SmoothScrollProvider>
            <SiteNavbar />
            <main id="main-content" tabIndex={-1} className="outline-none">
              {children}
            </main>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
