// 02章 §3: コミットの流れ(作業フォルダの今の内容を、メッセージ付きの1回分の記録にする)の図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const body = `\n  ${t(450, 38, 'コミット: 今の内容を、1回分の記録にする', { size: SIZE.title, bold: true })}
${L.card({ x: 40, y: 62, w: 270, h: 140, color: 'gray', title: '作業フォルダ' })}
  <rect x="70" y="122" width="210" height="58" rx="8" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(175, 158, 'ファイル', { bold: true, fill: C.gray.dark })}
  ${L.arrow({ x1: 318, y1: 142, x2: 462, y2: 142, color: 'gray' })}
  ${t(390, 116, 'コミット', { size: SIZE.head, bold: true, fill: C.gray.dark })}
  ${t(390, 176, '(記録する)', { fill: C.gray.dark })}
${L.card({ x: 470, y: 62, w: 390, h: 140, color: 'gray', title: 'リポジトリ' })}
  <rect x="494" y="116" width="342" height="70" rx="8" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(512, 142, '記録1', { anchor: 'start', bold: true, fill: C.gray.dark })}
  ${t(512, 168, 'メッセージ: memo.txt を作成', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
${L.card({ x: 40, y: 226, w: 820, h: 116, color: 'yellow', title: 'ゲームにたとえると' })}
  ${t(64, 290, 'セーブする → コミットする(1回分の記録を残す)', { anchor: 'start', fill: C.yellow.dark })}
  ${t(64, 320, 'セーブデータのタイトル → コミットメッセージ(何を変えたかのメモ)', { anchor: 'start', fill: C.yellow.dark })}
`;

const y0 = 358;
L.write('02-02-commit-flow', L.svg({
  y0,
  title: 'コミットの流れ',
  desc: '作業フォルダにあるファイルの今の内容を、コミットすると、メッセージ付きの1回分の記録としてリポジトリに残る。ゲームにたとえると、セーブすることがコミット、セーブデータのタイトルがコミットメッセージに当たる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['3か月後の自分が、', '探すときに頼れるものは', '何だろう?'] }),
}));
