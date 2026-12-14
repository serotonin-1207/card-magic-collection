// Android 앱에 넣을 파일을 www/에 모은다. 글꼴까지 앱 안에 넣어 인터넷 없이 같은 화면이 나오게 한다.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const dir of ['css', 'js', 'icons', 'assets']) cpSync(join(root, dir), join(out, dir), { recursive: true });

const html = readFileSync(join(root, 'index.html'), 'utf8')
  .replace(/\s*<link rel="manifest"[^>]*>/, '');
if (html.includes('googleapis')) throw new Error('외부 글꼴 주소가 남아 있습니다');
writeFileSync(join(out, 'index.html'), html);
console.log('www/ 준비 완료');
