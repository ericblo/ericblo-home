/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      // Baltic Way
      {
        source: '/balticway',
        destination: 'https://v0-baltic-way-visualization.vercel.app/balticway',
      },
      {
        source: '/balticway/:path*',
        destination: 'https://v0-baltic-way-visualization.vercel.app/balticway/:path*',
      },
      // The Best People
      {
        source: '/thebestpeople',
        destination: 'https://v0-thebestpeople.vercel.app/thebestpeople',
      },
      {
        source: '/thebestpeople/:path*',
        destination: 'https://v0-thebestpeople.vercel.app/thebestpeople/:path*',
      },
      // Ruins Under the Canopy
      {
        source: '/underthecanopy',
        destination: 'https://ruins-under-the-canopy.vercel.app/',
      },
      {
        source: '/underthecanopy/:path*',
        destination: 'https://ruins-under-the-canopy.vercel.app/:path*',
      },
      // Pajtim — Move the Sun (ericblo/pajtim)
      {
        source: '/pajtim',
        destination: 'https://pajtim.vercel.app/',
      },
      {
        source: '/pajtim/:path*',
        destination: 'https://pajtim.vercel.app/:path*',
      },
      // The Tilted Times
      {
        source: '/thetiltedtimes',
        destination: 'https://tiltedtimes.vercel.app/thetiltedtimes',
      },
      {
        source: '/thetiltedtimes/:path*',
        destination: 'https://tiltedtimes.vercel.app/thetiltedtimes/:path*',
      },
      // Apartment
      {
        source: '/apartment',
        destination: 'https://apartment-ten-umber.vercel.app/apartment',
      },
      {
        source: '/apartment/:path*',
        destination: 'https://apartment-ten-umber.vercel.app/apartment/:path*',
      },
      // Chinese — Mandarin Flash Cards (ericblo/chinese)
      {
        source: '/chinese',
        destination: 'https://chinese-lac.vercel.app/',
      },
      {
        source: '/chinese/:path*',
        destination: 'https://chinese-lac.vercel.app/:path*',
      },
    ]
  },
}

export default nextConfig
