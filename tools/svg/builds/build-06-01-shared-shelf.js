// 06章 §1: 共有の本棚と、それぞれの机(たとえ)。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const desk = (x, title) => `${L.card({ x, y: 70, w: 210, h: 140, color: 'yellow', title })}\n  ${t(x + 105, 144, 'ノートの写し', { fill: C.yellow.dark })}`;
let body = `\n  ${t(40, 38, '共有の本棚と、それぞれの机', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n${desk(40, 'あなたの机')}\n${desk(650, '友人役の机')}`;
body += `\n${L.card({ x: 345, y: 70, w: 210, h: 140, color: 'yellow', title: '共有の本棚' })}\n  ${t(450, 142, 'これまでのノートが', { fill: C.yellow.dark })}\n  ${t(450, 166, '全部しまってある', { fill: C.yellow.dark })}`;
// 左: あなた <-> 本棚
body += `\n  ${L.arrow({ x1: 256, y1: 120, x2: 339, y2: 120, color: 'gray', width: 4 })}\n  ${t(298, 108, '本棚に反映', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 339, y1: 170, x2: 256, y2: 170, color: 'gray', width: 4 })}\n  ${t(298, 194, '最新を写す', { size: SIZE.note, fill: C.gray.dark })}`;
// 右: 友人 <-> 本棚
body += `\n  ${L.arrow({ x1: 644, y1: 120, x2: 561, y2: 120, color: 'gray', width: 4 })}\n  ${t(602, 108, '本棚に反映', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 561, y1: 170, x2: 644, y2: 170, color: 'gray', width: 4 })}\n  ${t(602, 194, '最新を写す', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 40, y: 236, w: 820, h: 50, color: 'gray' })}\n  ${t(450, 267, '写しを作る(クローン)のは最初の1回だけ。すでに作業フォルダがあれば、送るだけでよい', { fill: C.gray.dark })}`;

const y0 = 306;
L.write('06-01-shared-shelf', L.svg({
  y0,
  title: '共有の本棚と、あなたと友人役それぞれの机のたとえ図',
  desc: '共有の本棚には、これまでのノートが全部しまってある。あなたと友人役は、それぞれの机にノートの写しを持って作業する。書き込んだ分は本棚に反映し、本棚の最新は自分の机に写す。写しを作るのは最初の1回だけで、すでに手元に作業フォルダがあれば、本棚に送るだけでよい。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['それぞれの机の上では、', '自分の写しを使って作業するよ。'] }),
}));
