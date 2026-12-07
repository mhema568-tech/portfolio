import type { NextConfig } from "next";

const repoName = "portfolio";

const githubPagesBasePath = "/" + repoName;

const isGithubPagesBuild = !!process.env.GITHUB_ACTIONS;

const basePath = isGithubPagesBuild ? githubPagesBasePath : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: basePath,
  assetPrefix: basePath ? basePath + "/" : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },
};

export default nextConfig;
