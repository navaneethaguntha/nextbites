
// next.config.mjs

const isProd = process.env.NODE_ENV === "production";
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isProd ? "/nextbites" : "", // your repo name
  trailingSlash: true,                   // GitHub Pages likes trailing slashes
};
export default nextConfig;