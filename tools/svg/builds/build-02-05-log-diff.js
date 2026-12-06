// 02章 §5: 履歴(ログ)に記録が新しい順に並び、選ぶと差分が見える図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const sp = '  ';
const body = `\n  ${t(450, 38, '履歴から記録を選ぶと、その記録での変更が分かる', { size: SIZE.title, bold: true })}
${L.card({ x: 40, y: 62, w: 380, h: 220, color: 'gray', title: '履歴(ログ)' })}
  ${t(60, 128, '記録が、新しい順に並ぶ', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
  <rect x="60" y="140" width="340" height="50" rx="6" fill="${C.gray.light}" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(76, 171, '2行目を追加', { anchor: 'start', bold: true })}
  ${t(386, 171, '新しい', { anchor: 'end', size: SIZE.note, fill: C.gray.dark })}
  <rect x="60" y="198" width="340" height="50" rx="6" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(76, 229, 'memo.txt を作成', { anchor: 'start' })}
  ${t(386, 229, '古い', { anchor: 'end', size: SIZE.note, fill: C.gray.dark })}
  ${L.arrow({ x1: 426, y1: 172, x2: 474, y2: 172, color: 'gray', width: 4 })}
${L.card({ x: 480, y: 62, w: 380, h: 220, color: 'gray', title: '差分(記録の前後の違い)' })}
  ${t(500, 128, '選んだ記録で、何が変わったか', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
  ${t(580, 156, '変更前', { size: SIZE.note, bold: true, fill: C.gray.dark })}
  ${t(760, 156, '変更後', { size: SIZE.note, bold: true, fill: C.gray.dark })}
  <rect x="500" y="164" width="160" height="66" rx="6" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(512, 192, `${sp}はじめてのメモ`, { anchor: 'start', mono: true })}
  <rect x="680" y="164" width="160" height="66" rx="6" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(692, 192, `${sp}はじめてのメモ`, { anchor: 'start', mono: true })}
  <rect x="681" y="200" width="158" height="28" fill="${C.green.light}"/>
  ${t(692, 220, '+ 2行目を書き足した', { anchor: 'start', mono: true, size: SIZE.note, bold: true, fill: C.green.dark })}
  ${t(500, 256, '変わった行(追加された行)に、色が付く', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
`;

const y0 = 298;
L.write('02-05-log-diff', L.svg({
  y0,
  title: '履歴と差分',
  desc: '履歴(ログ)には、記録が新しい順に並ぶ。記録を選ぶと、その記録で何が変わったかが差分として表示される。2行目を追加の記録では、左に変更前の1行、右に変更後の2行が並び、書き足した2行目が色付きで示される。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['メッセージを付けておくと、', '履歴を見るだけで', '何をしたか分かるよ'] }),
}));
