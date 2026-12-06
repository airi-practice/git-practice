// 01章 §2: Git はダウンロードしてインストールして使う道具、という図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const body = `\n  ${t(450, 38, 'Git は、自分のパソコンに入れて使う道具', { size: SIZE.title, bold: true })}
${L.card({ x: 40, y: 62, w: 290, h: 150, color: 'gray', title: 'インターネット' })}
  ${t(185, 136, 'Git を配っている', { fill: C.gray.dark })}
  ${t(185, 160, 'ウェブサイト', { fill: C.gray.dark })}
  ${L.arrow({ x1: 338, y1: 140, x2: 552, y2: 140, color: 'gray' })}
  ${t(445, 120, 'ダウンロードして', { bold: true, fill: C.gray.dark })}
  ${t(445, 176, 'インストールする', { bold: true, fill: C.gray.dark })}
  ${L.badge({ cx: 366, cy: 115, n: '1', color: 'gray' })}
  ${L.badge({ cx: 366, cy: 171, n: '2', color: 'gray' })}
${L.card({ x: 560, y: 62, w: 300, h: 150, color: 'gray', title: '自分のパソコン' })}
  ${L.box({ x: 590, y: 118, w: 240, h: 74, color: 'gray' })}
  ${t(710, 150, 'Git', { size: SIZE.head, bold: true, fill: C.gray.dark })}
  ${t(710, 178, 'ファイルの変更を記録する道具', { size: SIZE.note, fill: C.gray.dark })}
`;

const y0 = 228;
L.write('01-02-git-install', L.svg({
  y0,
  title: 'Git はインストールして使う道具',
  desc: 'Git は、インターネット上の、Git を配っているウェブサイトからダウンロードし、自分のパソコンにインストールして使う道具である。インストールすると、パソコンの中でファイルの変更を記録できる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['Git は、パソコンに「入れて使う」', '道具の一つなんだ'] }),
}));
