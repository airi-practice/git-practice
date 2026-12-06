// 08章（Git操作を体験する）の準備〜体験①の手順5までで、1手順ごとに付ける画面の模擬図（08-02〜08-24）を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。画面の部品は build-tortoise-ch04-steps.js と build-tortoise-screens.js と同じ作り（写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch08-steps-a.js （docs/images/08-02〜08-24 を書き出す）
const S = require('../shot-lib');
const { t, svg, write } = S;

const BG = '#f0f0f0', TXT = '#1a1a1a', DIS = '#8a8a8a', BLUE = '#0b57d0', ACC = '#0067c0';
const tx = (x, y, s, o = {}) => t(x, y, s, { size: 13, fill: TXT, ...o });

// ---- 共通の部品 ----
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
  let s = `<rect x="${x}" y="${y - 12}" width="14" height="14" rx="2" fill="${o.on || o.mixed ? ACC : '#fff'}" stroke="${o.on || o.mixed ? ACC : c}"/>`;
  if (o.on) s += `<path d="M${x + 3},${y - 5} l3,3 l5,-6" stroke="#fff" stroke-width="2" fill="none"/>`;
  if (o.mixed) s += `<path d="M${x + 3},${y - 5} h8" stroke="#fff" stroke-width="2"/>`;
  return s + (label ? tx(x + 22, y, label, { fill: o.dis ? DIS : TXT }) : '');
};
const radio = (x, y, label, o = {}) => {
  const c = o.dis ? '#bbb' : '#444';
  return `<circle cx="${x + 7}" cy="${y - 5}" r="7" fill="#fff" stroke="${o.on ? ACC : c}"/>` +
    (o.on ? `<circle cx="${x + 7}" cy="${y - 5}" r="4.5" fill="${ACC}"/>` : '') +
    tx(x + 22, y, label, { fill: o.dis ? DIS : TXT });
};
const combo = (x, y, w, text, o = {}) => {
  const h = 26, c = o.dis ? '#d0d0d0' : '#8a8a8a';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${o.dis ? '#f4f4f4' : '#fff'}" stroke="${c}"/>` +
    (o.focus ? `<path d="M${x},${y + h} h${w}" stroke="${ACC}" stroke-width="2"/>` : '') +
    (text ? tx(x + 8, y + 18, text, { fill: o.dis ? DIS : TXT }) : '') +
    `<path d="M${x + w - 18},${y + 10} l5,5 l5,-5" stroke="${o.dis ? '#bbb' : '#555'}" stroke-width="1.4" fill="none"/>`;
};
const btn = (x, y, w, label, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="#fdfdfd" stroke="${o.def ? ACC : '#adadad'}" stroke-width="${o.def ? 2 : 1}"/>` +
  tx(x + w / 2, y + 18, label, { anchor: 'middle' });
const field = (x, y, w, h = 26, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#8a8a8a"/>` + (o.focus ? `<path d="M${x},${y + h} h${w}" stroke="${ACC}" stroke-width="2"/>` : '');

const out = (name, W, H, title, desc, body) => write(name, svg({ W, H, title, desc, body: `  ${body}` }));
// items: { n, x, y, w, h, text, bx, by }。w がある項目は赤い枠と番号の丸を付け、text がある項目だけ説明の行を出す
const outA = (name, W, H, title, desc, body, items) => {
  const W2 = Math.max(W, 480);
  let b = body;
  items.forEach((it) => {
    if (!it.w) return;
    b += `\n  ${S.hl(it)}<circle cx="${it.bx ?? it.x}" cy="${it.by ?? it.y}" r="11" fill="${S.RED}"/>${t(it.bx ?? it.x, (it.by ?? it.y) + 5, String(it.n), { size: 13, bold: true, fill: '#fff', anchor: 'middle' })}`;
  });
  const notes = items.filter((it) => it.text);
  const LIM = W2 - 40;
  const cw = (ch) => (ch.charCodeAt(0) < 256 ? 8.6 : 15.2);
  const wrap = (str) => {
    const res = [];
    let rest = str;
    for (;;) {
      let w = 0, i = 0;
      while (i < rest.length && w + cw(rest[i]) <= LIM) { w += cw(rest[i]); i++; }
      if (i >= rest.length) { res.push(rest); return res; }
      while ('、。」)'.includes(rest[i])) i++;
      const win = rest.slice(0, i);
      const cut = Math.max(win.lastIndexOf('、'), win.lastIndexOf('。'), win.lastIndexOf('」'), win.lastIndexOf('て'));
      const at = cut > i / 2 ? cut + 1 : i;
      res.push(rest.slice(0, at));
      rest = rest.slice(at);
    }
  };
  const lines = [];
  notes.forEach((it) => wrap(`${it.n}. ${it.text}`).forEach((l, i) => lines.push(i === 0 ? l : '   ' + l)));
  const LH = lines.length * 24 + 16;
  b += `\n  <rect x="0.5" y="${H}" width="${W2 - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  lines.forEach((l, i) => { b += `\n  ${S.note({ x: 14, y: H + 26 + i * 24, n: '', text: l })}`; });
  out(name, W2, H + LH, title, desc, b);
};

// ---- 右クリックメニュー ----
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

// フォルダーの何もない所を右クリックしたメニュー。
// target: 'clone'（リポジトリの外）| 'commit' | 新規作成 'new' | TortoiseGit の中の 'pull' 'push' 'branch' 'log'
const SUBS = { pull: 'Pull...', push: 'Push...', branch: 'Create Branch...', log: 'Show log', switch: 'Switch/Checkout...' };
const folderMenu = ({ file, branch, target, n, text, title, desc }) => {
  const W = 580;
  const commitLabel = `Git Commit -> "${branch}"...`;
  const top = [{ s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-', { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' }, '-'];
  const rest = ['-', { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' }];
  const gitPart = target === 'clone'
    ? [{ s: 'Git Clone...', ic: '#d9a21b' }, { s: 'Git Create repository here...', ic: '#e0a33a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }]
    : [{ s: 'Git Sync...', ic: '#d9a21b' }, { s: commitLabel, ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }];
  const main = menu(300, [...top, ...gitPart, ...rest]);
  const sx = 302;
  const items = [];
  let H = main.H;
  let body = place(main, 0, 0);
  if (target === 'clone' || target === 'commit') {
    const key = target === 'clone' ? 'Git Clone...' : commitLabel;
    const cy = main.pos[key];
    items.push({ n, x: 4, y: cy, bx: 282, by: cy + RH / 2, w: 292, h: RH, text });
  } else if (target === 'new') {
    const ny = main.pos['新規作成(W)'];
    const sub = menu(240, [{ s: 'フォルダー(F)' }, { s: 'ショートカット(S)' }, '-', { s: 'テキスト ドキュメント' }, { s: '圧縮 (zip 形式) フォルダー' }]);
    body += `\n  ${place(sub, sx, ny)}`;
    H = Math.max(H, ny + sub.H + 6);
    items.push({ n, x: 4, y: ny, bx: 282, by: ny + RH / 2, w: 292, h: RH, text });
    items.push({ n, x: sx + 4, y: ny + sub.pos['テキスト ドキュメント'], bx: sx + 222, by: ny + sub.pos['テキスト ドキュメント'] + RH / 2, w: 232, h: RH });
  } else {
    const sub = menu(260, [{ s: 'Show log' }, { s: 'Check for modifications...' }, { s: 'Create Branch...' }, { s: 'Switch/Checkout...' }, '-', { s: 'Pull...' }, { s: 'Push...' }]);
    const sy = main.pos['TortoiseGit'];
    body += `\n  ${place(sub, sx, sy)}`;
    H = Math.max(H, sy + sub.H + 6);
    items.push({ n, x: 4, y: sy, bx: 282, by: sy + RH / 2, w: 292, h: RH, text });
    items.push({ n, x: sx + 4, y: sy + sub.pos[SUBS[target]], bx: sx + 242, by: sy + sub.pos[SUBS[target]] + RH / 2, w: 252, h: RH });
  }
  outA(file, W, H, title, desc, body, items);
};

// ---- エクスプローラー ----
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
// タイル。kind: 'folder' | 'file'。fx, fy はタイルの左上の目安。rename を渡すと名前の欄が編集中になる
const tile = (kind, fx, fy, name, o = {}) => {
  let s = o.sel ? `<rect x="${fx - 12}" y="${fy - 8}" width="90" height="100" fill="#e5f3ff" stroke="#99c9ef"/>` : '';
  s += kind === 'folder' ? folderIcon(fx + 11, fy + 6, 1) : fileIcon(fx + 14, fy);
  if (o.rename) {
    s += `<rect x="${fx - 33}" y="${fy + 58}" width="132" height="26" fill="#fff" stroke="${ACC}" stroke-width="2"/>`;
    s += `<rect x="${fx - 29}" y="${fy + 62}" width="${name.length * 7.3 - 28 + 36}" height="18" fill="#cce4f7"/>`;
    s += tx(fx + 33, fy + 76, name, { size: 13, anchor: 'middle', mono: true });
  } else {
    s += tx(fx + 33, fy + 76, name, { size: 14, anchor: 'middle' });
  }
  return s;
};
const TILE = (fx, fy) => ({ x: fx - 12, y: fy - 8, w: 90, h: 100 });

// ---- クローン ----
const cloneDialog = ({ file, n, boxes, text, title, desc }) => {
  const W = 620, H = 424;
  let b = dlg(W, H, 'クローン - TortoiseGit');
  b += `\n  ${group(8, 46, 604, 142, '複製元と複製先')}`;
  b += `\n  ${tx(20, 86, 'URL:')}${combo(120, 68, 426, 'https://github.com/airi-practice/git-practice-exercise')}${btn(558, 68, 44, '...')}`;
  b += `\n  ${tx(20, 142, 'ディレクトリ:')}${combo(120, 124, 426, 'C:\\Users\\〇〇\\Documents\\git-practice-exercise')}${btn(558, 124, 44, '...')}`;
  b += `\n  ${group(8, 204, 604, 118, 'オプション')}`;
  b += `\n  ${chk(20, 238, 'Putty 鍵のロード(K)', { dis: 1 })}${chk(290, 238, '再帰的(サブモジュール)(R)')}`;
  b += `\n  ${chk(20, 268, 'ベアリポジトリにクローン(B)')}${chk(290, 268, 'チェックアウトしない(N)')}`;
  b += `\n  ${chk(20, 298, 'ブランチ指定(R)')}${chk(290, 298, '深さ(D)')}`;
  b += `\n  ${btn(337, 380, 88, 'OK', { def: 1 })}${btn(432, 380, 88, 'キャンセル')}${btn(528, 380, 82, 'ヘルプ')}`;
  const B = { url: { x: 120, y: 68, w: 426, h: 26 }, dir: { x: 120, y: 124, w: 426, h: 26 }, ok: { x: 337, y: 380, w: 88, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- プル ----
const pullDialog = ({ file, n, text, title, desc }) => {
  const W = 560, H = 440;
  let b = dlg(W, H, 'プル - TortoiseGit');
  b += `\n  ${group(8, 46, 544, 148, 'リモート')}${radio(20, 83, 'リモート(R):', { on: 1 })}${combo(204, 66, 316, 'origin')}`;
  b += `\n  ${radio(20, 125, '任意のURL:')}${combo(204, 108, 316, '', { dis: 1 })}${tx(20, 168, 'リモートブランチ(B):')}${combo(204, 151, 316, 'main', { focus: 1 })}${btn(531, 152, 24, '...')}`;
  b += `\n  ${group(8, 212, 544, 160, 'オプション')}${chk(20, 244, '融合(S)')}${chk(228, 244, 'コミットしない(M)')}`;
  b += `\n  ${chk(20, 273, 'ファストフォワードしない(F)')}${chk(228, 273, 'ファストフォワードのみ(N)')}`;
  b += `\n  ${chk(20, 303, 'タグ', { mixed: 1 })}${tx(228, 303, 'デフォルト: 到達可能')}${chk(20, 332, 'リモートに無いブランチを削除', { mixed: 1 })}`;
  b += `\n  ${chk(20, 366, 'Putty 鍵の自動ロード(K)', { dis: 1 })}${tx(300, 362, 'リモートを管理', { fill: BLUE })}${chk(20, 392, 'フェッチ後にリベース(L)')}`;
  b += `\n  ${btn(277, 404, 88, 'OK', { def: 1 })}${btn(372, 404, 88, 'キャンセル')}${btn(468, 404, 82, 'ヘルプ')}`;
  outA(file, W, H, title, desc, b, [
    { n, x: 204, y: 66, w: 316, h: 26, text },
    { n, x: 204, y: 151, w: 316, h: 26 },
    { n, x: 277, y: 404, w: 88, h: 26 },
  ]);
};

// ---- ブランチを作成 ----
const branchDialog = ({ file, n, name, base, boxes, text, note, title, desc }) => {
  const W = 510, H = 420;
  let b = dlg(W, H, 'ブランチを作成 - TortoiseGit');
  b += `\n  ${group(8, 46, 494, 66, '名前(N)')}${tx(30, 77, 'ブランチ')}${field(143, 58, 300, 26, { focus: 1 })}${tx(151, 76, name, { size: 14 })}`;
  b += `\n  ${group(8, 126, 494, 148, '基点')}${radio(20, 160, base, { on: 1 })}`;
  b += `\n  ${radio(20, 190, 'ブランチ(B)')}${combo(143, 174, 300, 'main', { dis: 1 })}${btn(460, 174, 30, '...')}`;
  b += `\n  ${radio(20, 220, 'タグ(T)')}${combo(143, 205, 300, '', { dis: 1 })}`;
  b += `\n  ${radio(20, 250, 'コミット(C)')}${combo(143, 235, 300, '', { dis: 1 })}${btn(460, 235, 30, '...')}`;
  b += `\n  ${group(8, 290, 494, 50, 'オプション')}${chk(20, 322, '追跡(K)', { mixed: 1, dis: 1 })}${chk(155, 322, '強制(F)')}${chk(275, 322, '新しいブランチに切り替える(S)', { on: 1 })}`;
  b += `\n  ${group(8, 346, 494, 66, '説明')}<rect x="18" y="354" width="456" height="44" fill="#fff" stroke="#8a8a8a"/><rect x="474" y="354" width="18" height="44" fill="#f0f0f0" stroke="#ddd"/>`;
  b += `\n  ${btn(212, 378, 88, 'OK', { def: 1 })}${btn(314, 378, 88, 'キャンセル')}${btn(416, 378, 82, 'ヘルプ')}`;
  if (note) b += `\n  ${tx(note.x, note.y, note.s, { size: 13, bold: true, fill: S.RED_TEXT })}`;
  const B = { name: { x: 143, y: 58, w: 300, h: 26 }, base: { x: 14, y: 146, w: 292, h: 26 }, chk: { x: 273, y: 306, w: 224, h: 22 }, ok: { x: 212, y: 378, w: 88, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- メモ帳（ファイルのメニューは、窓の右に開いた形で並べる） ----
const notepad = ({ file, name, lines, n, boxes, showMenu, text, title, desc }) => {
  const W = 520, H = 62 + Math.max(lines.length, 3) * 24 + 52;
  const PX = W + 24, PW = 190;
  let b = dlg(W, H, `${name} - メモ帳`);
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '1 行、1 列', { size: 12 })}`;
  const items = [];
  const B = {
    body: { x: 14, y: 68, w: W - 28, h: 24 * lines.length + 4, bx: W - 22, by: 70 },
    last: { x: 14, y: 70 + (lines.length - 1) * 24, w: W - 28, h: 24, bx: W - 22, by: 82 + (lines.length - 1) * 24 },
    line2: { x: 14, y: 94, w: W - 28, h: 24, bx: W - 22, by: 106 },
    header: { x: 6, y: 36, w: 84, h: 24, bx: 92, by: 34 },
  };
  let W2 = W;
  if (showMenu) {
    W2 = PX + PW + 14;
    const mrows = ['新規作成(N)', '新しいウィンドウ(W)', '開く(O)...', '上書き保存(S)', '名前を付けて保存(A)...', '-', '終了(X)'];
    const m = menu(PW, mrows.map((s) => (s === '-' ? s : { s })));
    b += `\n  ${tx(PX, 30, '「ファイル」を押すと開く', { size: 13, fill: '#555' })}`;
    b += `\n  ${place(m, PX, 40)}`;
    B.save = { x: PX + 4, y: 40 + m.pos['上書き保存(S)'], w: PW - 8, h: RH, bx: PX + PW - 12, by: 40 + m.pos['上書き保存(S)'] + 12 };
  }
  boxes.forEach((k, i) => items.push({ n, ...B[k], text: i === 0 ? text : undefined }));
  outA(file, W2, H, title, desc, b, items);
};

// ---- コミット ----
const commitDialog = ({ file, n, branch, msg, filePath, status, modified = false, boxes, text, title, desc }) => {
  const W = 831, H = 789;
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, branch)}${chk(415, 53, '新しいブランチ')}`;
  b += `\n  ${group(8, 72, 814, 248, 'メッセージ(M):')}`;
  b += `\n  ${field(18, 90, 794, 137)}${tx(26, 112, msg, { size: 14 })}${tx(796, 240, '1/1', { anchor: 'end', size: 12 })}`;
  b += `\n  ${chk(20, 253, '最後のコミットをやり直し(L)')}${chk(20, 279, '著述日時を設定する(D)')}${chk(20, 305, '作者を設定(T)')}`;
  b += `\n  <rect x="212" y="289" width="420" height="24" fill="#f4f4f4" stroke="#ddd"/>${btn(663, 289, 150, 'Signed-off-by を追加 (S)')}`;
  b += `\n  ${group(8, 342, 814, 396, 'Changes made (F5: refresh, double-click on file for diff):')}`;
  b += `\n  ${S.flowText(20, 365, [{ s: 'チェック:', o: { size: 12 } }, { s: 'すべて(A)', o: { bold: 1 } }, { s: '無し(N)', o: { bold: 1 } }, { s: 'バージョン管理外', o: modified ? { fill: '#aaa' } : { bold: 1 } }, { s: 'バージョン管理下', o: { bold: 1 } }, { s: '追加', o: { fill: '#aaa' } }, { s: '削除', o: { fill: '#aaa' } }, { s: '変更', o: modified ? { bold: 1 } : { fill: '#aaa' } }, { s: 'ファイル', o: { bold: 1 } }, { s: 'サブモジュール', o: { fill: '#aaa' } }].map((p) => ({ ...p, o: { size: 13, fill: TXT, ...p.o } })))}`;
  b += `\n  <rect x="22" y="376" width="790" height="284" fill="#fff" stroke="#999"/>`;
  b += `\n  ${tx(28, 394, 'パス', { size: 14 })}${tx(560, 394, '状態', { size: 14 })}<path d="M24,404 H810" stroke="#e5e5e5"/>`;
  const ry = 410;
  b += `\n  <rect x="24" y="${ry}" width="778" height="20" fill="#d9d9d9"/>${chk(26, ry + 14, '', { on: 1 })}<rect x="43" y="${ry + 2}" width="14" height="16" fill="#fff" stroke="#888"/><path d="M46,${ry + 8} h8 M46,${ry + 12} h8" stroke="#c0c" stroke-width="1.5"/>${tx(60, ry + 14, filePath)}${tx(560, ry + 14, status)}`;
  b += `\n  <path d="M44,650 H606" stroke="#999" stroke-width="3"/>`;
  b += `\n  ${chk(20, 688, 'ステージングを使用（実験的)(O)')}${chk(20, 710, 'バージョン管理外のファイルを表示(U)', { on: 1 })}${chk(20, 730, 'サブモジュールを自動的に選択しない')}`;
  b += `\n  ${tx(812, 676, '選択ファイル数 1、全体ファイル数 1', { size: 12, anchor: 'end' })}`;
  b += `\n  ${chk(20, 758, 'プロジェクト全体を表示(W)', { dis: 1 })}${chk(20, 778, 'メッセージのみ (Y)')}`;
  b += `\n  ${btn(511, 758, 98, 'コミット(O)', { def: 1 })}<rect x="609" y="758" width="20" height="26" fill="#fdfdfd" stroke="#adadad"/><path d="M614,769 l5,5 l5,-5" stroke="#555" fill="none"/>${btn(644, 758, 84, 'キャンセル')}${btn(741, 758, 82, 'ヘルプ')}`;
  const B = {
    branch: { x: 6, y: 38, w: 190, h: 22, bx: 196, by: 38 },
    msg: { x: 18, y: 90, w: 794, h: 137 },
    row: { x: 22, y: ry - 1, w: 26, h: 22, bx: 10, by: 420 },
    commit: { x: 511, y: 758, w: 98, h: 26 },
  };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- ログ ----
const logDialog = ({ file, n, fileSel, boxes, text, title, desc }) => {
  const W = 760, H = 400;
  let b = dlg(W, H, 'ログメッセージ - TortoiseGit', { max: true });
  b += `\n  ${tx(8, 57, 'ks/banana', { fill: '#c00' })}<path d="M8,60 h60" stroke="#c00"/>`;
  b += `\n  ${field(170, 41, 400, 26)}${tx(180, 59, '...み条件: 件名, メッセージ, パス, 作者, メール, SHA-1, Ref', { size: 12, fill: '#777' })}${combo(580, 41, 170, '作者メールアドレス')}`;
  b += `\n  <rect x="9" y="76" width="742" height="86" fill="#fff" stroke="#999"/>`;
  b += `\n  <path d="M78,78 V160 M168,78 V160 M600,78 V160" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 94, 'グラフ')}${tx(85, 94, 'アクション')}${tx(175, 94, 'メッセージ')}${tx(607, 94, '作者')}`;
  b += `\n  <rect x="10" y="102" width="740" height="24" fill="#cce4f7" stroke="#3399ff" stroke-dasharray="2 2"/>`;
  b += `\n  <path d="M23,114 V138" stroke="#000" stroke-width="2"/><circle cx="23" cy="114" r="4" fill="#000"/><circle cx="23" cy="138" r="4" fill="#000"/>`;
  b += `\n  <rect x="171" y="104" width="80" height="18" rx="2" fill="#c00"/>${tx(176, 118, 'ks/banana', { fill: '#fff', bold: 1, size: 12 })}${tx(262, 118, 'ほしいものリストを追加')}${tx(175, 142, '（これまでのコミット）')}`;
  b += `${tx(607, 118, 'your-name')}${tx(607, 142, 'someone')}`;
  b += `\n  <rect x="9" y="172" width="742" height="22" fill="#fff" stroke="#999"/>${tx(12, 188, 'SHA-1:', { mono: 1, size: 12 })}`;
  b += `\n  <rect x="9" y="204" width="742" height="94" fill="#fff" stroke="#999"/><path d="M400,205 V297 M460,205 V297 M510,205 V297 M590,205 V297 M670,205 V297" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 222, 'パス')}${tx(407, 222, '拡張子')}${tx(467, 222, '状態')}${tx(517, 222, '追加した行')}${tx(597, 222, '削除した行')}`;
  b += `\n  ${fileSel ? '<rect x="10" y="231" width="740" height="22" fill="#cce4f7" stroke="#3399ff" stroke-dasharray="2 2"/>' : ''}${tx(15, 246, 'practice/wishlist-ks.txt', { fill: BLUE })}${tx(407, 246, '.txt', { fill: BLUE })}${tx(467, 246, '追加', { fill: BLUE })}${tx(580, 246, '5', { fill: BLUE, anchor: 'end' })}${tx(660, 246, '0', { fill: BLUE, anchor: 'end' })}`;
  b += `\n  ${tx(10, 316, '2 件のリビジョンを表示中', { size: 12 })}${tx(220, 316, `1 件のリビジョンを選択、${fileSel ? 1 : 0} 件のファイルを選択しています。`, { size: 12 })}`;
  b += `\n  ${chk(10, 342, 'すべてのブランチ(A)')}${btn(9, 360, 110, '更新')}${btn(665, 360, 86, 'OK')}`;
  const B = { rec: { x: 10, y: 102, w: 740, h: 24, bx: 744, by: 108 }, file: { x: 10, y: 231, w: 740, h: 22, bx: 744, by: 237 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- プッシュ ----
const pushDialog = ({ file, n, branch, boxes, text, title, desc }) => {
  const W = 538, H = 545;
  let b = dlg(W, H, 'プッシュ - TortoiseGit');
  b += `\n  ${group(8, 46, 518, 130, 'Ref')}${chk(20, 76, 'すべてのブランチをプッシュ(P)')}`;
  b += `\n  ${tx(20, 108, 'ローカル(L):')}${combo(129, 91, 347, branch)}${btn(487, 91, 26, '▸')}`;
  b += `\n  ${tx(20, 150, 'リモート(R):')}${combo(129, 133, 347, branch)}${btn(487, 133, 26, '...')}`;
  b += `\n  ${group(8, 190, 518, 84, '宛先')}${radio(20, 222, 'リモート(M):', { on: 1 })}${combo(129, 205, 292, 'origin')}${btn(436, 203, 73, '管理(G)')}`;
  b += `\n  ${radio(20, 256, '任意のURL:')}${combo(129, 240, 380, '', { dis: 1 })}`;
  b += `\n  ${group(8, 296, 518, 190, 'オプション')}`;
  b += `\n  ${chk(20, 326, '占有ブランチに強制(W)')}${chk(215, 326, '強制(F) (force)')}`;
  b += `\n  ${chk(20, 346, 'タグを含める(T)')}${chk(20, 367, 'Putty 鍵の自動ロード(A)', { dis: 1 })}${chk(20, 388, '上流/追跡対象のリモートブランチに設定(S)')}`;
  b += `\n  ${chk(20, 409, 'このローカルブランチでのpushを常に指定のリモートアーカイブへ')}${chk(20, 430, 'このローカルブランチでのpushを常に指定のリモートブランチへ')}`;
  b += `\n  ${tx(20, 449, 'サブモジュール:')}${combo(215, 436, 175, '無し')}`;
  b += `\n  ${tx(20, 484, 'プッシュオプション(o):')}${combo(215, 466, 295, '')}`;
  b += `\n  ${btn(237, 507, 88, 'OK', { def: 1 })}${btn(340, 507, 82, 'キャンセル')}${btn(437, 507, 82, 'ヘルプ')}`;
  const B = {
    local: { x: 129, y: 91, w: 347, h: 26 }, remoteBranch: { x: 129, y: 133, w: 347, h: 26 },
    origin: { x: 129, y: 205, w: 292, h: 26 }, ok: { x: 237, y: 507, w: 88, h: 26 },
  };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// =============== 図の定義 ===============
const REPO = 'git-practice-exercise';

// 02 クローンのメニュー
folderMenu({ file: '08-02-step-clone-menu', branch: 'main', target: 'clone', n: 1,
  text: 'フォルダーの中の何もない場所で右クリックして、「Git Clone...」(クローン)を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（Git Clone...）',
  desc: 'エクスプローラーで「ドキュメント」フォルダーの何もない所を右クリックし、メニューの「Git Clone...」(クローン)を選ぶ。' });

// 03・04 クローンの画面
cloneDialog({ file: '08-03-step-clone-url', n: 2, boxes: ['url'],
  text: 'URL の欄に、演習用リポジトリの URL を入れる',
  title: 'TortoiseGit のクローン画面（URL の入力）',
  desc: '「クローン」の画面で、URL の欄に演習用リポジトリの URL（https://github.com/airi-practice/git-practice-exercise）を入れる。' });
cloneDialog({ file: '08-04-step-clone-ok', n: 3, boxes: ['dir', 'ok'],
  text: 'ディレクトリ(複製先)の欄の最後が git-practice-exercise になっていることを確かめて、OK を押す',
  title: 'TortoiseGit のクローン画面（複製先の確認と OK）',
  desc: '「クローン」の画面で、ディレクトリ(複製先)の欄が「…\\Documents\\git-practice-exercise」で終わっていることを確かめて、OK を押す。' });

// 05・06 プル
folderMenu({ file: '08-05-step-pull-menu', branch: 'main', target: 'pull', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Pull...(プル)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Pull...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Pull...」(プル)を選ぶ。` });
pullDialog({ file: '08-06-step-pull-ok', n: 2,
  text: 'リモート(Remote)が origin、リモートブランチ(取得するブランチ)が main になっていることを確かめて、OK を押す',
  title: 'TortoiseGit のプル画面（origin の main を取得する）',
  desc: '「プル」の画面で、リモート(Remote)が origin、リモートブランチ(取得するブランチ)が main になっているのを確かめて、OK を押す。' });

// 07〜10 ブランチを作る
folderMenu({ file: '08-07-step-branch-menu', branch: 'main', target: 'branch', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Create Branch...(ブランチを作成)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Create Branch...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Create Branch...」(ブランチを作成)を選ぶ。` });
branchDialog({ file: '08-08-step-branch-name-fruit', n: 2, name: 'ks/banana', base: 'HEAD (main)', boxes: ['name'],
  text: '名前の欄(Branch)に、自分のブランチ名(例: ks/banana)を入力する',
  title: 'TortoiseGit のブランチを作成する画面（名前の入力）',
  desc: '「ブランチを作る」画面で、名前の欄(Branch)に、自分のブランチ名(例: ks/banana)を入力する。' });
branchDialog({ file: '08-10-step-branch-switch-ok', n: 3, name: 'ks/banana', base: 'HEAD (main)', boxes: ['base', 'chk', 'ok'],
  text: '基点(Base)が HEAD (main) になっていることを確かめて、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す',
  title: 'TortoiseGit のブランチを作成する画面（切り替えのチェックと OK）',
  desc: '「ブランチを作る」画面で、基点(Base)が HEAD (main) になっているのを確かめ、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す。' });

// 11〜13 ファイルを作る
{
  const W = 520, H = 220;
  const fx = 36, fy = 104;
  const b = `${explorer(W, H, REPO, `ドキュメント > ${REPO}`)}\n  ${tile('folder', fx, fy, 'practice', { sel: true })}${tile('file', fx + 130, fy, '.gitignore')}${tile('file', fx + 260, fy, 'README.md')}`;
  outA('08-11-step-open-practice', W, H, `エクスプローラーで ${REPO} フォルダーを開いた画面`,
    `エクスプローラーで ${REPO} フォルダーの中身を開き、practice フォルダーをダブルクリックして開く。`, b, [
      { n: 1, ...TILE(fx, fy), text: `${REPO} フォルダーの中の practice フォルダーを開く(ダブルクリック)` },
    ]);
}
folderMenu({ file: '08-12-step-new-textfile', branch: 'ks/banana', target: 'new', n: 2,
  text: '右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（新規作成のテキスト ドキュメント）',
  desc: 'practice フォルダーの中の何もない所を右クリックし、メニューの「新規作成」の中にある「テキスト ドキュメント」を選ぶ。' });
{
  const W = 520, H = 220;
  const fx = 66, fy = 104;
  const b = `${explorer(W, H, 'practice', `ドキュメント > ${REPO} > practice`)}\n  ${tile('file', fx, fy, '.gitkeep')}${tile('file', fx + 190, fy, 'wishlist-ks.txt', { rename: true })}`;
  outA('08-13-step-file-name', W, H, 'エクスプローラーで新しいファイルの名前を入力する画面',
    '新しく作ったテキストファイルの名前の欄が編集中になっていて、wishlist-ks.txt と入れる。拡張子の .txt まで見える。', b, [
      { n: 3, x: fx + 190 - 33, y: fy + 58, w: 132, h: 26, text: '名前を wishlist-ks.txt にする' },
    ]);
}

// 体験②の手順4(同じ画面。メニューのブランチ名だけ ks/banana-2)
folderMenu({ file: '08-12b-step-new-textfile-2', branch: 'ks/banana-2', target: 'new', n: 2,
  text: '右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ',
  title: 'フォルダーを右クリックしたメニュー（新規作成のテキスト ドキュメント）',
  desc: 'practice フォルダーの中の何もない所を右クリックし、メニューの「新規作成」の中にある「テキスト ドキュメント」を選ぶ。メニューには、いま切り替えているブランチ ks/banana-2 の名前が付いている。' });

// 14・15 メモ帳
const WISH = ['ゲーミングPC', '世界一周の旅行', '大きなテレビ', 'おいしいお肉', '新しい自転車'];
notepad({ file: '08-14-step-write-wishlist', name: 'wishlist-ks.txt', lines: WISH, n: 4, boxes: ['body'],
  text: 'ファイルを開いて、「100万円あったら欲しいもの」を5つ書く。1行に1つずつ、改行で区切る',
  title: 'メモ帳で wishlist-ks.txt に5行書いた画面',
  desc: 'メモ帳で wishlist-ks.txt を開き、「100万円あったら欲しいもの」を1行に1つずつ、5行書く。' });
notepad({ file: '08-15-step-save-close', name: 'wishlist-ks.txt', lines: WISH, n: 5, boxes: ['header', 'save'], showMenu: true,
  text: '「ファイル」の「上書き保存」を選んで保存して、メモ帳を閉じる',
  title: 'メモ帳の「ファイル」メニュー（上書き保存）',
  desc: 'メモ帳の「ファイル」メニューを開いて「上書き保存」を選び、保存したらメモ帳を閉じる。' });

// 16〜18 コミット
folderMenu({ file: '08-16-step-commit-menu', branch: 'ks/banana', target: 'commit', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、Git Commit -> "ks/banana"...(コミットする)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Git Commit）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの Git Commit -> "ks/banana"...(コミットする)を選ぶ。メニューには、いま切り替えているブランチ ks/banana の名前が付いている。` });
commitDialog({ file: '08-17-step-commit-new-message', n: 2, branch: 'ks/banana', msg: 'ほしいものリストを追加',
  filePath: 'practice/wishlist-ks.txt', status: 'バージョン管理外', boxes: ['branch', 'msg'],
  text: '画面の左上の「コミット先」が自分のブランチになっていることを確かめて、メッセージ欄に「ほしいものリストを追加」と書く',
  title: 'TortoiseGit のコミット画面（ブランチの確認とメッセージ）',
  desc: 'コミットの画面で、左上のコミット先が ks/banana になっているのを確かめ、メッセージ欄に「ほしいものリストを追加」と書く。' });
commitDialog({ file: '08-18-step-commit-new-ok', n: 3, branch: 'ks/banana', msg: 'ほしいものリストを追加',
  filePath: 'practice/wishlist-ks.txt', status: 'バージョン管理外', boxes: ['row', 'commit'],
  text: '一覧に出た practice/wishlist-ks.txt にチェックを入れて、「コミット」ボタンを押す',
  title: 'TortoiseGit のコミット画面（ファイルのチェックとコミット）',
  desc: 'コミットの画面の一覧に、状態が「バージョン管理外」の practice/wishlist-ks.txt が出ている。チェックを入れて、コミットのボタンを押す。' });

// ---- 体験②の手順4(sample-menu.txt を新規作成してコミット)用。08-13〜18 は体験①(wishlist-ks.txt)の画面なので、別名で作る ----
{
  const W = 520, H = 220;
  const fx = 66, fy = 104;
  const b = `${explorer(W, H, 'practice', `ドキュメント > ${REPO} > practice`)}
  ${tile('file', fx, fy, '.gitkeep')}${tile('file', fx + 190, fy, 'sample-menu.txt', { rename: true })}`;
  outA('08-13b-step-file-name-menu', W, H, 'エクスプローラーで新しいファイルの名前を入力する画面（体験②）',
    '新しく作ったテキストファイルの名前の欄が編集中になっていて、sample-menu.txt と入れる。拡張子の .txt まで見える。', b, [
      { n: 3, x: fx + 190 - 33, y: fy + 58, w: 132, h: 26, text: '名前を sample-menu.txt にする' },
    ]);
}
{
  const W = 520, H = 220;
  const fx = 66, fy = 104;
  const b = `${explorer(W, H, 'practice', `ドキュメント > ${REPO} > practice`)}
  ${tile('file', fx, fy, '.gitkeep')}${tile('file', fx + 190, fy, 'wishlist-ks.txt', { rename: true })}`;
  outA('08-13a-step-file-name-wishlist', W, H, 'エクスプローラーで新しいファイルの名前を入力する画面（体験①）',
    '新しく作ったテキストファイルの名前の欄が編集中になっていて、wishlist-ks.txt と入れる。practice フォルダーの中には、はじめから入っている .gitkeep もある。拡張子の .txt まで見える。', b, [
      { n: 3, x: fx + 190 - 33, y: fy + 58, w: 132, h: 26, text: '名前を wishlist-ks.txt にする' },
    ]);
}
const MENU = ['ランチのメニュー', 'カレーライス', 'うどん'];
notepad({ file: '08-14b-step-write-menu', name: 'sample-menu.txt', lines: MENU, n: 4, boxes: ['body'],
  text: 'ファイルを開いて、ランチのメニューを3行書く。1行に1つずつ、改行で区切る',
  title: 'メモ帳で sample-menu.txt に3行書いた画面',
  desc: 'メモ帳で sample-menu.txt を開き、「ランチのメニュー」「カレーライス」「うどん」を1行に1つずつ、3行書く。' });
notepad({ file: '08-15b-step-save-close-menu', name: 'sample-menu.txt', lines: MENU, n: 5, boxes: ['header', 'save'], showMenu: true,
  text: '「ファイル」の「上書き保存」を選んで保存して、メモ帳を閉じる',
  title: 'メモ帳の「ファイル」メニュー（sample-menu.txt の上書き保存）',
  desc: 'メモ帳の「ファイル」メニューを開いて「上書き保存」を選び、保存したらメモ帳を閉じる。' });
commitDialog({ file: '08-17b-step-commit-menu-new-message', n: 7, branch: 'ks/banana-2', msg: 'sample-menu.txt を追加',
  filePath: 'practice/sample-menu.txt', status: 'バージョン管理外', boxes: ['branch', 'msg'],
  text: '画面の左上の「コミット先」が自分のブランチになっていることを確かめて、メッセージ欄に「sample-menu.txt を追加」と書く',
  title: 'TortoiseGit のコミット画面（体験②: ブランチの確認とメッセージ）',
  desc: 'コミットの画面で、左上のコミット先が ks/banana-2 になっているのを確かめ、メッセージ欄に「sample-menu.txt を追加」と書く。' });
commitDialog({ file: '08-18b-step-commit-menu-new-ok', n: 8, branch: 'ks/banana-2', msg: 'sample-menu.txt を追加',
  filePath: 'practice/sample-menu.txt', status: 'バージョン管理外', boxes: ['row', 'commit'],
  text: '一覧に出た practice/sample-menu.txt にチェックを入れて、「コミット」ボタンを押す',
  title: 'TortoiseGit のコミット画面（体験②: ファイルのチェックとコミット）',
  desc: 'コミットの画面の一覧に、状態が「バージョン管理外」の practice/sample-menu.txt が出ている。チェックを入れて、コミットのボタンを押す。' });

// 19〜21 ログ
folderMenu({ file: '08-19-step-log-menu', branch: 'ks/banana', target: 'log', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Show log(ログを表示)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Show log）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Show log」(ログを表示)を選ぶ。` });
logDialog({ file: '08-20-step-log-select', n: 2, fileSel: false, boxes: ['rec'],
  text: '一番上のコミット(いまコミットしたもの)を選ぶ',
  title: 'TortoiseGit のログ画面（一番上のコミットを選ぶ）',
  desc: 'ログの画面で、一番上のコミット「ほしいものリストを追加」(ks/banana のラベルが付いている)を選ぶ。' });
logDialog({ file: '08-21-step-log-dblclick', n: 3, fileSel: true, boxes: ['file'],
  text: '下の一覧に出た practice/wishlist-ks.txt を、ダブルクリックする',
  title: 'TortoiseGit のログ画面（ファイルをダブルクリック）',
  desc: 'ログの画面の下の一覧に、状態が「追加」の practice/wishlist-ks.txt が出ている。この行をダブルクリックする。' });

// 22〜24 プッシュ
folderMenu({ file: '08-22-step-push-menu', branch: 'ks/banana', target: 'push', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Push...(プッシュ)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Push...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Push...」(プッシュ)を選ぶ。` });
pushDialog({ file: '08-24-step-push-ok', n: 2, branch: 'ks/banana', boxes: ['local', 'remoteBranch', 'origin', 'ok'],
  text: 'ローカル(Local)とリモート(Remote)のブランチ名が、どちらも自分のブランチ(ks/banana)で、宛先のリモートが origin になっていることを確かめて、OK を押す。main になっていないか、必ず見る',
  title: 'TortoiseGit のプッシュ画面（宛先の確認と OK）',
  desc: 'プッシュの画面で、ローカル(送るブランチ)もリモート(送り先のブランチ名)も自分のブランチになっていて、宛先のリモートが origin になっているのを確かめて、OK を押す。main になっていないことを見る。' });

// =============== 体験②・③用の図(番号とブランチ名を、本文の手順に合わせて別名で作る) ===============
// 体験②の手順2（プル）は main に切り替えたあとなので、08-05・08-06 をそのまま使う。

// 体験②の手順1（main に切り替える）
folderMenu({ file: '08-30-step-switch-menu', branch: 'ks/banana', target: 'switch', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Switch/Checkout...(ブランチを切り替え)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Switch/Checkout...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Switch/Checkout...」(ブランチを切り替え)を選ぶ。メニューには、いま切り替えているブランチ ks/banana の名前が付いている。` });

// 体験②の手順3（ブランチを作る）
branchDialog({ file: '08-32-step-branch-name-2', n: 2, name: 'ks/banana-2', base: 'HEAD (main)', boxes: ['name'],
  text: '名前の欄(Branch)に、体験①のブランチ名の後ろに -2 を付けた名前(例: ks/banana-2)を入力する',
  title: 'TortoiseGit のブランチを作成する画面（ks/banana-2）',
  desc: '「ブランチを作る」画面で、名前の欄(Branch)に ks/banana-2 と入力する。基点は HEAD (main) のままにする。' });
branchDialog({ file: '08-10b-step-branch-switch-ok-2', n: 3, name: 'ks/banana-2', base: 'HEAD (main)', boxes: ['base', 'chk', 'ok'],
  text: '基点(Base)が HEAD (main) になっていることを確かめて、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す',
  title: 'TortoiseGit のブランチを作成する画面（体験②: 切り替えのチェックと OK）',
  desc: '「ブランチを作る」画面で、名前が ks/banana-2、基点(Base)が HEAD (main) になっているのを確かめ、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す。' });

// 体験②の手順4（ファイルを作ってコミット）。手順6 のメニュー
folderMenu({ file: '08-16b-step-commit-menu-new-2', branch: 'ks/banana-2', target: 'commit', n: 6,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、Git Commit -> "ks/banana-2"...(コミットする)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Git Commit）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの Git Commit -> "ks/banana-2"...(コミットする)を選ぶ。メニューには、いま切り替えているブランチ ks/banana-2 の名前が付いている。` });

// 体験②の手順5（書き換えてコミット）: 手順3(保存して閉じる)〜6
notepad({ file: '08-34b-step-edit-line2-save', name: 'sample-menu.txt', lines: ['ランチのメニュー', 'ラーメン', 'うどん'], n: 3, boxes: ['header', 'save'], showMenu: true,
  text: '「ファイル」の「上書き保存」を選んで保存して、メモ帳を閉じる',
  title: 'メモ帳の「ファイル」メニュー（書き換えた sample-menu.txt の上書き保存）',
  desc: 'メモ帳の「ファイル」メニューを開いて「上書き保存」を選び、保存したらメモ帳を閉じる。' });
folderMenu({ file: '08-35-step-commit-menu-2', branch: 'ks/banana-2', target: 'commit', n: 4,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、Git Commit -> "ks/banana-2"...(コミットする)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Git Commit）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの Git Commit -> "ks/banana-2"...(コミットする)を選ぶ。メニューには、いま切り替えているブランチ ks/banana-2 の名前が付いている。` });
commitDialog({ file: '08-36-step-commit-edit-message', n: 5, branch: 'ks/banana-2', msg: 'sample-menu.txt の2行目を書き換え',
  filePath: 'practice/sample-menu.txt', status: '変更あり', modified: true, boxes: ['branch', 'msg'],
  text: '画面の左上の「コミット先」が自分のブランチ(例: ks/banana-2)になっていることを確かめて、メッセージ欄に「sample-menu.txt の2行目を書き換え」と書く',
  title: 'TortoiseGit のコミット画面（体験②: 書き換えのメッセージ）',
  desc: 'コミットの画面で、左上のコミット先が ks/banana-2 になっているのを確かめ、メッセージ欄に「sample-menu.txt の2行目を書き換え」と書く。' });
commitDialog({ file: '08-37-step-commit-edit-ok', n: 6, branch: 'ks/banana-2', msg: 'sample-menu.txt の2行目を書き換え',
  filePath: 'practice/sample-menu.txt', status: '変更あり', modified: true, boxes: ['row', 'commit'],
  text: '一覧の practice/sample-menu.txt にチェックが入っていることを確かめて、「コミット」ボタンを押す',
  title: 'TortoiseGit のコミット画面（体験②: チェックとコミットボタン）',
  desc: 'コミットの画面の一覧で、状態が「変更あり」の practice/sample-menu.txt にチェックが入っているのを確かめて、「コミット」ボタンを押す。' });

// 体験②の手順6（プッシュ）と体験③の手順3（プッシュ）
folderMenu({ file: '08-22b-step-push-menu-2', branch: 'ks/banana-2', target: 'push', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Push...(プッシュ)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Push...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Push...」(プッシュ)を選ぶ。メニューには、いま切り替えているブランチ ks/banana-2 の名前が付いている。` });
pushDialog({ file: '08-24b-step-push-ok-2', n: 2, branch: 'ks/banana-2', boxes: ['local', 'remoteBranch', 'origin', 'ok'],
  text: 'ローカル(Local)とリモート(Remote)のブランチ名が、どちらも自分のブランチ(ks/banana-2)で、宛先のリモートが origin になっていることを確かめて、OK を押す。main になっていないか、必ず見る',
  title: 'TortoiseGit のプッシュ画面（体験②: 宛先の確認と OK）',
  desc: 'プッシュの画面で、ローカル(送るブランチ)もリモート(送り先のブランチ名)も自分のブランチになっていて、宛先のリモートが origin になっているのを確かめて、OK を押す。main になっていないことを見る。' });

// 体験③の手順1（②のブランチから、ブランチを作る）
folderMenu({ file: '08-07b-step-branch-menu-2', branch: 'ks/banana-2', target: 'branch', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Create Branch...(ブランチを作成)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Create Branch...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Create Branch...」(ブランチを作成)を選ぶ。メニューには、いま切り替えているブランチ ks/banana-2 の名前が付いている。` });
branchDialog({ file: '08-42-step-branch-name-3', n: 2, name: 'ks/banana-3', base: 'HEAD (ks/banana-2)', boxes: ['name'],
  text: '名前の欄(Branch)に、-3 を付けた名前(例: ks/banana-3)を入力する',
  title: 'TortoiseGit のブランチを作成する画面（名前の入力）',
  desc: '「ブランチを作る」画面で、名前の欄(Branch)に ks/banana-3 と入力する。基点は HEAD (ks/banana-2) になっている。' });
branchDialog({ file: '08-10c-step-branch-switch-ok-3', n: 3, name: 'ks/banana-3', base: 'HEAD (ks/banana-2)', boxes: ['base', 'chk', 'ok'],
  note: { x: 316, y: 161, s: '← HEAD (main) ではない' },
  text: '基点(Base)が HEAD (ks/banana-2) になっていることを確かめて、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す',
  title: 'TortoiseGit のブランチを作成する画面（体験③: 切り替えのチェックと OK）',
  desc: '「ブランチを作る」画面で、名前が ks/banana-3、基点(Base)が HEAD (ks/banana-2)、つまり②のブランチになっているのを確かめ、「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す。' });

// 体験③の手順2（4行目を追加してコミット）
const MENU4 = ['ランチのメニュー', 'ラーメン', 'うどん', 'デザート: プリン'];
notepad({ file: '08-44-step-add-line4', name: 'sample-menu.txt', lines: MENU4, n: 2, boxes: ['last'],
  text: '3行目「うどん」の最後で Enter キーを押して改行し、4行目に「デザート: 」と好きなデザートを書き足す(例: デザート: プリン)',
  title: 'メモ帳で sample-menu.txt に4行目を書き足した画面',
  desc: 'メモ帳で sample-menu.txt の3行目「うどん」の最後で改行し、4行目に「デザート: プリン」と書き足す。' });
notepad({ file: '08-44b-step-add-line4-save', name: 'sample-menu.txt', lines: MENU4, n: 3, boxes: ['header', 'save'], showMenu: true,
  text: '「ファイル」の「上書き保存」を選んで保存して、メモ帳を閉じる',
  title: 'メモ帳の「ファイル」メニュー（sample-menu.txt の上書き保存）',
  desc: 'メモ帳の「ファイル」メニューを開いて「上書き保存」を選び、保存したらメモ帳を閉じる。' });
folderMenu({ file: '08-45-step-commit-menu-3', branch: 'ks/banana-3', target: 'commit', n: 4,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、Git Commit -> "ks/banana-3"...(コミットする)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Git Commit）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの Git Commit -> "ks/banana-3"...(コミットする)を選ぶ。メニューには、いま切り替えているブランチ ks/banana-3 の名前が付いている。` });
commitDialog({ file: '08-46-step-commit-add-message', n: 5, branch: 'ks/banana-3', msg: 'sample-menu.txt に4行目を追加',
  filePath: 'practice/sample-menu.txt', status: '変更あり', modified: true, boxes: ['branch', 'msg'],
  text: '画面の左上の「コミット先」が自分のブランチ(例: ks/banana-3)になっていることを確かめて、メッセージ欄に「sample-menu.txt に4行目を追加」と書く',
  title: 'TortoiseGit のコミット画面（体験③: ブランチとメッセージ）',
  desc: 'コミットの画面で、左上のコミット先が ks/banana-3 になっているのを確かめ、メッセージ欄に「sample-menu.txt に4行目を追加」と書く。' });
commitDialog({ file: '08-47-step-commit-add-ok', n: 6, branch: 'ks/banana-3', msg: 'sample-menu.txt に4行目を追加',
  filePath: 'practice/sample-menu.txt', status: '変更あり', modified: true, boxes: ['row', 'commit'],
  text: '一覧の practice/sample-menu.txt にチェックが入っていることを確かめて、「コミット」ボタンを押す',
  title: 'TortoiseGit のコミット画面（体験③: チェックとコミットボタン）',
  desc: 'コミットの画面の一覧で、状態が「変更あり」の practice/sample-menu.txt にチェックが入っているのを確かめて、「コミット」ボタンを押す。' });
folderMenu({ file: '08-22c-step-push-menu-3', branch: 'ks/banana-3', target: 'push', n: 1,
  text: `${REPO} フォルダーの中の何もない場所で右クリックして、TortoiseGit → Push...(プッシュ)を選ぶ`,
  title: 'フォルダーを右クリックしたメニュー（Push...）',
  desc: `${REPO} フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Push...」(プッシュ)を選ぶ。メニューには、いま切り替えているブランチ ks/banana-3 の名前が付いている。` });
pushDialog({ file: '08-24c-step-push-ok-3', n: 2, branch: 'ks/banana-3', boxes: ['local', 'remoteBranch', 'origin', 'ok'],
  text: 'ローカル(Local)とリモート(Remote)のブランチ名が、どちらも自分のブランチ(ks/banana-3)で、宛先のリモートが origin になっていることを確かめて、OK を押す。main になっていないか、必ず見る',
  title: 'TortoiseGit のプッシュ画面（体験③: 宛先の確認と OK）',
  desc: 'プッシュの画面で、ローカル(送るブランチ)もリモート(送り先のブランチ名)も自分のブランチになっていて、宛先のリモートが origin になっているのを確かめて、OK を押す。main になっていないことを見る。' });
