// content.js 를 수정한 뒤 실행:  node build.mjs
// index.html 안에 내용을 미리 써 넣어, 스크립트가 꺼진 환경과 검색엔진에서도 내용이 보이게 합니다.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const dir = dirname(fileURLToPath(import.meta.url));
const ctx = { window: {} };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(join(dir, 'content.js'), 'utf8'), ctx);
vm.runInContext(readFileSync(join(dir, 'render.js'), 'utf8'), ctx);

const { html, preview } = ctx.window.renderPortfolio(ctx.window.PORTFOLIO);
const file = join(dir, 'index.html');
const page = readFileSync(file, 'utf8')
  .replace(/<!--app:start-->[\s\S]*?<!--app:end-->/, () => `<!--app:start-->${html}\n  <!--app:end-->`)
  .replace(/<!--preview:start-->[\s\S]*?<!--preview:end-->/, () => `<!--preview:start-->${preview}<!--preview:end-->`);
writeFileSync(file, page);
console.log('index.html 을 갱신했습니다.');
