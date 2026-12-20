import React from 'react'
import 'glisse/styles.css'
import './styles/tokens.css'
import './styles/site.css'
import './styles/os27.css'
import { getSite, src } from './lib/data'
import { accentCss, type Accent } from './lib/accents'
import { LabelsProvider } from './lib/labels'
import { LABELS } from '../../labels/defaults'
import Consent from './components/legal/Consent'

export const metadata = {
  metadataBase: new URL('https://kuru-bot.ir'),
  title: 'کورو — تیم هوش مصنوعی‌ای که کار را تا آخر می‌برد',
  description: 'هم‌تیمی‌های هوش مصنوعی که به خاطر می‌سپارند، با ابزارها کار می‌کنند و کار را تا آخر انجام می‌دهند.',
  icons: { icon: '/brand/icon.png' },
  openGraph: { title: 'کورو', url: 'https://kuru-bot.ir', siteName: 'کورو', description: 'تیم هوش مصنوعی‌ای که کار را تا آخر می‌برد.', images: ['/brand/share.png'] },
}
export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#f4f5f7' },
  ],
}
export const dynamic = 'force-dynamic'

/** Runs before paint: saved choice → admin default → device preference. */
const themeScript = (fallback: string, agents: number) =>
  `(function(){var d=document.documentElement;try{var t=localStorage.getItem('kuru-theme');if(t!=='dark'&&t!=='light'){t=${JSON.stringify(fallback)};if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t}catch(e){}if(${agents}>0)d.dataset.agent=String(Math.floor(Math.random()*${agents}))})()`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings, labels } = await getSite()
  const fallback = settings?.defaultTheme || 'system'
  const accents: Accent[] = (settings?.accents || [])
    .map((a) => ({ name: a.name, color: a.color, avatar: src(a.avatar), figure: src(a.figure) }))
    .filter((a) => a.avatar && a.figure)
  return (
    <html lang="fa" dir="rtl" data-theme={fallback === 'light' ? 'light' : 'dark'} data-agent="0" suppressHydrationWarning>
      <head>
        <meta name="enamad" content="61870077" />
        <script dangerouslySetInnerHTML={{ __html: themeScript(fallback, accents.length) }} />
        {accents.length > 0 && <style dangerouslySetInnerHTML={{ __html: accentCss(accents) }} />}
        <link rel="preload" href="/fonts/yekan-regular.ttf" as="font" type="font/ttf" crossOrigin="" />
        <link rel="preload" href="/fonts/yekan-bold.ttf" as="font" type="font/ttf" crossOrigin="" />
      </head>
      <body>
        <LabelsProvider data={labels as never}>
        <a className="skip" href="#main">{(labels as { common?: { skip?: string } })?.common?.skip || LABELS.common.keys.skip}</a>
        {children}
        <Consent />
        </LabelsProvider>
      </body>
    </html>
  )
}
