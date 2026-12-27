/** @type {import('next').NextConfig} */
const preview = process.env.PREVIEW_EXPORT === "1";
const nextConfig = {
  // Keep development output separate so a production build cannot invalidate
  // chunks held by the running dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-development" : ".next",
  reactStrictMode: false, // legacy GSAP scenes are not idempotent under double-mount in dev
  images: { unoptimized: true },
  async redirects() {
    return [{ source: "/ar", destination: "/", permanent: true }];
  },
  ...(preview ? { output: "export", trailingSlash: true } : {}),
  sassOptions: { silenceDeprecations: ["import", "global-builtin", "color-functions", "legacy-js-api"], quietDeps: true },
};
export default nextConfig;
