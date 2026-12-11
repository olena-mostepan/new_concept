/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow a parallel agent/dev instance without fighting .next/dev/lock
  distDir: process.env.NEXT_DIST_DIR || '.next',
  async redirects() {
    return [
      { source: '/concept/buildings', destination: '/concept/assets', permanent: true },
      { source: '/concept/buildings/:buildingId', destination: '/concept/assets/:buildingId', permanent: true },
      { source: '/concept/workstreams', destination: '/concept/packages', permanent: true },
      { source: '/concept/workstreams/:id', destination: '/concept/packages/:id', permanent: true },
      // 11 Dec 2026: batch is now programme. Old batch links land on the programme pages.
      { source: '/concept/batches', destination: '/concept/programmes', permanent: true },
      { source: '/concept/batches/:path*', destination: '/concept/programmes/:path*', permanent: true },
      { source: '/concept/batch/:path*', destination: '/concept/programmes/:path*', permanent: true },
      { source: '/concept/customer/batches', destination: '/concept/customer/programmes', permanent: true },
      { source: '/concept/customer/batches/:path*', destination: '/concept/customer/programmes/:path*', permanent: true },
      // Old service ids in links.
      { source: '/concept/services/indicative', destination: '/concept/services/assessing', permanent: true },
      { source: '/concept/services/scope', destination: '/concept/services/scoping', permanent: true },
      { source: '/concept/services/tender', destination: '/concept/services/tendering', permanent: true },
      { source: '/concept/services/pricing', destination: '/concept/services/contracting', permanent: true },
      { source: '/concept/customer/services/indicative', destination: '/concept/customer/services/assessing', permanent: true },
      { source: '/concept/customer/services/scope', destination: '/concept/customer/services/scoping', permanent: true },
      { source: '/concept/customer/services/tender', destination: '/concept/customer/services/tendering', permanent: true },
      { source: '/concept/customer/services/pricing', destination: '/concept/customer/services/contracting', permanent: true },
      // Ops is the main prototype at /concept now; old /concept/ops links land on the same page.
      { source: '/concept/ops', destination: '/concept', permanent: false },
      { source: '/concept/ops/:path*', destination: '/concept/:path*', permanent: false },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
  },
}

export default nextConfig
