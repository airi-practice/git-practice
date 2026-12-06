// 02章（ファイルの変更管理）の手順に付ける「どこをクリックするか」の画面の模擬図を書き出す。
// メニュー名・ボタン名は、.claude/.log/TortoiseGit_*.png の実際の日本語表示に合わせている。
// 画面の部品は build-tortoise-screens.js と同じ作り（そちらは変更しないので、必要な部品をここに写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch02.js （docs/images/02-06〜02-19 を書き出す）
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
const btn = (x, y, w, label, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="${o.dis ? '#f4f4f4' : '#fdfdfd'}" stroke="${o.def ? ACC : o.dis ? '#d0d0d0' : '#adadad'}" stroke-width="${o.def ? 2 : 1}"/>` +
  tx(x + w / 2, y + 18, label, { anchor: 'middle', fill: o.dis ? DIS : TXT });
const field = (x, y, w, h = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#8a8a8a"/>`;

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

// ---- 出力（枠なしの項目は、画面の下の説明の行だけ出す） ----
const out = (name, W, H, title, desc, body) => write(name, svg({ W, H, title, desc, body: `  ${body}` }));
const outA = (name, W, H, title, desc, body, items) => {
  const W2 = Math.max(W, 480);
  let b = body;
  items.forEach((it) => {
    if (!it.w) return;
    b += `\n  ${S.hl(it)}<circle cx="${it.bx ?? it.x}" cy="${it.by ?? it.y}" r="11" fill="${S.RED}"/>${t(it.bx ?? it.x, (it.by ?? it.y) + 5, String(it.n), { size: 13, bold: true, fill: '#fff', anchor: 'middle' })}`;
  });
  const notes = items.filter((it) => it.text);
  const LH = notes.length * 26 + 22;
  b += `\n  <rect x="0.5" y="${H}" width="${W2 - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  notes.forEach((it, i) => { b += `\n  ${S.note({ x: 14, y: H + 30 + i * 26, n: it.n, text: it.text })}`; });
  out(name, W2, H + LH, title, desc, b);
};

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
// 画面の中にある、右クリックで出た「何もない所」の印
const click = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${S.RED}" opacity="0.85"/>`;

// 本文は「1手順に図が1枚」。図の赤い枠のそばの番号は、本文の手順の番号と同じにする。
// 1つの手順に枠が複数あるときは、同じ番号を使い、説明の行は最初の枠にだけ付ける。

// ---- 1. 新しいフォルダー・テキスト ドキュメントを作る ----
// part: 'menu'（新規作成 → 種類を選ぶ）か 'name'（名前を入れる）
const newItem = ({ part, kind, n, label, file, path, title, stitle, desc, text }) => {
  const W = 640, H = 360;
  let b = explorer(W, H, title, path);
  const nx = 400, ny = 100;
  if (part === 'menu') {
    const main = menu(250, [
      { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
      { s: '貼り付け(P)', dis: 1 }, '-', { s: '新規作成(W)', sub: 1 },
    ]);
    const mx = 24, my = 90;
    b += `\n  ${click(mx - 8, my + 10)}\n  ${place(main, mx, my)}`;
    const sub = menu(260, ['フォルダー(F)', 'ショートカット(S)', 'テキスト ドキュメント', '圧縮 (zip 形式) フォルダー'].map((s) => ({ s })));
    const sx = mx + 252, sy = my + main.pos['新規作成(W)'];
    b += `\n  ${place(sub, sx, sy)}`;
    const k = kind === 'folder' ? 'フォルダー(F)' : 'テキスト ドキュメント';
    outA(file, W, H, stitle || title, desc, b, [
      { n, x: mx + 4, y: my + main.pos['新規作成(W)'], bx: mx + 232, by: my + main.pos['新規作成(W)'] + RH / 2, w: 242, h: RH, text },
      { n, x: sx + 4, y: sy + sub.pos[k], bx: sx + 242, by: sy + sub.pos[k] + RH / 2, w: 252, h: RH },
    ]);
  } else {
    b += `\n  ${kind === 'folder' ? folderIcon(nx + 20, ny, 1) : fileIcon(nx + 26, ny - 2)}`;
    b += `\n  ${field(nx, ny + 58, 130, 26)}${tx(nx + 8, ny + 76, label, { size: 14 })}<path d="M${nx + 8 + label.length * 7.6},${ny + 62} v18" stroke="#222"/>`;
    outA(file, W, H, stitle || title, desc, b, [
      { n, x: nx - 4, y: ny + 54, w: 138, h: 34, bx: nx + 134, by: ny + 54, text },
    ]);
  }
};
newItem({
  part: 'menu', kind: 'folder', n: 1, file: '02-06-step-new-folder', path: 'ドキュメント', title: 'ドキュメント', stitle: 'エクスプローラーでフォルダーを新規作成するメニュー',
  desc: 'エクスプローラーで、フォルダーの何もない所を右クリックし、「新規作成」から「フォルダー」を選ぶ。',
  text: '何もない所で右クリックして、「新規作成」から「フォルダー」を選ぶ',
});
newItem({
  part: 'name', kind: 'folder', n: 2, label: 'sample-project', file: '02-06-step-folder-name', path: 'ドキュメント', title: 'ドキュメント', stitle: 'エクスプローラーで新しいフォルダーに名前を付ける画面',
  desc: 'できたフォルダーの名前の入力欄に、sample-project と入れる。',
  text: 'フォルダの名前を sample-project にする',
});
newItem({
  part: 'menu', kind: 'file', n: 1, file: '02-08-step-new-textdoc', path: 'ドキュメント > sample-project', title: 'sample-project', stitle: 'エクスプローラーでテキスト ドキュメントを新規作成するメニュー',
  desc: 'エクスプローラーで、sample-project フォルダーの何もない所を右クリックし、「新規作成」から「テキスト ドキュメント」を選ぶ。',
  text: '何もない所で右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ',
});
newItem({
  part: 'name', kind: 'file', n: 2, label: 'memo.txt', file: '02-08-step-file-name', path: 'ドキュメント > sample-project', title: 'sample-project', stitle: 'エクスプローラーで新しいファイルに名前を付ける画面',
  desc: 'できたファイルの名前の入力欄に、memo.txt と入れる。',
  text: 'ファイルの名前を memo.txt にする',
});

// ---- 2. ファイル名拡張子を表示する ----
{
  const W = 640, H = 330;
  let b = explorer(W, H, 'sample-project', 'ドキュメント > sample-project');
  b += `\n  <rect x="14" y="80" width="${W - 28}" height="34" fill="#f7f7f7" stroke="#e0e0e0"/>`;
  b += `\n  ${tx(26, 102, '新規作成', { size: 14 })}${tx(104, 102, '並べ替え', { size: 14 })}${tx(180, 102, '表示', { size: 14 })}<path d="M214,98 l4,4 l4,-4" stroke="#444" fill="none"/>`;
  const l1 = menu(230, [{ s: '大アイコン' }, { s: '中アイコン' }, { s: '一覧' }, { s: '詳細' }, '-', { s: '表示', sub: 1 }]);
  const x1 = 100, y1 = 118;
  b += `\n  ${place(l1, x1, y1)}`;
  const l2 = menu(250, [{ s: 'ナビゲーション ウィンドウ' }, { s: 'プレビュー ウィンドウ' }, '-', { s: '項目チェック ボックス' }, { s: 'ファイル名拡張子' }, { s: '隠しファイル' }]);
  const x2 = x1 + 232, y2 = y1;
  b += `\n  ${place(l2, x2, y2)}`;
  outA('02-07-step-extension', W, H, 'エクスプローラーで、ファイル名拡張子を表示する画面',
    'エクスプローラーの上部にある「表示」を押し、出てきたメニューの「表示」から「ファイル名拡張子」にチェックを入れる。', b, [
      { n: 1, x: 170, y: 82, w: 56, h: 30, bx: 166, by: 80, text: '「表示」→「表示」→「ファイル名拡張子」の順に選んで、チェックを入れる' },
      { n: 1, x: x1 + 4, y: y1 + l1.pos['表示'], bx: x1 + 214, by: y1 + l1.pos['表示'] + RH / 2, w: 222, h: RH },
      { n: 1, x: x2 + 4, y: y2 + l2.pos['ファイル名拡張子'], bx: x2 + 234, by: y2 + l2.pos['ファイル名拡張子'] + RH / 2, w: 242, h: RH },
    ]);
}

// ---- 3. メモ帳 ----
const notepad = (file, lines, n, line, text, desc) => {
  const W = 560, H = 250;
  let b = dlg(W, H, 'memo.txt - メモ帳');
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '1 行、1 列', { size: 12 })}`;
  outA(file, W, H, 'メモ帳で memo.txt に書いて保存する画面', desc, b, [
    { n, x: 14, y: 70 + line * 24, w: W - 28, h: 24, bx: W - 22, by: 82 + line * 24, text },
    { n, x: 6, y: 36, w: 84, h: 24, bx: 48, by: 26 },
  ]);
};
notepad('02-09-step-notepad-first', ['はじめてのメモ'], 3, 0,
  '開いて「はじめてのメモ」と書き、「ファイル」→「保存」で保存する',
  'memo.txt をダブルクリックして開くと、メモ帳が出る。「はじめてのメモ」と書き、「ファイル」の「保存」で保存する。');
notepad('02-15-step-notepad-second', ['はじめてのメモ', '2行目を書き足した'], 1, 1,
  '2行目に書き足して、「ファイル」→「保存」で保存する',
  'memo.txt を開いて、2行目に「2行目を書き足した」と書き足し、「ファイル」の「保存」で保存する。');

// ---- 4. 右クリックメニュー（リポジトリのあるフォルダーの何もない所） ----
const repoMenuItems = [
  { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
  { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
  { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
  { s: 'Git 同期(N)...', ic: '#d9a21b' }, { s: 'Git コミット(C) -> "main"...', ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
  { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
];
const repoMenu = (file, n, key, text, title, desc) => {
  const W = 300, m = menu(W, repoMenuItems);
  outA(file, W, m.H, title, desc, m.body, [
    { n, x: 4, y: m.pos[key], bx: W + 18, by: m.pos[key] + RH / 2, w: W - 8, h: RH, text },
  ]);
};
repoMenu('02-10-step-menu-commit', 4, 'Git コミット(C) -> "main"...', '何もない所で右クリックして、「Git コミット」を選ぶ', 'リポジトリのあるフォルダーを右クリックしたメニュー（コミット）',
  'sample-project フォルダーの何もない所を右クリックしたときのメニュー。「Git コミット(C) -> "main"...」を選ぶと、コミットの画面が開く。');
repoMenu('02-14-step-menu-commit-2', 2, 'Git コミット(C) -> "main"...', '何もない所で右クリックして、「Git コミット」を選ぶ', 'リポジトリのあるフォルダーを右クリックしたメニュー（2回目のコミット）',
  'sample-project フォルダーの何もない所を右クリックしたときのメニュー。「Git コミット(C) -> "main"...」を選ぶと、コミットの画面が開く。');
repoMenu('02-17-step-menu-tortoisegit', 1, 'TortoiseGit', '何もない所で右クリックして、「TortoiseGit」を選ぶ', 'リポジトリのあるフォルダーを右クリックしたメニュー（TortoiseGit）',
  'sample-project フォルダーの何もない所を右クリックしたときのメニュー。「TortoiseGit」を選ぶと、サブメニューが開く。');

// ---- 5. リポジトリ作成の設定画面 ----
{
  const W = 420, H = 190;
  let b = dlg(W, H, 'Create Repository - TortoiseGit');
  b += `\n  ${chk(24, 82, 'Make it Bare')}`;
  b += `\n  ${btn(138, 140, 88, 'OK', { def: 1 })}${btn(236, 140, 88, 'Cancel')}${btn(334, 140, 78, 'Help')}`;
  outA('02-11-step-create-repo-dialog', W, H, 'TortoiseGit のリポジトリ作成の設定画面',
    'TortoiseGit の「ここにリポジトリを作成」で出る設定画面。チェックは入れずに、OK を押す。', b, [
      { n: 2, x: 138, y: 140, w: 88, h: 26, text: '設定を変えずに、「OK」を押す' },
    ]);
}

// ---- 6. コミット画面 ----
// mode: 'first'（新しいファイル。バージョン管理外の欄に出る）か 'edit'（変更したファイル）
const commitDialog = ({ file, mode, msg, rowOn, items, title, desc }) => {
  const W = 831, H = 789;
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, 'main')}${chk(415, 53, '新しいブランチ')}`;
  b += `\n  ${group(8, 72, 814, 248, 'メッセージ(M):')}`;
  b += `\n  ${field(18, 90, 794, 137)}${msg ? tx(26, 112, msg, { size: 14 }) : ''}${tx(796, 240, '1/1', { anchor: 'end', size: 12 })}`;
  b += `\n  ${chk(20, 253, '最後のコミットをやり直し(L)')}${chk(20, 279, '著述日時を設定する(D)')}${chk(20, 305, '作者を設定(T)')}`;
  b += `\n  <rect x="212" y="289" width="420" height="24" fill="#f4f4f4" stroke="#ddd"/>${btn(663, 289, 150, 'Signed-off-by を追加 (S)')}`;
  b += `\n  ${group(8, 342, 814, 396, 'Changes made (F5: refresh, double-click on file for diff):')}`;
  const unv = mode === 'first';
  b += `\n  ${S.flowText(20, 365, [{ s: 'チェック:', o: { size: 12, ...({ size: 12 }) } }, { s: 'すべて(A)', o: { size: 13, ...({ bold: 1 }) } }, { s: '無し(N)', o: { size: 13, ...({ bold: 1 }) } }, { s: 'バージョン管理外', o: { size: 13, ...(unv ? { bold: 1 } : { fill: '#aaa' }) } }, { s: 'バージョン管理下', o: { size: 13, ...(unv ? { fill: '#aaa' } : { bold: 1 }) } }, { s: '追加', o: { size: 13, ...({ fill: '#aaa' }) } }, { s: '削除', o: { size: 13, ...({ fill: '#aaa' }) } }, { s: '変更', o: { size: 13, ...(unv ? { fill: '#aaa' } : { bold: 1 }) } }, { s: 'ファイル', o: { size: 13, ...({ bold: 1 }) } }, { s: 'サブモジュール', o: { size: 13, ...({ fill: '#aaa' }) } }].map((p) => ({ ...p, o: { fill: TXT, ...p.o } })))}`;
  b += `\n  <rect x="22" y="376" width="790" height="284" fill="#fff" stroke="#999"/>`;
  b += `\n  ${tx(28, 394, 'パス', { size: 14 })}${unv ? '' : tx(560, 394, '状態', { size: 14 })}<path d="M24,404 H810" stroke="#e5e5e5"/>`;
  if (unv) b += `\n  ${tx(34, 420, 'バージョン管理下のファイルではありません', { size: 12, fill: BLUE })}<path d="M250,416 H800" stroke="#c9d6f0"/>`;
  const ry = unv ? 424 : 410;
  b += `\n  <rect x="24" y="${ry}" width="778" height="20" fill="#d9d9d9"/>${chk(26, ry + 14, '', { on: rowOn })}<rect x="43" y="${ry + 2}" width="14" height="16" fill="#fff" stroke="#888"/><path d="M46,${ry + 8} h8 M46,${ry + 12} h8" stroke="#c0c" stroke-width="1.5"/>${tx(60, ry + 14, 'memo.txt')}${unv ? '' : tx(560, ry + 14, '変更')}`;
  b += `\n  <path d="M44,650 H606" stroke="#999" stroke-width="3"/>`;
  b += `\n  ${chk(20, 688, 'ステージングを使用（実験的)(O)')}${chk(20, 710, 'バージョン管理外のファイルを表示(U)', { on: 1 })}${chk(20, 730, 'サブモジュールを自動的に選択しない')}`;
  b += `\n  ${tx(812, 676, `選択ファイル数 ${rowOn ? 1 : 0}、全体ファイル数 1`, { size: 12, anchor: 'end' })}`;
  b += `\n  ${chk(20, 758, 'プロジェクト全体を表示(W)', { dis: 1 })}${chk(20, 778, 'メッセージのみ (Y)')}`;
  b += `\n  ${btn(511, 758, 98, 'コミット(O)', { def: 1 })}<rect x="609" y="758" width="20" height="26" fill="#fdfdfd" stroke="#adadad"/><path d="M614,769 l5,5 l5,-5" stroke="#555" fill="none"/>${btn(644, 758, 84, 'キャンセル')}${btn(741, 758, 82, 'ヘルプ')}`;
  const boxes = { msg: { x: 18, y: 90, w: 794, h: 137 }, row: { x: 24, y: ry, w: 778, h: 20, bx: 814, by: ry + 10 }, btn: { x: 511, y: 758, w: 98, h: 26 } };
  outA(file, W, H, title, desc, b, items.map((it, i) => ({ n: it.n, ...boxes[it.box], text: it.text })));
};
const T1 = 'TortoiseGit のコミット画面（1回目のコミット）', T2 = 'TortoiseGit のコミット画面（2回目のコミット）';
commitDialog({ file: '02-12-step-commit-message', mode: 'first', msg: 'memo.txt を作成', rowOn: false, title: T1,
  desc: 'コミットの画面のメッセージ欄に、「memo.txt を作成」と書く。',
  items: [{ n: 1, box: 'msg', text: 'メッセージ欄に、「memo.txt を作成」と書く' }] });
commitDialog({ file: '02-12-step-commit-check', mode: 'first', msg: 'memo.txt を作成', rowOn: false, title: T1,
  desc: '記録するファイルの一覧で、memo.txt にチェックを入れる。新しく作ったファイルは、最初はチェックが外れている。',
  items: [{ n: 2, box: 'row', text: '記録するファイルの一覧で、`memo.txt` にチェックを入れる'.replace(/`/g, '') }] });
commitDialog({ file: '02-12-step-commit-button', mode: 'first', msg: 'memo.txt を作成', rowOn: true, title: T1,
  desc: 'チェックを入れたら、「コミット」ボタンを押す。',
  items: [{ n: 3, box: 'btn', text: '「コミット」ボタンを押す' }] });
commitDialog({ file: '02-13-step-commit-message-edit', mode: 'edit', msg: '2行目を追加', rowOn: true, title: T2,
  desc: 'コミットの画面のメッセージ欄に、「2行目を追加」と書く。',
  items: [{ n: 3, box: 'msg', text: 'メッセージ欄に、「2行目を追加」と書く' }] });
commitDialog({ file: '02-13-step-commit-button-edit', mode: 'edit', msg: '2行目を追加', rowOn: true, title: T2,
  desc: '一覧の memo.txt にチェックが入っているのを確かめて、「コミット」ボタンを押す。',
  items: [{ n: 4, box: 'row', text: 'memo.txt にチェックが入っているか確認して、「コミット」ボタンを押す' }, { n: 4, box: 'btn' }] });

// ---- 7. ログの画面 ----
const logBase = (selRow) => {
  let b = dlg(760, 360, 'ログメッセージ - TortoiseGit', { max: true });
  b += `\n  <rect x="9" y="41" width="742" height="26" fill="#fff" stroke="#8a8a8a"/>${tx(18, 59, '...み条件: 件名, メッセージ, パス, 作者, メール, SHA-1, Ref', { size: 12, fill: '#777' })}`;
  b += `\n  <rect x="9" y="76" width="742" height="86" fill="#fff" stroke="#999"/>`;
  b += `\n  <path d="M78,78 V160 M168,78 V160 M600,78 V160" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 94, 'グラフ')}${tx(85, 94, 'アクション')}${tx(175, 94, 'メッセージ')}${tx(607, 94, '作者')}`;
  if (selRow) b += `\n  <rect x="10" y="102" width="740" height="24" fill="#cce4f7" stroke="#3399ff" stroke-dasharray="2 2"/>`;
  b += `\n  <path d="M23,114 V138" stroke="#000" stroke-width="2"/><circle cx="23" cy="114" r="4" fill="#000"/><circle cx="23" cy="138" r="4" fill="#000"/>`;
  b += `<path d="M104,108 h9 v11 h-9 z M107,114 h5 M109.5,111.5 v5" fill="#fff" stroke="#2a4fc9" stroke-width="1.5"/><path d="M104,132 h9 v11 h-9 z M107,138 h5 M109.5,135.5 v5" fill="#fff" stroke="#2a4fc9" stroke-width="1.5"/>`;
  b += `\n  ${tx(175, 118, '2行目を追加')}${tx(175, 142, 'memo.txt を作成')}${tx(607, 118, 'your-name')}${tx(607, 142, 'your-name')}`;
  b += `\n  <rect x="9" y="172" width="742" height="22" fill="#fff" stroke="#999"/>${tx(12, 188, 'SHA-1:', { mono: 1, size: 12 })}`;
  b += `\n  <rect x="9" y="204" width="742" height="94" fill="#fff" stroke="#999"/><path d="M400,205 V297 M460,205 V297 M510,205 V297 M590,205 V297 M670,205 V297" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 222, 'パス')}${tx(407, 222, '拡張子')}${tx(467, 222, '状態')}${tx(517, 222, '追加した行')}${tx(597, 222, '削除した行')}`;
  b += `\n  ${tx(15, 246, 'memo.txt', { fill: BLUE })}${tx(407, 246, '.txt', { fill: BLUE })}${tx(467, 246, '変更', { fill: BLUE })}${tx(580, 246, '1', { fill: BLUE, anchor: 'end' })}${tx(660, 246, '0', { fill: BLUE, anchor: 'end' })}`;
  b += `\n  ${tx(10, 316, '2 件のリビジョンを表示中', { size: 12 })}${tx(220, 316, '1 件のリビジョンを選択、0 件のファイルを選択しています。', { size: 12 })}`;
  b += `\n  ${btn(665, 326, 86, 'OK')}${btn(9, 326, 110, '更新')}`;
  return b;
};
const LT = 'TortoiseGit のログ画面';
// 結果の図。手順ではなく部分の説明なので、番号ではなく「ア」「イ」を使う
outA('02-18-log-result', 760, 360, 'TortoiseGit のコミットログ画面',
  'TortoiseGit の「ログメッセージ」ダイアログ。上側の一覧に「2行目を追加」と「memo.txt を作成」の2つの記録が新しい順に並ぶ。下側には、選んだ記録で変わったファイル memo.txt が出る。', logBase(0), [
    { n: 'ア', x: 10, y: 102, w: 740, h: 48, text: '上側が記録の一覧。新しい順に並ぶ' },
    { n: 'イ', x: 9, y: 204, w: 742, h: 94, text: '下側は、選んだ記録で変わったファイル' },
  ]);
outA('02-19-step-log-select', 760, 360, LT + '（記録を選ぶ）',
  'ログ画面の上側の一覧で、「2行目を追加」の記録を選ぶ。', logBase(1), [
    { n: 1, x: 10, y: 102, w: 740, h: 24, bx: 744, by: 108, text: '一覧で「2行目を追加」の記録を選ぶ' },
  ]);
outA('02-19-step-log-open-diff', 760, 360, LT + '（差分を開く）',
  '下側のファイルの一覧で、memo.txt をダブルクリックすると、差分の画面が開く。', logBase(1), [
    { n: 2, x: 10, y: 232, w: 740, h: 22, bx: 744, by: 238, text: '一覧の memo.txt をダブルクリックする' },
  ]);
