// 05章 §5: 競合したときに memo.txt に現れる印の読み方。main=p1、feature-b=p2。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const rows = [
  ['青りんご', null], ['<<<<<<< HEAD', 'mk'], ['レモン', 'p1'], ['=======', 'mk'], ['ポンカン', 'p2'], ['>>>>>>> feature-b', 'mk'], ['ぶどう', null], ['いちご', null],
];
let body = `\n  ${t(40, 38, '競合したとき、memo.txt に現れる印', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  <g filter="url(#shadow)"><rect x="40" y="62" width="340" height="320" rx="12" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/></g>`;
body += `\n  ${t(60, 92, 'memo.txt', { bold: true, mono: true, anchor: 'start' })}`;
rows.forEach(([s, k], i) => {
  const y = 106 + i * 34;
  if (k) body += `\n  <rect x="54" y="${y}" width="312" height="30" rx="4" fill="${k === 'mk' ? C.gray.light : '#ffffff'}" stroke="${k === 'mk' ? C.gray.main : C[k].main}" stroke-width="${k === 'mk' ? 1 : 2}"/>`;
  body += `\n  ${t(66, y + 21, s, { mono: true, bold: k === 'mk', anchor: 'start' })}`;
});
const line = (y) => `\n  <line x1="370" y1="${y}" x2="410" y2="${y}" stroke="${C.gray.main}" stroke-width="2"/>`;
[1, 2, 3, 4, 5].forEach((i) => { body += line(106 + i * 34 + 15); });
const nt = (y, s, o = {}) => `
  ${t(420, y, s, { size: SIZE.note, anchor: 'start', fill: C.gray.dark, ...o })}`;
body += nt(150, 'ここから競合の範囲。HEAD は') + nt(168, 'いま切り替えているブランチ(main)のこと');
body += nt(194, 'main の内容', { bold: true, fill: C.p1.dark });
body += nt(228, 'ここが区切り');
body += nt(262, 'マージしてきた feature-b の内容', { bold: true, fill: C.p2.dark });
body += nt(296, 'ここまでが競合の範囲');
body += nt(126, '印のない行(青りんご)は、競合していない', { bold: true });
body += nt(330, '印のない行(ぶどう・いちご)も、競合していない', { bold: true });

const y0 = 398;
L.write('05-04-conflict-markers', L.svg({
  y0,
  title: '競合した memo.txt で、HEAD の行から区切りの行までが main の内容、区切りの行から feature-b の行までが feature-b の内容として並ぶ図',
  desc: '競合したとき、memo.txt には、HEAD と書かれた行から区切りの行までが main の内容、区切りの行から feature-b と書かれた行までが feature-b の内容として並ぶ。印のない行(青りんご・ぶどう・いちご)は競合していない。ここから残す内容を決める。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['印の間に、2つのブランチの内容が', '並んでいるよ。上と下は、それぞれ', 'どちらの内容かな。'] }),
}));
