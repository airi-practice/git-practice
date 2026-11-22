// 04章（ブランチによる作業の分割）の「手を動かす」で、1手順ごとに付ける画面の模擬図を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。画面の部品は build-tortoise-ch03-steps.js と同じ作り（写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch04-steps.js （docs/images/04-07〜04-20 を書き出す）
const S = require('../shot-lib');
const { t, svg, write } = S;

const BG = '#f0f0f0', TXT = '#1a1a1a', DIS = '#8a8a8a', BLUE = '#0b57d0', ACC = '#0067c0';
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
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="#fdfdfd" stroke="${o.def ? ACC : '#adadad'}" stroke-width="${o.def ? 2 : 1}"/>` +
  tx(x + w / 2, y + 18, label, { anchor: 'middle' });
const field = (x, y, w, h = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#8a8a8a"/>`;

const out = (name, W, H, title, desc, body) => write(name, svg({ W, H, title, desc, body: `  ${body}` }));
// items: { n, x, y, w, h, text }。w がある項目は赤い枠と番号の丸を付け、text がある項目だけ説明の行を出す
const outA = (name, W, H, title, desc, body, items) => {
  const W2 = Math.max(W, 480);
  let b = body;
  items.forEach((it) => {
    if (!it.w) return;
    b += `\n  ${S.hl(it)}<circle cx="${it.bx ?? it.x}" cy="${it.by ?? it.y}" r="11" fill="${S.RED}"/>${t(it.bx ?? it.x, (it.by ?? it.y) + 5, String(it.n), { size: 13, bold: true, fill: '#fff', anchor: 'middle' })}`;
  });
  const notes = items.filter((it) => it.text);
  // 説明の行は、画面の幅からはみ出さないように折り返す（1文字およそ15.5px）
  const LIM = W2 - 40;
  const cw = (ch) => (ch.charCodeAt(0) < 256 ? 8.6 : 15.2);
  const wrap = (str) => {
    const out = [];
    let rest = str;
    for (;;) {
      let w = 0, i = 0;
      while (i < rest.length && w + cw(rest[i]) <= LIM) { w += cw(rest[i]); i++; }
      if (i >= rest.length) { out.push(rest); return out; }
      const win = rest.slice(0, i);
      const cut = Math.max(win.lastIndexOf('、'), win.lastIndexOf('。'), win.lastIndexOf('」'), win.lastIndexOf('て'));
      const at = cut > i / 2 ? cut + 1 : i;
      out.push(rest.slice(0, at));
      rest = rest.slice(at);
    }
  };
  const lines = [];
  notes.forEach((it) => wrap(`${it.n}. ${it.text}`).forEach((l, i) => lines.push({ n: '', text: i === 0 ? l : '   ' + l })));
  const LH = lines.length * 24 + 16;
  b += `
  <rect x="0.5" y="${H}" width="${W2 - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  lines.forEach((it, i) => { b += `
  ${S.note({ x: 14, y: H + 26 + i * 24, n: '', text: it.text })}`; });
  out(name, W2, H + LH, title, desc, b);
};

// ---- 右クリックメニュー（相対座標。原点は左上） ----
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

// ---- エクスプローラーの窓 ----
const folderIcon = (x, y, s = 1) =>
  `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,6 h14 l4,5 h26 v30 h-44z" fill="#f2c14e"/><rect x="0" y="16" width="44" height="25" fill="#ffd966"/></g>`;
const fileIcon = (x, y) =>
  `<g transform="translate(${x},${y})"><path d="M0,0 h26 l12,12 v38 h-38z" fill="#fff" stroke="#8a8a8a"/><path d="M26,0 v12 h12" fill="#e6e6e6" stroke="#8a8a8a"/><path d="M7,24 h24 M7,31 h24 M7,38 h24" stroke="#9ab" stroke-width="2"/></g>`;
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
const PATH = 'ドキュメント > sample-project';
const memoFile = (fx, fy) =>
  `<rect x="${fx - 12}" y="${fy - 8}" width="90" height="100" fill="#e5f3ff" stroke="#99c9ef"/>${fileIcon(fx + 7, fy)}${tx(fx + 33, fy + 76, 'memo.txt', { size: 14, anchor: 'middle' })}`;

const radio = (x, y, label, o = {}) =>
  `<circle cx="${x + 7}" cy="${y - 5}" r="7" fill="#fff" stroke="${o.on ? ACC : '#444'}"/>` +
  (o.on ? `<circle cx="${x + 7}" cy="${y - 5}" r="4.5" fill="${ACC}"/>` : '') + tx(x + 22, y, label);

// ---- 右クリックメニュー（フォルダーの何もない所）。branch は、いま切り替えているブランチ名 ----
// target: 'branch' | 'commit' | 'switch' | 'log'。TortoiseGit の中のどの項目を囲むか
const folderMenu = ({ file, branch, target, n, text, title, desc }) => {
  const W = 580;
  const commitLabel = `Git コミット(C) -> "${branch}"...`;
  const main = menu(300, [
    { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
    { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
    { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
    { s: 'Git 同期(N)...', ic: '#d9a21b' }, { s: commitLabel, ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
  ]);
  const sub = menu(260, [{ s: 'Show log' }, { s: 'Check for modifications...' }, { s: 'Create Branch...' }, { s: 'Switch/Checkout...' }]);
  const sx = 302, sy = main.pos['TortoiseGit'];
  const body = `${place(main, 0, 0)}\n  ${place(sub, sx, sy)}`;
  const items = [];
  if (target === 'commit') {
    const cy = main.pos[commitLabel];
    items.push({ n, x: 4, y: cy, bx: 282, by: cy + RH / 2, w: 292, h: RH, text });
  } else {
    const label = { branch: 'Create Branch...', switch: 'Switch/Checkout...', log: 'Show log' }[target];
    items.push({ n, x: 4, y: sy, bx: 282, by: sy + RH / 2, w: 292, h: RH, text });
    items.push({ n, x: sx + 4, y: sy + sub.pos[label], bx: sx + 242, by: sy + sub.pos[label] + RH / 2, w: 252, h: RH });
  }
  outA(file, W, main.H, title, desc, body, items);
};

folderMenu({ file: '04-07-step-branch-menu', branch: 'main', target: 'branch', n: 1,
  text: 'sample-project フォルダの何もない場所を右クリックして、「TortoiseGit」の中の「Create Branch...」(ブランチを作成)を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（Create Branch...）',
  desc: 'sample-project フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Create Branch...」(ブランチを作成)を選ぶ。' });
folderMenu({ file: '04-11-step-commit-menu', branch: 'add-line', target: 'commit', n: 3,
  text: 'sample-project フォルダの何もない場所を右クリックして、「Git コミット」(英語の表示では Git Commit...)を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（Git コミット）',
  desc: 'sample-project フォルダーの何もない所を右クリックし、メニューの「Git コミット」(記録する)を選ぶ。メニューには、いま切り替えているブランチ add-line の名前が付いている。' });
folderMenu({ file: '04-13-step-log-menu', branch: 'add-line', target: 'log', n: 1,
  text: 'sample-project フォルダの何もない場所を右クリックして、「TortoiseGit」の中の「Show log」(ログを表示)を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（Show log）',
  desc: 'sample-project フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Show log」(ログを表示)を選ぶ。' });
folderMenu({ file: '04-15-step-switch-menu-to-main', branch: 'add-line', target: 'switch', n: 1,
  text: 'sample-project フォルダの何もない場所を右クリックして、「TortoiseGit」の中の「Switch/Checkout...」(ブランチを切り替え)を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（Switch/Checkout...）',
  desc: 'sample-project フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Switch/Checkout...」(ブランチを切り替え)を選ぶ。メニューには add-line の名前が付いている。' });
folderMenu({ file: '04-18-step-switch-menu-to-addline', branch: 'main', target: 'switch', n: 1,
  text: 'sample-project フォルダの何もない場所を右クリックして、「TortoiseGit」の中の「Switch/Checkout...」(ブランチを切り替え)を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（Switch/Checkout...）',
  desc: 'sample-project フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Switch/Checkout...」(ブランチを切り替え)を選ぶ。メニューには main の名前が付いている。' });

// ---- ブランチを作成の画面 ----
const branchDialog = ({ file, n, boxes, text, title, desc }) => {
  const W = 510, H = 420;
  let b = dlg(W, H, 'ブランチを作成 - TortoiseGit');
  b += `\n  ${group(8, 46, 494, 66, '名前(N)')}${tx(30, 77, 'ブランチ')}${field(143, 58, 300, 26)}${tx(151, 76, 'add-line', { size: 14 })}<path d="M213,63 v14" stroke="#000"/>`;
  b += `\n  ${group(8, 126, 494, 148, '基点')}${radio(20, 160, 'HEAD (main)', { on: 1 })}`;
  b += `\n  ${radio(20, 190, 'ブランチ(B)')}${combo(143, 174, 300, 'main')}${btn(460, 174, 30, '...')}`;
  b += `\n  ${radio(20, 220, 'タグ(T)')}${combo(143, 205, 300, '')}`;
  b += `\n  ${radio(20, 250, 'コミット(C)')}${combo(143, 235, 300, '')}${btn(460, 235, 30, '...')}`;
  b += `\n  ${group(8, 290, 494, 50, 'オプション')}${chk(20, 322, '追跡(K)', { dis: 1 })}${chk(155, 322, '強制(F)')}${chk(275, 322, '新しいブランチに切り替える(S)', { on: 1 })}`;
  b += `\n  ${group(8, 346, 494, 66, '説明')}<rect x="18" y="354" width="456" height="44" fill="#fff" stroke="#8a8a8a"/><rect x="474" y="354" width="18" height="44" fill="#f0f0f0" stroke="#ddd"/>`;
  b += `\n  ${btn(212, 378, 88, 'OK', { def: 1 })}${btn(314, 378, 88, 'キャンセル')}${btn(416, 378, 82, 'ヘルプ')}`;
  const B = { name: { x: 143, y: 58, w: 300, h: 26 }, chk: { x: 273, y: 306, w: 224, h: 22 }, ok: { x: 212, y: 378, w: 88, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};
branchDialog({ file: '04-08-step-branch-name', n: 2, boxes: ['name'],
  text: '名前の欄(Branch)に add-line と入力する',
  title: 'TortoiseGit のブランチを作成する画面（名前の入力）',
  desc: '「ブランチを作成」の画面で、名前の欄(Branch)に add-line と入力する。' });
branchDialog({ file: '04-09-step-branch-switch-ok', n: 3, boxes: ['chk', 'ok'],
  text: '「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、「OK」を押す',
  title: 'TortoiseGit のブランチを作成する画面（切り替えのチェックと OK）',
  desc: '「ブランチを作成」の画面で、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れ、OK を押す。' });

// ---- メモ帳 ----
const notepad = ({ file, lines, n, target, span = 1, save, text, title, desc }) => {
  const W = 560, H = 250;
  let b = dlg(W, H, 'memo.txt - メモ帳');
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '1 行、1 列', { size: 12 })}`;
  const items = [{ n, x: 14, y: 70 + target * 24, w: W - 28, h: 24 * span, bx: W - 22, by: 82 + target * 24, text }];
  if (save) items.push({ n, x: 6, y: 36, w: 84, h: 24, bx: 88, by: 38 });
  outA(file, W, H, title, desc, b, items);
};
const BASE = ['はじめてのメモ', '2行目を書き足した'];
const ADDED = 'ブランチで追加した行';
notepad({ file: '04-10-step-memo-add-line', lines: [...BASE, ADDED], n: 2, target: 2, save: true,
  text: '末尾に新しい1行を付け足して、保存する。たとえば「ブランチで追加した行」と書く',
  title: 'メモ帳で memo.txt の末尾に1行付け足した画面',
  desc: 'メモ帳で memo.txt の末尾に新しい1行「ブランチで追加した行」を付け足し、「ファイル」の「保存」で保存する。' });
notepad({ file: '04-17-step-memo-no-added-line', lines: BASE, n: 3, target: 0, span: 2,
  text: 'memo.txt を開いて、付け足した1行がなくなっていることを確認する',
  title: 'main に切り替えたあとの memo.txt',
  desc: 'main に切り替えたあとに memo.txt を開くと、「はじめてのメモ」と「2行目を書き足した」の2行だけで、付け足した1行がなくなっている。' });
notepad({ file: '04-20-step-memo-has-added-line', lines: [...BASE, ADDED], n: 3, target: 2,
  text: 'memo.txt を開いて、付け足した1行が戻っていることを確認する',
  title: 'add-line に切り替えたあとの memo.txt',
  desc: 'add-line に切り替えたあとに memo.txt を開くと、付け足した1行「ブランチで追加した行」が戻っている。' });

// ---- コミット画面 ----
{
  const W = 831, H = 789, msg = 'memo.txtに1行追加';
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, 'add-line')}${chk(415, 53, '新しいブランチ')}`;
  b += `\n  ${group(8, 72, 814, 248, 'メッセージ(M):')}`;
  b += `\n  ${field(18, 90, 794, 137)}${tx(26, 112, msg, { size: 14 })}${tx(796, 240, '1/1', { anchor: 'end', size: 12 })}`;
  b += `\n  ${chk(20, 253, '最後のコミットをやり直し(L)')}${chk(20, 279, '著述日時を設定する(D)')}${chk(20, 305, '作者を設定(T)')}`;
  b += `\n  <rect x="212" y="289" width="420" height="24" fill="#f4f4f4" stroke="#ddd"/>${btn(663, 289, 150, 'Signed-off-by を追加 (S)')}`;
  b += `\n  ${group(8, 342, 814, 396, 'Changes made (F5: refresh, double-click on file for diff):')}`;
  b += `\n  ${tx(20, 365, 'チェック:', { size: 12 })}${tx(75, 365, 'すべて(A)', { bold: 1 })}${tx(134, 365, '無し(N)', { bold: 1 })}${tx(184, 365, 'バージョン管理外', { fill: '#aaa' })}${tx(290, 365, 'バージョン管理下', { bold: 1 })}${tx(396, 365, '追加', { fill: '#aaa' })}${tx(433, 365, '削除', { fill: '#aaa' })}${tx(470, 365, '変更', { bold: 1 })}${tx(507, 365, 'ファイル', { bold: 1 })}${tx(556, 365, 'サブモジュール', { fill: '#aaa' })}`;
  b += `\n  <rect x="22" y="376" width="790" height="284" fill="#fff" stroke="#999"/>`;
  b += `\n  ${tx(28, 394, 'パス', { size: 14 })}${tx(560, 394, '状態', { size: 14 })}<path d="M24,404 H810" stroke="#e5e5e5"/>`;
  b += `\n  <rect x="24" y="410" width="778" height="20" fill="#d9d9d9"/>${chk(26, 424, '', { on: 1 })}<rect x="43" y="412" width="14" height="16" fill="#fff" stroke="#888"/><path d="M46,418 h8 M46,422 h8" stroke="#c0c" stroke-width="1.5"/>${tx(60, 424, 'memo.txt')}${tx(560, 424, '変更')}`;
  b += `\n  <path d="M44,650 H606" stroke="#999" stroke-width="3"/>`;
  b += `\n  ${chk(20, 688, 'ステージングを使用（実験的)(O)')}${chk(20, 710, 'バージョン管理外のファイルを表示(U)', { on: 1 })}${chk(20, 730, 'サブモジュールを自動的に選択しない')}`;
  b += `\n  ${tx(812, 676, '選択ファイル数 1、全体ファイル数 1', { size: 12, anchor: 'end' })}`;
  b += `\n  ${chk(20, 758, 'プロジェクト全体を表示(W)', { dis: 1 })}${chk(20, 778, 'メッセージのみ (Y)')}`;
  b += `\n  ${btn(511, 758, 98, 'コミット(O)', { def: 1 })}<rect x="609" y="758" width="20" height="26" fill="#fdfdfd" stroke="#adadad"/><path d="M614,769 l5,5 l5,-5" stroke="#555" fill="none"/>${btn(644, 758, 84, 'キャンセル')}${btn(741, 758, 82, 'ヘルプ')}`;
  outA('04-12-step-commit-dialog', W, H, 'TortoiseGit のコミット画面（add-line での記録）',
    'コミットの画面のメッセージ欄に「memo.txtに1行追加」と書き、一覧の memo.txt にチェックが入っているのを確かめて、「コミット」ボタンを押す。コミット先は add-line になっている。', b, [
      { n: 4, x: 18, y: 90, w: 794, h: 137, text: 'メッセージ欄に「memo.txtに1行追加」と入力して、「コミット」を押す' },
      { n: 4, x: 511, y: 758, w: 98, h: 26 },
    ]);
}

// ---- ログの画面 ----
{
  const rows = [['memo.txtに1行追加', 'add-line'], ['2行目を追加', 'main'], ['memo.txt を作成', null]];
  const n = rows.length, W = 760, listH = 26 + n * 24 + 4, dy = listH - 86, H = 400 + dy;
  let b = dlg(W, H, 'ログメッセージ - TortoiseGit', { max: true });
  b += `\n  ${tx(8, 57, 'add-line', { fill: '#c00' })}<path d="M8,60 h55" stroke="#c00"/>`;
  b += `\n  ${field(170, 41, 400)}${tx(180, 59, '...み条件: 件名, メッセージ, パス, 作者, メール, SHA-1, Ref', { size: 12, fill: '#777' })}${combo(580, 41, 170, '作者メールアドレス')}`;
  b += `\n  <rect x="9" y="76" width="742" height="${listH}" fill="#fff" stroke="#999"/>`;
  b += `\n  <path d="M78,78 V${74 + listH} M168,78 V${74 + listH} M600,78 V${74 + listH}" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 94, 'グラフ')}${tx(85, 94, 'アクション')}${tx(175, 94, 'メッセージ')}${tx(607, 94, '作者')}`;
  b += `\n  <rect x="10" y="102" width="740" height="24" fill="#cce4f7" stroke="#3399ff" stroke-dasharray="2 2"/>`;
  b += `\n  <path d="M23,114 V${114 + (n - 1) * 24}" stroke="#000" stroke-width="2"/>`;
  rows.forEach(([msg, lab], i) => {
    const cy = 114 + i * 24;
    b += `<circle cx="23" cy="${cy}" r="4" fill="#000"/><path d="M104,${cy - 6} h9 v11 h-9 z M107,${cy} h5 M109.5,${cy - 2.5} v5" fill="#fff" stroke="#2a4fc9" stroke-width="1.5"/>`;
    if (lab) {
      const w = lab.length * 7.5 + 12;
      b += `<rect x="171" y="${cy - 10}" width="${w}" height="18" rx="2" fill="#c00"/>${tx(177, cy + 4, lab, { fill: '#fff', bold: 1, size: 12 })}${tx(171 + w + 8, cy + 4, msg)}`;
    } else b += tx(175, cy + 4, msg);
    b += tx(607, cy + 4, 'your-name');
  });
  b += `\n  <rect x="9" y="${172 + dy}" width="742" height="22" fill="#fff" stroke="#999"/>${tx(12, 188 + dy, 'SHA-1:', { mono: 1, size: 12 })}`;
  b += `\n  <rect x="9" y="${204 + dy}" width="742" height="94" fill="#fff" stroke="#999"/><path d="M400,${205 + dy} V${297 + dy} M460,${205 + dy} V${297 + dy} M510,${205 + dy} V${297 + dy} M590,${205 + dy} V${297 + dy} M670,${205 + dy} V${297 + dy}" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 222 + dy, 'パス')}${tx(407, 222 + dy, '拡張子')}${tx(467, 222 + dy, '状態')}${tx(517, 222 + dy, '追加した行')}${tx(597, 222 + dy, '削除した行')}`;
  b += `\n  ${tx(15, 246 + dy, 'memo.txt', { fill: BLUE })}${tx(407, 246 + dy, '.txt', { fill: BLUE })}${tx(467, 246 + dy, '変更', { fill: BLUE })}${tx(580, 246 + dy, '1', { fill: BLUE, anchor: 'end' })}${tx(660, 246 + dy, '0', { fill: BLUE, anchor: 'end' })}`;
  b += `\n  ${tx(10, 316 + dy, `${n} 件のリビジョンを表示中`, { size: 12 })}${tx(220, 316 + dy, '1 件のリビジョンを選択、0 件のファイルを選択しています。', { size: 12 })}`;
  b += `\n  ${chk(10, 342 + dy, 'すべてのブランチ(A)')}${btn(9, 360 + dy, 110, '更新')}${btn(665, 360 + dy, 86, 'OK')}`;
  outA('04-14-step-log-check', W, H, 'TortoiseGit のログ画面（add-line と main のラベル）',
    'TortoiseGit の「ログメッセージ」ダイアログ。一番上の記録に add-line の札が付き、その1つ前の記録に main の札が付いている。add-line のほうが、記録が1つ多い。', b, [
      { n: 2, x: 10, y: 102, w: 740, h: 24, bx: 744, by: 108, text: '一番上の記録に add-line、その1つ前の記録に main の札が付いている。add-line のほうが、記録が1つ多い' },
      { n: 2, x: 10, y: 126, w: 740, h: 24, bx: 744, by: 132 },
    ]);
}

// ---- 切り替えの画面 ----
const switchDialog = ({ file, to, text, title, desc }) => {
  const W = 507, H = 369;
  let b = dlg(W, H, '切り替え/チェックアウト - TortoiseGit');
  b += `\n  ${group(8, 46, 490, 112, '切り替え先')}${radio(20, 83, 'ブランチ(B)', { on: 1 })}${combo(147, 63, 295, to)}${btn(459, 64, 30, '...')}`;
  b += `\n  ${radio(20, 111, 'タグ(T)')}${combo(147, 94, 295, '', { dis: 1 })}${radio(20, 141, 'コミット(C)')}${combo(147, 124, 295, '', { dis: 1 })}${btn(459, 124, 30, '...')}`;
  b += `\n  ${group(8, 176, 490, 142, 'オプション')}${chk(20, 211, '新しいブランチを作成(N)')}${field(190, 193, 255, 24)}${tx(198, 210, `Branch_${to}`, { fill: DIS, size: 12 })}`;
  b += `\n  ${chk(20, 241, '作業ツリーの変更を上書きする (force)')}${chk(342, 241, 'マージ(M)')}`;
  b += `\n  ${chk(20, 272, '追跡(R)', { dis: 1 })}${chk(20, 302, '既存のブランチがあれば上書きする(O)', { dis: 1 })}`;
  b += `\n  ${btn(214, 335, 88, 'OK', { def: 1 })}${btn(314, 335, 88, 'キャンセル')}${btn(414, 335, 82, 'ヘルプ')}`;
  outA(file, W, H, title, desc, b, [
    { n: 2, x: 147, y: 63, w: 295, h: 26, text },
    { n: 2, x: 214, y: 335, w: 88, h: 26 },
  ]);
};
switchDialog({ file: '04-16-step-switch-main-dialog', to: 'main',
  text: 'ブランチ(Branch)の欄で main を選んで、「OK」を押す',
  title: 'TortoiseGit のブランチ切り替え画面（main を選ぶ）',
  desc: '「切り替え/チェックアウト」の画面で、ブランチ(Branch)の欄で main を選び、OK を押す。' });
switchDialog({ file: '04-19-step-switch-addline-dialog', to: 'add-line',
  text: 'ブランチ(Branch)の欄で add-line を選んで、「OK」を押す',
  title: 'TortoiseGit のブランチ切り替え画面（add-line を選ぶ）',
  desc: '「切り替え/チェックアウト」の画面で、ブランチ(Branch)の欄で add-line を選び、OK を押す。' });
