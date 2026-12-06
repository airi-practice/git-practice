// 05章 §3: 同じ2行目を別々に変えると競合になる場面。main=p1、feature-b=p2(05章の図で同じ割り当て)。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

let body = `\n  ${t(40, 38, '同じ2行目を別々に変えてマージすると、競合になる', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 300, y: 62, w: 300, h: 56, color: 'gray' })}\n  ${t(450, 97, '元の2行目: みかん', { size: SIZE.head, bold: true, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 360, y1: 124, x2: 230, y2: 164, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 540, y1: 124, x2: 670, y2: 164, color: 'gray', width: 4 })}`;
body += `\n${L.card({ x: 40, y: 170, w: 380, h: 100, color: 'p1', title: 'main' })}\n  ${t(230, 248, '2行目を「レモン」に変更', { fill: C.p1.dark })}`;
body += `\n${L.card({ x: 480, y: 170, w: 380, h: 100, color: 'p2', title: 'feature-b' })}\n  ${t(670, 248, '2行目を「ポンカン」に変更', { fill: C.p2.dark })}`;
body += `\n  ${L.arrow({ x1: 230, y1: 276, x2: 360, y2: 316, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 670, y1: 276, x2: 540, y2: 316, color: 'gray', width: 4 })}`;
body += `\n${L.card({ x: 250, y: 322, w: 400, h: 100, color: 'red', title: '競合' })}\n  ${t(450, 398, '2行目をどちらにするか、Git は決められない', { fill: C.red.dark })}`;

[[300, 62, 1], [40, 170, 2], [480, 170, 2], [250, 322, 3]].forEach(([x, y, n]) => { body += `
  ${L.badge({ cx: x, cy: y, n, color: 'gray' })}`; });

const y0 = 442;
L.write('05-03-conflict-case', L.svg({
  y0,
  title: 'main では2行目をレモンに、feature-b では同じ2行目をポンカンに変えてマージすると競合になる図',
  desc: '元のファイルの2行目はみかん。main では2行目をレモンに、feature-b では同じ2行目をポンカンに変更した。この2つをマージすると、2行目をどちらにするか Git が決められず、競合になる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['同じ2行目を、別々に変えているね。', 'この2つをまとめるとき、', 'Git は何に困るのかな。'] }),
}));
