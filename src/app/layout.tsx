import { Background } from '@/components/layout/background'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { Providers } from '@/components/providers/providers'
import { SecretConsoleLoader } from '@/components/secret-console/secret-console-loader'
import { PROFILE_IMAGE_ALT_DOMAINS } from '@/lib/alt-domains'
import '@/styles/globals.css'
import { buildAllAchievementsPresenceScript } from '@/utils/achievements'
import {
  PROFILE_IMAGE_VARIANT_DATA_ATTRIBUTE,
  buildProfileImageVariantScript,
} from '@/utils/profile-image-variant-script'
import { buildThemeScript } from '@/utils/theme-runtime'
import { type Metadata } from 'next'
import { Noto_Sans, Space_Grotesk, VT323 } from 'next/font/google'

export const metadata: Metadata = {
  metadataBase: new URL('https://kil.dev'),
  title: 'Kilian Tyler | Site Reliability Engineer',
  description: 'Kilian Tyler is a Site Reliability Engineer',
  icons: [
    { rel: 'icon', url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    { rel: 'icon', url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    // Offer a dark icon directly to browsers that ignore media queries inside SVG favicons.
    {
      rel: 'icon',
      url: '/favicon-dark.svg',
      type: 'image/svg+xml',
      sizes: 'any',
      media: '(prefers-color-scheme: dark)',
    },
  ],
  openGraph: {
    title: 'Kilian Tyler | Site Reliability Engineer',
    description: 'Check out my website! It has achievements.',
    url: 'https://kil.dev',
  },
}

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
  preload: true,
})

const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-noto-sans',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
})

const vt323 = VT323({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-vt323',
  display: 'swap',
  fallback: ['monospace'],
})

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${notoSans.variable} ${vt323.variable}`}
      suppressHydrationWarning>
      <head>
        <script
          id="pre-achievement-presence"
          dangerouslySetInnerHTML={{ __html: buildAllAchievementsPresenceScript() }}
        />
        <script id="pre-theme" dangerouslySetInnerHTML={{ __html: buildThemeScript() }} />
        <script
          id="pre-profile-image-variant"
          data-attribute={PROFILE_IMAGE_VARIANT_DATA_ATTRIBUTE}
          data-domains={PROFILE_IMAGE_ALT_DOMAINS.join(',')}
          dangerouslySetInnerHTML={{ __html: buildProfileImageVariantScript(PROFILE_IMAGE_ALT_DOMAINS) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <Background />
            <div className="relative z-20 flex size-full flex-1 flex-col overflow-x-clip">
              <div className="layout-container flex h-full flex-1 flex-col">
                <Header />
                <main className="flex-1 pb-(--frame-bottom)">{children}</main>
                <Footer />
              </div>
            </div>
          </div>
          <SecretConsoleLoader />
        </Providers>
      </body>
    </html>
  )
}
