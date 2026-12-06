// 04章 §3: ブランチを作って切り替える手順(5つ)。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const steps = [
  ['ブランチを作る', '右クリック → TortoiseGit → Create Branch...'],
  ['memo.txt を編集してコミットする', '1行付け足して保存し、「Git コミット」(Git Commit...)で記録する'],
  ['ログで、add-line の記録が1つ多いことを確かめる', '右クリック → TortoiseGit → Show log'],
  ['main に切り替える', 'Switch/Checkout... で選び、付け足した1行が消えているのを確かめる'],
  ['add-line に切り替える', 'Switch/Checkout... で選び、付け足した1行が戻っているのを確かめる'],
];
let body = `\n  ${t(40, 38, 'ブランチを作って切り替える手順', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
steps.forEach(([title, sub], i) => {
  const y = 62 + i * 74;
  body += `\n  ${L.box({ x: 76, y, w: 784, h: 58, color: 'gray' })}`;
  body += `\n  ${L.badge({ cx: 44, cy: y + 29, n: String(i + 1), color: 'gray' })}`;
  body += `\n  ${t(96, y + 26, title, { size: SIZE.head, bold: true, anchor: 'start', fill: C.gray.dark })}\n  ${t(96, y + 47, sub, { size: SIZE.note, anchor: 'start', fill: C.gray.dark })}`;
  if (i < 4) body += `\n  ${L.arrow({ x1: 44, y1: y + 42, x2: 44, y2: y + 70, color: 'gray', width: 3 })}`;
});

const y0 = 440;
L.write('04-05-handson-flow', L.svg({
  y0,
  title: 'ブランチを作って切り替える5つの手順の流れ',
  desc: '手順は5つ。1.ブランチを作る。2.memo.txt を編集してコミットする。3.ログで、add-line の記録が1つ多いことを確かめる。4.main に切り替えて、付け足した1行が消えているのを確かめる。5.add-line に切り替えて、付け足した1行が戻っているのを確かめる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['手順どおりに進めれば大丈夫だよ。', '1つずつ、画面を見ながらやってみよう。'] }),
}));
