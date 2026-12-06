// 03章 §2: コミット前の変更を捨てると、最後に記録した状態に戻る図。
const L = require('../rich-lib');
const { C, SIZE } = L;
// ファイル名は 15 の等幅の太字にする(svg-rules §4)
const t = (x, y, str, opt = {}) => L.t(x, y, str, opt).replace(/memo\.txt/g, `<tspan font-family="Consolas,'Courier New',monospace" font-weight="bold" font-size="15">memo.txt</tspan>`);

const X = [40, 335, 630], W = 230;
const cols = [
  { title: '最後に記録した状態', l: ['memo.txt の内容は', 'ここで記録したもの'] },
  { title: '書き換えた状態', l: ['memo.txt を書き換えて、', 'まだコミットしていない'] },
  { title: '最後に記録した状態', l: ['書き換えた内容が', 'なくなる'] },
];
let body = `\n  ${t(450, 38, '変更を捨てると、最後に記録した状態になる', { size: SIZE.title, bold: true })}`;
cols.forEach((c, i) => {
  body += `\n${L.card({ x: X[i], y: 62, w: W, h: 150, color: 'gray', title: c.title })}`;
  body += `\n  <circle cx="${X[i] + 15}" cy="${62 + 23}" r="11" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>\n  ${t(X[i] + 15, 62 + 28, String(i + 1), { size: SIZE.note, bold: true, fill: C.gray.dark })}`;
  body += `\n  ${t(X[i] + W / 2, 142, c.l[0], { size: SIZE.note, fill: C.gray.dark })}\n  ${t(X[i] + W / 2, 164, c.l[1], { size: SIZE.note, fill: C.gray.dark })}`;
});
body += `
  ${L.arrow({ x1: 274, y1: 137, x2: 331, y2: 137, color: 'gray', width: 4 })}
  ${L.arrow({ x1: 569, y1: 137, x2: 626, y2: 137, color: 'gray', width: 4 })}
  ${t(598, 121, 'Revert...', { size: SIZE.note, bold: true, fill: C.gray.dark })}
  <g filter="url(#shadow)">${L.box({ x: 40, y: 236, w: 820, h: 70, color: 'red' })}</g>
  ${t(64, 266, '注意: まだコミットしていない変更は、どこにも記録されていない', { anchor: 'start', bold: true, fill: C.red.dark })}
  ${t(64, 292, '捨てると、書き換えた内容は二度と取り出せないよ', { anchor: 'start', fill: C.red.dark })}
`;

const y0 = 322;
L.write('03-02-revert-before-commit', L.svg({
  y0,
  title: 'コミット前の変更を捨てる',
  desc: '最後に記録した状態から、memo.txtを書き換えた。まだコミットしていない状態で変更を捨てる(Revert...)と、最後に記録した状態になり、書き換えた内容はなくなる。書き換えた内容はどこにも記録されていないので、二度と取り出せない。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['ゲームでセーブしていないと', 'どうなるか、思い出してみよう。'] }),
}));
