// 06章 §2: リポジトリ・手元のリポジトリ・リモートリポジトリの意味。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

let body = `\n  ${t(40, 38, 'リポジトリの種類', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 40, y: 62, w: 820, h: 56, color: 'gray' })}\n  ${t(450, 86, 'リポジトリ', { size: SIZE.head, bold: true, fill: C.gray.dark })}\n  ${t(450, 108, 'ファイルの記録をしまっておく場所', { fill: C.gray.dark })}`;
// 手元のリポジトリ: ディレクトリ名 sample-project と .git は 18 の等幅の太字
const mono = (x, y, s) => t(x, y, s, { size: SIZE.head, bold: true, mono: true, fill: C.gray.dark });
const left = `${L.card({ x: 40, y: 150, w: 390, h: 150, color: 'gray', title: '手元のリポジトリ' })}
  ${t(235, 216, '作業フォルダ', { fill: C.gray.dark })}
  ${mono(235, 240, 'sample-project')}
  ${t(160, 266, 'の中の', { anchor: 'start', fill: C.gray.dark })}
  ${t(207, 266, '.git', { size: SIZE.head, bold: true, mono: true, anchor: 'start', fill: C.gray.dark })}
  ${t(253, 266, 'のこと', { anchor: 'start', fill: C.gray.dark })}`;
const right = `${L.card({ x: 470, y: 150, w: 390, h: 150, color: 'gray', title: 'リモートリポジトリ' })}
  ${t(665, 226, '共有の置き場所にあるリポジトリ', { fill: C.gray.dark })}
  ${t(665, 252, '「リモート」は「離れた場所にある」という意味', { fill: C.gray.dark })}`;
body += `\n${left}\n${right}`;
body += `\n  ${L.arrow({ x1: 450, y1: 126, x2: 235, y2: 144, color: 'gray', width: 3 })}\n  ${L.arrow({ x1: 450, y1: 126, x2: 665, y2: 144, color: 'gray', width: 3 })}`;

const y0 = 322;
L.write('06-flow-02-repo-kinds', L.svg({
  y0,
  title: 'リポジトリ、手元のリポジトリ、リモートリポジトリの意味',
  desc: 'リポジトリは、ファイルの記録をしまっておく場所である。手元のリポジトリは、作業フォルダ sample-project の中の .git のことである。リモートは離れた場所にあるという意味で、共有の置き場所にあるリポジトリをリモートリポジトリと呼ぶ。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['リポジトリは2か所にあるよ。', '手元と、離れた共有の場所だね。'] }),
}));
