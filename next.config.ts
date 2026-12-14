import withSerwistInit from "@serwist/next";
import type { NextConfig } from "next";

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV !== "production",
});

const nextConfig: NextConfig = {
  turbopack: {},
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/engineering-blogs",
        permanent: true,
      },
      {
        source: "/analytics",
        destination: "/",
        permanent: true,
      },
      {
        source: "/cuet-pg/dbms",
        destination: "/dbms/database-fundamentals",
        permanent: true,
      },
      {
        source: "/cuet-pg/dsa",
        destination: "/data-structures/00-definition-ds",
        permanent: true,
      },
      {
        source: "/cuet-pg/networks",
        destination: "/networks/network-basics",
        permanent: true,
      },
      {
        source: "/cuet-pg/os",
        destination: "/os/process-management",
        permanent: true,
      },
      {
        source: "/cuet-pg/reasoning",
        destination: "/reasoning/number-series",
        permanent: true,
      },
    ];
  },
  // output: 'export', // This enables static export for GitHub Pages
  // trailingSlash: true, // This adds trailing slashes to URLs
  // images: {
  //   unoptimized: true, // This is required for GitHub Pages since there's no Image Optimization API
  // },
};

export default withSerwist(nextConfig);
