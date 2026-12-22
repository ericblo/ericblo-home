/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Keep links to the old address working.
  async redirects() {
    return [
      { source: '/chinese', destination: '/mandarin', permanent: false },
      { source: '/chinese/:path*', destination: '/mandarin/:path*', permanent: false },
    ]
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
      // Mandarin Flash Cards (ericblo/mandarin)
      {
        source: '/mandarin',
        destination: 'https://mandarin-ericblo.vercel.app/',
      },
      {
        source: '/mandarin/:path*',
        destination: 'https://mandarin-ericblo.vercel.app/:path*',
      },
    ]
  },
}

export default nextConfig
