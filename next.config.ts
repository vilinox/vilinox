import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 静态导出：next build 后生成 out/ 目录，可直接放到任意静态服务器
  output: "export",
  // 输出 about/index.html，静态托管兼容性更好
  trailingSlash: true,
  // 允许通过局域网 IP 访问开发服务器（仅影响 next dev，不影响生产环境）
  allowedDevOrigins: ["192.168.50.46"],
  images: {
    // 静态导出无法使用默认图片优化服务，改为直接输出原图
    unoptimized: true,
    // 75 用于缩略图，90 用于大图，保证产品图清晰
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
  // 静态导出不支持 PPR / Cache Components
  // cacheComponents: true,
  // partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
