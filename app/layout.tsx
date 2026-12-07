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
  // Amplitude's official browser snippet (analytics-browser 2.52.0).
  !function(){"use strict";!function(e,t){var r=e.amplitude||{_q:[],_iq:{}};if(r.invoked)e.console&&console.error&&console.error("Amplitude snippet has been loaded.");else{var n=function(e,t){e.prototype[t]=function(){return this._q.push({name:t,args:Array.prototype.slice.call(arguments,0)}),this}},s=function(e,t,r){return function(n){e._q.push({name:t,args:Array.prototype.slice.call(r,0),resolve:n})}},o=function(e,t,r){e[t]=function(){if(r)return{promise:new Promise(s(e,t,Array.prototype.slice.call(arguments)))};!function(e,t,r){e._q.push({name:t,args:Array.prototype.slice.call(r,0)})}(e,t,Array.prototype.slice.call(arguments))}},i=function(e){for(var t=0;t<y.length;t++)o(e,y[t],!1);for(var r=0;r<m.length;r++)o(e,m[r],!0)};r.invoked=!0;var c=t.createElement("script");c.type="text/javascript",c.integrity="sha384-/7YRo5rXmhs+28OCzzI159LYVptUrPxdMl87rAm3U7U/VTxh997P0r1/8zJ/bRBt",c.crossOrigin="anonymous",c.async=!0,c.src="https://cdn.amplitude.com/libs/analytics-browser-2.52.0-min.js.gz",c.onload=function(){e.amplitude.runQueuedFunctions||console.log("[Amplitude] Error: could not load SDK")};var a=t.getElementsByTagName("script")[0];a.parentNode.insertBefore(c,a);for(var u=function(){return this._q=[],this},p=["add","append","clearAll","prepend","set","setOnce","unset","preInsert","postInsert","remove","getUserProperties"],l=0;l<p.length;l++)n(u,p[l]);r.Identify=u;for(var d=function(){return this._q=[],this},f=["getEventProperties","setProductId","setQuantity","setPrice","setRevenue","setRevenueType","setReceipt","setReceiptSig","setCurrency","setEventProperties"],v=0;v<f.length;v++)n(d,f[v]);r.Revenue=d;var y=["getDeviceId","setDeviceId","getSessionId","setSessionId","getUserId","setUserId","setOptOut","setTransport","reset","extendSession"],m=["init","add","remove","track","logEvent","identify","groupIdentify","setGroup","revenue","flush"];i(r),r.createInstance=function(e){return r._iq[e]={_q:[]},i(r._iq[e]),r._iq[e]},e.amplitude=r}}(window,document)}();
  amplitude.init('02de41719874ec00ad0fc3c40b1419ae', { autocapture: true });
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
        <Script id="amplitude-snippet" strategy="afterInteractive">{amplitudeSnippet}</Script>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
