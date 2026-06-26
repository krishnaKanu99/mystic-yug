/** @type {import('next').NextConfig} */
const nextConfig = {
  // The original site was shipped as a static export. Keep that capability so
  // `next build` can emit the same fully-static `out/` directory when needed.
  // Remove `output: 'export'` if you want to use server features (API routes,
  // ISR, etc.).
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
