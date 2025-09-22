// next.config.ts
import type { NextConfig } from 'next'
import nextPWA from 'next-pwa'

const isProd = process.env.NODE_ENV === 'production'

const withPWA = nextPWA({
  dest: 'public',
  disable: !isProd, // activo en producción; desactivado en desarrollo
})

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
}

export default withPWA(nextConfig)

