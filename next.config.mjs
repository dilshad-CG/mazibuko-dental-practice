/** @type {import('next').NextConfig} */

// When building for GitHub Pages we export a fully static site served from a
// sub-path (https://<user>.github.io/<repo>/). Locally we run at the root.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repo = "mazibuko-dental-practice";
const basePath = isGithubPages ? `/${repo}` : "";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static HTML export — required for GitHub Pages hosting.
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  // Exposed to the client so hand-written <a href="/..."> links can be prefixed.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
