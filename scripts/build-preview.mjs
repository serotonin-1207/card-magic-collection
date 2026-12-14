// 미리보기용 한 파일 페이지를 만든다. 실행: node scripts/build-preview.mjs <출력 경로>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const out = process.argv[2];
if (!out) throw new Error('출력 경로를 지정하세요');

const html = read('index.html');
const body = /<div id="app">[\s\S]*?<\/nav>\s*<\/div>/.exec(html)[0];
const scripts = ['js/logic.js', 'js/tricks.js', 'js/tricks-more.js', 'js/tricks-more2.js', 'js/tricks-hwatu.js', 'js/tricks-hwatu2.js', 'js/tricks-props.js', 'js/kf.js', 'js/tricks-kf1.js', 'js/tricks-kf2.js', 'js/tricks-kf3.js', 'js/tricks-kf4.js', 'js/tricks-kf5.js', 'js/tricks-kf6.js', 'js/tricks-kf7.js', 'js/tricks-kf8.js', 'js/tricks-kf9.js', 'js/tricks-kf10.js', 'js/tricks-kf11.js', 'js/tricks-kf12.js', 'js/tricks-kf13.js', 'js/tricks-kf14.js', 'js/tricks-kf15.js', 'js/tricks-kf16.js', 'js/tricks-kf17.js', 'js/tricks-kf18.js', 'js/tricks-kf19.js', 'js/tricks-kf20.js', 'js/tricks-kf21.js', 'js/tricks-kf22.js', 'js/tricks-kf23.js', 'js/tricks-kf24.js', 'js/tricks-kf25.js', 'js/tricks-kf26.js', 'js/tricks-kf27.js', 'js/tricks-kf28.js', 'js/tricks-kf29.js', 'js/tricks-kf30.js', 'js/tricks-kf31.js', 'js/tricks-kf32.js', 'js/tricks-kf33.js', 'js/tricks-kf34.js', 'js/tricks-kf35.js', 'js/tricks-kf36.js', 'js/tricks-kf37.js', 'js/tricks-kf38.js', 'js/stage.js', 'js/app.js'].map(read).join('\n');

writeFileSync(out, `<title>마술 모음</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap">
<style>
${read('css/style.css')}
</style>
${body}
<script>globalThis.CARD_PREVIEW = true;</script>
<script>
${scripts.replace(/<\/script/g, '<\\/script')}
</script>
`);
console.log('written', out);
