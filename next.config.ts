import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fix Next.js blocking HMR dev resource from local IP
  allowedDevOrigins: ['127.0.0.1', 'localhost', '0.0.0.0'],
  trailingSlash: false,
  outputFileTracingIncludes: {
    '/propuestas/**': ['./data/propuestas/**/*'],
    '/api/propuestas/**': ['./data/propuestas/**/*'],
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
