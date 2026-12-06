// 01章 §3: ゲームのセーブ・セーブデータ・ロードと、Git の対応を並べた図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const sh = (inner) => `<g filter="url(#shadow)">${inner}</g>`;
const rows = [
  ['セーブする', '今のファイルの内容を記録する'],
  ['セーブデータ', '記録した、その時点の内容'],
  ['ロードする', '記録した時点の内容に戻す'],
];
let body = `
  ${sh(L.box({ x: 40, y: 62, w: 380, h: 44, color: 'yellow' }))}
  ${t(230, 92, 'たとえ: ゲーム', { size: SIZE.head, bold: true, fill: C.yellow.dark })}
  ${sh(L.box({ x: 480, y: 62, w: 380, h: 44, color: 'gray' }))}
  ${t(670, 92, '元の概念: Git', { size: SIZE.head, bold: true, fill: C.gray.dark })}`;
rows.forEach(([g, c], i) => {
  const y = 126 + i * 76;
  body += `
  ${sh(L.box({ x: 40, y, w: 380, h: 56, color: 'yellow' }))}
  ${t(230, y + 35, g, { size: SIZE.head, bold: true, fill: C.yellow.dark })}
  ${L.biArrow({ x1: 428, y1: y + 28, x2: 472, y2: y + 28, colorGo: 'gray', colorBack: 'gray', width: 3, gap: 10 })}
  ${sh(L.box({ x: 480, y, w: 380, h: 56, color: 'gray' }))}
  ${t(670, y + 34, c, { fill: C.gray.dark })}`;
});

const y0 = 346;
L.write('01-04-game-vs-git', L.svg({
  y0,
  title: 'ゲームのセーブと Git の対応',
  desc: 'ゲームのセーブする、セーブデータ、ロードするは、それぞれ Git の、今のファイルの内容を記録する、記録した時点の内容、記録した時点の内容に戻す、に対応する。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['ゲームで遊ぶときの流れと', '重ねて考えると、', 'Git の記録も理解しやすいよ'] }),
}));
