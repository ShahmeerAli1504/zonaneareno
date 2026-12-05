import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // nodemailer must run as a plain Node module inside the API route
  serverExternalPackages: ["nodemailer"],
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }]
      }
    ];
  }
};

export default nextConfig;
