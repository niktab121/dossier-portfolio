import path from "node:path";
import type { NextConfig } from "next";
import { getSecurityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Allow the dev server to answer requests from the local network.
  allowedDevOrigins: ["localhost", "127.0.0.1"],
  turbopack: {
    // Anchor the root on this folder: otherwise Turbopack walks up to a
    // package-lock.json located outside the repository and prints a warning.
    root: path.join(__dirname),
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: getSecurityHeaders(process.env.NODE_ENV === "production"),
      },
    ];
  },
};

export default nextConfig;
