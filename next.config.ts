import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // Same URL style as taskip.net (every internal link ends with a slash).
  trailingSlash: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  /* This project contains the homepage, the feature pages (/features/<slug>/) and the client
     portal pages built so far (/client-portal/agencies/web-development-agencies/). Every
     other page the navbar and footer link to (pricing, case studies...) opens on the live
     taskip.net site.
     Static files (/_next, /images, /fonts and the root icons) are left alone. */
  async redirects() {
    return [
      {
        source: '/:path((?!_next/|images/|icons/|logos/|badges/|fonts/|features/|client-portal/agencies/web-development-agencies/|icon\\.png|logo\\.svg|avatar\\.png).+)',
        destination: 'https://taskip.net/:path',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
