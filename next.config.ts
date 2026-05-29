import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 生产优化：压缩输出
  compress: true,

  // 关闭 source map 减小体积
  productionBrowserSourceMaps: false,

  // 图片优化（国内用腾讯云COS作为图片源）
  images: {
    formats: ["image/webp", "image/avif"],
    minimumCacheTTL: 86400, // 缓存1天
  },

  // 减小 JS 包体积
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "lucide-react",
      "date-fns",
      "recharts",
    ],
  },

  // 国内服务器出口带宽有限，开启 gzip
  poweredByHeader: false,
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
