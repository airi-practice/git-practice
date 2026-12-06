// 05章 §6: TortoiseGitMerge の3つの欄(Theirs / Mine / Merged)。操作の手順は、直後の番号つきの手順と図(05-44〜05-47)にある。
// Mine(main 側)=p1、Theirs(feature-b 側)=p2。05-03・05-04 と同じ割り当て。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const pane = (x, y, color, name, who, line) => `${L.card({ x, y, w: 240, h: 116, color, title: name })}
  ${t(x + 120, y + 72, who, { fill: C[color].dark })}\n  ${t(x + 120, y + 98, line, { fill: C[color].dark, bold: true })}`;
let body = `\n  ${t(40, 38, '競合の解消: 3つの欄を見て、残す内容を選ぶ', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n${pane(150, 66, 'p2', 'Theirs', 'feature-b 側の内容', '2行目: ポンカン')}`;
body += `\n${pane(510, 66, 'p1', 'Mine', 'main 側の内容', '2行目: レモン')}`;
body += `\n  ${L.arrow({ x1: 270, y1: 188, x2: 384, y2: 236, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 630, y1: 188, x2: 516, y2: 236, color: 'gray', width: 4 })}`;
body += `\n${pane(330, 242, 'gray', 'Merged', '結果の欄', '2行目: レモンにする')}`;
body += `\n  ${t(450, 394, 'Theirs は、取り込んでくる側。Mine は、いま切り替えているブランチの側', { size: SIZE.note, fill: C.gray.dark })}`;

[[150, 66, 1], [510, 66, 1], [330, 242, 2]].forEach(([x, y, n]) => { body += `
  ${L.badge({ cx: x, cy: y, n, color: 'gray' })}`; });

const y0 = 414;
L.write('05-05-merge-tool-flow', L.svg({
  y0,
  title: 'TortoiseGitMerge の Theirs と Mine の内容から、Merged の欄で残す内容を選ぶ図',
  desc: 'TortoiseGitMerge には、マージしてきた feature-b 側の Theirs、いま切り替えている main 側の Mine、結果の Merged の3つの欄が出る。Theirs の2行目はポンカン、Mine の2行目はレモン。Merged の欄でレモンを選ぶ。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['3つの欄の役割を見くらべてみよう。', '残す内容は、どの欄で選ぶのかな。'] }),
}));
