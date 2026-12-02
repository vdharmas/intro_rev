import path from "node:path";
import type { NextConfig } from "next";

function parseMediaPattern() {
  const mediaBaseUrl = new URL(
    process.env.S3_PUBLIC_BASE_URL ?? "http://localhost:9000/portfolio-media",
  );

  return {
    protocol: mediaBaseUrl.protocol.replace(":", "") as "http" | "https",
    hostname: mediaBaseUrl.hostname,
    port: mediaBaseUrl.port,
    pathname: `${mediaBaseUrl.pathname.replace(/\/$/, "")}/**`,
  };
}

const mediaPattern = parseMediaPattern();
const isLocalMediaHost = ["localhost", "127.0.0.1", "::1"].includes(
  mediaPattern.hostname,
);

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(process.cwd(), ".."),
  },
  transpilePackages: ["@portfolio/preview-contract"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [mediaPattern],
    dangerouslyAllowLocalIP: isLocalMediaHost,
  },
};

export default nextConfig;
