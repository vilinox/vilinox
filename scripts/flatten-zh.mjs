/**
 * 静态导出后，将 /zh/... 页面复制到站点根路径。
 * 开发态由 proxy 把无前缀中文 URL 重写到 /zh；静态托管没有 proxy，
 * 需要真实文件落在 /、/about/ 等路径上，才能与 localizeHref 生成的链接一致。
 */
import { cpSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "out");
const zhDir = join(outDir, "zh");

if (!existsSync(zhDir)) {
  console.error("flatten-zh: out/zh 不存在，请先完成 next build");
  process.exit(1);
}

for (const name of readdirSync(zhDir)) {
  const src = join(zhDir, name);
  const dest = join(outDir, name);
  cpSync(src, dest, { recursive: true });
  const kind = statSync(src).isDirectory() ? "dir" : "file";
  console.log(`flatten-zh: copied ${kind} zh/${name} -> ${name}`);
}

console.log("flatten-zh: done");
