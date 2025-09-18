/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  reactStrictMode: false,
  assetPrefix: isProd ? "/store/" : "",
  images: {
    unoptimized: true, // Optional: to avoid image optimization errors
  },
  output: "export",
};

export default nextConfig;
