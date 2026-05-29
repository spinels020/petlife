import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  // GitHub Pages 静态导出
  output: "export",

  // 如果仓库名不是 username.github.io，需要改成你的仓库名
  // 例如: basePath: "/petlife",
  basePath: "/petlife",

  // 图片优化（静态导出时关闭）
  images: {
    unoptimized: true,
  },

  // 压缩
  compress: true,

  // 关闭 source map
  productionBrowserSourceMaps: false,

  // 减小包体积
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "lucide-react",
      "date-fns",
      "recharts",
    ],
  },

  poweredByHeader: false,
};

export default nextConfig;
