// 05章（マージによる変更の統合）の手順に、1手順ごとに付ける画面の模擬図を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。画面の部品は build-tortoise-ch04-steps.js と同じ作り（写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch05-steps.js （docs/images/05-07〜 を書き出す。対応表は実行時に出力される）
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

// 図の番号（05-07〜）は、本文に出てくる順に自動で振る。対応表は最後に出力する
let seq = 7;
const made = [];
const reg = (key) => {
  const file = `05-${String(seq++).padStart(2, '0')}-step-${key}`;
  made.push(file);
  return file;
};

// ---- 右クリックメニュー（フォルダーの何もない所／memo.txt） ----
const COMMIT_NOTE = '「Git コミット」(英語の表示では Git Commit...)';
const folderMenu = ({ key, branch, target, n, text, title, desc }) => {
  const W = 580;
  const commitLabel = `Git コミット(C) -> "${branch}"...`;
  const main = menu(300, [
    { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
    { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
    { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
    { s: 'Git 同期(N)...', ic: '#d9a21b' }, { s: commitLabel, ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
  ]);
  const sub = menu(260, [{ s: 'Show log' }, { s: 'Check for modifications...' }, { s: 'Create Branch...' }, { s: 'Switch/Checkout...' }, { s: 'Merge...' }]);
  const sx = 302, sy = main.pos['TortoiseGit'];
  const body = `${place(main, 0, 0)}\n  ${place(sub, sx, sy)}`;
  const items = [];
  if (target === 'commit') {
    const cy = main.pos[commitLabel];
    items.push({ n, x: 4, y: cy, bx: 282, by: cy + RH / 2, w: 292, h: RH, text });
  } else {
    const label = { branch: 'Create Branch...', switch: 'Switch/Checkout...', log: 'Show log', merge: 'Merge...' }[target];
    items.push({ n, x: 4, y: sy, bx: 282, by: sy + RH / 2, w: 292, h: RH, text });
    items.push({ n, x: sx + 4, y: sy + sub.pos[label], bx: sx + 242, by: sy + sub.pos[label] + RH / 2, w: 252, h: RH });
  }
  outA(reg(key), W, main.H, title, desc, body, items);
};
const fileMenu = ({ key, target, n, text, title, desc }) => {
  const W = 580;
  const main = menu(300, [
    { s: '開く(O)' }, { s: '印刷(P)' }, '-',
    { s: 'Git コミット(C) -> "main"...', ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '切り取り(T)' }, { s: 'コピー(C)' }, '-', { s: '削除(D)' }, { s: '名前の変更(M)' }, '-', { s: 'プロパティ(R)' },
  ]);
  const sub = menu(260, [{ s: 'Show log' }, { s: 'Edit conflicts' }, { s: 'Resolve...' }, { s: 'Diff' }]);
  const sx = 302, sy = main.pos['TortoiseGit'];
  const label = { conflict: 'Edit conflicts', resolve: 'Resolve...' }[target];
  const items = [
    { n, x: 4, y: sy, bx: 282, by: sy + RH / 2, w: 292, h: RH, text },
    { n, x: sx + 4, y: sy + sub.pos[label], bx: sx + 242, by: sy + sub.pos[label] + RH / 2, w: 252, h: RH },
  ];
  outA(reg(key), W, main.H, title, desc, `${place(main, 0, 0)}\n  ${place(sub, sx, sy)}`, items);
};
const FOLDER = 'sample-project フォルダの何もない場所を右クリックして';
const MENU_DESC = 'sample-project フォルダーの何もない所を右クリックし、メニューの';
const fMenuText = (target) => ({
  branch: `${FOLDER}、「TortoiseGit」の中の「Create Branch...」(ブランチを作成)を選ぶ`,
  switch: `${FOLDER}、「TortoiseGit」の中の「Switch/Checkout...」(ブランチを切り替え)を選ぶ`,
  log: `${FOLDER}、「TortoiseGit」の中の「Show log」(ログを表示)を選ぶ`,
  merge: `${FOLDER}、「TortoiseGit」の中の「Merge...」(マージ)を選ぶ`,
  commit: `${FOLDER}、${COMMIT_NOTE}を選ぶ`,
}[target]);
const fMenuDesc = (target, branch) => ({
  branch: `${MENU_DESC}「TortoiseGit」の中にある「Create Branch...」(ブランチを作成)を選ぶ。`,
  switch: `${MENU_DESC}「TortoiseGit」の中にある「Switch/Checkout...」(ブランチを切り替え)を選ぶ。メニューには ${branch} の名前が付いている。`,
  log: `${MENU_DESC}「TortoiseGit」の中にある「Show log」(ログを表示)を選ぶ。`,
  merge: `${MENU_DESC}「TortoiseGit」の中にある「Merge...」(マージ)を選ぶ。`,
  commit: `${MENU_DESC}「Git コミット」(記録する)を選ぶ。メニューには、いま切り替えているブランチ ${branch} の名前が付いている。`,
}[target]);
const TTL = { branch: 'Create Branch...', switch: 'Switch/Checkout...', log: 'Show log', merge: 'Merge...', commit: 'Git コミット' };
const fm = (key, branch, target, n) => folderMenu({ key, branch, target, n,
  text: fMenuText(target), title: `フォルダーを右クリックしたメニュー（${TTL[target]}）`, desc: fMenuDesc(target, branch) });

// ---- ブランチを作成の画面 ----
const branchDialog = ({ key, name, n, boxes, text, title, desc }) => {
  const W = 510, H = 420;
  let b = dlg(W, H, 'ブランチを作成 - TortoiseGit');
  b += `\n  ${group(8, 46, 494, 66, '名前(N)')}${tx(30, 77, 'ブランチ')}${field(143, 58, 300, 26)}${tx(151, 76, name, { size: 14 })}`;
  b += `\n  ${group(8, 126, 494, 148, '基点')}${radio(20, 160, 'HEAD (main)', { on: 1 })}`;
  b += `\n  ${radio(20, 190, 'ブランチ(B)')}${combo(143, 174, 300, 'main')}${btn(460, 174, 30, '...')}`;
  b += `\n  ${radio(20, 220, 'タグ(T)')}${combo(143, 205, 300, '')}`;
  b += `\n  ${radio(20, 250, 'コミット(C)')}${combo(143, 235, 300, '')}${btn(460, 235, 30, '...')}`;
  b += `\n  ${group(8, 290, 494, 50, 'オプション')}${chk(20, 322, '追跡(K)', { dis: 1 })}${chk(155, 322, '強制(F)')}${chk(275, 322, '新しいブランチに切り替える(S)', { on: 1 })}`;
  b += `\n  ${group(8, 346, 494, 66, '説明')}<rect x="18" y="354" width="456" height="44" fill="#fff" stroke="#8a8a8a"/><rect x="474" y="354" width="18" height="44" fill="#f0f0f0" stroke="#ddd"/>`;
  b += `\n  ${btn(212, 378, 88, 'OK', { def: 1 })}${btn(314, 378, 88, 'キャンセル')}${btn(416, 378, 82, 'ヘルプ')}`;
  const B = { name: { x: 143, y: 58, w: 300, h: 26 }, chk: { x: 273, y: 306, w: 224, h: 22 }, ok: { x: 212, y: 378, w: 88, h: 26 } };
  outA(reg(key), W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};
const branchSteps = (name, k, nName) => {
  branchDialog({ key: `${k}-name`, name, n: nName, boxes: ['name'],
    text: `名前の欄(Branch)に ${name} と入力する`,
    title: `TortoiseGit のブランチを作成する画面（${name} と入力）`,
    desc: `「ブランチを作成」の画面で、名前の欄(Branch)に ${name} と入力する。` });
  branchDialog({ key: `${k}-ok`, name, n: nName + 1, boxes: ['chk', 'ok'],
    text: '「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、「OK」を押す',
    title: 'TortoiseGit のブランチを作成する画面（切り替えのチェックと OK）',
    desc: '「ブランチを作成」の画面で、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れ、OK を押す。' });
};

// ---- メモ帳 ----
const notepad = ({ key, lines, n, target, span = 1, save, text, title, desc }) => {
  const W = 560, H = 250;
  let b = dlg(W, H, 'memo.txt - メモ帳');
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '1 行、1 列', { size: 12 })}`;
  const items = [{ n, x: 14, y: 70 + target * 24, w: W - 28, h: 24 * span, bx: W - 22, by: 82 + target * 24, text }];
  if (save) items.push({ n, x: 6, y: 36, w: 84, h: 24, bx: 88, by: 38 });
  outA(reg(key), W, H, title, desc, b, items);
};

// ---- コミット画面 ----
const commitDialog = ({ key, branch, msg, n, text, title, desc }) => {
  const W = 831, H = 789;
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, branch)}${chk(415, 53, '新しいブランチ')}`;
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
  outA(reg(key), W, H, title, desc, b, [
    { n, x: 18, y: 90, w: 794, h: 137, text },
    { n, x: 511, y: 758, w: 98, h: 26 },
  ]);
};
const cd = (key, branch, msg, n) => commitDialog({ key, branch, msg, n,
  text: msg.startsWith('Merge') ? 'メッセージは最初から入っているままで、「コミット」を押す' : `メッセージ欄に「${msg}」と入力して、「コミット」を押す`,
  title: `TortoiseGit のコミット画面（${branch} での記録）`,
  desc: msg.startsWith('Merge')
    ? `コミットの画面のメッセージ欄には、最初から「${msg}」と入っている。そのままにして、一覧の memo.txt にチェックが入っているのを確かめ、「コミット」ボタンを押す。コミット先は ${branch} になっている。`
    : `コミットの画面のメッセージ欄に「${msg}」と書き、一覧の memo.txt にチェックが入っているのを確かめて、「コミット」ボタンを押す。コミット先は ${branch} になっている。` });

// ---- ログの画面。rows: { msg, lab, lane }。graph は、行どうしをつなぐ線（SVG の文字列） ----
const logDialog = ({ key, branchName, rows, graph, hi, n, text, title, desc }) => {
  const cnt = rows.length, W = 760, listH = 26 + cnt * 24 + 4, dy = listH - 86, H = 400 + dy;
  let b = dlg(W, H, 'ログメッセージ - TortoiseGit', { max: true });
  b += `\n  ${tx(8, 57, branchName, { fill: '#c00' })}<path d="M8,60 h55" stroke="#c00"/>`;
  b += `\n  ${field(170, 41, 400)}${tx(180, 59, '...み条件: 件名, メッセージ, パス, 作者, メール, SHA-1, Ref', { size: 12, fill: '#777' })}${combo(580, 41, 170, '作者メールアドレス')}`;
  b += `\n  <rect x="9" y="76" width="742" height="${listH}" fill="#fff" stroke="#999"/>`;
  b += `\n  <path d="M78,78 V${74 + listH} M168,78 V${74 + listH} M600,78 V${74 + listH}" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 94, 'グラフ')}${tx(85, 94, 'アクション')}${tx(175, 94, 'メッセージ')}${tx(607, 94, '作者')}`;
  b += `\n  <rect x="10" y="102" width="740" height="24" fill="#cce4f7" stroke="#3399ff" stroke-dasharray="2 2"/>`;
  b += `\n  ${graph}`;
  rows.forEach(({ msg, lab, lane = 0 }, i) => {
    const cy = 114 + i * 24;
    b += `<circle cx="${23 + lane * 16}" cy="${cy}" r="4" fill="#000"/><path d="M104,${cy - 6} h9 v11 h-9 z M107,${cy} h5 M109.5,${cy - 2.5} v5" fill="#fff" stroke="#2a4fc9" stroke-width="1.5"/>`;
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
  b += `\n  ${tx(10, 316 + dy, `${cnt} 件のリビジョンを表示中`, { size: 12 })}${tx(220, 316 + dy, '1 件のリビジョンを選択、0 件のファイルを選択しています。', { size: 12 })}`;
  b += `\n  ${chk(10, 342 + dy, 'すべてのブランチ(A)')}${btn(9, 360 + dy, 110, '更新')}${btn(665, 360 + dy, 86, 'OK')}`;
  outA(reg(key), W, H, title, desc, b, [{ n, x: 10, y: 102 + (hi ?? 0) * 24, w: 740, h: 24, bx: 744, by: 108 + (hi ?? 0) * 24, text }]);
};
const line1 = (cnt) => `<path d="M23,114 V${114 + (cnt - 1) * 24}" stroke="#000" stroke-width="2"/>`;

// ---- 切り替えの画面 ----
const switchDialog = ({ key, to, n, text, title, desc }) => {
  const W = 507, H = 369;
  let b = dlg(W, H, '切り替え/チェックアウト - TortoiseGit');
  b += `\n  ${group(8, 46, 490, 112, '切り替え先')}${radio(20, 83, 'ブランチ(B)', { on: 1 })}${combo(147, 63, 295, to)}${btn(459, 64, 30, '...')}`;
  b += `\n  ${radio(20, 111, 'タグ(T)')}${combo(147, 94, 295, '', { dis: 1 })}${radio(20, 141, 'コミット(C)')}${combo(147, 124, 295, '', { dis: 1 })}${btn(459, 124, 30, '...')}`;
  b += `\n  ${group(8, 176, 490, 142, 'オプション')}${chk(20, 211, '新しいブランチを作成(N)')}${field(190, 193, 255, 24)}${tx(198, 210, `Branch_${to}`, { fill: DIS, size: 12 })}`;
  b += `\n  ${chk(20, 241, '作業ツリーの変更を上書きする (force)')}${chk(342, 241, 'マージ(M)')}`;
  b += `\n  ${chk(20, 272, '追跡(R)', { dis: 1 })}${chk(20, 302, '既存のブランチがあれば上書きする(O)', { dis: 1 })}`;
  b += `\n  ${btn(214, 335, 88, 'OK', { def: 1 })}${btn(314, 335, 88, 'キャンセル')}${btn(414, 335, 82, 'ヘルプ')}`;
  outA(reg(key), W, H, title, desc, b, [
    { n, x: 147, y: 63, w: 295, h: 26, text },
    { n, x: 214, y: 335, w: 88, h: 26 },
  ]);
};

// ---- マージの画面 ----
const mergeDialog = ({ key, from, n, text, title, desc }) => {
  const W = 507, H = 330;
  let b = dlg(W, H, 'マージ - TortoiseGit');
  b += `\n  ${group(8, 46, 490, 112, 'マージ元')}${radio(20, 83, 'ブランチ(B)', { on: 1 })}${combo(147, 63, 295, from)}${btn(459, 64, 30, '...')}`;
  b += `\n  ${radio(20, 111, 'タグ(T)')}${combo(147, 94, 295, '', { dis: 1 })}${radio(20, 141, 'コミット(C)')}${combo(147, 124, 295, '', { dis: 1 })}${btn(459, 124, 30, '...')}`;
  b += `\n  ${group(8, 176, 490, 100, 'オプション')}${chk(20, 211, '早送りをしない (--no-ff)')}${chk(20, 238, 'コミットしない (--no-commit)')}${chk(20, 265, 'Squash')}`;
  b += `\n  ${btn(214, 290, 88, 'OK', { def: 1 })}${btn(314, 290, 88, 'キャンセル')}${btn(414, 290, 82, 'ヘルプ')}`;
  outA(reg(key), W, H, title, desc, b, [
    { n, x: 147, y: 63, w: 295, h: 26, text },
    { n, x: 214, y: 290, w: 88, h: 26 },
  ]);
};

// ---- マージの結果の画面 ----
const mergeResult = ({ key, ok, from, n, text, title, desc }) => {
  const W = 640, H = 330;
  let b = dlg(W, H, 'マージ - TortoiseGit');
  b += `\n  <rect x="8" y="42" width="${W - 16}" height="200" fill="#fff" stroke="#999"/>`;
  const L = ok
    ? [[`git.exe merge ${from}`, TXT], ['Auto-merging memo.txt', TXT], ["Merge made by the 'ort' strategy.", TXT], [' memo.txt | 1 +', TXT], [' 1 file changed, 1 insertion(+)', TXT], ['', TXT], ['成功', '#1b7a2f']]
    : [[`git.exe merge ${from}`, TXT], ['Auto-merging memo.txt', TXT], ['CONFLICT (content): Merge conflict in memo.txt', '#c00'], ['Automatic merge failed; fix conflicts and then commit the result.', '#c00'], ['', TXT], ['git did not exit cleanly (exit code 1)', '#c00']];
  L.forEach(([s, f], i) => { b += `\n  ${tx(18, 66 + i * 24, s, { mono: 1, fill: f, bold: i === L.length - 1 })}`; });
  b += `\n  ${btn(542, 270, 88, '閉じる', { def: 1 })}`;
  outA(reg(key), W, H, title, desc, b, [{ n, x: 8, y: 42, w: W - 16, h: 200, text }]);
};

// ---- TortoiseGitMerge ----
const mergeTool = ({ key, merged, popup, n, boxes, text, title, desc }) => {
  const W = 900, H = 560;
  let b = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#707070"/>`;
  b += `\n  <rect x="1" y="1" width="${W - 2}" height="30" fill="#fff"/>${tx(W / 2, 21, 'memo.txt - TortoiseGitMerge', { anchor: 'middle' })}`;
  const cx = W - 22;
  b += `\n  <path d="M${cx - 5},11 L${cx + 5},21 M${cx + 5},11 L${cx - 5},21" stroke="#222" stroke-width="1.2"/>`;
  b += `\n  <rect x="1" y="32" width="${W - 2}" height="28" fill="#f3f3f3"/>${tx(12, 51, 'ファイル(F)', { size: 14 })}${tx(104, 51, '編集(E)', { size: 14 })}${tx(168, 51, '表示(V)', { size: 14 })}`;
  const pane = (x, y, w, h, label, rows) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#999"/><rect x="${x}" y="${y}" width="${w}" height="24" fill="#e8eef6" stroke="#999"/>${tx(x + 8, y + 17, label, { bold: 1 })}`;
    rows.forEach(([s1, bg], i) => {
      const ry = y + 28 + i * 24;
      if (bg) s += `<rect x="${x + 1}" y="${ry - 4}" width="${w - 2}" height="24" fill="${bg}"/>`;
      s += tx(x + 38, ry + 13, s1, { size: 14 }) + tx(x + 8, ry + 13, String(i + 1), { fill: DIS, size: 12 });
    });
    return s;
  };
  const CF = '#ffd9d9', CO = '#ffe9c2';
  const theirs = [['青りんご'], ['ポンカン', CO], ['ぶどう'], ['いちご']];
  const mine = [['青りんご'], ['レモン', CO], ['ぶどう'], ['いちご']];
  const mergedRows = merged === 'mine'
    ? [['青りんご'], ['レモン', '#d6f0d6'], ['ぶどう'], ['いちご']]
    : [['青りんご'], ['レモン', CF], ['ポンカン', CF], ['ぶどう'], ['いちご']];
  b += `\n  ${pane(8, 68, 440, 180, 'Theirs (feature-b)', theirs)}${pane(452, 68, 440, 180, 'Mine (main)', mine)}`;
  b += `\n  ${pane(8, 256, W - 16, 240, 'Merged', mergedRows)}`;
  b += `\n  ${tx(12, H - 12, merged === 'mine' ? '競合: 0 件' : '競合: 1 件', { size: 12 })}`;
  const BX = {
    theirs: { x: 8, y: 68, w: 440, h: 180 }, mine: { x: 452, y: 68, w: 440, h: 180 }, merged: { x: 8, y: 256, w: W - 16, h: 240 },
    line: { x: 9, y: 304, w: W - 18, h: 48 }, save: { x: 6, y: 34, w: 84, h: 24 },
  };
  let extra = '';
  if (popup) {
    const pm = menu(330, [{ s: "Use text block from 'theirs'" }, { s: "Use text block from 'mine'" }, { s: 'Use both text blocks (mine first)' }, { s: 'Use both text blocks (theirs first)' }]);
    extra = place(pm, 150, 362);
    BX.pop = { x: 154, y: 362 + pm.pos["Use text block from 'mine'"], w: 322, h: RH };
  }
  const items = boxes.map((k, i) => ({ n, ...BX[k], text: i === 0 ? text : undefined }));
  outA(reg(key), W, H, title, desc, b + '\n  ' + extra, items);
};

// ---- 「解決済みにしますか」の確認 ----
const resolvedAsk = ({ key, n, text, title, desc }) => {
  const W = 480, H = 170;
  let b = dlg(W, H, 'TortoiseGitMerge');
  b += `\n  ${tx(24, 80, 'memo.txt を解決済みにしますか?', { size: 15 })}`;
  b += `\n  ${btn(236, 122, 100, 'はい(Y)', { def: 1 })}${btn(350, 122, 100, 'いいえ(N)')}`;
  outA(reg(key), W, H, title, desc, b, [{ n, x: 236, y: 122, w: 100, h: 26, text }]);
};

// ---- 「解決済みにする」の画面 ----
const resolveDialog = ({ key, n, text, title, desc }) => {
  const W = 560, H = 330;
  let b = dlg(W, H, '解決済み - TortoiseGit');
  b += `\n  <rect x="8" y="42" width="${W - 16}" height="190" fill="#fff" stroke="#999"/>`;
  b += `\n  ${tx(40, 64, 'パス')}${tx(380, 64, '状態')}<path d="M9,72 H${W - 9}" stroke="#e5e5e5"/>`;
  b += `\n  <rect x="9" y="76" width="${W - 18}" height="22" fill="#cce4f7"/>${chk(16, 92, '', { on: 1 })}${tx(40, 92, 'memo.txt')}${tx(380, 92, '競合')}`;
  b += `\n  ${btn(250, 270, 110, 'Resolved', { def: 1 })}${btn(374, 270, 88, 'キャンセル')}${btn(474, 270, 78, 'ヘルプ')}`;
  outA(reg(key), W, H, title, desc, b, [
    { n, x: 9, y: 76, w: W - 18, h: 22, text },
    { n, x: 250, y: 270, w: 110, h: 26 },
  ]);
};

// ================= 図を、本文に出てくる順に書き出す =================
const DASH = 'を右クリックして';
const MEMO3 = ['りんご', 'みかん', 'ぶどう'];
const MEMO4 = [...MEMO3, 'いちご'];

// ---- 2. 競合しないマージを試す > 準備 ----
fm('log-menu-prep', 'main', 'log', 1);
logDialog({ key: 'log-check-prep', branchName: 'main', rows: [{ msg: '2行目を追加', lab: 'main' }, { msg: 'memo.txt を作成' }], graph: line1(2), n: 2,
  text: '一番新しい記録に main と書かれた札(ラベル)が付いていれば、いま main に切り替えている。確認したら、画面を閉じる',
  title: 'TortoiseGit のログ画面（main の札）',
  desc: 'TortoiseGit の「ログメッセージ」ダイアログ。一番上の記録に main の札が付いていれば、いま main に切り替えている。確認したら、画面を閉じる。' });
notepad({ key: 'memo-three-lines', lines: MEMO3, n: 3, target: 0, span: 3, save: true,
  text: 'memo.txt を開いて、中身を全部消してから、「りんご」「みかん」「ぶどう」の3行を入力して保存する',
  title: 'メモ帳で memo.txt を3行にした画面',
  desc: 'メモ帳で memo.txt の中身を全部消し、「りんご」「みかん」「ぶどう」の3行を入力して、「ファイル」の「保存」で保存する。' });
fm('commit-menu-prep', 'main', 'commit', 4);
cd('commit-dialog-prep', 'main', '3行のメモにする', 5);

// ---- feature-a ブランチを作る ----
fm('branch-menu-a', 'main', 'branch', 1);
branchSteps('feature-a', 'branch-a', 2);

// ---- feature-a で変更を記録する ----
notepad({ key: 'memo-add-ichigo', lines: MEMO4, n: 1, target: 3, save: true,
  text: 'memo.txt の最後に「いちご」の行を足して、保存する',
  title: 'メモ帳で memo.txt の最後に「いちご」の行を足した画面',
  desc: 'メモ帳で memo.txt の最後に「いちご」の行を足し、「ファイル」の「保存」で保存する。' });
fm('commit-menu-a', 'feature-a', 'commit', 2);
cd('commit-dialog-a', 'feature-a', 'いちごを追加', 3);

// ---- main に切り替えて、中身を確かめる ----
fm('switch-menu-to-main', 'feature-a', 'switch', 1);
switchDialog({ key: 'switch-dialog-main', to: 'main', n: 2,
  text: 'ブランチ(Branch)の欄で main を選んで、「OK」を押す',
  title: 'TortoiseGit のブランチ切り替え画面（main を選ぶ）',
  desc: '「切り替え/チェックアウト」の画面で、ブランチ(Branch)の欄で main を選び、OK を押す。' });
notepad({ key: 'memo-no-ichigo', lines: MEMO3, n: 3, target: 0, span: 3,
  text: 'memo.txt を開いて、「いちご」の行がなくなって、3行に戻っていることを確認する',
  title: 'main に切り替えたあとの memo.txt',
  desc: 'main に切り替えたあとに memo.txt を開くと、「りんご」「みかん」「ぶどう」の3行だけで、「いちご」の行がなくなっている。' });

// ---- main で別の変更を記録する ----
notepad({ key: 'memo-aoringo', lines: ['青りんご', 'みかん', 'ぶどう'], n: 1, target: 0, save: true,
  text: 'memo.txt の1行目「りんご」を「青りんご」に変えて、保存する',
  title: 'メモ帳で memo.txt の1行目を「青りんご」に変えた画面',
  desc: 'メモ帳で memo.txt の1行目を「りんご」から「青りんご」に変え、「ファイル」の「保存」で保存する。' });
fm('commit-menu-main-aoringo', 'main', 'commit', 2);
cd('commit-dialog-main-aoringo', 'main', '1行目を青りんごに変更', 3);

// ---- feature-a を main にマージする ----
fm('merge-menu-a', 'main', 'merge', 1);
mergeDialog({ key: 'merge-dialog-a', from: 'feature-a', n: 2,
  text: '取り込むブランチ(ブランチの欄)として feature-a を選んで、「OK」を押す',
  title: 'TortoiseGit のマージ画面（feature-a を選ぶ）',
  desc: '「マージ」の画面で、ブランチの欄に feature-a を選び、OK を押す。' });
mergeResult({ key: 'merge-result-ok', ok: 1, from: 'feature-a', n: 3,
  text: '結果の画面を見る。競合を知らせる表示が出ていなければ、マージは成功だよ',
  title: 'TortoiseGit のマージ結果の画面（成功）',
  desc: 'マージの結果の画面。競合を知らせる赤い表示はなく、最後に「成功」と出ている。' });

// ---- 履歴で確認する ----
fm('log-menu-merge', 'main', 'log', 1);
logDialog({ key: 'log-check-merge', branchName: 'main',
  rows: [{ msg: "Merge branch 'feature-a'", lab: 'main' }, { msg: '1行目を青りんごに変更' }, { msg: 'いちごを追加', lab: 'feature-a', lane: 1 }, { msg: '3行のメモにする' }],
  graph: `<path d="M23,114 V186" stroke="#000" stroke-width="2"/><path d="M23,114 L39,130 V162 L23,186" stroke="#000" stroke-width="2" fill="none"/>`, n: 2,
  text: '一覧の一番上に、マージの記録が出ている。メッセージに、どのブランチをマージしたかが書かれている場合が多い',
  title: 'TortoiseGit のログ画面（マージの記録）',
  desc: 'TortoiseGit の「ログメッセージ」ダイアログ。一番上にマージの記録(「Merge branch feature-a」)があり、そこから2本に分かれた変更が1つに合流している。' });

// ---- 4. 競合を起こす > feature-b で2行目を変える ----
fm('branch-menu-b', 'main', 'branch', 1);
branchSteps('feature-b', 'branch-b', 2);
notepad({ key: 'memo-ponkan', lines: ['青りんご', 'ポンカン', 'ぶどう', 'いちご'], n: 4, target: 1, save: true,
  text: 'memo.txt の2行目「みかん」を「ポンカン」に変えて、保存する',
  title: 'メモ帳で memo.txt の2行目を「ポンカン」に変えた画面',
  desc: 'メモ帳で memo.txt の2行目を「みかん」から「ポンカン」に変え、「ファイル」の「保存」で保存する。' });
fm('commit-menu-b', 'feature-b', 'commit', 5);
cd('commit-dialog-b', 'feature-b', '2行目をポンカンに変更', 6);

// ---- main で同じ2行目を変える ----
fm('switch-menu-to-main-b', 'feature-b', 'switch', 1);
switchDialog({ key: 'switch-dialog-main-b', to: 'main', n: 2,
  text: 'ブランチ(Branch)の欄で main を選んで、「OK」を押す',
  title: 'TortoiseGit のブランチ切り替え画面（main を選ぶ）',
  desc: '「切り替え/チェックアウト」の画面で、ブランチ(Branch)の欄で main を選び、OK を押す。' });
notepad({ key: 'memo-lemon', lines: ['青りんご', 'レモン', 'ぶどう', 'いちご'], n: 3, target: 1, save: true,
  text: 'memo.txt の2行目「みかん」を「レモン」に変えて、保存する',
  title: 'メモ帳で memo.txt の2行目を「レモン」に変えた画面',
  desc: 'メモ帳で memo.txt の2行目を「みかん」から「レモン」に変え、「ファイル」の「保存」で保存する。' });
fm('commit-menu-main-lemon', 'main', 'commit', 4);
cd('commit-dialog-main-lemon', 'main', '2行目をレモンに変更', 5);

// ---- feature-b をマージする ----
fm('merge-menu-b', 'main', 'merge', 1);
mergeDialog({ key: 'merge-dialog-b', from: 'feature-b', n: 2,
  text: '取り込むブランチ(ブランチの欄)として feature-b を選んで、「OK」を押す',
  title: 'TortoiseGit のマージ画面（feature-b を選ぶ）',
  desc: '「マージ」の画面で、ブランチの欄に feature-b を選び、OK を押す。' });
mergeResult({ key: 'merge-result-conflict', ok: 0, from: 'feature-b', n: 3,
  text: '競合を知らせる表示が出て、マージが途中で止まる。表示の言葉は、環境で少し違うことがある',
  title: 'TortoiseGit のマージ結果の画面（競合）',
  desc: 'マージの結果の画面。「CONFLICT」と書かれた赤い表示が出て、マージが途中で止まっている。' });

// ---- 6. 競合を解消する ----
fileMenu({ key: 'edit-conflicts-menu', target: 'conflict', n: 1,
  text: 'memo.txt を右クリックして、「TortoiseGit」の中の「Edit conflicts」(競合を編集)を選ぶ',
  title: 'memo.txt を右クリックしたメニュー（Edit conflicts）',
  desc: 'memo.txt を右クリックし、メニューの「TortoiseGit」の中にある「Edit conflicts」(競合を編集)を選ぶ。' });
mergeTool({ key: 'merge-tool-open', n: 2, boxes: ['theirs', 'mine', 'merged'],
  text: 'TortoiseGitMerge が開く。Theirs・Mine・Merged の3つの欄を見くらべる',
  title: 'TortoiseGitMerge の画面（3つの欄）',
  desc: 'TortoiseGitMerge の画面。上に Theirs(feature-b の内容)と Mine(main の内容)の欄が並び、下に結果を決める Merged の欄がある。' });
mergeTool({ key: 'merge-tool-choose', popup: 1, n: 3, boxes: ['line', 'pop'],
  text: 'Merged の欄の、競合している2行目を右クリックして、「Use text block from \'mine\'」(Mine 側のかたまりを使う)を選ぶ',
  title: 'TortoiseGitMerge で Mine 側のかたまりを使う',
  desc: 'Merged の欄で競合している2行目を右クリックし、「Use text block from \'mine\'」を選ぶと、2行目が「レモン」になる。' });
mergeTool({ key: 'merge-tool-save', merged: 'mine', n: 4, boxes: ['save'],
  text: '2行目が「レモン」になったことを確認して、保存して、画面を閉じる',
  title: 'TortoiseGitMerge で保存する',
  desc: 'Merged の欄の2行目が「レモン」になっているのを確かめて、「ファイル」の「保存」で保存し、画面を閉じる。' });
resolvedAsk({ key: 'resolved-ask', n: 5,
  text: '「解決済みにしますか」のような確認が出たら、「はい」を選ぶ',
  title: '「解決済みにしますか」の確認画面',
  desc: '競合を解消して保存すると、「解決済みにしますか」のような確認が出る。「はい」を選ぶ。' });

// ---- 解消したと Git に伝える ----
fileMenu({ key: 'resolve-menu', target: 'resolve', n: 1,
  text: 'memo.txt を右クリックして、「TortoiseGit」の中の「Resolve...」(解決済みにする)を選ぶ',
  title: 'memo.txt を右クリックしたメニュー（Resolve...）',
  desc: 'memo.txt を右クリックし、メニューの「TortoiseGit」の中にある「Resolve...」(解決済みにする)を選ぶ。' });
resolveDialog({ key: 'resolve-dialog', n: 2,
  text: 'memo.txt を選んで、「Resolved」を押す',
  title: 'TortoiseGit の「解決済みにする」画面',
  desc: '「解決済み」の画面で memo.txt にチェックを入れ、「Resolved」ボタンを押す。' });

// ---- コミットしてマージを完了する ----
fm('commit-menu-merge', 'main', 'commit', 1);
cd('commit-dialog-merge', 'main', "Merge branch 'feature-b'", 2);

console.log('\n図の対応表:');
made.forEach((f) => console.log(f));
