// 08章: ローカル・リモート・origin・HEAD・基点(Base)を、06章の共有の本棚のたとえで見せる図。
// rich-lib の SUB(#475569)と LINE(#94a3b8)は表にない色なので、書き出す前に表の色へ置き換える。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

// 文の途中のコードだけ等幅にする。parts は文字列か { m: コード } の並び
const MONO = "font-family=\"Consolas,'Courier New',monospace\"";
const tm = (x, y, parts, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size ?? SIZE.note}" fill="${o.fill ?? C.yellow.dark}" text-anchor="middle">${parts.map((p) => (typeof p === 'string' ? L.esc(p) : `<tspan ${MONO}>${L.esc(p.m)}</tspan>`)).join('')}</text>`;
const note = (x, y, s) => t(x, y, s, { size: SIZE.body, bold: true, fill: C.yellow.dark, anchor: 'middle' });

// たとえの絵(ノート・本棚・しおり)。強調・たとえ話の黄色を使う。
const Y = { line: C.yellow.main || '#f9a825', face: '#fff8e1', dark: C.yellow.dark || '#8a5a00' };
const notebook = (x, y, o = {}) => {
  const ruled = [14, 24, 34, 44].map((dy) => `<path d="M12,${dy} h24" stroke="${Y.line}" stroke-width="1.6"/>`).join('');
  return `<g transform="translate(${x},${y})">${o.copy ? `<rect x="6" y="-4" width="40" height="52" rx="3" fill="#fff" stroke="${Y.line}" stroke-width="1.6"/>` : ''}<rect x="0" y="0" width="40" height="52" rx="3" fill="${Y.face}" stroke="${Y.dark}" stroke-width="2"/><path d="M7,6 v40" stroke="${Y.dark}" stroke-width="2" stroke-dasharray="3 4"/>${ruled}</g>`;
};
const shelf = (x, y) => {
  const books = (bx, by, cols) => cols.map((c, i) => `<rect x="${bx + i * 9}" y="${by + (i % 2) * 3}" width="8" height="${20 - (i % 2) * 3}" fill="${c}" stroke="${Y.dark}" stroke-width="1"/>`).join('');
  return `<g transform="translate(${x},${y})"><rect x="0" y="0" width="46" height="54" rx="3" fill="${Y.face}" stroke="${Y.dark}" stroke-width="2"/><path d="M0,26 h46" stroke="${Y.dark}" stroke-width="2"/>${books(4, 4, [Y.line, '#555555', Y.dark, Y.line])}${books(4, 30, ['#555555', Y.line, Y.dark, '#555555'])}</g>`;
};
const bookmark = (x, y) =>
  `<g transform="translate(${x},${y})"><path d="M0,6 q22,-8 22,2 v38 q0,-8 -22,0 z M44,6 q-22,-8 -22,2 v38 q0,-8 22,0 z" fill="${Y.face}" stroke="${Y.dark}" stroke-width="2" stroke-linejoin="round"/><path d="M31,2 h8 v30 l-4,-5 l-4,5 z" fill="${Y.dark}"/></g>`;
let body = `\n  ${t(450, 38, 'この章に出てくる言葉と、たとえ', { size: SIZE.title, bold: true })}`;
// 上段: ローカルとリモート
body += `\n${L.card({ x: 40, y: 62, w: 300, h: 190, color: 'gray', title: 'ローカル(Local)', sub: '自分のパソコン' })}`;
body += `\n  ${notebook(164, 184, { copy: true })}`;
body += `\n  ${t(190, 128 + 44, 'たとえ: 机の上のノートの写し', { size: SIZE.body, bold: true, fill: C.yellow.dark })}`;
body += `\n${L.card({ x: 560, y: 62, w: 300, h: 190, color: 'green', title: 'リモート(Remote)', sub: 'GitHub 上の共有の置き場所' })}`;
body += `\n  ${shelf(687, 184)}`;
body += `\n  ${t(710, 128 + 44, 'たとえ: 教室の共有の本棚', { size: SIZE.body, bold: true, fill: C.yellow.dark })}`;
body += `\n  ${L.biArrow({ x1: 352, y1: 137, x2: 548, y2: 137, colorGo: 'gray', colorBack: 'gray' })}`;
body += `\n  ${t(450, 100, 'リモートにつけた名前', { size: SIZE.note, fill: C.gray.dark })}`;
body += `\n${L.pill({ cx: 450, y: 162, w: 170, label: 'origin', color: 'gray' })}`;
// 下段: HEAD と基点
body += `\n${L.card({ x: 40, y: 276, w: 390, h: 200, color: 'yellow', title: 'HEAD', sub: 'いま作業しているブランチの、最新の場所' })}`;
body += `\n  ${bookmark(213, 424)}`;
body += `\n  ${note(235, 384, 'たとえ: いま開いているページに挟んだしおり')}`;
body += `\n  ${tm(235, 410, [{ m: 'HEAD (main)' }, ' は、「いま ', { m: 'main' }, ' にいる」という意味'])}`;
body += `\n${L.card({ x: 470, y: 276, w: 390, h: 200, color: 'yellow', title: '基点(Base)', sub: '新しいブランチの、元になる場所' })}`;
body += `\n  ${notebook(645, 424)}`;
body += `\n  ${note(665, 384, 'たとえ: ノートを写すときの、元のノート')}`;
body += `\n  ${tm(665, 410, [{ m: 'HEAD (main)' }, ' を基点にすれば、', { m: 'main' }, ' と同じ内容から始まる'])}`;

const y0 = 504;
const out = L.svg({
  y0,
  title: 'ローカル、リモート、origin、HEAD、基点を、共有の本棚のたとえで示す図。ローカルは自分のパソコンで、机の上のノートの写しに当たる。リモートは GitHub 上の共有の置き場所で、教室の共有の本棚に当たる。origin はリモートにつけた名前。HEAD は、いま作業しているブランチの最新の場所で、いま開いているページのしおりに当たる。基点は、新しいブランチの元になる場所で、ノートを写すときの元のノートに当たる',
  desc: '上段は、左がローカル(自分のパソコン、机の上のノートの写し)、右がリモート(GitHub 上の共有の置き場所、教室の共有の本棚)。2つの間の矢印に、リモートにつけた名前 origin と書いてある。下段は、左が HEAD で、いま作業しているブランチの最新の場所、たとえはいま開いているページに挟んだしおり。HEAD (main) は、いま main にいるという意味。右が基点で、新しいブランチの元になる場所、たとえはノートを写すときの元のノート。HEAD (main) を基点にすれば、main と同じ内容から始まる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['出てきた言葉は、この図のたとえに置き換えて', '読むと、迷いにくいよ。'] }),
}).replace(/#475569/g, '#334155').replace(/#94a3b8/g, '#555555')
  // カードの見出しと名札のコードも等幅にする
  .replace(/<text ([^>]*)>(origin|HEAD)<\/text>/g, (m, a, w) => `<text ${a} ${MONO}>${w}</text>`);
L.write('08-01b-terms-local-remote', out);
