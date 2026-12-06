// 08章: 3つの体験のまとめ(3つの要点)を見せる図。色は番号を振るだけの並列なので灰にする。
const L = require('../rich-lib');
const { C, t, SIZE } = L;
const MONO = "font-family=\"Consolas,'Courier New',monospace\"";
// lines は、文字列と等幅の文字列を交互に並べた配列(偶数番目が通常、奇数番目が等幅)
const items = [
  { n: '1', title: '自分のブランチで作業', lines: [['作業は、自分専用のブランチで行う'], ['', 'main', ' には直接送らない']] },
  { n: '2', title: 'PR で他の人に見せる', lines: [['ブランチをプッシュして、'], ['GitHub で PR を作ると、'], ['他の人が確認できる']] },
  { n: '3', title: '取り込み先を選ぶ', lines: [['PR の取り込み先(', 'base', ')は、'], ['選べる']] },
];
let body = `\n  ${t(450, 38, '3つの体験で身についたこと', { size: SIZE.title, bold: true })}`;
items.forEach((it, i) => {
  const x = 40 + i * 290;
  body += `\n${L.card({ x, y: 62, w: 270, h: 170, color: 'gray', title: it.title })}`;
  body += `\n${L.badge({ cx: x + 22, cy: 85, n: it.n, color: 'gray' })}`;
  it.lines.forEach((ln, k) => {
    const inner = ln.map((s, j) => (j % 2 === 1 ? `<tspan ${MONO}>${L.esc(s)}</tspan>` : L.esc(s))).join('');
    body += `\n  <text x="${x + 135}" y="${142 + k * 28}" font-size="15" fill="${C.gray.dark}" text-anchor="middle">${inner}</text>`;
  });
});
const y0 = 256;
const out = L.svg({
  y0,
  title: '3つの体験のまとめの図。1.作業は自分専用のブランチで行い、main には直接送らない。2.ブランチをプッシュして GitHub で PR を作ると、他の人が確認できる。3.PR の取り込み先(base)は選べる',
  desc: '3枚のカードが並ぶ。1枚目は、自分のブランチで作業し、main には直接送らないこと。2枚目は、ブランチをプッシュして GitHub で PR を作ると、他の人が確認できること。3枚目は、PR の取り込み先(base)は選べること。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['3つの体験、おつかれさま!', '仕事でよくある流れを、一通りやってみたね。'] }),
}).replace(/#475569/g, '#334155').replace(/#94a3b8/g, '#555555');
L.write('08-59-summary', out);
