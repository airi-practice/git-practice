// 08章: リポジトリ・クローン・URL を、GitHub 上の演習用リポジトリを自分のパソコンに複製する流れで見せる図。
// 色は svg-rules.md §3: リモート(GitHub 上)は緑、ローカル(自分のパソコン)は灰、たとえ・強調は黄。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

let body = `\n  ${t(450, 38, 'クローンで、GitHub 上のリポジトリを複製する', { size: SIZE.title, bold: true })}`;
body += `\n${L.card({ x: 40, y: 62, w: 300, h: 130, color: 'green', title: 'GitHub 上(リモート)' })}`;
body += `\n  ${t(190, 136, '演習用リポジトリ', { size: SIZE.body, bold: true, fill: C.green.dark })}`;
body += `\n  ${t(190, 160, 'git-practice-exercise', { size: SIZE.head, bold: true, mono: true, fill: C.green.dark })}`;
body += `\n  ${t(190, 182, 'ファイルと変更の履歴が入っている', { size: SIZE.note, fill: C.green.dark })}`;
body += `\n${L.card({ x: 560, y: 62, w: 300, h: 130, color: 'gray', title: '自分のパソコン(ローカル)' })}`;
body += `\n  ${t(710, 136, '複製したフォルダー', { size: SIZE.body, bold: true, fill: C.gray.dark })}`;
body += `\n  ${t(710, 160, 'git-practice-exercise', { size: SIZE.head, bold: true, mono: true, fill: C.gray.dark })}`;
body += `\n  ${t(710, 182, '中で操作して、体験を進める', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 352, y1: 150, x2: 548, y2: 150, color: 'green' })}`;
body += `\n${L.pill({ cx: 450, y: 104, w: 170, label: 'クローン(複製)', color: 'green' })}`;
// 用語の説明
body += `\n  ${L.box({ x: 40, y: 216, w: 820, h: 112, color: 'yellow' })}`;
body += `\n  ${t(60, 244, 'この図に出てくる言葉', { size: SIZE.head, bold: true, anchor: 'start', fill: C.yellow.dark })}`;
body += `\n  ${t(60, 274, 'リポジトリ: ファイルと、その変更の履歴をまとめて置く場所', { size: SIZE.body, anchor: 'start', fill: C.yellow.dark })}`;
body += `\n  ${t(60, 300, 'URL: ブラウザのアドレス欄に入れる、そのページの住所。クローンでは、複製元の場所を指す', { size: SIZE.body, anchor: 'start', fill: C.yellow.dark })}`;

const y0 = 352;
const out = L.svg({
  y0,
  title: 'クローンで GitHub 上の演習用リポジトリを自分のパソコンに複製する流れを示す図。リポジトリはファイルと変更の履歴をまとめて置く場所で、URL は複製元の場所を示すページの住所',
  desc: '左は GitHub 上(リモート)にある演習用リポジトリ git-practice-exercise。右は自分のパソコン(ローカル)で、クローンによって複製された git-practice-exercise フォルダーができる。下の黄色い枠で、リポジトリはファイルと変更の履歴をまとめて置く場所、URL はブラウザのアドレス欄に入れるそのページの住所で、クローンでは複製元の場所を指すことを説明している。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['複製したあとの操作は、', '自分のパソコンのフォルダーの中で行うよ。'] }),
}).replace(/#475569/g, '#334155').replace(/#94a3b8/g, '#555555');
L.write('08-01d-clone', out);
