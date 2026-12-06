// 07章: GitHub の PR ページ(会話タブと、変更されたファイルタブ)で見られるものを見せる図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const redFrame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${C.red.main}" stroke-width="2.5"/>`;
const GH = { line: '#d0d7de', text: '#1f2328', sub: '#59636e', link: '#0969da', green: '#1a7f37', head: '#f6f8fa', tab: '#fd8c73' };
const g = (x, y, s, o = {}) => t(x, y, s, { size: SIZE.note, fill: GH.text, ...o });
const mono = (x, y, s, o = {}) => g(x, y, s, { mono: true, ...o });
const pill = (x, y, w, s) => `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="#ddf4ff"/>${mono(x + w / 2, y + 16, s, { fill: GH.link })}`;
const frame = (x, y, w, h) => `<g filter="url(#shadow)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#ffffff" stroke="${GH.line}" stroke-width="1.5"/></g>`;
const tabs = (x, y, items) => {
  let s = `<line x1="${x + 8}" y1="${y + 30}" x2="${x + 392}" y2="${y + 30}" stroke="${GH.line}"/>`;
  let cx = x + 16;
  items.forEach(([label, on, w]) => {
    s += g(cx, y + 20, label, { anchor: 'start', bold: on });
    if (on) s += `<rect x="${cx - 4}" y="${y + 28}" width="${w}" height="3" rx="1.5" fill="${GH.tab}"/>`;
    cx += w + 14;
  });
  return s;
};

// 左: Conversation タブ
const LX = 30, TOP = 62;
const left = `
  ${t(LX + 210, 78, 'Conversation(会話)タブ', { size: SIZE.body, bold: true })}
  ${frame(LX, TOP + 28, 420, 296)}
  ${L.badge({ cx: LX + 22, cy: TOP + 66, n: '1', color: 'red' })}
  ${redFrame(LX + 36, TOP + 48, 370, 68)}
  ${t(LX + 44, TOP + 72, 'practice/wishlist-ks.txt を追加', { size: SIZE.head, bold: true, anchor: 'start', fill: GH.text })}
  ${t(LX + 336, TOP + 72, '#1', { size: SIZE.head, anchor: 'start', fill: GH.sub })}
  <rect x="${LX + 44}" y="${TOP + 88}" width="56" height="24" rx="12" fill="${GH.green}"/>${g(LX + 72, TOP + 105, 'Open', { fill: '#ffffff', bold: true })}${g(LX + 108, TOP + 105, '(開いている)', { anchor: 'start', fill: GH.sub })}
  ${L.badge({ cx: LX + 22, cy: TOP + 138, n: '2', color: 'red' })}
  ${redFrame(LX + 36, TOP + 122, 330, 58)}
  ${g(LX + 44, TOP + 143, 'ks wants to merge 1 commit into', { anchor: 'start' })}${pill(LX + 246, TOP + 126, 48, 'main')}
  ${g(LX + 44, TOP + 171, 'from', { anchor: 'start' })}${pill(LX + 80, TOP + 154, 88, 'ks/banana')}
  ${tabs(LX, TOP + 182, [['Conversation', true, 92], ['Commits(記録)', false, 100], ['Files changed', false, 92]])}
  ${redFrame(LX + 10, TOP + 222, 400, 96)}
  <rect x="${LX + 16}" y="${TOP + 228}" width="388" height="84" rx="6" fill="#ffffff" stroke="${GH.line}"/>
  <path d="M${LX + 16} ${TOP + 252} v-18 a6 6 0 0 1 6 -6 h376 a6 6 0 0 1 6 6 v18 z" fill="${GH.head}" stroke="${GH.line}"/>
  ${g(LX + 28, TOP + 246, 'ks commented now', { anchor: 'start', fill: GH.sub })}
  ${L.badge({ cx: LX + 388, cy: TOP + 240, n: '1', color: 'red' })}
  ${g(LX + 28, TOP + 274, '欲しいものを書いたファイルを追加した。', { anchor: 'start' })}
  ${g(LX + 28, TOP + 294, 'practice/wishlist-ks.txt を新規作成した。', { anchor: 'start' })}`;

// 右: Files changed タブ
const RX = 470;
const row = (y, bg, n1, n2, text) =>
  `<rect x="${RX + 16}" y="${y}" width="368" height="26" fill="${bg}"/>${mono(RX + 40, y + 18, n1, { anchor: 'end', fill: GH.sub })}${mono(RX + 76, y + 18, n2, { anchor: 'end', fill: GH.sub })}${mono(RX + 92, y + 18, text, { anchor: 'start' })}`;
const right = `
  ${t(RX + 200, 78, 'Files changed(変更されたファイル)タブ', { size: SIZE.body, bold: true })}
  ${frame(RX, TOP + 28, 400, 296)}
  ${tabs(RX, TOP + 36, [['Conversation', false, 92], ['Commits(記録)', false, 100], ['Files changed', true, 92]])}
  <rect x="${RX + 16}" y="${TOP + 106}" width="368" height="196" rx="6" fill="#ffffff" stroke="${GH.line}"/>
  <path d="M${RX + 16} ${TOP + 136} v-24 a6 6 0 0 1 6 -6 h356 a6 6 0 0 1 6 6 v24 z" fill="${GH.head}" stroke="${GH.line}"/>
  ${L.badge({ cx: RX + 40, cy: TOP + 122, n: '3', color: 'red' })}
  ${redFrame(RX + 10, TOP + 100, 380, 208)}
  ${mono(RX + 60, TOP + 127, 'practice/wishlist-ks.txt', { anchor: 'start', bold: true })}
  ${row(TOP + 146, '#dafbe1', '', '1', '+ ゲーミングPC')}
  ${row(TOP + 172, '#dafbe1', '', '2', '+ 世界一周の旅行')}
  ${row(TOP + 198, '#dafbe1', '', '3', '+ 大きなテレビ')}
  ${row(TOP + 224, '#dafbe1', '', '4', '+ おいしいお肉')}
  ${row(TOP + 250, '#dafbe1', '', '5', '+ 新しい自転車')}`;

const legend = [
  ['1', 'タイトルと説明: 何のための変更かが分かる。「Open」は、開いている(まだマージしていない)という意味'],
  ['2', '向き: 取り込み元(ks/banana)を、取り込み先(main)に取り込みたい。「1 commit」は、記録が1件という意味'],
  ['3', '変更内容(差分): 緑の行が増えた行、赤の行が消えた行'],
];
let leg = '';
legend.forEach(([n, s], i) => {
  const y = 426 + i * 34;
  leg += `\n  ${L.badge({ cx: 50, cy: y, n, color: 'red' })}\n  ${t(72, y + 5, s, { anchor: 'start' })}`;
});

const y0 = 524;
const body = `
  ${t(450, 38, 'PR のページで見られるもの', { size: SIZE.title, bold: true })}${left}${right}${leg}`;

L.write('07-04-pr-screen-parts', L.svg({
  y0,
  title: 'GitHub の PR のページで見られる、タイトルと説明、取り込み元と取り込み先の向き、変更内容の3つを示す模擬図',
  desc: '左は Conversation タブで、1 PR のタイトルと説明、2 ks/banana を main に取り込みたいという向きが見える。右は Files changed タブで、3 新しく作った practice/wishlist-ks.txt の変更内容が見え、増えた行は緑、消えた行は赤で示される。各部分は赤い枠と番号で示す。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['行の色に注目してみよう。', '緑の行は、何を', '表しているのかな。'] }),
}));
