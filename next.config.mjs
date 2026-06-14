/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The garden is a static archive — durable, fast, indexable.
  // (We keep the default server target so we retain full App Router features,
  //  but every page is statically generated where possible.)
  experimental: {
    optimizePackageImports: ["motion", "@react-three/drei"],
  },
};

export default nextConfig;
