/**
 * 仅供联系表单在浏览器端发起 mailto 时使用。
 * 页面展示已改为路径描边 SVG（public/images/contact/），勿在 UI 中输出明文。
 */

function d(b64: string) {
  return atob(b64);
}

export function resolveSupportEmail() {
  return `${d("c3VwcG9ydA==")}@${d("dmlsaW5veC5jb20=")}`;
}
