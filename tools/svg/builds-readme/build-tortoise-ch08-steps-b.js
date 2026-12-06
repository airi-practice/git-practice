// 08章（Git操作を体験する）の「手を動かす」で、1手順ごとに付ける画面の模擬図(担当B: 08-25〜08-41)を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。
// TortoiseGit・メモ帳・エクスプローラーの部品は build-tortoise-ch04-steps.js、GitHub の部品は tools/svg/github-mock.js と build-github-screens.js と同じ作り（写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch08-steps-b.js （docs/images/08-25〜08-41 を書き出す）
const S = require('../shot-lib');
const M = require('../github-mock');
const { t, svg, write } = S;
const { G, W: GW, gt, bw, bar, caret, line, btn: gbtn, avatar, frame, appHeader, prHead, prTabs, comment, sidebar } = M;

// ================= 共通（番号付きの赤い枠＋下の説明） =================
const badge = (it) => `\n  ${S.hl(it)}<circle cx="${it.bx ?? it.x}" cy="${it.by ?? it.y}" r="11" fill="${S.RED}"/>${t(it.bx ?? it.x, (it.by ?? it.y) + 5, String(it.n), { size: 13, bold: true, fill: '#fff', anchor: 'middle' })}`;
// 図の下の説明の行（text のある項目だけ。長い文は折り返す）
const wrapLines = (str, LIM) => {
  const cwid = (ch) => (ch.charCodeAt(0) < 256 ? 8.6 : 15.2);
  const out = [];
  let rest = str;
  for (;;) {
    let w = 0, i = 0;
    while (i < rest.length && w + cwid(rest[i]) <= LIM) { w += cwid(rest[i]); i++; }
    if (i >= rest.length) { out.push(rest); return out; }
    const win = rest.slice(0, i);
    const cut = Math.max(win.lastIndexOf('、'), win.lastIndexOf('。'), win.lastIndexOf('」'), win.lastIndexOf('て'));
    const at = cut > i / 2 ? cut + 1 : i;
    out.push(rest.slice(0, at));
    rest = rest.slice(at);
  }
};
const outA = (name, W, H, title, desc, body, items) => {
  const W2 = Math.max(W, 480);
  let b = body;
  items.forEach((it) => { if (it.w) b += badge(it); });
  const lines = [];
  items.filter((it) => it.text).forEach((it) => wrapLines(`${it.n}. ${it.text}`, W2 - 40).forEach((l, i) => lines.push(i === 0 ? l : '   ' + l)));
  const LH = lines.length * 24 + 16;
  b += `\n  <rect x="0.5" y="${H}" width="${W2 - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  lines.forEach((l, i) => { b += `\n  ${S.note({ x: 14, y: H + 26 + i * 24, n: '', text: l })}`; });
  write(name, svg({ W: W2, H: H + LH, title, desc, body: `  ${b}` }));
};

// ================= TortoiseGit・エクスプローラー・メモ帳 =================
const BG = '#f0f0f0', TXT = '#1a1a1a', DIS = '#8a8a8a', ACC = '#0067c0';
const tx = (x, y, s, o = {}) => t(x, y, s, { size: 13, fill: TXT, ...o });
const dlg = (W, H, title, { max = false } = {}) => {
  let s = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${BG}" stroke="#707070"/>`;
  s += `\n  <rect x="1" y="1" width="${W - 2}" height="30" fill="#ffffff"/>`;
  s += `\n  <circle cx="14" cy="16" r="6" fill="#7a8ca5"/>`;
  s += `\n  ${tx(W / 2, 21, title, { anchor: 'middle' })}`;
  const cx = W - 22;
  s += `\n  <path d="M${cx - 5},11 L${cx + 5},21 M${cx + 5},11 L${cx - 5},21" stroke="#222" stroke-width="1.2"/>`;
  if (max) {
    s += `\n  <rect x="${cx - 42}" y="11" width="10" height="10" fill="none" stroke="#222" stroke-width="1.2"/>`;
    s += `\n  <path d="M${cx - 84},16 h10" stroke="#222" stroke-width="1.2"/>`;
  }
  return s;
};
const group = (x, y, w, h, label) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#d5d5d5"/>\n  <rect x="${x + 6}" y="${y - 8}" width="${label.length * 13 + 6}" height="16" fill="${BG}"/>\n  ${tx(x + 9, y + 5, label)}`;
const chk = (x, y, label, o = {}) => {
  const c = o.dis ? '#bbb' : '#444';
  let s = `<rect x="${x}" y="${y - 12}" width="14" height="14" rx="2" fill="${o.on ? ACC : '#fff'}" stroke="${o.on ? ACC : c}"/>`;
  if (o.on) s += `<path d="M${x + 3},${y - 5} l3,3 l5,-6" stroke="#fff" stroke-width="2" fill="none"/>`;
  return s + (label ? tx(x + 22, y, label, { fill: o.dis ? DIS : TXT }) : '');
};
const combo = (x, y, w, text) =>
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="#fff" stroke="#8a8a8a"/>${text ? tx(x + 8, y + 18, text) : ''}<path d="M${x + w - 18},${y + 10} l5,5 l5,-5" stroke="#555" stroke-width="1.4" fill="none"/>`;
const btn = (x, y, w, label, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="#fdfdfd" stroke="${o.def ? ACC : '#adadad'}" stroke-width="${o.def ? 2 : 1}"/>` + tx(x + w / 2, y + 18, label, { anchor: 'middle' });
const field = (x, y, w, h = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#8a8a8a"/>`;
const radio = (x, y, label, o = {}) =>
  `<circle cx="${x + 7}" cy="${y - 5}" r="7" fill="#fff" stroke="${o.on ? ACC : '#444'}"/>` + (o.on ? `<circle cx="${x + 7}" cy="${y - 5}" r="4.5" fill="${ACC}"/>` : '') + tx(x + 22, y, label);

// 右クリックメニュー
const RH = 24;
const menu = (W, items) => {
  let y = 6;
  const rows = [], pos = {};
  for (const it of items) {
    if (it === '-') { rows.push(`<path d="M12,${y + 4.5} H${W - 12}" stroke="#d8d8d8"/>`); y += 9; continue; }
    pos[it.s] = y;
    if (it.ic) rows.push(`<rect x="14" y="${y + 4}" width="15" height="15" rx="3" fill="${it.ic}"/>`);
    rows.push(tx(it.ic ? 42 : 18, y + 17, it.s, { size: 14, fill: it.dis ? '#aaa' : TXT }));
    if (it.sub) rows.push(`<path d="M${W - 20},${y + 8} l5,4 l-5,4" stroke="#444" stroke-width="1.4" fill="none"/>`);
    y += RH;
  }
  const H = y + 6;
  return { W, H, pos, body: `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="8" fill="#f9f9f9" stroke="#b8b8b8"/>\n  ` + rows.join('\n  ') };
};
const place = (m, x, y) => `<g transform="translate(${x},${y})">\n  ${m.body}\n  </g>`;

const folderIcon = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,6 h14 l4,5 h26 v30 h-44z" fill="#f2c14e"/><rect x="0" y="16" width="44" height="25" fill="#ffd966"/></g>`;
const fileIcon = (x, y) => `<g transform="translate(${x},${y})"><path d="M0,0 h26 l12,12 v38 h-38z" fill="#fff" stroke="#8a8a8a"/><path d="M26,0 v12 h12" fill="#e6e6e6" stroke="#8a8a8a"/><path d="M7,24 h24 M7,31 h24 M7,38 h24" stroke="#9ab" stroke-width="2"/></g>`;
const explorer = (W, H, title, path) => {
  let s = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#707070"/>`;
  s += `\n  <rect x="1" y="1" width="${W - 2}" height="34" fill="#f3f3f3"/>`;
  s += `\n  ${folderIcon(12, 9, 0.38)}${tx(40, 24, title, { size: 14 })}`;
  const cx = W - 22;
  s += `\n  <path d="M${cx - 5},12 L${cx + 5},22 M${cx + 5},12 L${cx - 5},22" stroke="#222" stroke-width="1.2"/>`;
  s += `\n  <rect x="1" y="35" width="${W - 2}" height="38" fill="#fff"/>`;
  s += `\n  ${field(14, 42, W - 28, 24)}${tx(24, 59, path, { size: 13 })}`;
  return s;
};
const click = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${S.RED}" opacity="0.85"/>`;

// ---- 右クリックメニュー（フォルダーの何もない所）。メニューは英語表記（08章の本文に合わせる） ----
const FOLDER = 'git-practice-exercise';
const folderMenu = ({ file, branch, target, n, text, title, desc }) => {
  const W = 580;
  const commitLabel = `Git Commit -> "${branch}"...`;
  const main = menu(300, [
    { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
    { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
    { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
    { s: 'Git Sync...', ic: '#d9a21b' }, { s: commitLabel, ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
  ]);
  const sub = menu(260, [{ s: 'Show log' }, { s: 'Check for modifications...' }, { s: 'Create Branch...' }, { s: 'Switch/Checkout...' }, { s: 'Pull...' }, { s: 'Push...' }]);
  const sx = 302, sy = main.pos['TortoiseGit'];
  const body = `${place(main, 0, 0)}\n  ${place(sub, sx, sy)}`;
  const items = [];
  if (target === 'commit') {
    const cy = main.pos[commitLabel];
    items.push({ n, x: 4, y: cy, bx: 282, by: cy + RH / 2, w: 292, h: RH, text });
  } else {
    const label = { branch: 'Create Branch...', switch: 'Switch/Checkout...', log: 'Show log', push: 'Push...' }[target];
    items.push({ n, x: 4, y: sy, bx: 282, by: sy + RH / 2, w: 292, h: RH, text });
    items.push({ n, x: sx + 4, y: sy + sub.pos[label], bx: sx + 242, by: sy + sub.pos[label] + RH / 2, w: 252, h: RH });
  }
  outA(file, W, Math.max(main.H, sy + sub.H + 4), title, desc, body, items);
};

// ---- ブランチを作成 ----
const branchDialog = ({ file, n, name, boxes, text, title, desc }) => {
  const W = 510, H = 446;
  let b = dlg(W, H, 'ブランチを作成 - TortoiseGit');
  b += `\n  ${group(8, 46, 494, 66, '名前(N)')}${tx(30, 77, 'ブランチ')}${field(143, 58, 300, 26)}${tx(151, 76, name, { size: 14 })}`;
  b += `\n  ${group(8, 126, 494, 148, '基点')}${radio(20, 160, 'HEAD (main)', { on: 1 })}`;
  b += `\n  ${radio(20, 190, 'ブランチ(B)')}${combo(143, 174, 300, 'main')}${btn(460, 174, 30, '...')}`;
  b += `\n  ${radio(20, 220, 'タグ(T)')}${combo(143, 205, 300, '')}`;
  b += `\n  ${radio(20, 250, 'コミット(C)')}${combo(143, 235, 300, '')}${btn(460, 235, 30, '...')}`;
  b += `\n  ${group(8, 290, 494, 50, 'オプション')}${chk(20, 322, '追跡(K)', { dis: 1 })}${chk(155, 322, '強制(F)')}${chk(275, 322, '新しいブランチに切り替える(S)', { on: 1 })}`;
  b += `\n  ${group(8, 346, 494, 44, '説明')}<rect x="18" y="354" width="456" height="28" fill="#fff" stroke="#8a8a8a"/><rect x="474" y="354" width="18" height="28" fill="#f0f0f0" stroke="#ddd"/>`;
  b += `\n  ${btn(212, 406, 88, 'OK', { def: 1 })}${btn(314, 406, 88, 'キャンセル')}${btn(416, 406, 82, 'ヘルプ')}`;
  const B = { name: { x: 143, y: 58, w: 300, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- 切り替え/チェックアウト ----
const switchDialog = ({ file, to, text, title, desc }) => {
  const W = 507, H = 369;
  let b = dlg(W, H, '切り替え/チェックアウト - TortoiseGit');
  b += `\n  ${group(8, 46, 490, 112, '切り替え先')}${radio(20, 83, 'ブランチ(B)', { on: 1 })}${combo(147, 63, 295, to)}${btn(459, 64, 30, '...')}`;
  b += `\n  ${radio(20, 111, 'タグ(T)')}${combo(147, 94, 295, '')}${radio(20, 141, 'コミット(C)')}${combo(147, 124, 295, '')}${btn(459, 124, 30, '...')}`;
  b += `\n  ${group(8, 176, 490, 142, 'オプション')}${chk(20, 211, '新しいブランチを作成(N)')}${field(190, 193, 255, 24)}${tx(198, 210, `Branch_${to}`, { fill: DIS, size: 12 })}`;
  b += `\n  ${chk(20, 241, '作業ツリーの変更を上書きする (force)')}${chk(342, 241, 'マージ(M)')}`;
  b += `\n  ${chk(20, 272, '追跡(R)', { dis: 1 })}${chk(20, 302, '既存のブランチがあれば上書きする(O)', { dis: 1 })}`;
  b += `\n  ${btn(214, 335, 88, 'OK', { def: 1 })}${btn(314, 335, 88, 'キャンセル')}${btn(414, 335, 82, 'ヘルプ')}`;
  outA(file, W, H, title, desc, b, [
    { n: 2, x: 147, y: 63, w: 295, h: 26, text },
    { n: 2, x: 214, y: 335, w: 88, h: 26 },
  ]);
};

// ---- プッシュ ----
const pushDialog = ({ file, n, br, text, title, desc }) => {
  const W = 520, H = 400;
  let b = dlg(W, H, 'プッシュ - TortoiseGit');
  b += `\n  ${group(8, 46, 504, 100, 'Ref')}${tx(24, 78, 'ローカル(L):')}${combo(140, 60, 300, br)}${btn(456, 60, 40, '...')}`;
  b += `\n  ${tx(24, 116, 'リモート(R):')}${combo(140, 98, 300, br)}${btn(456, 98, 40, '...')}`;
  b += `\n  ${group(8, 162, 504, 100, '送信先')}${radio(20, 194, 'リモート(M)', { on: 1 })}${combo(140, 177, 300, 'origin')}${btn(456, 177, 40, '...')}`;
  b += `\n  ${radio(20, 232, 'URL(U)')}${field(140, 215, 300, 26)}`;
  b += `\n  ${group(8, 278, 504, 62, 'オプション')}${chk(20, 310, '強制的に上書き(F)')}${chk(200, 310, 'タグを送る(T)', { dis: 1 })}`;
  b += `\n  ${btn(236, 360, 88, 'OK', { def: 1 })}${btn(334, 360, 88, 'キャンセル')}${btn(432, 360, 72, 'ヘルプ')}`;
  const L = { x: 140, y: 60, w: 300, h: 26 }, R = { x: 140, y: 98, w: 300, h: 26 };
  outA(file, W, H, title, desc, b, [{ n, ...L, text }, { n, ...R }]);
};

// ---- コミット ----
const commitDialog = ({ file, branch, msg, path, status, boxes, n, text, title, desc }) => {
  const W = 831, H = 789;
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, branch)}${chk(415, 53, '新しいブランチ')}`;
  b += `\n  ${group(8, 72, 814, 248, 'メッセージ(M):')}`;
  b += `\n  ${field(18, 90, 794, 137)}${tx(26, 112, msg, { size: 14 })}${tx(796, 240, '1/1', { anchor: 'end', size: 12 })}`;
  b += `\n  ${chk(20, 253, '最後のコミットをやり直し(L)')}${chk(20, 279, '著述日時を設定する(D)')}${chk(20, 305, '作者を設定(T)')}`;
  b += `\n  <rect x="212" y="289" width="420" height="24" fill="#f4f4f4" stroke="#ddd"/>${btn(663, 289, 150, 'Signed-off-by を追加 (S)')}`;
  b += `\n  ${group(8, 342, 814, 396, 'Changes made (F5: refresh, double-click on file for diff):')}`;
  b += `\n  ${S.flowText(20, 365, [{ s: 'チェック:', o: { size: 12 } }, { s: 'すべて(A)', o: { bold: 1 } }, { s: '無し(N)', o: { bold: 1 } }, { s: 'バージョン管理外', o: { fill: '#aaa' } }, { s: 'バージョン管理下', o: { bold: 1 } }, { s: '追加', o: { fill: '#aaa' } }, { s: '削除', o: { fill: '#aaa' } }, { s: '変更', o: { bold: 1 } }, { s: 'ファイル', o: { bold: 1 } }, { s: 'サブモジュール', o: { fill: '#aaa' } }].map((p) => ({ ...p, o: { size: 13, fill: TXT, ...p.o } })))}`;
  b += `\n  <rect x="22" y="376" width="790" height="284" fill="#fff" stroke="#999"/>`;
  b += `\n  ${tx(28, 394, 'パス', { size: 14 })}${tx(560, 394, '状態', { size: 14 })}<path d="M24,404 H810" stroke="#e5e5e5"/>`;
  b += `\n  <rect x="24" y="410" width="778" height="20" fill="#d9d9d9"/>${chk(26, 424, '', { on: 1 })}<rect x="43" y="412" width="14" height="16" fill="#fff" stroke="#888"/><path d="M46,418 h8 M46,422 h8" stroke="#c0c" stroke-width="1.5"/>${tx(60, 424, path)}${tx(560, 424, status)}`;
  b += `\n  <path d="M44,650 H606" stroke="#999" stroke-width="3"/>`;
  b += `\n  ${chk(20, 688, 'ステージングを使用（実験的)(O)')}${chk(20, 710, 'バージョン管理外のファイルを表示(U)', { on: 1 })}${chk(20, 730, 'サブモジュールを自動的に選択しない')}`;
  b += `\n  ${tx(812, 676, '選択ファイル数 1、全体ファイル数 1', { size: 12, anchor: 'end' })}`;
  b += `\n  ${chk(20, 758, 'プロジェクト全体を表示(W)', { dis: 1 })}${chk(20, 778, 'メッセージのみ (Y)')}`;
  b += `\n  ${btn(511, 758, 98, 'コミット(O)', { def: 1 })}<rect x="609" y="758" width="20" height="26" fill="#fdfdfd" stroke="#adadad"/><path d="M614,769 l5,5 l5,-5" stroke="#555" fill="none"/>${btn(644, 758, 84, 'キャンセル')}${btn(741, 758, 82, 'ヘルプ')}`;
  const B = { br: { x: 4, y: 38, w: 190, h: 24, bx: 194, by: 38 }, msg: { x: 18, y: 90, w: 794, h: 137 }, chk: { x: 22, y: 410, w: 780, h: 20 }, ok: { x: 511, y: 758, w: 98, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- メモ帳 ----
const notepad = ({ file, name, lines, n, target, save, text, title, desc }) => {
  const W = 560, H = 250;
  let b = dlg(W, H, `${name} - メモ帳`);
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '1 行、1 列', { size: 12 })}`;
  const items = [{ n, x: 14, y: 70 + target * 24, w: W - 28, h: 24, bx: W - 22, by: 82 + target * 24, text }];
  if (save) items.push({ n, x: 6, y: 36, w: 84, h: 24, bx: 6, by: 36 });
  outA(file, W, H, title, desc, b, items);
};

// ================= GitHub =================
const URL = 'https://github.com/airi-practice/git-practice-exercise';
const CRUMB = ['airi-practice', 'git-practice-exercise'];
const gOut = (name, H, title, desc, body, items) => {
  let b = body;
  items.forEach((it) => { b += badge(it); });
  const lines = [];
  items.filter((it) => it.text).forEach((it) => wrapLines(`${it.n}. ${it.text}`, GW - 40).forEach((l, i) => lines.push(i === 0 ? l : '   ' + l)));
  const LH = lines.length * 26 + 22;
  b += `
  <rect x="0.5" y="${H}" width="${GW - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  lines.forEach((l, i) => { b += `
  ${S.note({ x: 14, y: H + 30 + i * 26, n: '', text: l })}`; });
  write(name, svg({ W: GW, H: H + LH, title, desc, body: `  ${b}` }));
};

// PR の作成画面
const prForm = (name, title, desc, o) => {
  const H = 650;
  let b = frame(H, `${URL}/compare/${o.compareUrl}`) + appHeader(CRUMB);
  b += `\n  ${gt(40, 142, 'Open a pull request', { size: 24 })}${gt(40, 168, 'Create a new pull request by comparing changes across two branches.', { size: 13, fill: G.sub })}`;
  const bwBase = bw('base: ' + o.base), cx = 40 + bwBase + 50, bwCmp = bw('compare: ' + o.compare);
  b += `\n  ${bar(40, 186, bwBase, 34, G.head)}${gt(52, 208, 'base: ' + o.base, { bold: true })}${caret(40 + bwBase - 16, 200)}`;
  b += `<path d="M${cx - 16},203 H${cx - 38} M${cx - 32},197 l-6,6 l6,6" stroke="${G.sub}" stroke-width="2" fill="none"/>`;
  b += `${bar(cx, 186, bwCmp, 34, G.head)}${gt(cx + 12, 208, 'compare: ' + o.compare, { bold: true })}${caret(cx + bwCmp - 16, 200)}`;
  b += `${gt(40, 244, '✔ Able to merge.', { size: 13, bold: true, fill: G.open })}${gt(160, 244, 'These branches can be automatically merged.', { size: 13, fill: G.sub })}`;
  b += `\n  ${avatar(58, 288, 18, 'ks')}${bar(88, 266, 532, 40)}${gt(102, 292, o.title)}`;
  b += `\n  ${bar(88, 320, 532, 250)}<path d="M89,356 v-30 a5,5 0 0 1 5,-5 h520 a5,5 0 0 1 5,5 v30 z" fill="${G.head}"/>${line(89, 356, 619, 356)}${gt(104, 344, 'Write', { bold: true })}${gt(160, 344, 'Preview', { fill: G.sub })}`;
  b += `${gt(104, 386, 'H', { bold: true, fill: G.sub })}${gt(134, 386, 'B', { bold: true, fill: G.sub })}${gt(162, 386, 'I', { fill: G.sub })}${gt(190, 386, '“', { bold: true, fill: G.sub })}${gt(214, 386, '<>', { mono: 1, fill: G.sub })}${gt(246, 386, 'link', { size: 13, fill: G.sub })}${gt(290, 386, '• list', { size: 13, fill: G.sub })}${line(89, 398, 619, 398)}`;
  o.body.forEach((l, i) => { b += gt(104, 416 + i * 19, l, { size: 13 }); });
  b += `${line(89, 544, 619, 544)}${gt(104, 562, 'Markdown is supported', { size: 12, fill: G.sub })}${gt(610, 562, 'Paste, drop, or click to add files', { size: 12, fill: G.sub, anchor: 'end' })}`;
  b += `\n  ${gbtn(436, 586, 150, 'Create pull request')}${bar(586, 586, 34, 32, G.green, '#1b7f37')}${caret(597, 600, '#fff')}`;
  b += `\n  ${sidebar(650, 262)}`;
  gOut(name, H, title, desc, b, o.items({ cx, bwBase, bwCmp }));
};
const BODY1 = ['体験①のPR。', 'practice/wishlist-ks.txt を新規作成した。'];
const BODY2 = ['体験②のPR。', 'practice/sample-menu.txt を新規作成して、2行目を書き換えた。'];
const TITLE1 = '体験①: practice/wishlist-ks.txt を追加';
const TITLE2 = '体験②: practice/sample-menu.txt の2行目を書き換え';
const baseCmp = (n, text) => ({ cx, bwBase, bwCmp }) => [
  { n, x: 40, y: 186, w: bwBase, h: 34, text },
  { n, x: cx, y: 186, w: bwCmp, h: 34 },
];
const titleBody = (n, text) => ({ cx, bwBase, bwCmp }) => [
  { n, x: 40, y: 186, w: bwBase, h: 34, text },
  { n, x: cx, y: 186, w: bwCmp, h: 34 },
  { n, x: 88, y: 266, w: 532, h: 40 },
  { n, x: 88, y: 320, w: 532, h: 250 },
];

// PR のページ（会話タブ）
const prPage = (name, o) => {
  const H = 600;
  let b = frame(H, `${URL}/pull/${o.num}`) + appHeader(CRUMB);
  const h = prHead(146, o.title, String(o.num), 'Open', 'main', o.compare, o.commits ?? 1);
  const c = comment(262, 'ks commented now', o.body);
  b += `\n  ${h.svg}${prTabs(236, 'conv')}${c.svg}\n  ${sidebar(650, 262)}`;
  if (o.extra) b += o.extra;
  gOut(name, H, o.t, o.desc, b, o.items);
};

// ---------- 25〜27: 体験①の PR の作成 ----------
prForm('08-26-step-pr-title-body', 'GitHub の PR を作る画面（タイトルと説明）',
  'PR の作成画面で、base が main、compare が自分のブランチ ks/banana になっていることを確かめ、タイトルの欄に「体験①: practice/wishlist-ks.txt を追加」を入れ、説明の欄に「体験①のPR。」から始まる決められた説明を貼る。', {
    base: 'main', compare: 'ks/banana', compareUrl: 'main...ks/banana', title: TITLE1, body: BODY1,
    items: titleBody(3, '上の base が main、compare が ks/banana になっていることを確かめて、タイトルの欄に「体験①: practice/wishlist-ks.txt を追加」を入れ、説明の欄に決められた説明を貼る') });
prForm('08-27-step-pr-create', 'GitHub の PR を作る画面（Create pull request）',
  'PR の作成画面の下にある、緑の「Create pull request」ボタンを押す。', {
    base: 'main', compare: 'ks/banana', compareUrl: 'main...ks/banana', title: TITLE1, body: BODY1,
    items: () => [{ n: 4, x: 436, y: 586, w: 150, h: 32, text: '緑の「Create pull request」(PR を作成)を押す' }] });

prForm('08-27b-step-pr-create-2', 'GitHub の PR を作る画面（体験②の Create pull request）',
  '体験②の PR の作成画面の下にある、緑の「Create pull request」ボタンを押す。', {
    base: 'main', compare: 'ks/banana-2', compareUrl: 'main...ks/banana-2', title: TITLE2, body: BODY2,
    items: () => [{ n: 4, x: 436, y: 586, w: 150, h: 32, text: '緑の「Create pull request」(PR を作成)を押す' }] });

// ---------- 28: URL のコピー ----------
prPage('08-28-step-url-copy', {
  num: 12, title: TITLE1, compare: 'ks/banana', body: BODY1,
  t: 'ブラウザのアドレス欄の PR の URL',
  desc: 'PR を作ったあとのページ。ブラウザのアドレス欄に PR の URL(…/pull/12)が出ている。ここを選んで Ctrl+C でコピーする。',
  extra: `\n  ${t(858, 27, 'Ctrl+C でコピー', { size: 13, bold: true, fill: S.RED_TEXT, anchor: 'end' })}`,
  items: [{ n: 1, x: 86, y: 7, w: GW - 110, h: 30, text: 'ブラウザの上のアドレス欄を選んで、PR の URL(…/pull/12)を Ctrl+C でコピーする' }],
});

// ---------- 29: スマホで開く ----------
{
  const H = 440;
  let b = `<rect x="0.5" y="0.5" width="${GW - 1}" height="${H - 1}" fill="#fff" stroke="#999"/>`;
  b += `\n  ${t(40, 38, 'パソコンで LINE を開く', { size: 15, bold: true, fill: '#222' })}${t(560, 38, 'スマホで LINE のリンクを開く', { size: 15, bold: true, fill: '#222' })}`;
  b += `\n  <rect x="40" y="56" width="420" height="340" rx="8" fill="#7494c0" stroke="#566f96"/>`;
  b += `\n  <path d="M41,100 v-36 a7,7 0 0 1 7,-7 h404 a7,7 0 0 1 7,7 v36 z" fill="#f4f5f7"/>${t(56, 85, 'LINE　自分のメモ', { size: 15, bold: true, fill: '#222' })}`;
  b += `\n  <rect x="88" y="130" width="352" height="64" rx="14" fill="#8de055" stroke="#6fbf3d"/>${t(102, 156, 'https://github.com/airi-practice/', { size: 14, fill: '#1e293b' })}${t(102, 180, 'git-practice-exercise/pull/12', { size: 14, fill: '#1e293b' })}`;
  b += `\n  ${t(440, 214, '既読', { size: 13, fill: '#fff', anchor: 'end' })}`;
  b += `\n  <rect x="52" y="346" width="320" height="36" rx="18" fill="#fff"/>${t(70, 369, 'メッセージを入力', { size: 13, fill: '#777' })}${gbtn(384, 346, 64, '送信', { h: 36, size: 13 })}`;
  b += `\n  <path d="M474,226 H530" stroke="#555" stroke-width="3" fill="none"/><path d="M530,216 l16,10 l-16,10 z" fill="#555"/>`;
  b += `\n  <rect x="560" y="56" width="280" height="360" rx="28" fill="#222" stroke="#111"/><rect x="572" y="82" width="256" height="300" rx="6" fill="#fff"/>`;
  b += `\n  <rect x="572" y="82" width="256" height="34" fill="#dfe3e8"/><rect x="582" y="89" width="236" height="20" rx="10" fill="#fff" stroke="#c4c7cc"/>${t(596, 104, 'github.com/…/pull/12', { size: 13, fill: '#333' })}`;
  b += `\n  ${gt(584, 140, '体験①:', { size: 14, bold: true })}${gt(584, 160, 'practice/wishlist-ks.txt', { size: 14, bold: true })}${gt(584, 180, 'を追加', { size: 14, bold: true })}${gt(630, 180, '#12', { size: 14, fill: G.sub })}`;
  b += `\n  <rect x="584" y="196" width="64" height="26" rx="13" fill="${G.open}"/>${gt(616, 214, 'Open', { size: 13, bold: true, fill: '#fff', anchor: 'middle' })}`;
  b += `\n  ${gt(584, 254, 'ks wants to merge 1 commit', { size: 13, fill: G.sub })}${gt(584, 280, 'into', { size: 13, fill: G.sub })}${M.chip(618, 262, 'main')}${gt(584, 316, 'from', { size: 13, fill: G.sub })}${M.chip(628, 298, 'ks/banana')}`;
  gOut('08-29-step-phone-open', H, 'パソコンの URL を LINE で自分のスマホに送る',
    '左のパソコンの LINE に PR の URL(…/pull/12)を貼って、自分あてに送る。', b, [
      { n: 2, x: 88, y: 130, w: 352, h: 64, text: 'LINE やメールなどで、PR の URL(…/pull/12)を自分のスマホに送る' },
    ]);
  gOut('08-29b-step-phone-open-2', H, 'スマホで URL を開いて PR のページを見る',
    '右のスマホで、送った URL を開くと、パソコンと同じ PR のページが表示される。', b, [
      { n: 3, x: 572, y: 82, w: 256, h: 300, text: 'スマホで、送った URL を開く。PR のタイトルと説明が見えるか確かめる' },
    ]);
}

// ---------- 30〜31: main に戻る ----------
switchDialog({ file: '08-31-step-switch-main-ok', to: 'main',
  text: 'ブランチ(Branch)の欄で main を選んで、「OK」を押す',
  title: 'TortoiseGit のブランチ切り替え画面（main を選ぶ）',
  desc: '「切り替え/チェックアウト」の画面で、ブランチ(Branch)の欄で main を選び、OK を押す。' });

// ---------- 32〜38: 体験② ----------
{
  const W = 600, H = 250;
  let b = explorer(W, H, 'practice', `ドキュメント > ${FOLDER} > practice`);
  b += `\n  ${fileIcon(84, 100)}${tx(103, 180, '.gitkeep', { size: 14, anchor: 'middle' })}<rect x="188" y="92" width="150" height="110" fill="#e5f3ff" stroke="#99c9ef"/>${fileIcon(244, 100)}${tx(263, 180, 'sample-menu.txt', { size: 14, anchor: 'middle' })}${click(270, 140)}`;
  outA('08-33-step-open-sample-menu', W, H, 'エクスプローラーで sample-menu.txt を開く',
    'practice フォルダーの中にある sample-menu.txt(ほかに、はじめから入っている .gitkeep もある)をダブルクリックして、メモ帳で開く。', b, [
      { n: 1, x: 188, y: 92, w: 150, h: 110, text: 'practice フォルダーの中の sample-menu.txt をダブルクリックして開く' }]);
}
notepad({ file: '08-34-step-edit-line2', name: 'sample-menu.txt', lines: ['ランチのメニュー', 'ラーメン', 'うどん'], n: 2, target: 1,
  text: '2行目の「カレーライス」を、自分の好きな食べ物に書き換える(例: ラーメン)',
  title: 'メモ帳で sample-menu.txt の2行目を書き換えた画面',
  desc: 'メモ帳で sample-menu.txt の2行目を「カレーライス」から「ラーメン」に書き換える。' });

prForm('08-40-step-pr-title-body-2', 'GitHub の PR を作る画面（体験②のタイトルと説明）',
  'PR の作成画面で、base が main、compare が自分のブランチ ks/banana-2 になっていることを確かめ、タイトルの欄に「体験②: practice/sample-menu.txt の2行目を書き換え」を入れ、説明の欄に「体験②のPR。」から始まる決められた説明を貼る。', {
    base: 'main', compare: 'ks/banana-2', compareUrl: 'main...ks/banana-2', title: TITLE2, body: BODY2,
    items: titleBody(3, '上の base が main、compare が ks/banana-2 になっていることを確かめて、タイトルの欄に「体験②: practice/sample-menu.txt の2行目を書き換え」を入れ、説明の欄に決められた説明を貼る') });

prPage('08-41-step-files-changed-tab', {
  num: 13, title: TITLE2, compare: 'ks/banana-2', body: BODY2, commits: 2,
  t: 'GitHub の PR のページ（Files changed のタブ）',
  desc: '体験②の PR のページ。タイトルの下に Conversation・Commits・Checks・Files changed のタブが並んでいる。「Files changed」のタブを開く。',
  items: [{ n: 1, x: 342, y: 220, w: 124, h: 22, text: '「Files changed」(変更されたファイル)のタブを開く' }],
});

// ---------- 体験②の手順8(Commits のタブ → 書き換えのコミット)用。08-41 は Files changed のタブを開く画面なので、別名で作る ----------
const commitsTabs = (y) => M.tabsRow(y, [['Conversation', 40, 100, false], ['Commits', 166, 70, true], ['Checks', 262, 60, false], ['Files changed', 348, 110, false]]);
prPage('08-41b-step-commits-tab', {
  num: 13, title: TITLE2, compare: 'ks/banana-2', body: BODY2, commits: 2,
  t: 'GitHub の PR のページ（Commits のタブ）',
  desc: '体験②の PR のページ。タイトルの下に Conversation・Commits・Checks・Files changed のタブが並んでいる。「Commits」のタブを開く。',
  items: [{ n: 1, x: 160, y: 220, w: 76, h: 22, text: '「Commits」(コミット)のタブを開く' }],
});
{
  const H = 440;
  let b = frame(H, `${URL}/pull/13/commits`) + appHeader(CRUMB);
  const h = prHead(146, TITLE2, '13', 'Open', 'main', 'ks/banana-2', 2);
  b += `
  ${h.svg}${commitsTabs(236)}`;
  b += `
  ${gt(40, 286, 'Commits on Dec 5, 2026', { size: 13, fill: G.sub })}`;
  const rows = [['sample-menu.txt を追加', 'a1b2c3d'], ['sample-menu.txt の2行目を書き換え', 'e4f5a6b']];
  b += `
  ${bar(40, 300, 820, 112)}${line(41, 356, 859, 356)}`;
  rows.forEach(([m, sha], i) => {
    const y = 300 + i * 56;
    b += `${gt(56, y + 24, m, { bold: true })}${gt(56, y + 44, 'ks committed now', { size: 13, fill: G.sub })}${t(836, y + 34, sha, { size: 13, mono: 1, fill: G.sub, anchor: 'end' })}`;
  });
  gOut('08-41c-step-commits-list', H, 'GitHub の PR の Commits のタブ（コミットの一覧）',
    '体験②の PR の「Commits」のタブ。コミットが2つ並んでいる。下の「sample-menu.txt の2行目を書き換え」のコミットを押す。', b, [
      { n: 2, x: 41, y: 357, w: 818, h: 54, bx: 853, by: 357, text: '「sample-menu.txt の2行目を書き換え」のコミットを押す' },
    ]);
}
