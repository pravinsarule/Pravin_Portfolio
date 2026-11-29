/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/projects',
        destination: '/project',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

