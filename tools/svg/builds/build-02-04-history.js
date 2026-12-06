// 02章 §4: コミットを重ねると記録が積み上がり、前の記録は消えない図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const rec = (x, title, msg, lines) => `${L.card({ x, y: 62, w: 380, h: 190, color: 'gray', title })}
  ${t(x + 20, 130, msg, { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
  <rect x="${x + 20}" y="142" width="340" height="100" rx="8" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(x + 34, 162, 'memo.txt', { anchor: 'start', bold: true, mono: true, fill: C.gray.dark })}${t(x + 104, 162, 'の中身', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
${lines.map((s, i) => '  ' + t(x + 34, 190 + i * 24, s, { anchor: 'start' })).join('\n')}`;

const body = `\n  ${t(450, 38, 'コミットを重ねると、記録が積み上がる', { size: SIZE.title, bold: true })}
${rec(40, '記録1', 'メッセージ: memo.txt を作成', ['はじめてのメモ'])}
${rec(480, '記録2', 'メッセージ: 2行目を追加', ['はじめてのメモ', '2行目を書き足した'])}
  ${L.arrow({ x1: 426, y1: 160, x2: 474, y2: 160, color: 'gray', width: 4 })}
  ${t(450, 144, '2回目', { size: SIZE.note, bold: true, fill: C.gray.dark })}
  ${L.box({ x: 40, y: 276, w: 820, h: 76, color: 'gray' })}
  ${t(64, 308, '記録1の内容は、記録2を作ったあとも、リポジトリに残っている。', { anchor: 'start', fill: C.gray.dark })}
  ${t(64, 334, '作業フォルダの', { anchor: 'start', fill: C.gray.dark })}${t(168, 334, 'memo.txt', { anchor: 'start', bold: true, mono: true, fill: C.gray.dark })}${t(238, 334, 'は、いちばん新しい記録2の内容になっている。', { anchor: 'start', fill: C.gray.dark })}
`;

const y0 = 368;
L.write('02-04-history', L.svg({
  y0,
  title: 'コミットを重ねると記録が積み上がる',
  desc: '1回目のコミットでは、はじめてのメモの1行だけのmemo.txtを記録1として残す。2行目を書き足して2回目のコミットをすると、記録2が増える。記録1の内容は、記録2を作ったあともリポジトリに残っている。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['コミットを重ねても、', '1行だけだったころの内容は', 'どうなるかな?'] }),
}));
