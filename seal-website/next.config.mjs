// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow to "/<repo-name>"
// for a project site (served at username.github.io/<repo-name>/). Leave it
// unset for a custom domain or a username.github.io user/org site, where the
// app is served from the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
