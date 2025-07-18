import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'amalgbewa.com',
        port: '',
        pathname: '/media/**',
      },
      // {
      //   protocol: 'http',
      //   hostname: '192.168.68.55',
      //   port: '8000',
      //   pathname: '/media/**',
      // },
    ],
  },
};

export default nextConfig;
