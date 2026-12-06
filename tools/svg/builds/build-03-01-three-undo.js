// 03章 §1: 取り消したい場面ごとに、使う方法が3つある図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const sh = (inner) => `<g filter="url(#shadow)">${inner}</g>`;
const rows = [
  { q: ['まだコミットしていない変更を、', 'なかったことにしたい'], name: '変更を捨てる', note: 'Revert...(最後に記録した状態にする)', color: 'gray' },
  { q: ['コミットした変更を、', '取り消したい'], name: '打ち消す', note: 'Revert change by this commit', color: 'gray' },
  { q: ['過去の時点まで戻して、', '後の記録を見えなくしたい'], name: '過去の時点に戻す', note: 'Reset(後の記録が見えなくなるので危険)', color: 'red' },
];
let body = `\n  ${t(450, 38, '取り消したい場面で、使う方法が変わる', { size: SIZE.title, bold: true })}`;
rows.forEach((r, i) => {
  const y = 62 + i * 84, c = C[r.color];
  body += `
  ${sh(L.box({ x: 40, y, w: 380, h: 68, color: 'gray' }))}
  ${t(60, y + 30, r.q[0], { anchor: 'start', fill: C.gray.dark })}
  ${t(60, y + 54, r.q[1], { anchor: 'start', fill: C.gray.dark })}
  ${L.arrow({ x1: 426, y1: y + 34, x2: 474, y2: y + 34, color: 'gray', width: 4 })}
  ${sh(L.box({ x: 480, y, w: 380, h: 68, color: r.color }))}
  ${t(670, y + 30, r.name, { size: SIZE.head, bold: true, fill: c.dark })}
  ${t(670, y + 54, r.note, { size: SIZE.note, fill: c.dark })}`;
});
body += `
  ${t(480, 338, '上と真ん中は、どちらもメニュー名に', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
  ${t(480, 358, 'Revert が入るが、別々の操作だよ', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
`;

const y0 = 374;
L.write('03-01-three-undo', L.svg({
  y0,
  title: '取り消しの3つの方法',
  desc: 'まだコミットしていない変更をなかったことにしたいときは、変更を捨てる(メニュー名はRevert...)。コミットした変更を取り消したいときは、打ち消す(メニュー名はRevert change by this commit)。過去の時点まで戻して後の記録を見えなくしたいときは、過去の時点に戻す(Reset)で、後の記録が見えなくなるので危険である。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['どの場面でどの方法を使うか、', '左と右を見比べてみよう。', '3つ目だけ、色が違うよ'] }),
}));
