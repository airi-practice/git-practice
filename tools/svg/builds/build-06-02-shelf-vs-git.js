// 06章 §1: 共有の本棚のたとえと Git の言葉の対応。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const rows = [
  ['共有の本棚', 'リモートリポジトリ(共有の置き場所)'],
  ['机の上のノートの写し', '手元のリポジトリ(自分のパソコン側)'],
  ['共有の本棚にも過去のノートが全部ある', 'リモートにも、これまでの記録が全部ある'],
  ['共有の本棚から写しを作る', 'クローン(複製を作る)'],
  ['机で書いた分を共有の本棚に反映する', 'プッシュ(手元の記録を送る)'],
  ['共有の本棚の最新を机の写しに取り込む', 'プル(最新を取り込んで、自分の分と1つにまとめる)'],
];
let body = `\n  ${t(40, 38, '共有の本棚のたとえを、Git の言葉にする', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 40, y: 62, w: 380, h: 40, color: 'yellow' })}\n  ${t(230, 88, 'たとえ: 共有の本棚', { size: SIZE.head, bold: true, fill: C.yellow.dark })}`;
body += `\n  ${L.box({ x: 480, y: 62, w: 380, h: 40, color: 'gray' })}\n  ${t(670, 88, '元の概念: Git', { size: SIZE.head, bold: true, fill: C.gray.dark })}`;
rows.forEach(([a, b], i) => {
  const y = 118 + i * 54;
  body += `\n  ${L.box({ x: 40, y, w: 380, h: 42, color: 'yellow' })}\n  ${t(230, y + 27, a, { bold: true, fill: C.yellow.dark })}`;
  body += `\n  ${L.biArrow({ x1: 426, y1: y + 21, x2: 474, y2: y + 21, colorGo: 'gray', colorBack: 'gray', width: 3, gap: 10 })}`;
  body += `\n  ${L.box({ x: 480, y, w: 380, h: 42, color: 'gray' })}\n  ${t(670, y + 27, b, { fill: C.gray.dark })}`;
});

const y0 = 458;
L.write('06-02-shelf-vs-git', L.svg({
  y0,
  title: '共有の本棚のたとえと、Git の言葉(リモートリポジトリ、クローン、プッシュ、プル)の対応表',
  desc: '共有の本棚はリモートリポジトリ、机の上の写しは手元のリポジトリに当たる。本棚にも過去のノートが全部あるように、リモートにもこれまでの記録が全部ある。写しを作ることがクローン、書いた分を本棚に反映することがプッシュ、本棚の最新を取り込んで自分の分と合わせることがプルである。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['本棚のたとえを、Git の言葉に', '置き換えるとこうなるよ。'] }),
}));
