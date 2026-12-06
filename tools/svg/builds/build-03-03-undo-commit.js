// 03章 §3: 記録は消さずに、打ち消しの記録を足す図。
const L = require('../rich-lib');
const { C, SIZE } = L;
// ファイル名は 15 の等幅の太字にする(svg-rules §4)
const t = (x, y, str, opt = {}) => L.t(x, y, str, opt).replace(/memo\.txt/g, `<tspan font-family="Consolas,'Courier New',monospace" font-weight="bold" font-size="15">memo.txt</tspan>`);

const X = [40, 335, 630], W = 230;
const cols = [
  { title: '記録1', color: 'gray', note: 'memo.txt は元の内容' },
  { title: '記録2(失敗した変更)', color: 'gray', note: 'memo.txt が1行増えた', top: 'そのまま残る' },
  { title: '記録3(打ち消し)', color: 'green', note: 'memo.txt が記録1と同じ内容に', top: '新しく増える' },
];
let body = `\n  ${t(450, 38, '記録は消さずに、打ち消しの記録を足す(記録の数は例)', { size: SIZE.title, bold: true })}`;
cols.forEach((c, i) => {
  body += `\n${L.card({ x: X[i], y: 84, w: W, h: 110, color: c.color, title: c.title })}`;
  body += `\n  <circle cx="${X[i] + 15}" cy="${84 + 23}" r="11" fill="#ffffff" stroke="${C[c.color].main}" stroke-width="2"/>\n  ${t(X[i] + 15, 84 + 28, String(i + 1), { size: SIZE.note, bold: true, fill: C[c.color].dark })}`;
  body += `\n  ${t(X[i] + W / 2, 148, c.note, { size: SIZE.note, fill: C[c.color].dark })}`;
  if (c.top) body += `\n  ${t(X[i] + W / 2, 74, c.top, { size: SIZE.note, bold: true, fill: C[c.color].dark })}`;
});
body += `
  ${L.arrow({ x1: 274, y1: 140, x2: 331, y2: 140, color: 'gray', width: 4 })}
  ${L.arrow({ x1: 569, y1: 140, x2: 626, y2: 140, color: 'gray', width: 4 })}
  <g filter="url(#shadow)">${L.box({ x: 40, y: 220, w: 820, h: 56, color: 'gray' })}</g>
  ${t(64, 254, '通常、履歴は前に進むだけで書き換わらない。だから、打ち消したことも履歴に残る', { anchor: 'start', fill: C.gray.dark })}
`;

const y0 = 292;
L.write('03-03-undo-commit', L.svg({
  y0,
  title: 'コミットした変更を打ち消す',
  desc: '記録1、記録2(失敗した変更)と並んでいる履歴に、記録2を打ち消す記録3が新しく増える。記録2は消えずに残り、memo.txtの内容は記録1と同じになる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['履歴が、打ち消す前と後で', 'どう変わるか、', '見比べてみよう'] }),
}));
