// 01章 §1: 報告書をコピーして名前を変えるたびにファイルが増え、困りごとが出る図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const files = ['報告書.docx', '報告書_修正.docx', '報告書_最終.docx', '報告書_最終_本当に最終.docx'];
let rows = '';
files.forEach((f, i) => {
  const y = 118 + i * 46;
  rows += `
  <rect x="64" y="${y}" width="352" height="38" rx="8" fill="${C.gray.light}" stroke="${C.gray.main}" stroke-width="1.5"/>
  <rect x="78" y="${y + 7}" width="18" height="24" rx="3" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(108, y + 25, f, { anchor: 'start', bold: true, mono: true, fill: C.gray.dark })}`;
});
const NB = '\u00a0\u00a0';
const trouble = [
  ['・どれが一番新しいか、分からない', 134],
  ['・前の内容に戻したいのに、', 178],
  [`${NB}もう上書きしてしまった`, 202],
  ['・どこを変えたのか、思い出せない', 246],
];

const body = `\n  ${t(450, 38, '同じ報告書が、コピーでどんどん増えていく', { size: SIZE.title, bold: true })}
${L.card({ x: 40, y: 62, w: 400, h: 250, color: 'gray', title: '報告書を入れたフォルダの中身' })}${rows}
${L.card({ x: 470, y: 62, w: 390, h: 250, color: 'red', title: 'こんなときに困る' })}
${trouble.map(([s, y]) => '  ' + t(494, y + 12, s, { anchor: 'start', fill: C.red.dark })).join('\n')}
${L.box({ x: 40, y: 340, w: 400, h: 70, color: 'red' })}
  ${t(240, 366, '原因', { size: SIZE.head, bold: true, fill: C.red.dark })}
  ${t(240, 392, '「いつの時点の内容か」を、名前だけで区別している', { size: SIZE.note, fill: C.red.dark })}
  ${L.arrow({ x1: 448, y1: 375, x2: 512, y2: 375, color: 'gray' })}
${L.box({ x: 520, y: 340, w: 340, h: 70, color: 'yellow' })}
  ${t(690, 366, 'Git の役割', { size: SIZE.head, bold: true, fill: C.yellow.dark })}
  ${t(690, 392, '変更の記録を残して、前の内容に戻せるようにする', { size: SIZE.note, fill: C.yellow.dark })}
`;

const y0 = 428;
L.write('01-01-file-copies', L.svg({
  y0,
  title: 'コピーで増えるファイル',
  desc: '報告書を書き直すたびにコピーして名前を変えると、報告書.docx、報告書_修正.docx、報告書_最終.docx、報告書_最終_本当に最終.docxとファイルが増える。どれが最新か分からない、前の内容に戻せない、変更点を思い出せないという困りごとが起きる。原因は、いつの時点の内容かをファイルの名前だけで区別していること。そこで、変更の記録を残して前の内容に戻せるようにするのが Git の役割である。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['コピーを増やす以外に、', '前の内容を残す方法は', 'ないかな？と考えてみよう'] }),
}));
