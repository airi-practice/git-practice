// 03章 §4: 過去の時点に戻す(Reset)と、後の記録が履歴から見えなくなる図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const X = [40, 335, 630], W = 230;
const sh = (inner) => `<g filter="url(#shadow)">${inner}</g>`;
const solid = (x, y, label) => `${sh(L.box({ x, y, w: W, h: 52, color: 'gray' }))}
  ${t(x + W / 2, y + 33, label, { size: SIZE.head, bold: true, fill: C.gray.dark })}`;
const hidden = (x, y, label) => `<rect x="${x}" y="${y}" width="${W}" height="52" rx="10" fill="#ffffff" stroke="${C.red.main}" stroke-width="2" stroke-dasharray="7 5"/>
  ${t(x + W / 2, y + 33, label, { size: SIZE.head, bold: true, fill: C.red.dark })}`;

const bd = (cx, cy, n, color = 'gray') => `<circle cx="${cx}" cy="${cy}" r="11" fill="${C[color].main}"/>
  ${t(cx, cy + 5, String(n), { size: SIZE.note, bold: true, fill: '#ffffff' })}`;
const body = `\n  ${t(450, 38, '過去の時点に戻すと、後の記録が履歴から見えなくなる', { size: SIZE.title, bold: true, fill: C.red.dark })}
  ${bd(51, 76, 1)}
  ${t(70, 82, '戻す前の履歴(記録の数は例)', { anchor: 'start', size: SIZE.head, bold: true, fill: C.gray.dark })}
  ${solid(X[0], 96, '記録1')}
  ${solid(X[1], 96, '記録2')}
  ${solid(X[2], 96, '記録3')}
  ${L.arrow({ x1: 274, y1: 122, x2: 331, y2: 122, color: 'gray', width: 4 })}
  ${L.arrow({ x1: 569, y1: 122, x2: 626, y2: 122, color: 'gray', width: 4 })}
  ${L.arrow({ x1: 155, y1: 156, x2: 155, y2: 206, color: 'red', width: 4 })}
  ${bd(182, 183, 2, 'red')}
  ${t(202, 188, '記録1の時点まで戻す(Reset)', { anchor: 'start', bold: true, fill: C.red.dark })}
  ${bd(51, 234, 3)}
  ${t(70, 240, '戻したあとの履歴', { anchor: 'start', size: SIZE.head, bold: true, fill: C.gray.dark })}
  ${solid(X[0], 254, '記録1')}
  ${hidden(X[1], 254, '記録2(見えない)')}
  ${hidden(X[2], 254, '記録3(見えない)')}
  ${sh(L.box({ x: 40, y: 330, w: 820, h: 70, color: 'red' }))}
  ${t(64, 360, '注意: Reset は、通常は書き換えない履歴を変えてしまう、例外の操作', { anchor: 'start', bold: true, fill: C.red.dark })}
  ${t(64, 386, '見えなくなった記録は、ふつうのログ画面では探せないよ', { anchor: 'start', fill: C.red.dark })}
`;

const y0 = 416;
L.write('03-04-reset-danger', L.svg({
  y0,
  title: '過去の時点に戻す(Reset)の注意',
  desc: '記録1、記録2、記録3が並ぶ履歴で、記録1の時点までResetすると、履歴には記録1だけが残り、記録2と記録3は履歴から見えなくなる。Resetは、通常は書き換えない履歴を変えてしまう例外の操作で、見えなくなった記録は、ふつうのログ画面では探せない。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['戻したあとの履歴で、', '記録の数がどうなるか、', '見てみよう'] }),
}));
