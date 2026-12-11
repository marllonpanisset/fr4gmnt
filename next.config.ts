import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    useTypeScriptCli: false,
  },
  async redirects() {
    return ["pt", "en", "es"].map((locale) => ({
      source: `/${locale}/campaign`,
      destination: `/${locale}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
