// 08章: ブランチ名「イニシャル/好きなフルーツ」の作り方を、部分に分けて見せる図。
// 色は svg-rules.md §3: 役割を持たない並列の部品は p1・p2 で区別し、ラベルも付ける。
const L = require('../rich-lib');
const { C, t, SIZE } = L;
const MONO = "font-family=\"Consolas,'Courier New',monospace\"";
// 文の途中のコードだけ等幅にする。parts は文字列か { m: コード, fill } の並び
const tm = (x, y, parts, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size ?? SIZE.body}"${o.bold ? ' font-weight="bold"' : ''} fill="${o.fill ?? C.gray.dark}" text-anchor="${o.anchor ?? 'middle'}">${parts.map((p) => (typeof p === 'string' ? L.esc(p) : `<tspan ${MONO}${p.fill ? ` fill="${p.fill}"` : ''}${p.bold ? ' font-weight="bold"' : ''}>${L.esc(p.m)}</tspan>`)).join('')}</text>`;

let body = `\n  ${t(450, 38, 'ブランチの名前の作り方', { size: SIZE.title, bold: true })}`;
// 上段: 名前を2つの部分に分ける
body += `\n${L.card({ x: 40, y: 62, w: 290, h: 130, color: 'p1', title: 'イニシャル', sub: '自分の名前の頭文字' })}`;
body += `\n  ${t(185, 176, 'ks', { size: SIZE.hero, bold: true, mono: true, fill: C.p1.dark })}`;
body += `\n  ${t(385, 150, '/', { size: SIZE.hero, bold: true, mono: true })}`;
body += `\n  ${t(385, 178, '区切り', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n${L.card({ x: 440, y: 62, w: 290, h: 130, color: 'p2', title: '好きなフルーツ', sub: 'フルーツの名前(英語)' })}`;
body += `\n  ${t(585, 176, 'banana', { size: SIZE.hero, bold: true, mono: true, fill: C.p2.dark })}`;
body += `\n  ${L.box({ x: 750, y: 62, w: 110, h: 130, color: 'gray' })}`;
body += `\n  ${t(805, 100, '半角の', { size: SIZE.body, bold: true, fill: C.gray.dark })}${t(805, 124, '英数字で', { size: SIZE.body, bold: true, fill: C.gray.dark })}${t(805, 148, '書く', { size: SIZE.body, bold: true, fill: C.gray.dark })}`;
// 中段: 体験ごとに後ろへ番号を付ける
body += `\n  ${t(40, 232, '体験②③のブランチは、後ろに番号を付ける', { size: SIZE.head, bold: true, anchor: 'start' })}`;
[['体験①', 'ks/banana', ''], ['体験②', 'ks/banana', '-2'], ['体験③', 'ks/banana', '-3']].forEach(([lab, base, num], i) => {
  const x = 40 + i * 290;
  body += `\n  ${L.box({ x, y: 248, w: 270, h: 64, color: 'gray' })}`;
  body += `\n  ${t(x + 14, 272, lab, { size: SIZE.note, bold: true, anchor: 'start', fill: C.gray.dark })}`;
  body += `\n  ${tm(x + 135, 300, [{ m: base, bold: true }, { m: num, bold: true, fill: C.yellow.dark }], { size: SIZE.head })}`;
});
// 下段: ファイル名も同じイニシャル
body += `\n  ${t(40, 352, '同じリポジトリを使う人と被らないよう、ファイルの名前にも同じイニシャルを使う', { size: SIZE.head, bold: true, anchor: 'start' })}`;
body += `\n  ${L.box({ x: 40, y: 368, w: 820, h: 56, color: 'p1' })}`;
body += `\n  ${tm(450, 403, [{ m: 'practice/wishlist-', bold: true }, { m: 'ks', bold: true, fill: C.p1.main }, { m: '.txt', bold: true }], { size: SIZE.body })}`;

const y0 = 448;
const out = L.svg({
  y0,
  title: 'ブランチの名前の作り方を示す図。ks/banana は、イニシャル ks、区切りのスラッシュ、好きなフルーツ banana に分かれる。半角の英数字で書く。体験②は ks/banana-2、体験③は ks/banana-3 のように後ろに番号を付ける。ファイル名も同じイニシャルを使い、practice/wishlist-ks.txt のようにする。みんなが同じ演習用リポジトリを使うので、ほかの人と名前が被らないようにするため',
  desc: '上段は、ブランチ名 ks/banana を、イニシャル(自分の名前の頭文字)ks と、好きなフルーツ(英語)banana に分け、間をスラッシュで区切ることを示す。半角の英数字で書く。中段は、体験①が ks/banana、体験②が ks/banana-2、体験③が ks/banana-3 で、後ろに番号を付けることを示す。下段は、作るファイルの名前にも同じイニシャルを使い、practice/wishlist-ks.txt のようにすることを示す。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['自分のイニシャルと、好きなフルーツの名前に', '読み替えて使ってね。'] }),
}).replace(/#45115f/g, '#6a1b9a').replace(/#004d40/g, '#00796b').replace(/#f3e5f5/g, '#f1f5f9').replace(/#475569/g, '#334155').replace(/#94a3b8/g, '#555555');
L.write('08-01c-branch-name', out);
