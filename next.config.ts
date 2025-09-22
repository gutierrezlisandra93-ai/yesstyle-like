// next.config.ts
import type { NextConfig } from 'next';
import nextPWA from 'next-pwa';

const isProd = process.env.NODE_ENV === 'production';

const withPWA = nextPWA({
  dest: 'public',
  disable: !isProd, // activo en producción; apagado en desarrollo
});

const nextConfig: NextConfig = {
  experimental: { appDir: true },
};

export default withPWA(nextConfig);// next.config.ts
import type { NextConfig } from 'next';
import nextPWA from 'next-pwa';

const withPWA = nextPWA({
  dest: 'public',
  disable: process.env.NODE_ENV !== 'production', // activo sólo en producción
});

const nextConfig: NextConfig = {};

export default withPWA(nextConfig);
// next.config.ts
import type { NextConfig } from 'next';
import nextPWA from 'next-pwa';

const withPWA = nextPWA({
  dest: 'public',
  disable: process.env.NODE_ENV !== 'production', // activo solo en producción
});

const nextConfig: NextConfig = {};

export default withPWA(nextConfig);


