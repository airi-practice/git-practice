// 06章（複数人での変更共有）の番号つき手順に、1手順ごとに付ける画面の模擬図（06-05〜）を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。画面の部品は build-tortoise-ch08-steps-a.js と同じ作り（写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch06-steps.js （docs/images/06-05〜 を書き出す）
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
      let at = cut > i / 2 ? cut + 1 : i;
      // 英数字の並びの途中では改行しない
      if (at < rest.length && rest.charCodeAt(at) < 256 && rest.charCodeAt(at - 1) < 256) {
        let k = at;
        while (k > 0 && rest.charCodeAt(k - 1) < 256 && rest[k - 1] !== ' ') k--;
        if (k > i / 3) at = k;
      }
      res.push(rest.slice(0, at));
      rest = rest.slice(at);
    }
  };
  const lines = [];
  notes.forEach((it) => wrap(`${it.n}. ${it.text}`).forEach((l, i) => lines.push(i === 0 ? l : '   ' + l)));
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
const SUBS = { pull: 'Pull...', push: 'Push...', branch: 'Create Branch...', log: 'Show log' };
const folderMenu = ({ file, branch, target, n, text, title, desc }) => {
  const W = 580;
  const commitLabel = `Git コミット(C) -> "${branch}"...`;
  const top = [{ s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-', { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' }, '-'];
  const rest = ['-', { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' }];
  const gitPart = (target === 'clone' || target === 'create')
    ? [{ s: 'Git クローン(複製)...', ic: '#d9a21b' }, { s: 'Git ここにリポジトリを作成(Y)...', ic: '#e0a33a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }]
    : [{ s: 'Git Sync...', ic: '#d9a21b' }, { s: commitLabel, ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }];
  const main = menu(300, [...top, ...gitPart, ...rest]);
  const sx = 302;
  const items = [];
  let H = main.H;
  let body = place(main, 0, 0);
  if (target === 'clone' || target === 'commit' || target === 'create') {
    const key = target === 'clone' ? 'Git クローン(複製)...' : target === 'create' ? 'Git ここにリポジトリを作成(Y)...' : commitLabel;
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
const cloneDialog = ({ file, n, url, dir, boxes, text, title, desc }) => {
  const W = 620, H = 424;
  let b = dlg(W, H, 'クローン - TortoiseGit');
  b += `\n  ${group(8, 46, 604, 142, '複製元と複製先')}`;
  b += `\n  ${tx(20, 86, 'URL:')}${combo(120, 68, 426, url)}${btn(558, 68, 44, '...')}`;
  b += `\n  ${tx(20, 142, 'ディレクトリ:')}${combo(120, 124, 426, dir)}${btn(558, 124, 44, '...')}`;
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
    line1: { x: 14, y: 70, w: W - 28, h: 24, bx: W - 22, by: 82 },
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
const commitDialog = ({ file, n, branch, msg, filePath, status, boxes, text, title, desc }) => {
  const W = 831, H = 789;
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, branch)}${chk(415, 53, '新しいブランチ')}`;
  b += `\n  ${group(8, 72, 814, 248, 'メッセージ(M):')}`;
  b += `\n  ${field(18, 90, 794, 137)}${tx(26, 112, msg, { size: 14 })}${tx(796, 240, '1/1', { anchor: 'end', size: 12 })}`;
  b += `\n  ${chk(20, 253, '最後のコミットをやり直し(L)')}${chk(20, 279, '著述日時を設定する(D)')}${chk(20, 305, '作者を設定(T)')}`;
  b += `\n  <rect x="212" y="289" width="420" height="24" fill="#f4f4f4" stroke="#ddd"/>${btn(663, 289, 150, 'Signed-off-by を追加 (S)')}`;
  b += `\n  ${group(8, 342, 814, 396, 'Changes made (F5: refresh, double-click on file for diff):')}`;
  b += `\n  ${S.flowText(20, 365, [{ s: 'チェック:', o: { size: 12 } }, { s: 'すべて(A)', o: { bold: 1 } }, { s: '無し(N)', o: { bold: 1 } }, { s: 'バージョン管理外', o: { bold: 1 } }, { s: 'バージョン管理下', o: { bold: 1 } }, { s: '追加', o: { fill: '#aaa' } }, { s: '削除', o: { fill: '#aaa' } }, { s: '変更', o: { fill: '#aaa' } }, { s: 'ファイル', o: { bold: 1 } }, { s: 'サブモジュール', o: { fill: '#aaa' } }].map((p) => ({ ...p, o: { size: 13, fill: TXT, ...p.o } })))}`;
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
    list: { x: 22, y: 376, w: 790, h: 56, bx: 10, by: 400 },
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
  b += `\n  <rect x="171" y="104" width="80" height="18" rx="2" fill="#c00"/>${tx(176, 118, 'ks/banana', { fill: '#fff', bold: 1, size: 12 })}${tx(262, 118, 'ほしいものリストを追加')}${tx(175, 142, '（これまでの記録）')}`;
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
const pushDialog = ({ file, n, branch, remote = 'origin', boxes, text, title, desc }) => {
  const W = 538, H = 545;
  let b = dlg(W, H, 'プッシュ - TortoiseGit');
  b += `\n  ${group(8, 46, 518, 130, 'Ref')}${chk(20, 76, 'すべてのブランチをプッシュ(P)')}`;
  b += `\n  ${tx(20, 108, 'ローカル(L):')}${combo(129, 91, 347, branch)}${btn(487, 91, 26, '▸')}`;
  b += `\n  ${tx(20, 150, 'リモート(R):')}${combo(129, 133, 347, branch)}${btn(487, 133, 26, '...')}`;
  b += `\n  ${group(8, 190, 518, 84, '宛先')}${radio(20, 222, 'リモート(M):', { on: 1 })}${combo(129, 205, 292, remote)}${btn(436, 203, 73, '管理(G)')}`;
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
    origin: { x: 129, y: 205, w: 292, h: 26 }, manage: { x: 436, y: 203, w: 73, h: 26 }, ok: { x: 237, y: 507, w: 88, h: 26 },
  };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// ---- プッシュの経過の画面 ----
const progressDialog = ({ file, n, ok, text, title, desc }) => {
  const W = 620, H = 250;
  let b = dlg(W, H, 'プッシュ - TortoiseGit');
  b += `\n  <rect x="10" y="44" width="600" height="146" fill="#fff" stroke="#8a8a8a"/>`;
  b += `\n  ${tx(20, 68, 'git.exe push --progress "origin" main:main', { mono: true })}`;
  if (ok) {
    b += `\n  ${tx(20, 100, 'Success', { mono: true, bold: true, fill: '#1b7a2a' })}`;
  } else {
    b += `\n  ${tx(20, 100, '! [rejected]        main -> main (fetch first)', { mono: true, bold: true, fill: '#b00020' })}`;
    b += `\n  ${tx(20, 126, 'Git did not exit cleanly (exit code 1)', { mono: true, fill: '#b00020' })}`;
  }
  b += `\n  ${btn(508, 204, 92, '閉じる(C)', { def: 1 })}`;
  const box = ok ? { x: 14, y: 84, w: 100, h: 24 } : { x: 14, y: 84, w: 400, h: 24 };
  outA(file, W, H, title, desc, b, [{ n, ...box, text }]);
};

// ---- 作り方が違う画面 ----
// 共有の置き場所を作る画面（Create Repository）
const createRepoDialog = ({ file, n, boxes, text, title, desc }) => {
  const W = 420, H = 190;
  let b = dlg(W, H, 'Create Repository - TortoiseGit');
  b += `
  ${chk(24, 82, 'Make it Bare', { on: 1 })}${tx(150, 82, '(記録だけの置き場所にする)')}`;
  b += `
  ${btn(138, 140, 88, 'OK', { def: 1 })}${btn(236, 140, 88, 'Cancel')}${btn(334, 140, 78, 'Help')}`;
  const B = { bare: { x: 18, y: 64, w: 126, h: 24 }, ok: { x: 138, y: 140, w: 88, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};
// 宛先を登録する設定の画面（本文の「名前の欄」「URL の欄」「保存」に合わせた再現。実際の画面の細部とは異なる場合がある）
const remoteSettings = ({ file, n, name, url, boxes, text, title, desc }) => {
  const W = 700, H = 380;
  let b = dlg(W, H, '設定 - TortoiseGit');
  b += `
  <rect x="8" y="42" width="190" height="288" fill="#fff" stroke="#999"/>`;
  b += `
  ${tx(18, 64, 'Git')}${tx(34, 88, 'リモート', { bold: 1 })}`;
  b += `
  <rect x="28" y="72" width="164" height="22" fill="#cce4f7"/>${tx(34, 88, 'リモート', { bold: 1 })}`;
  b += `
  ${group(208, 46, 484, 284, 'リモート')}`;
  b += `
  ${tx(222, 88, '名前:')}${field(300, 70, 370, 26)}${name ? tx(308, 88, name, { size: 14 }) : ''}`;
  b += `
  ${tx(222, 134, 'URL:')}${field(300, 116, 370, 26)}${url ? tx(308, 134, url, { size: 14 }) : ''}`;
  b += `
  ${btn(582, 168, 88, '保存')}`;
  b += `
  ${btn(430, 344, 88, 'OK', { def: 1 })}${btn(530, 344, 88, 'キャンセル')}`;
  const B = { name: { x: 300, y: 70, w: 370, h: 26 }, url: { x: 300, y: 116, w: 370, h: 26 }, save: { x: 582, y: 168, w: 88, h: 26 }, ok: { x: 430, y: 344, w: 88, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};

// =============== 図の定義（本文に出てくる順。番号は、本文の手順の番号と同じ） ===============
const SH = 'C:\\...\\sample-shared';
const FR = 'C:\\...\\sample-project-friend';
const L3 = ['青りんご', 'レモン', 'ぶどう', 'いちご'];
const FRIEND1 = ['友人が書いた行', ...L3];
const menuFig = (file, folder, branch, target, n, label, text, what) => folderMenu({ file, branch, target, n, text,
  title: `フォルダーを右クリックしたメニュー（${label}）`,
  desc: `${folder} の何もない所を右クリックし、メニューの${what}を選ぶ。` });
const pushMenu = (file, folder, n) => menuFig(file, folder, 'main', 'push', n, 'Push...',
  `${folder} フォルダの何もない場所を右クリックして、「TortoiseGit」の中の「Push...」(プッシュ)を選ぶ`, '「TortoiseGit」の中にある「Push...」(プッシュ)');
const commitMenu = (file, folder, n) => menuFig(file, folder, 'main', 'commit', n, 'Git コミット',
  `${folder} フォルダの何もない場所を右クリックして、「Git コミット」を選ぶ`, '「Git コミット」(記録する。メニューには、いま切り替えているブランチ main の名前が付いている)');
const commitFig = (file, n, msg, extra = '') => commitDialog({ file, n, branch: 'main', msg, filePath: 'memo.txt', status: '変更', boxes: ['msg', 'commit'],
  text: `メッセージの欄に「${msg}」と入れて、「コミット」を押す${extra}`,
  title: 'TortoiseGit のコミット画面（メッセージと「コミット」）',
  desc: `コミットの画面のメッセージ欄に「${msg}」と書き、一覧の memo.txt にチェックが入っているのを確かめて、「コミット」を押す。コミット先は main になっている。` });
const noteFig = (file, n, lines, box, text, desc, save = true) => notepad({ file, name: 'memo.txt', lines, n, boxes: save ? [box, 'save'] : [box], showMenu: save, text,
  title: 'メモ帳で memo.txt を開いた画面', desc });
const pushFig = (file, n, boxes, text, desc, remote) => pushDialog({ file, n, branch: 'main', remote, boxes, text,
  title: 'TortoiseGit のプッシュ画面', desc });

// ---- 準備 ----
folderMenu({ file: '06-05-step-prep-branch-menu', branch: 'main', target: 'commit', n: 1,
  text: 'sample-project フォルダの何もない場所を右クリックして、メニューの「Git コミット -> "main"...」の "main" の部分を見る',
  title: 'フォルダーを右クリックしたメニュー（Git コミット）',
  desc: 'sample-project の何もない所を右クリックしたメニューで、「Git コミット -> "main"...」の項目を見る。この項目の "main" の部分が、いま切り替えているブランチの名前である。' });
commitDialog({ file: '06-06-step-prep-commit-list', n: 2, branch: 'main', msg: '', filePath: 'memo.txt', status: '変更', boxes: ['list'],
  text: '「Git コミット」を選んで、開いた画面の一覧に、記録していない変更のあるファイルが出ていないか確かめる',
  title: 'TortoiseGit のコミット画面（記録していない変更の一覧）',
  desc: 'コミットの画面の下の一覧に、まだ記録していない変更のあるファイルが並ぶ。この例では memo.txt が出ている。一覧が空なら、すべて記録済みである。' });
notepad({ file: '06-07-step-prep-memo-lines', name: 'memo.txt', lines: L3, n: 3, boxes: ['body'], showMenu: false,
  text: 'memo.txt を開いて、3行以上あることを確かめる',
  title: 'メモ帳で memo.txt を開いた画面', desc: 'メモ帳で memo.txt を開くと、3行以上の文字が入っている。' });

// ---- 手順1: 共有の置き場所を作る ----
{
  const W = 520, H = 220, fx = 36, fy = 104;
  const b = `${explorer(W, H, 'ドキュメント', 'ドキュメント')}\n  ${tile('folder', fx, fy, 'sample-project')}${tile('folder', fx + 190, fy, 'sample-shared', { rename: true })}`;
  outA('06-08-step-shared-folder', W, H, 'エクスプローラーで sample-shared フォルダーを作る画面',
    'sample-project フォルダーと同じ場所に、sample-shared という名前の空のフォルダーを作る。名前の欄が編集中になっている。', b, [
      { n: 1, x: fx + 190 - 33, y: fy + 58, w: 132, h: 26, text: 'sample-project と同じ場所に、sample-shared という名前の空のフォルダを作る' },
    ]);
}
menuFig('06-09-step-create-menu', 'sample-shared フォルダ', 'main', 'create', 2, 'Git ここにリポジトリを作成',
  'sample-shared フォルダの中の何もない場所を右クリックして、「Git ここにリポジトリを作成」を選ぶ',
  '「Git ここにリポジトリを作成」(英語の表示では Git Create repository here...)');
createRepoDialog({ file: '06-10-step-create-bare', n: 3, boxes: ['bare', 'ok'],
  text: '「Make it Bare」(記録だけの置き場所にする)にチェックを入れて、OK を押す',
  title: 'TortoiseGit のリポジトリ作成画面（共有の置き場所）',
  desc: 'リポジトリを作成する画面で、Make it Bare(記録だけの置き場所にする)にチェックを入れて、OK を押す。' });

// ---- 手順2: プッシュ ----
pushMenu('06-11-step-push-menu', 'sample-project', 1);
pushFig('06-12-step-push-manage', 2, ['manage'], '「宛先」の「リモート(M)」の横にある「管理(G)」を押す',
  'プッシュの画面の「宛先」の欄で、「リモート(M)」の横にある「管理(G)」を押す。まだ宛先は登録されていない。', '');
remoteSettings({ file: '06-13-step-remote-input', n: 3, name: 'origin', url: SH, boxes: ['name', 'url'],
  text: '名前の欄に origin と入れる。URL の欄には、sample-shared フォルダの場所を入れる',
  title: '送り先を登録する設定の画面（名前と URL の入力）',
  desc: '設定の画面で、名前の欄に origin、URL の欄に sample-shared フォルダの場所を入れる。' });
remoteSettings({ file: '06-14-step-remote-save', n: 4, name: 'origin', url: SH, boxes: ['save', 'ok'],
  text: '「保存」を押して、「OK」で設定の画面を閉じる',
  title: '送り先を登録する設定の画面（保存）',
  desc: '設定の画面で、「保存」を押して送り先を登録し、「OK」で設定の画面を閉じる。' });
pushFig('06-15-step-push-ok', 5, ['origin', 'local', 'ok'], '「宛先」の「リモート(M)」が origin、「ローカル(L)」が main になっていることを確かめて、OK を押す',
  'プッシュの画面で、宛先のリモート(M)が origin、ローカル(L)が main になっているのを確かめて、OK を押す。');

// ---- 手順3: クローン ----
menuFig('06-16-step-clone-menu', '親フォルダ', 'main', 'clone', 1, 'Git クローン(複製)',
  '親フォルダ(sample-project と sample-shared が入っているフォルダ)の何もない場所を右クリックして、「Git クローン(複製)」を選ぶ',
  '「Git クローン(複製)」(英語の表示では Git Clone...)');
cloneDialog({ file: '06-17-step-clone-url', n: 2, url: SH, dir: SH, boxes: ['url'],
  text: 'URL の欄に、sample-shared フォルダの場所を入れる',
  title: 'TortoiseGit のクローン画面（URL の入力）',
  desc: 'クローンの画面で、URL(複製元)の欄に sample-shared フォルダの場所を入れる。' });
cloneDialog({ file: '06-18-step-clone-dir', n: 3, url: SH, dir: FR, boxes: ['dir', 'ok'],
  text: '「ディレクトリ」の欄に、複製先の場所を入れて、OK を押す',
  title: 'TortoiseGit のクローン画面（複製先と OK）',
  desc: 'クローンの画面で、ディレクトリ(複製先)の欄に、複製先の場所を入れて、OK を押す。' });

// ---- 手順4: 友人役としてプッシュ ----
noteFig('06-19-step-friend-memo', 1, FRIEND1, 'line1',
  'sample-project-friend フォルダの中の memo.txt を開いて、先頭に「友人が書いた行」のような、あとで見分けがつく1行を書き足して保存する',
  'メモ帳で sample-project-friend の memo.txt の先頭に「友人が書いた行」と1行書き足し、「ファイル」の「上書き保存」で保存する。');
commitMenu('06-20-step-friend-commit-menu', 'sample-project-friend', 2);
commitFig('06-21-step-friend-commit-dialog', 3, '友人の行を追加');
pushMenu('06-22-step-friend-push-menu', 'sample-project-friend', 4);
pushFig('06-23-step-friend-push-ok', 5, ['origin', 'ok'], '「宛先」の「リモート(M)」が origin になっているのを確かめて、OK を押す',
  'プッシュの画面で、宛先のリモート(M)が origin になっているのを確かめて、OK を押す。クローンしたフォルダなので、origin は最初から入っている。');

// ---- 手順5: プル ----
menuFig('06-24-step-pull-menu', 'sample-project フォルダ', 'main', 'pull', 1, 'Pull...',
  'sample-project フォルダの何もない場所を右クリックして、「TortoiseGit」の中の「Pull...」(プル)を選ぶ',
  '「TortoiseGit」の中にある「Pull...」(プル)');
pullDialog({ file: '06-25-step-pull-ok', n: 2,
  text: '「リモート(R)」が origin、「リモートブランチ(B)」が main になっていることを確かめて、OK を押す',
  title: 'TortoiseGit のプル画面',
  desc: 'プルの画面で、リモート(R)が origin、リモートブランチ(B)が main になっているのを確かめて、OK を押す。' });
noteFig('06-26-step-pull-memo', 3, FRIEND1, 'line1',
  'sample-project フォルダの memo.txt を開いて、先頭に友人役の行が入っているか確かめる',
  'メモ帳で sample-project の memo.txt を開くと、先頭に友人役が書いた行が入っている。', false);

// ---- 実際に試す ----
noteFig('06-27-step-try-mine-write', 1, [...FRIEND1, 'あなたの行'], 'last',
  'sample-project の memo.txt の末尾に「あなたの行」と1行書き足して、保存する',
  'メモ帳で sample-project の memo.txt の末尾に「あなたの行」と1行書き足し、「ファイル」の「上書き保存」で保存する。');
commitFig('06-28-step-try-mine-commit', 2, 'あなたの行を追加');
noteFig('06-29-step-try-friend-write', 3, ['友人の別の行', ...FRIEND1], 'line1',
  'sample-project-friend の memo.txt の先頭に「友人の別の行」と1行書き足して、保存する',
  'メモ帳で sample-project-friend の memo.txt の先頭に「友人の別の行」と1行書き足し、「ファイル」の「上書き保存」で保存する。');
commitFig('06-30-step-try-friend-commit', 4, '友人の別の行を追加');
pushFig('06-31-step-try-friend-push', 5, ['origin', 'ok'], 'sample-project-friend で、「TortoiseGit」の中の「Push...」を選び、OK を押してプッシュする',
  'sample-project-friend のプッシュの画面で、宛先のリモート(M)が origin になっているのを確かめて、OK を押す。');
pushFig('06-32-step-try-mine-push', 6, ['origin', 'ok'], 'sample-project で、「TortoiseGit」の中の「Push...」を選び、OK を押してプッシュする',
  'sample-project のプッシュの画面で、宛先のリモート(M)が origin になっているのを確かめて、OK を押す。');
pullDialog({ file: '06-33-step-try-pull', n: 8,
  text: 'sample-project で、「TortoiseGit」の中の「Pull...」を選び、OK を押してプルする',
  title: 'TortoiseGit のプル画面（友人役の記録を取り込む）',
  desc: 'sample-project のプルの画面で、リモート(R)が origin、リモートブランチ(B)が main になっているのを確かめて、OK を押す。' });
noteFig('06-34-step-try-memo', 9, ['友人の別の行', ...FRIEND1, 'あなたの行'], 'body',
  'sample-project の memo.txt を開いて、先頭に友人役の行、末尾にあなたの行が入っているか確かめる',
  'メモ帳で sample-project の memo.txt を開くと、先頭に友人役の行、末尾にあなたの行の、両方が入っている。', false);
pushFig('06-35-step-try-again-push', 10, ['origin', 'ok'], 'sample-project で、もう一度プッシュする',
  'sample-project のプッシュの画面で、宛先のリモート(M)が origin になっているのを確かめて、OK を押す。');

// ---- プッシュの経過の画面（結果の確認） ----
progressDialog({ file: '06-36-step-push-success', n: 6, ok: true,
  text: '経過の画面に Success（成功）と出ているのを確かめて、画面を閉じる',
  title: 'プッシュの経過の画面（成功）',
  desc: 'プッシュの経過の画面に、緑の文字で Success と出ている。これが出れば、プッシュは成功している。' });
progressDialog({ file: '06-37-step-friend-push-success', n: 6, ok: true,
  text: '経過の画面に Success（成功）と出ているのを確かめて、画面を閉じる',
  title: 'プッシュの経過の画面（成功）',
  desc: '友人役のプッシュの経過の画面に、緑の文字で Success と出ている。これが出れば、プッシュは成功している。' });
progressDialog({ file: '06-38-step-try-rejected', n: 7, ok: false,
  text: '経過の画面に rejected（拒否された）と出ているのを確かめる',
  title: 'プッシュの経過の画面（拒否された）',
  desc: 'プッシュの経過の画面に、赤い文字で rejected と出ている。Success とは出ず、プッシュは拒否されたことが分かる。' });
