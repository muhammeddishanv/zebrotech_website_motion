import './globals.css'
import type { Metadata } from 'next'
import { Inter, DM_Sans, Questrial } from 'next/font/google'
import { SiteNavbar } from '@/components/site/navbar'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll'
import { JsonLd } from '@/components/JsonLd'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const questrial = Questrial({ subsets: ['latin'], weight: '400', variable: '--font-questrial' })

const GTM_ID = 'GTM-KKGCW3MR'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zybrotech.in'),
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
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body className={cn(inter.variable, dmSans.variable, questrial.variable, "font-sans overflow-x-hidden bg-white text-slate-900 selection:bg-brand selection:text-white")}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <JsonLd />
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
