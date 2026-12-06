// 06章 §3: 共有を体験する5つの手順。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const steps = [
  ['共有の置き場所を作る', 'フォルダを、記録だけの置き場所にする', 'sample-shared'],
  ['プッシュ(あなた → 共有)', '自分の記録を、共有の置き場所へ送る', 'sample-project'],
  ['クローン(共有 → 友人役)', '共有の置き場所から、複製を作る', 'sample-project-friend'],
  ['友人役がプッシュ(友人役 → 共有)', '先頭に1行追加して、共有の置き場所へ送る', 'sample-project-friend'],
  ['プル(共有 → あなた)', '友人役の行が、手元の作業フォルダに届く', 'sample-project'],
];
let body = `\n  ${t(40, 38, 'この章の体験の流れ', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
steps.forEach(([title, sub, dir], i) => {
  const y = 62 + i * 74;
  body += `\n  ${L.box({ x: 76, y, w: 784, h: 58, color: 'gray' })}`;
  body += `\n  ${L.badge({ cx: 44, cy: y + 29, n: String(i + 1), color: 'gray' })}`;
  body += `\n  ${t(96, y + 26, title, { size: SIZE.head, bold: true, anchor: 'start', fill: C.gray.dark })}\n  ${t(96, y + 47, sub, { size: SIZE.note, anchor: 'start', fill: C.gray.dark })}`;
  body += `\n  ${t(600, y + 36, dir, { size: SIZE.head, bold: true, mono: true, anchor: 'start', fill: C.gray.dark })}`;
  if (i < 4) body += `\n  ${L.arrow({ x1: 44, y1: y + 42, x2: 44, y2: y + 70, color: 'gray', width: 3 })}`;
});

const y0 = 440;
L.write('06-04-handson-flow', L.svg({
  y0,
  title: '共有を体験する5つの手順の流れ',
  desc: '共有を体験する流れは5つある。1は共有の置き場所 sample-shared を作る。2はあなたの sample-project から共有へプッシュする。3は共有から友人役の sample-project-friend へクローンする。4は友人役が先頭に1行追加してプッシュする。5はあなたがプルして友人役の行を受け取る。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['この5つの順番で進めるよ。', 'あとで、順番に1つずつやろう。'] }),
}));
