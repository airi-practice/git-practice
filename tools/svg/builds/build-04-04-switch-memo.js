// 04章 §2: ブランチを切り替えると memo.txt の中身が入れ替わる。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const panel = (x, color, title, extra) => `
${L.card({ x, y: 62, w: 330, h: 230, color, title })}
  <rect x="${x + 20}" y="118" width="290" height="152" rx="10" fill="#ffffff" stroke="${C[color].main}" stroke-width="2"/>
  ${t(x + 38, 148, 'memo.txt', { bold: true, mono: true, anchor: 'start', fill: C[color].dark })}
  ${t(x + 38, 190, '(元からある内容)', { anchor: 'start', fill: C.gray.dark })}${extra ? '\n  ' + t(x + 38, 226, '付け足した1行', { bold: true, anchor: 'start', fill: C.green.dark }) : ''}`;
let body = panel(40, 'gray', 'main に切り替えているとき', false) + panel(530, 'green', 'add-line に切り替えているとき', true);
body += `\n  ${L.biArrow({ x1: 378, y1: 180, x2: 522, y2: 180, colorGo: 'gray', colorBack: 'gray' })}`;
body += `\n  ${t(450, 140, '切り替える', { fill: C.gray.dark })}\n  ${t(450, 222, '中身が入れ替わる', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 40, y: 316, w: 820, h: 56, color: 'gray' })}\n  ${t(450, 350, '付け足した1行は消えたのではなく、add-line ブランチの記録の中に残っている', { fill: C.gray.dark })}`;

const y0 = 392;
L.write('04-04-switch-memo', L.svg({
  y0,
  title: 'ブランチを切り替えると、memo.txt の中身が入れ替わることを示す図',
  desc: 'main に切り替えているときの memo.txt は元からある内容だけで、add-line に切り替えているときの memo.txt には付け足した1行が加わっている。ブランチを切り替えると、memo.txt の中身が入れ替わる。付け足した1行は消えたのではなく、add-line ブランチの記録の中に残っている。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['左と右の memo.txt を見くらべてみよう。', '切り替えたとき、フォルダの中身は', 'どうなっているかな。'] }),
}));
