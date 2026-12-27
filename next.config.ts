import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Plain static files in /out, works on any host. Remove this line to run on a Node server or Vercel functions.
  output: "export",
  trailingSlash: true,
  basePath,
};

export default nextConfig;
