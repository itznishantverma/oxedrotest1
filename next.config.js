/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  async rewrites() {
    return [
      {
        source: '/',
        destination: '/institute',
        has: [
          {
            type: 'host',
            value: '(?<subdomain>.*)\\.oxedro\\.tech',
          },
        ],
      },
    ]
  },
};

module.exports = nextConfig;
