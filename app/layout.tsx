import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Script from 'next/script'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'ericblo',
  // The icon, Apple touch icon and link-preview image are the files
  // app/icon.png, app/apple-icon.png and app/opengraph-image.png.
  metadataBase: new URL('https://www.ericblo.com'),
  openGraph: {
    title: 'Eric Blohm',
    url: '/',
    siteName: 'ericblo',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

// Paint the whole page dark, including the areas phone browsers show behind
// their toolbars, which take their colour from the page background.
export const viewport: Viewport = {
  themeColor: '#04060a',
  colorScheme: 'dark',
}

// Amplitude analytics: page views, sessions and clicks. It loads only on ericblo.com, so local copies and direct *.vercel.app visits aren't counted.
const amplitudeSnippet = `
(function () {
  if (!/(^|\\.)ericblo\\.com$/.test(location.hostname)) return;
  var key = '02de41719874ec00ad0fc3c40b1419ae';
  var s = document.createElement('script');
  s.src = 'https://cdn.amplitude.com/script/' + key + '.js';
  s.async = true;
  s.onload = function () {
    window.amplitude.init(key, { fetchRemoteConfig: true, autocapture: true });
  };
  document.head.appendChild(s);
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#04060a]">
      <body className="bg-[#04060a] font-sans antialiased">
        {children}
        <Script id="amplitude" strategy="afterInteractive">{amplitudeSnippet}</Script>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
