/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['4108d8cd-630f-42c0-8bb5-d73f9022283d--3000.westus2.adcproxy.io'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
