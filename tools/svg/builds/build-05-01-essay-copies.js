// 05章 §1: 作文のコピーを2枚に分けて別々に書き足し、1枚にまとめる(マージのたとえ)。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const yc = (x, y, title, sub) => `${L.card({ x, y, w: 240, h: 90, color: 'yellow', title })}\n  ${t(x + 120, y + 74, sub, { fill: C.yellow.dark })}`;
let body = `\n  ${t(40, 38, '作文のコピーを2枚に分けて、別々に書き足す', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n${L.card({ x: 40, y: 110, w: 200, h: 90, color: 'yellow', title: '元の作文' })}\n  ${t(140, 184, '分ける前の記録', { fill: C.yellow.dark })}`;
body += `\n${yc(340, 64, 'コピーA = main', 'ある段落に書き足す')}`;
body += `\n${yc(340, 190, 'コピーB = feature-a', '別の段落に書き足す')}`;
body += `\n  ${L.arrow({ x1: 246, y1: 140, x2: 334, y2: 109, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 246, y1: 170, x2: 334, y2: 235, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 586, y1: 109, x2: 664, y2: 160, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 586, y1: 235, x2: 664, y2: 184, color: 'gray', width: 4 })}`;
body += `\n  ${t(626, 170, 'まとめる', { size: SIZE.note, fill: C.gray.dark })}
  ${t(626, 188, '(マージ)', { size: SIZE.note, fill: C.gray.dark })}`;
[[40, 110, 1], [340, 64, 2], [340, 190, 2], [670, 127, 3]].forEach(([x, y, n]) => { body += `
  ${L.badge({ cx: x, cy: y, n, color: 'gray' })}`; });
body += `\n${L.card({ x: 670, y: 127, w: 200, h: 90, color: 'yellow', title: 'まとめた作文' })}\n  ${t(770, 201, 'main に取り込んだ結果', { fill: C.yellow.dark })}`;

const y0 = 300;
L.write('05-01-essay-copies', L.svg({
  y0,
  title: '元の作文を2枚のコピーに分けて別々に書き足し、あとで1枚にまとめる作業が、マージにたとえられる図',
  desc: '元の作文(ブランチを分ける前の記録)をコピーAとコピーBの2枚に分けて、別々に書き足す。コピーAは main、コピーBは feature-a に当たる。そのあと、2枚の内容を1枚にまとめる。この作業がマージにたとえられる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['2枚に分けた作文を、最後に1枚にまとめるよね。', 'これと同じことを、Git のブランチでやってみよう。'] }),
}));
