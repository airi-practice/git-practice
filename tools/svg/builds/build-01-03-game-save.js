// 01章 §3: ゲームを進めながら途中でセーブし、失敗してもロードでやり直せる図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const node = (x, y, w, label, color, num) => `
  <g filter="url(#shadow)">${L.box({ x, y, w, h: 60, color }).replace('rx="10"', 'rx="12"')}</g>
  ${t(x + w / 2, y + 37, label, { size: SIZE.head, bold: true, fill: C[color].dark })}
  ${L.badge({ cx: x, cy: y, n: String(num), color: 'gray' })}`;

const xs = [40, 254, 468];
let body = `\n  ${t(450, 38, 'ゲームを進めながら、途中でセーブする', { size: SIZE.title, bold: true })}`;
xs.forEach((x, i) => {
  body += node(x, 78, 150, `セーブ${i + 1}`, 'yellow', i + 1);
  body += `\n  ${L.arrow({ x1: x + 154, y1: 108, x2: x + 210, y2: 108, color: 'gray', width: 4 })}`;
  body += `\n  ${t(x + 182, 94, '進める', { size: SIZE.note, bold: true, fill: C.gray.dark })}`;
});
body += node(682, 78, 150, '失敗!', 'red', 4);
body += `
  <path d="M757 148 Q660 232 556 152" fill="none" stroke="${C.gray.main}" stroke-width="4" stroke-linecap="round" marker-end="url(#arK)"/>
  ${t(660, 218, 'ロードすると、セーブ3の', { bold: true, fill: C.gray.dark })}
  ${t(660, 242, '時点に戻ってやり直せる', { bold: true, fill: C.gray.dark })}
  ${L.badge({ cx: 548, cy: 237, n: '5', color: 'gray' })}
`;

const y0 = 270;
L.write('01-03-game-save', L.svg({
  y0,
  title: 'ゲームのセーブとロード',
  desc: 'ゲームを進めながらセーブ1、セーブ2、セーブ3と途中でセーブする。そのあと失敗しても、ロードすればセーブ3の時点に戻ってやり直せる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['失敗したとき、どの時点まで', '戻れるのかに注目して', '見てみてね'] }),
}));
