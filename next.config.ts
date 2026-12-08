import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // Same URL style as taskip.net (every internal link ends with a slash).
  trailingSlash: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // The dashboard mockup in the hero loads a few avatars from Unsplash.
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  /* This project only contains the homepage. Every other page the navbar and footer
     link to (features, pricing, case studies...) opens on the live taskip.net site.
     Static files (/_next, /images, /fonts and the root icons) are left alone. */
  async redirects() {
    return [
      {
        source: '/:path((?!_next/|images/|fonts/|icon\\.png|logo\\.svg|avatar\\.png).+)',
        destination: 'https://taskip.net/:path',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
