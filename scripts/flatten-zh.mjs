/**
 * 静态导出后：
 * 1) 将 /zh/... 页面复制到站点根路径（开发态由 proxy 重写；静态托管需要真实文件）
 * 2) 把 out/zh 下的 HTML 换成指向无前缀规范 URL 的跳转页，避免 Google 把 /zh 与 / 判为重复内容
 *
 * 线上仍建议在 ESA 配置 /zh → / 的 301（比 HTML 软跳转更合适）。
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";

const outDir = join(process.cwd(), "out");
const zhDir = join(outDir, "zh");
const SITE_URL = "https://www.vilinox.com";

if (!existsSync(zhDir)) {
  console.error("flatten-zh: out/zh 不存在，请先完成 next build");
  process.exit(1);
}

/** 只把中文页面落到无前缀路径；勿复制 zh 下的 __next.* 等内部产物到 out 根目录 */
const FLATTEN_FROM_ZH = new Set([
  "index.html",
  "index.txt",
  "about",
  "products",
  "solutions",
  "download",
]);

for (const name of readdirSync(zhDir)) {
  if (!FLATTEN_FROM_ZH.has(name)) continue;
  const src = join(zhDir, name);
  const dest = join(outDir, name);
  cpSync(src, dest, { recursive: true });
  const kind = statSync(src).isDirectory() ? "dir" : "file";
  console.log(`flatten-zh: copied ${kind} zh/${name} -> ${name}`);
}

function collectHtmlFiles(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files.push(...collectHtmlFiles(full));
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

function redirectTargetFromZhHtml(htmlPath) {
  // out/zh/index.html -> /
  // out/zh/about/index.html -> /about/
  const rel = relative(zhDir, htmlPath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) {
    return `/${rel.slice(0, -"/index.html".length)}/`;
  }
  // out/zh/about.html style (unlikely with trailingSlash)
  return `/${rel.replace(/\.html$/, "")}/`;
}

function redirectHtml(targetPath) {
  const href = new URL(targetPath, SITE_URL).toString();
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>Redirecting…</title>
<link rel="canonical" href="${href}"/>
<meta http-equiv="refresh" content="0;url=${href}"/>
<script>location.replace(${JSON.stringify(href)});</script>
</head>
<body>
<p><a href="${href}">Continue to ${href}</a></p>
</body>
</html>
`;
}

for (const htmlPath of collectHtmlFiles(zhDir)) {
  const target = redirectTargetFromZhHtml(htmlPath);
  mkdirSync(dirname(htmlPath), { recursive: true });
  writeFileSync(htmlPath, redirectHtml(target));
  console.log(`flatten-zh: redirect zh/${relative(zhDir, htmlPath)} -> ${target}`);
}

// Keep a tiny marker so deploy diffs show intent
writeFileSync(
  join(zhDir, "README.redirect.txt"),
  "These /zh pages are soft-redirect stubs. Prefer ESA 301 /zh/* -> /*.\n",
);

console.log("flatten-zh: done");
