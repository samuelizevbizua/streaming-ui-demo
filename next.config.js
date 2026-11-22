/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/netflix-clone',
  images: { unoptimized: true },
}

module.exports = nextConfig
