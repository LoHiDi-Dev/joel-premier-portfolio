import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.figma.com",
        pathname: "/api/mcp/asset/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/Joel_Premier_Senior_Product_Designer_Resume.pdf",
        destination: "/Joel_Premier_Senior_Product_Designer.pdf",
        permanent: true,
      },
      {
        source: "/Joel_Premier_Resume.pdf",
        destination: "/Joel_Premier_Senior_Product_Designer.pdf",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/Joel_Premier_Senior_Product_Designer.pdf",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
