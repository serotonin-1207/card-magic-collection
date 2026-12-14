// 마술 수를 세어 스토어 문구, README, 그래픽 문구의 숫자를 맞춘다.  실행: node scripts/count-tricks.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const files = [...html.matchAll(/<script src="(js\/(?:logic|tricks[^"]*|kf)\.js)"><\/script>/g)].map((m) => m[1]);
for (const f of files) await import(`../${f}`);
const T = globalThis.TRICKS;
const c = { trump: 0, hwatu: 0, coin: 0, mind: 0, object: 0 };
T.forEach((t) => { c[t.deck || 'trump'] += 1; });
const n = T.length;
const other = c.coin + c.mind + c.object;

const edit = (path, pairs) => {
  let s = readFileSync(path, 'utf8');
  pairs.forEach(([re, to]) => { s = s.replace(re, to); });
  writeFileSync(path, s);
};
edit('index.html', [
  [/직접 체험하고 배워보는 \d+가지 마술/, `직접 체험하고 배워보는 ${n}가지 마술`],
]);
edit('store/listing-ko.md', [
  [/화투·카드·동전·숫자 마술 \d*가지\. 3D로/, `화투·카드·동전·숫자 마술 ${n}가지. 3D로`],
  [/화투 마술 \d*가지, 트럼프 마술 \d*가지, 동전·숫자·생활 도구 마술 \d*가지를/, `화투 마술 ${c.hwatu}가지, 트럼프 마술 ${c.trump}가지, 동전·숫자·생활 도구 마술 ${other}가지를`],
  [/■ 화투 마술 \d*가지/, `■ 화투 마술 ${c.hwatu}가지`],
  [/^\d*가지 마술 모두/m, `${n}가지 마술 모두`],
]);
edit('README.md', [
  [/트럼프 마술 \d*종, 화투 마술 \d*종, 동전·숫자·생활 도구 마술 \d*종, 모두 \d*종을/, `트럼프 마술 ${c.trump}종, 화투 마술 ${c.hwatu}종, 동전·숫자·생활 도구 마술 ${other}종, 모두 ${n}종을`],
]);
edit('scripts/make_android_assets.py', [
  [/"화투·카드·동전·숫자 마술 \d*가지"/, `"화투·카드·동전·숫자 마술 ${n}가지"`],
]);
console.log(JSON.stringify({ n, ...c }));
