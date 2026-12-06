// 04章 §1: 試したいけど、いまの内容は残したい。同じ場所で試すと困ることを見せる図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

let body = `\n  ${t(40, 38, '試したいけど、いまの内容は残したい', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n${L.card({ x: 40, y: 62, w: 280, h: 120, color: 'gray', title: 'いまの内容' })}`;
body += `\n  ${t(180, 130, '記録ずみで、', { fill: C.gray.dark })}\n  ${t(180, 154, '安定している', { fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 330, y1: 130, x2: 570, y2: 130, color: 'gray' })}`;
body += `\n  ${t(450, 112, '書き足して試す', { fill: C.gray.dark })}`;
body += `\n${L.card({ x: 580, y: 62, w: 280, h: 120, color: 'red', title: '試している途中の内容' })}`;
body += `\n  ${t(720, 130, '書きかけで、', { fill: C.red.dark })}\n  ${t(720, 154, 'うまくいくか分からない', { fill: C.red.dark })}`;
body += `\n  ${L.box({ x: 40, y: 212, w: 820, h: 116, color: 'red' })}`;
body += `\n  ${t(64, 244, '同じ場所で試すと困る', { size: SIZE.head, bold: true, anchor: 'start', fill: C.red.dark })}`;
body += `\n  ${t(64, 278, '・書きかけの内容が、いまの内容と混ざってしまう', { anchor: 'start', fill: C.red.dark })}`;
body += `\n  ${t(64, 306, '・失敗したときに、試す前の状態へ戻す手間がかかる', { anchor: 'start', fill: C.red.dark })}`;

const y0 = 348;
L.write('04-01-why-split', L.svg({
  y0,
  title: 'いまの内容に書き足して試すと、書きかけの内容が混ざり、失敗したときに試す前の状態へ戻す手間がかかる図',
  desc: '記録ずみで安定しているいまの内容に、書き足して試すと、書きかけでうまくいくか分からない内容が混ざってしまう。うまくいかなかったときに、試す前の状態へ戻す手間もかかる。そこで、いまの内容と試す内容を別の場所に分けたい。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['同じ場所で試すと、何が困るのかな。', '図の赤い枠を見て、分けておくと', '何がうれしいか考えてみよう。'] }),
}));
