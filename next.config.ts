import type { NextConfig } from "next";

const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://connect.facebook.net https://app.cal.com https://cal.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.cal.com https://cal.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com https://app.cal.com",
  "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.facebook.com https://connect.facebook.net https://app.cal.com https://cal.com https:",
  "frame-src 'self' https://www.googletagmanager.com https://www.facebook.com https://app.cal.com https://cal.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const nextConfig: NextConfig = {
  // Fix Next.js blocking HMR dev resource from local IP
  allowedDevOrigins: ['127.0.0.1', 'localhost', '0.0.0.0'],
  trailingSlash: false,
  outputFileTracingIncludes: {
    '/propuestas/**': ['./data/propuestas/**/*'],
    '/api/propuestas/**': ['./data/propuestas/**/*'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/smma',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/en/smma',
        destination: '/en/automatizacion',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/privacidad',
        permanent: true,
      },
      {
        source: '/privacy-policy.php',
        destination: '/privacidad',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terminos',
        permanent: true,
      },
      {
        source: '/blog/agencia-de-marketing-venezuela',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/edicion-de-video-para-redes-sociales-venezuela',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/gestion-de-redes-sociales-venezuela',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/marketing-digital-pymes-venezuela',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/marketing-digital-venezuela-guia-completa',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
} as any;

export default nextConfig;
