// index.html의 로딩 순서를 유지하면서 3D, 사진, 글꼴까지 포함한 미리보기를 만든다.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const dataURL = (p, type) => 'data:' + type + ';base64,' + readFileSync(join(root, p)).toString('base64');
const out = process.argv[2];
if (!out) throw new Error('출력 경로를 지정하세요');

const css = read('css/style.css').replace(/url\(\.\.\/(assets\/[^)]+)\)/g,
  (_, path) => 'url(' + dataURL(path, path.endsWith('.woff2') ? 'font/woff2' : 'image/webp') + ')');

const preview = read('index.html')
  .replace(/\s*<link rel="(?:manifest|apple-touch-icon|preload)"[^>]*>/g, '')
  .replace('icons/icon-192.png', dataURL('icons/icon-192.png', 'image/png'))
  .replace('<link rel="stylesheet" href="css/style.css">', () => '<style>\n/*\n' + read('assets/Gowun-LICENSE.txt') + '\n*/\n' + css + '\n</style>')
  .replace('<body>', () => '<body>\n<script>globalThis.CARD_PREVIEW = true; globalThis.CARD_3D_URL = "' +
    dataURL('js/proto3d.js','text/javascript') + '";</script>')
  .replace(/<script src="(js\/[^"]+)"><\/script>/g,
    (_, path) => '<script>\n' + read(path).replace(/<\/script/gi, '<\\/script') + '\n</script>');
writeFileSync(out, preview);
console.log('written', out);
