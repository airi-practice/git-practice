// 02章 §1: 作業フォルダ(ファイルを触る場所)の中に、リポジトリ(記録をしまう場所の .git)がある図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const sm = (x, y, w, h, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(x + w / 2, y + h / 2 + 5, label, { bold: true, fill: C.gray.dark })}`;

const body = `\n  ${t(450, 38, 'ファイルを触る場所と、記録をしまう場所', { size: SIZE.title, bold: true })}
${L.card({ x: 40, y: 62, w: 820, h: 232, color: 'gray', title: '作業フォルダ' })}
  ${t(64, 134, 'ふだんファイルを開いて書き換える場所', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
  <rect x="64" y="156" width="230" height="84" rx="8" fill="#ffffff" stroke="${C.gray.main}" stroke-width="2"/>
  ${t(179, 190, 'ファイル', { bold: true, fill: C.gray.dark })}
  ${t(179, 216, '今の内容', { size: SIZE.note, fill: C.gray.dark })}
  ${L.arrow({ x1: 300, y1: 198, x2: 352, y2: 198, color: 'gray', width: 4 })}
  ${t(326, 182, '記録', { size: SIZE.note, bold: true, fill: C.gray.dark })}
${L.card({ x: 360, y: 108, w: 476, h: 170, color: 'gray', title: 'リポジトリ' })}
  ${t(640, 139, '.git', { anchor: 'start', size: SIZE.head, bold: true, mono: true, fill: '#ffffff' })}${t(686, 139, 'フォルダ', { anchor: 'start', size: SIZE.head, bold: true, fill: '#ffffff' })}
  ${t(380, 176, '記録をしまっておく場所', { anchor: 'start', size: SIZE.note, fill: C.gray.dark })}
  ${sm(380, 188, 130, 48, '記録1')}
  ${sm(522, 188, 130, 48, '記録2')}
  ${sm(664, 188, 130, 48, '記録3')}
  ${t(598, 262, '例: 記録が3回分たまったときの様子', { size: SIZE.note, fill: C.gray.dark })}
${L.card({ x: 40, y: 314, w: 820, h: 100, color: 'yellow', title: 'ゲームにたとえると' })}
  ${t(64, 392, '作業フォルダは、今遊んでいる画面。リポジトリは、セーブデータをしまっておく場所だよ。', { anchor: 'start', fill: C.yellow.dark })}
`;

const y0 = 430;
L.write('02-01-repo-and-folder', L.svg({
  y0,
  title: '作業フォルダとリポジトリ',
  desc: '作業フォルダは、ファイルを開いて書き換える場所。その中にある .git フォルダがリポジトリで、記録をしまっておく場所になる。図は記録が3回分たまった例。ゲームにたとえると、作業フォルダは今遊んでいる画面で、リポジトリはセーブデータをしまっておく場所に当たる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['ファイルを書き換えても、', 'しまってある記録は', 'どうなるかな?'] }),
}));
