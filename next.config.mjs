/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // This allows all HTTPS domains
      },
      {
        protocol: "http",
        hostname: "**", // This allows all HTTP domains (optional)
      },
    ],
  },
};
// https://images.unsplash.com/photo-1775926235479-7e5663a1da9b?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D

export default nextConfig;
