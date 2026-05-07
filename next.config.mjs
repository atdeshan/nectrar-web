/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  // Static HTML export so the site can be hosted on GitHub Pages.
  output: "export",
  // GH Pages serves /foo/ → /foo/index.html, so emit trailing-slash URLs.
  trailingSlash: true,
  // No Image Optimization server on GH Pages.
  images: { unoptimized: true },
  // Project-site basePath (e.g. "/noctra-site"). Empty for user/custom-domain sites.
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
