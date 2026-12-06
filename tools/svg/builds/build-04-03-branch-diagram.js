// 04章 §2: 記録の流れが枝分かれする様子(main と add-line)。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const rec = (x, y, n, color) => `${L.box({ x, y, w: 110, h: 46, color })}\n  ${t(x + 55, y + 29, `記録${n}`, { bold: true, fill: C[color].dark })}`;
let body = `\n  ${t(40, 38, 'ブランチは、記録の流れの枝分かれ', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${t(40, 64, '※図は例。add-line は、このあとの練習で作るブランチの名前。記録の数も例で、自分の履歴と違ってもいい', { size: SIZE.note, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 410, y: 78, w: 90, h: 30, color: 'gray' })}\n  ${t(455, 99, 'main', { bold: true, mono: true, fill: C.gray.dark })}`;
[60, 230, 400].forEach((x, i) => { body += `\n  ${rec(x, 124, i + 1, 'gray')}`; });
body += `\n  ${L.arrow({ x1: 174, y1: 147, x2: 226, y2: 147, color: 'gray', width: 4 })}`;
body += `\n  ${L.arrow({ x1: 344, y1: 147, x2: 396, y2: 147, color: 'gray', width: 4 })}`;
body += `\n  <path d="M455 176 Q455 264 572 264" fill="none" stroke="${C.gray.main}" stroke-width="4" stroke-linecap="round" marker-end="url(#arK)"/>`;
body += `\n  ${t(310, 250, 'ここから枝分かれ', { anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${rec(580, 241, 4, 'green')}\n  ${L.arrow({ x1: 696, y1: 264, x2: 746, y2: 264, color: 'gray', width: 4 })}\n  ${rec(750, 241, 5, 'green')}`;
body += `\n  ${L.box({ x: 745, y: 196, w: 120, h: 30, color: 'green' })}\n  ${t(805, 217, 'add-line', { bold: true, mono: true, fill: C.green.dark })}`;
body += `\n  ${L.box({ x: 580, y: 84, w: 300, h: 84, color: 'yellow' })}\n  ${t(730, 108, 'いま切り替えているブランチ', { bold: true, fill: C.yellow.dark })}\n  ${t(730, 130, '新しい記録は、ここにだけ積まれる', { size: SIZE.note, fill: C.yellow.dark })}\n  ${t(730, 152, '作業の対象を変えるのが「切り替える」', { size: SIZE.note, fill: C.yellow.dark })}`;
body += `\n  ${L.arrow({ x1: 805, y1: 172, x2: 805, y2: 192, color: 'yellow', width: 3 })}`;
body += `\n  ${L.box({ x: 40, y: 318, w: 20, h: 20, color: 'gray' })}\n  ${t(70, 334, '前からある記録', { anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 260, y: 318, w: 20, h: 20, color: 'green' })}\n  ${t(290, 334, 'ブランチで新しく積んだ記録', { anchor: 'start', fill: C.green.dark })}`;

const y0 = 360;
L.write('04-03-branch-diagram', L.svg({
  y0,
  title: '記録の流れが、main の記録3から add-line ブランチへ枝分かれする様子',
  desc: 'main ブランチには記録1から記録3までが並んでいる。記録3から枝分かれして、add-line ブランチに記録4と記録5が積まれる。main ブランチの記録は変わらない。図の記録の数は例である。add-line は、いま切り替えているブランチで、新しい記録はここにだけ積まれる。作業の対象にするブランチを変えることを「切り替える」と言う。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['新しい記録を積んだら、', 'どの枝に増えるのかな。', '図の枝の先を見て考えてみよう。'] }),
}));
