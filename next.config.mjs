/** @type {import('next').NextConfig} */
// basePath is the subpath the site is served from, or "" at a domain root.
// GitHub *project* Pages serves this repo at /recipes/, not at /,
// so a build with no basePath emits root-absolute /_next/... and /recipes/
// links that 404 on Pages. The Pages workflow builds with
// RECIPES_BASE_PATH=/recipes; a root custom domain, or local dev,
// builds with no basePath at all.
const basePath = process.env.RECIPES_BASE_PATH || "";
const nextConfig = {
  // Fully static: `next build` writes ./out, deployable to GitHub Pages.
  // No server, no database.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
};
export default nextConfig;
