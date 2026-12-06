// 06章 §2: 共有の置き場所と2つの作業フォルダ。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

// フォルダ名は 18 の等幅の太字(見出し帯の上は白)
const folder = (x, w, name, cap, inner, note, git) => {
  const c = C.gray;
  return `
  <g filter="url(#shadow)"><rect x="${x}" y="66" width="${w}" height="190" rx="16" fill="#ffffff" stroke="${c.main}" stroke-width="2"/></g>
  <path d="M${x} 112 v-30 a16 16 0 0 1 16 -16 h${w - 32} a16 16 0 0 1 16 16 v30 z" fill="url(#${c.head})"/>
  ${t(x + w / 2, 97, name, { size: SIZE.head, bold: true, mono: true, fill: '#ffffff' })}
  ${t(x + w / 2, 138, cap, { fill: c.dark })}
  ${L.box({ x: x + 14, y: 154, w: w - 28, h: 84, color: 'gray' })}
  ${git ? `${t(x + w / 2 - 66, 188, 'リポジトリ(', { bold: true, anchor: 'start', fill: c.dark })}${t(x + w / 2 + 1, 188, '.git', { size: SIZE.head, bold: true, mono: true, anchor: 'start', fill: c.dark })}${t(x + w / 2 + 45, 188, ')', { bold: true, anchor: 'start', fill: c.dark })}` : t(x + w / 2, 188, inner, { bold: true, fill: c.dark })}
  ${t(x + w / 2, 214, note, { size: SIZE.note, fill: c.dark })}`;
};
let body = `\n  ${t(40, 38, '共有の置き場所を中心に、記録をやり取りする', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += folder(30, 240, 'sample-project', 'あなたの作業フォルダ', 'リポジトリ(.git)', '手元の記録の置き場所', true);
body += folder(360, 180, 'sample-shared', '共有の置き場所', 'リモートリポジトリ', '作業フォルダはなし');
body += folder(630, 240, 'sample-project-friend', '友人役', 'リポジトリ(.git)', '手元の記録の置き場所', true);
body += `\n  ${L.arrow({ x1: 276, y1: 160, x2: 354, y2: 160, color: 'gray', width: 4 })}\n  ${t(315, 150, 'プッシュ', { fill: C.gray.dark })}
  ${t(315, 132, '記録を送る', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 354, y1: 206, x2: 276, y2: 206, color: 'gray', width: 4 })}\n  ${t(315, 230, 'プル', { fill: C.gray.dark })}
  ${t(315, 248, '取り込む', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 624, y1: 160, x2: 546, y2: 160, color: 'gray', width: 4 })}\n  ${t(585, 150, 'プッシュ', { fill: C.gray.dark })}
  ${t(585, 132, '記録を送る', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 546, y1: 206, x2: 624, y2: 206, color: 'gray', width: 4 })}\n  ${t(585, 230, 'プル', { fill: C.gray.dark })}
  ${t(585, 248, '取り込む', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n  ${L.box({ x: 30, y: 282, w: 840, h: 50, color: 'yellow' })}\n  ${t(450, 313, 'クローン: 共有の置き場所から手元に複製を作る(今回は友人役の1回だけ)', { fill: C.yellow.dark })}`;

const y0 = 352;
L.write('06-03-folders', L.svg({
  y0,
  title: '共有の置き場所 sample-shared を中心に、作業フォルダ sample-project と sample-project-friend が記録をやり取りする図',
  desc: '共有の置き場所 sample-shared を中心に、あなたの作業フォルダ sample-project と、友人役の sample-project-friend がある。作業フォルダの中には、それぞれ手元のリポジトリ(.git)がある。sample-shared は作業フォルダを持たないリモートリポジトリである。手元のリポジトリと sample-shared の間で、プッシュで記録を送り、プルで共有の最新を取り込む。クローンは友人役が1回だけ、共有の置き場所から複製を作る操作である。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'jump', lines: ['今回は1台のパソコンの中に、', '3つのフォルダを作って体験するよ。'] }),
}));
