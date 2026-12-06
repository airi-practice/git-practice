// 05章 §1: マージで、2つのブランチの変更が1つにまとまる。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const dot = (cx, cy, color, r = 14) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${C[color].main}" stroke-width="3"/>`;
let body = `\n  ${t(40, 38, 'マージは、いま切り替えているブランチに変更を取り込む', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  <line x1="130" y1="120" x2="810" y2="120" stroke="${C.p1.main}" stroke-width="4"/>`;
body += `\n  <path d="M270 120 C320 120 350 220 410 220 C560 220 700 120 810 120" fill="none" stroke="${C.p2.main}" stroke-width="4"/>`;
body += `\n  ${t(40, 127, 'main', { size: SIZE.head, bold: true, mono: true, anchor: 'start', fill: C.p1.dark })}`;
body += `\n  ${t(40, 227, 'feature-a', { size: SIZE.head, bold: true, mono: true, anchor: 'start', fill: C.p2.dark })}`;
[130, 270, 540].forEach((x) => { body += `\n  ${dot(x, 120, 'p1')}`; });
body += `\n  ${dot(410, 220, 'p2')}\n  ${dot(810, 120, 'yellow', 17)}`;
body += `\n  ${t(540, 160, 'main の変更', { size: SIZE.note, fill: C.p1.dark })}`;
body += `\n  ${t(410, 260, 'feature-a の変更', { size: SIZE.note, fill: C.p2.dark })}`;
body += `\n  ${t(810, 84, 'マージの記録', { bold: true, fill: C.yellow.dark })}`;
body += `\n  ${L.box({ x: 40, y: 286, w: 820, h: 50, color: 'yellow' })}\n  ${t(450, 317, '2つの変更が1つにまとまり、マージしたという記録が1つ増える', { fill: C.yellow.dark })}`;

body += `
  ${L.badge({ cx: 270, cy: 82, n: 1, color: 'gray' })}
  ${t(294, 88, '分かれる', { size: SIZE.note, anchor: 'start', fill: C.gray.dark })}`;
body += `
  ${L.badge({ cx: 540, cy: 82, n: 2, color: 'gray' })}
  ${t(564, 88, '別々に変更する', { size: SIZE.note, anchor: 'start', fill: C.gray.dark })}`;
body += `
  ${L.badge({ cx: 810, cy: 160, n: 3, color: 'gray' })}
  ${t(786, 190, 'マージする', { size: SIZE.note, anchor: 'end', fill: C.gray.dark })}`;

const y0 = 356;
L.write('05-02-merge-flow', L.svg({
  y0,
  title: 'main と feature-a で別々に進めた変更を、マージで1つにまとめ、マージの記録が1つ増える図',
  desc: 'main から分かれた feature-a で変更を進める。main でも別の変更が進む。feature-a の変更をマージすると、2つの変更が取り込まれ、マージの記録が1つ増える。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['マージのあと、右端に', '何が増えるのか、', '図をよく見てみよう。'] }),
}));
