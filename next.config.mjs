/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  // The predict (markets) page is the home page: "/" sends visitors straight to it
  // (keep in step with ROUTES.home in src/constants/routes.js)
  async redirects() {
    return [{ source: "/", destination: "/predict", permanent: false }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
