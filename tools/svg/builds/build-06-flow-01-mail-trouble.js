// 06章 §1: コピーをメールで送り合うと困ること。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const person = (x, name) => `${L.card({ x, y: 66, w: 220, h: 120, color: 'gray', title: name })}\n  ${t(x + 110, 146, 'memo.txt のコピー', { mono: true, bold: true, fill: C.gray.dark })}\n  ${t(x + 110, 172, '自分の手元で書き換える', { size: SIZE.note, fill: C.gray.dark })}`;
const trouble = (y, n, text) => `\n  ${L.box({ x: 40, y, w: 820, h: 46, color: 'red' })}\n  ${L.badge({ cx: 66, cy: y + 23, n, color: 'red' })}\n  ${t(92, y + 29, text, { bold: true, anchor: 'start', fill: C.red.dark })}`;
let body = `\n  ${t(40, 38, 'コピーをメールで送り合うと困ること', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n${person(40, 'Aさん')}\n${person(640, 'Bさん')}`;
body += `\n  ${L.biArrow({ x1: 268, y1: 126, x2: 632, y2: 126, colorGo: 'gray', colorBack: 'gray', width: 4, gap: 16 })}\n  ${t(450, 100, 'コピーをメールで送り合う', { bold: true, fill: C.gray.dark })}`;
body += trouble(212, '1', 'どれが一番新しいファイルなのか、分からなくなる');
body += trouble(270, '2', '自分が書き換えている間に、相手が先に書き換えていても、気づけない');
body += trouble(328, '3', '気づかずに相手のコピーで置き換えると、自分の書き換えが消える');
body += `\n  ${L.box({ x: 40, y: 390, w: 820, h: 64, color: 'yellow' })}\n  ${t(450, 417, 'Git で記録を残していても、記録をやり取りする場所が決まっていないと、', { fill: C.yellow.dark })}\n  ${t(450, 439, '同じ困りごとが起きる', { fill: C.yellow.dark })}`;

const y0 = 474;
L.write('06-flow-01-mail-trouble', L.svg({
  y0,
  title: 'コピーをメールで送り合うと困る3つのこと',
  desc: 'AさんとBさんが、memo.txt のコピーをメールで送り合う。どれが一番新しいファイルなのか分からなくなる。自分が書き換えている間に、相手が先に書き換えていても気づけない。気づかずに相手のコピーで置き換えると、自分の書き換えが消える。Git で記録を残していても、記録をやり取りする場所が決まっていないと、同じ困りごとが起きる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['だから、みんなが同じ場所を', '見る形にしたいんだ。'] }),
}));
