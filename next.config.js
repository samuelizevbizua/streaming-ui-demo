/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/streaming-ui-demo',
  images: { unoptimized: true },
}

module.exports = nextConfig
