// 08章: 体験①②③で、どのブランチをどこに取り込む PR を作るかを見せる図。
// 色は svg-rules.md §3 に従う: 状態(新しく作る=緑、既存を変更する=黄、変更しない=灰)、矢印は送る側の色。
// rich-lib の SUB(#475569)と LINE(#94a3b8)は表にない色なので、書き出す前に表の色へ置き換える。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const rows = [
  { y: 62, n: '1', color: 'green', title: 'ks/banana', sub: '新しいファイルを作る', pill: 'PR だけ作る(マージしない)', tcolor: 'gray', ttitle: 'main', tsub: '変わらない' },
  { y: 170, n: '2', color: 'yellow', title: 'ks/banana-2', sub: 'ファイルを作って、書き換える', pill: 'PR だけ作る(マージしない)', tcolor: 'gray', ttitle: 'main', tsub: '変わらない' },
  { y: 278, n: '3', color: 'yellow', title: 'ks/banana-3', sub: '②から枝を伸ばして、1行追加', pill: 'PR を作って、マージする', tcolor: 'yellow', ttitle: 'ks/banana-2', tsub: '②のブランチ。③の変更が入る' },
];
let body = `\n  ${t(450, 38, '体験①②③で作る PR と、取り込み先', { size: SIZE.title, bold: true })}`;
rows.forEach((r) => {
  body += `\n${L.card({ x: 40, y: r.y, w: 300, h: 90, color: r.color, title: r.title, sub: r.sub })}`;
  body += `\n${L.badge({ cx: 22, cy: r.y + 23, n: r.n, color: 'gray' })}`;
  body += `\n  ${L.arrow({ x1: 352, y1: r.y + 52, x2: 548, y2: r.y + 52, color: r.color })}`;
  body += `\n${L.pill({ cx: 450, y: r.y + 6, w: 190, label: r.pill, color: r.color })}`;
  body += `\n${L.card({ x: 560, y: r.y, w: 300, h: 90, color: r.tcolor, title: r.ttitle, sub: r.tsub })}`;
});
body += `\n  ${L.arrow({ x1: 190, y1: 262, x2: 190, y2: 276, color: 'yellow', width: 4 })}`;

// ③を体験する理由(地の文にしていた説明を、図の中に入れる)
body += `\n  ${L.box({ x: 40, y: 384, w: 820, h: 76, color: 'yellow' })}`;
body += `\n  ${t(60, 412, '③を体験する理由', { size: SIZE.head, bold: true, fill: C.yellow.dark, anchor: 'start' })}`;
body += `\n  ${t(60, 434, '仕事では、ある作業の途中から、その続きを別のブランチで進めることがある。', { size: SIZE.body, fill: C.yellow.dark, anchor: 'start' })}`;
body += `\n  ${t(60, 454, '続きの変更を元の作業のブランチに取り込むと、元の作業の PR にも、続きの変更が加わる。', { size: SIZE.body, fill: C.yellow.dark, anchor: 'start' })}`;

const y0 = 480;
const out = L.svg({
  y0,
  title: '体験①②③で作る PR と取り込み先を示す図。①は ks/banana から main へ、②は ks/banana-2(ファイルを作って書き換え)から main へ、どちらも PR だけ作ってマージしない。③は ②のブランチから伸ばした ks/banana-3 から ks/banana-2 へ PR を作り、マージする',
  desc: '体験①は、新しいファイルを作った ks/banana のブランチで、main を取り込み先にした PR を作る。体験②は、ファイルを新規作成してコミットし、書き換えた ks/banana-2 のブランチで、main を取り込み先にした PR を作る。どちらもマージしない。体験③は、②のブランチから枝を伸ばした ks/banana-3 で、取り込み先を ks/banana-2 にした PR を作り、マージする。下の黄色い枠は、③を体験する理由で、仕事では作業の途中から続きを別のブランチで進めることがあり、続きの変更を元のブランチに取り込むと、元の作業の PR にも続きの変更が加わる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['取り込み先は、体験ごとに違うよ。', '右側のカードに、何と書いてあるか見比べてみよう。'] }),
}).replace(/#475569/g, '#334155').replace(/#94a3b8/g, '#555555')
  // ブランチ名は等幅で書く(svg-rules.md §4)
  .replace(/<text ([^>]*)>(ks\/banana(?:-[23])?|main)<\/text>/g, (m, a, w) => `<text ${a} font-family="Consolas,'Courier New',monospace">${w}</text>`);
L.write('08-01-three-experiences', out);
