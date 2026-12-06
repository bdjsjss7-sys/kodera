import type { NextConfig } from "next";
import { apexHost, siteUrl } from "./src/lib/seo";

const nextConfig: NextConfig = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  compress: true,
  async redirects() {
    const apex = [{ type: "host" as const, value: apexHost.replaceAll(".", "\\.") }];
    return [
      { source: "/:file(.*\\.[^/]+)", has: apex, destination: `${siteUrl}/:file`, permanent: true },
      { source: "/", has: apex, destination: `${siteUrl}/`, permanent: true },
      { source: "/:path*", has: apex, destination: `${siteUrl}/:path*/`, permanent: true },
      { source: "/:path((?!api(?:/|$)|_next(?:/|$)|\\.well-known/)(?!.*\\.).*[^/]$)", destination: "/:path/", permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};
export default nextConfig;
