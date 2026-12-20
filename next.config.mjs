/** @type {import('next').NextConfig} */
const preview = process.env.PREVIEW_EXPORT === "1";
const nextConfig = {
  reactStrictMode: false, // legacy GSAP scenes are not idempotent under double-mount in dev
  images: { unoptimized: true },
  async redirects() {
    return [{ source: "/ar", destination: "/", permanent: true }];
  },
  ...(preview ? { output: "export", trailingSlash: true } : {}),
  sassOptions: { silenceDeprecations: ["import", "global-builtin", "color-functions", "legacy-js-api"], quietDeps: true },
};
export default nextConfig;
