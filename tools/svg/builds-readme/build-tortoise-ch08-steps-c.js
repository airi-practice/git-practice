// 08章（体験③: ks/banana-2 から ks/banana-3 を作って PR を重ねる）の「手を動かす」で、1手順ごとに付ける画面の模擬図を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。TortoiseGit・メモ帳の部品は build-tortoise-ch04-steps.js、
// GitHub の部品は tools/svg/github-mock.js と build-github-screens.js と同じ作り（写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch08-steps-c.js （docs/images/08-42〜08-58 を書き出す）
const M = require('../github-mock');
const S = M.S;
const { t, svg, write } = S;
const { G, W: GW, gt, cw, bw, bar, caret, line, btn: gbtn, avatar, icon, frame, appHeader, repoTitle, repoTabs, prHead, prTabs, comment, sidebar } = M;

const BG = '#f0f0f0', TXT = '#1a1a1a', DIS = '#8a8a8a', ACC = '#0067c0';
const tx = (x, y, s, o = {}) => t(x, y, s, { size: 13, fill: TXT, ...o });

// ---- TortoiseGit の部品（build-tortoise-ch04-steps.js と同じ） ----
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
const radio = (x, y, label, o = {}) =>
  `<circle cx="${x + 7}" cy="${y - 5}" r="7" fill="#fff" stroke="${o.on ? ACC : '#444'}"/>` +
  (o.on ? `<circle cx="${x + 7}" cy="${y - 5}" r="4.5" fill="${ACC}"/>` : '') + tx(x + 22, y, label);

// 図の下に、赤い枠・番号の丸・番号付きの説明の行を付けて書き出す（ch04 の outA と同じ。説明は画面の幅で折り返す）
// items: { n, x, y, w, h, text, bx, by }。w がある項目は赤い枠と丸、text がある項目だけ説明の行
const outA = (name, W, H, title, desc, body, items) => {
  const W2 = Math.max(W, 480);
  let b = body;
  items.forEach((it) => {
    if (!it.w) return;
    b += `\n  ${S.hl(it)}<circle cx="${it.bx ?? it.x}" cy="${it.by ?? it.y}" r="11" fill="${S.RED}"/>${t(it.bx ?? it.x, (it.by ?? it.y) + 5, String(it.n), { size: 13, bold: true, fill: '#fff', anchor: 'middle' })}`;
  });
  const notes = items.filter((it) => it.text);
  const LIM = W2 - 40;
  const cwid = (ch) => (ch.charCodeAt(0) < 256 ? 8.6 : 15.2);
  const wrap = (str) => {
    const res = [];
    let rest = str;
    for (;;) {
      let w = 0, i = 0;
      while (i < rest.length && w + cwid(rest[i]) <= LIM) { w += cwid(rest[i]); i++; }
      if (i >= rest.length) { res.push(rest); return res; }
      const win = rest.slice(0, i);
      const cut = Math.max(win.lastIndexOf('、'), win.lastIndexOf('。'), win.lastIndexOf('」'), win.lastIndexOf('て'));
      const at = cut > i / 2 ? cut + 1 : i;
      res.push(rest.slice(0, at));
      rest = rest.slice(at);
    }
  };
  const lines = [];
  notes.forEach((it) => wrap(`${it.n}. ${it.text}`).forEach((l, i) => lines.push(i === 0 ? l : '   ' + l)));
  const LH = lines.length * 24 + 16;
  b += `\n  <rect x="0.5" y="${H}" width="${W2 - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  lines.forEach((l, i) => { b += `\n  ${S.note({ x: 14, y: H + 26 + i * 24, n: '', text: l })}`; });
  write(name, svg({ W: W2, H: H + LH, title, desc, body: `  ${b}` }));
};
// 赤い補足の文字（枠のそばの注記）
const redNote = (x, y, s, anchor) => t(x, y, s, { size: 13, bold: true, fill: S.RED_TEXT, anchor });

// ---- 右クリックメニュー（フォルダーの何もない所） ----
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

{
  const branch = 'ks/banana-3', W = 540;
  const commitLabel = `Git Commit -> "${branch}"...`;
  const main = menu(340, [
    { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
    { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
    { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
    { s: 'Git 同期(N)...', ic: '#d9a21b' }, { s: commitLabel, ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
  ]);
  const cy = main.pos[commitLabel];
  outA('08-45-step-commit-menu-3', W, main.H, 'フォルダーを右クリックしたメニュー（Git Commit）',
    'git-practice-exercise フォルダーの何もない所を右クリックし、メニューの Git Commit -> "ks/banana-3"... を選ぶ。メニューには、いま切り替えているブランチ ks/banana-3 の名前が付いている。',
    place(main, 0, 0), [
      { n: 1, x: 4, y: cy, bx: 322, by: cy + RH / 2, w: 332, h: RH, text: '右クリックして、Git Commit -> "ks/banana-3"... を選ぶ' },
    ]);
}

// ---- ブランチを作成の画面 ----
const branchDialog = ({ file, n, name, boxes, text, title, desc, extra = '' }) => {
  const W = 510, H = 420;
  let b = dlg(W, H, 'ブランチを作成 - TortoiseGit');
  b += `\n  ${group(8, 46, 494, 66, '名前(N)')}${tx(30, 77, 'ブランチ')}${field(143, 58, 300, 26)}${tx(151, 76, name, { size: 14 })}`;
  b += `\n  ${group(8, 126, 494, 148, '基点')}${radio(20, 160, 'HEAD (ks/banana-2)', { on: 1 })}`;
  b += `\n  ${radio(20, 190, 'ブランチ(B)')}${combo(143, 174, 300, 'main')}${btn(460, 174, 30, '...')}`;
  b += `\n  ${radio(20, 220, 'タグ(T)')}${combo(143, 205, 300, '')}`;
  b += `\n  ${radio(20, 250, 'コミット(C)')}${combo(143, 235, 300, '')}${btn(460, 235, 30, '...')}`;
  b += `\n  ${group(8, 290, 494, 50, 'オプション')}${chk(20, 322, '追跡(K)', { dis: 1 })}${chk(155, 322, '強制(F)')}${chk(275, 322, '新しいブランチに切り替える(S)', { on: 1 })}`;
  b += `\n  ${group(8, 346, 494, 66, '説明')}<rect x="18" y="354" width="456" height="44" fill="#fff" stroke="#8a8a8a"/><rect x="474" y="354" width="18" height="44" fill="#f0f0f0" stroke="#ddd"/>`;
  b += `\n  ${btn(212, 378, 88, 'OK', { def: 1 })}${btn(314, 378, 88, 'キャンセル')}${btn(416, 378, 82, 'ヘルプ')}`;
  b += extra;
  const B = { name: { x: 143, y: 58, w: 300, h: 26 }, base: { x: 14, y: 142, w: 190, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};
branchDialog({ file: '08-42-step-branch-name-3', n: 2, name: 'ks/banana-3', boxes: ['name'],
  text: '名前の欄(Branch)に ks/banana-3 と入力する',
  title: 'TortoiseGit のブランチを作成する画面（名前の入力）',
  desc: '「ブランチを作成」の画面で、名前の欄(Branch)に ks/banana-3 と入力する。基点は HEAD (ks/banana-2) になっている。' });
branchDialog({ file: '08-43-step-branch-base-2', n: 3, name: 'ks/banana-3', boxes: ['base'],
  text: '基点(Base)が HEAD (ks/banana-2) になっていることを確かめる。HEAD (main) ではない',
  extra: `\n  ${redNote(212, 160, '← HEAD (main) ではない')}`,
  title: 'TortoiseGit のブランチを作成する画面（基点の確認）',
  desc: '「ブランチを作成」の画面で、基点(Base)が HEAD (ks/banana-2) になっていることを確かめる。HEAD (main) ではない。' });

// ---- メモ帳 ----
{
  const W = 560, H = 250;
  const lines = ['ランチのメニュー', 'ラーメン', 'うどん', 'デザート: プリン'];
  let b = dlg(W, H, 'sample-menu.txt - メモ帳');
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '4 行、10 列', { size: 12 })}`;
  outA('08-44-step-add-line4', W, H, 'メモ帳で sample-menu.txt に4行目を付け足した画面',
    'メモ帳で sample-menu.txt の末尾に4行目「デザート: プリン」を付け足し、「ファイル」の「上書き保存」で保存する。', b, [
      { n: 2, x: 14, y: 142, w: W - 28, h: 24, bx: W - 22, by: 154, text: '4行目に「デザート: プリン」と書き足して、「ファイル」→「上書き保存」で保存する' },
      { n: 2, x: 6, y: 36, w: 84, h: 24, bx: 96, by: 33 },
    ]);
}

// ---- コミット画面 ----
const commitDialog = ({ file, n, msg, boxes, text, title, desc }) => {
  const W = 831, H = 789, branch = 'ks/banana-3', path = 'practice/sample-menu.txt';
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
  b += `\n  <rect x="24" y="410" width="778" height="20" fill="#d9d9d9"/>${chk(26, 424, '', { on: 1 })}<rect x="43" y="412" width="14" height="16" fill="#fff" stroke="#888"/><path d="M46,418 h8 M46,422 h8" stroke="#c0c" stroke-width="1.5"/>${tx(60, 424, path)}${tx(560, 424, '変更')}`;
  b += `\n  <path d="M44,650 H606" stroke="#999" stroke-width="3"/>`;
  b += `\n  ${chk(20, 688, 'ステージングを使用（実験的)(O)')}${chk(20, 710, 'バージョン管理外のファイルを表示(U)', { on: 1 })}${chk(20, 730, 'サブモジュールを自動的に選択しない')}`;
  b += `\n  ${tx(812, 676, '選択ファイル数 1、全体ファイル数 1', { size: 12, anchor: 'end' })}`;
  b += `\n  ${chk(20, 758, 'プロジェクト全体を表示(W)', { dis: 1 })}${chk(20, 778, 'メッセージのみ (Y)')}`;
  b += `\n  ${btn(511, 758, 98, 'コミット(O)', { def: 1 })}<rect x="609" y="758" width="20" height="26" fill="#fdfdfd" stroke="#adadad"/><path d="M614,769 l5,5 l5,-5" stroke="#555" fill="none"/>${btn(644, 758, 84, 'キャンセル')}${btn(741, 758, 82, 'ヘルプ')}`;
  const B = {
    branch: { x: 90, y: 38, w: 130, h: 20, bx: 224, by: 38 },
    msg: { x: 18, y: 90, w: 794, h: 137 },
    chk: { x: 22, y: 409, w: 26, h: 22, bx: 11, by: 420 },
    commit: { x: 511, y: 758, w: 98, h: 26 },
  };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};
commitDialog({ file: '08-46-step-commit-add-message', n: 2, msg: 'sample-menu.txt に4行目を追加', boxes: ['branch', 'msg'],
  text: '左上のコミット先が ks/banana-3 になっているのを確かめて、メッセージ欄に「sample-menu.txt に4行目を追加」と入力する',
  title: 'TortoiseGit のコミット画面（ブランチとメッセージ）',
  desc: 'コミットの画面で、左上のコミット先が ks/banana-3 になっているのを確かめ、メッセージ欄に「sample-menu.txt に4行目を追加」と入力する。' });
commitDialog({ file: '08-47-step-commit-add-ok', n: 3, msg: 'sample-menu.txt に4行目を追加', boxes: ['chk', 'commit'],
  text: '一覧の practice/sample-menu.txt にチェックが入っているのを確かめて、「コミット」を押す',
  title: 'TortoiseGit のコミット画面（チェックとコミットボタン）',
  desc: 'コミットの画面で、一覧の practice/sample-menu.txt（状態: 変更）にチェックが入っているのを確かめ、「コミット」ボタンを押す。' });

// ---- プッシュの画面 ----
{
  const W = 510, H = 330;
  let b = dlg(W, H, 'プッシュ - TortoiseGit');
  b += `\n  ${group(8, 46, 494, 96, 'リモートに送る内容')}${tx(30, 79, 'ローカル:')}${combo(200, 62, 280, 'ks/banana-3')}`;
  b += `\n  ${tx(30, 115, 'リモート(ブランチ名):')}${combo(200, 98, 280, 'ks/banana-3')}`;
  b += `\n  ${group(8, 158, 494, 70, '送り先')}${chk(20, 197, 'リモート(R):', { on: 1 })}${combo(200, 180, 200, 'origin')}${btn(412, 181, 70, '管理...')}`;
  b += `\n  ${group(8, 244, 494, 44, 'オプション')}${chk(20, 272, '強制(F)')}${chk(155, 272, 'タグを送る(T)')}`;
  b += `\n  ${btn(212, 298, 88, 'OK', { def: 1 })}${btn(314, 298, 88, 'キャンセル')}${btn(416, 298, 82, 'ヘルプ')}`;
  outA('08-48-step-push-branches-3', W, H, 'TortoiseGit のプッシュ画面（ローカルとリモートのブランチ名）',
    'プッシュの画面で、ローカルとリモート(ブランチ名)の両方が ks/banana-3 になっているのを確かめる。', b, [
      { n: 2, x: 200, y: 62, w: 280, h: 26, bx: 190, by: 62, text: 'ローカルとリモート(ブランチ名)の両方が ks/banana-3 になっているのを確かめる' },
      { n: 2, x: 200, y: 98, w: 280, h: 26, bx: 190, by: 98 },
    ]);
}

// ---- GitHub: PR を作る画面 ----
const URL = 'https://github.com/your-org/git-practice-exercise';
const CRUMB = ['your-org', 'git-practice-exercise'];
const gout = (name, H, title, desc, body, items) => outA(name, GW, H, title, desc, body, items);

// base と compare の2つのボタンの行。list=true なら、base のブランチ一覧を開く
const baseRow = (base, compare) => {
  const bwBase = bw('base: ' + base), cx = 40 + bwBase + 50, bwCmp = bw('compare: ' + compare);
  const s = `\n  ${bar(40, 186, bwBase, 34, G.head)}${gt(52, 208, 'base: ' + base, { bold: true })}${caret(40 + bwBase - 16, 200)}` +
    `<path d="M${cx - 16},203 H${cx - 38} M${cx - 32},197 l-6,6 l6,6" stroke="${G.sub}" stroke-width="2" fill="none"/>` +
    `${bar(cx, 186, bwCmp, 34, G.head)}${gt(cx + 12, 208, 'compare: ' + compare, { bold: true })}${caret(cx + bwCmp - 16, 200)}`;
  return { s, cx, bwBase, bwCmp };
};
const intro = () => `\n  ${gt(40, 142, 'Open a pull request', { size: 24 })}${gt(40, 168, 'Create a new pull request by comparing changes across two branches.', { size: 13, fill: G.sub })}`;

// ブランチ一覧が開いた画面（49・50）。selected=true で ks/banana-2 の行を選ぶ
const baseListScreen = (name, n, selected, title, desc) => {
  const H = 500;
  const r = baseRow('main', 'ks/banana-3');
  let b = frame(H, `${URL}/compare/main...ks/banana-3`) + appHeader(CRUMB) + intro() + r.s;
  b += `\n  ${bar(40, 226, 320, 250, '#ffffff', G.line, 8)}${gt(56, 252, 'Choose a base branch', { bold: true })}${bar(54, 264, 292, 30)}${icon.magnifier(62, 271)}${gt(86, 284, 'Filter branches', { size: 13, fill: G.sub })}`;
  b += `${gt(66, 322, 'Branches', { size: 13, bold: true })}<rect x="60" y="328" width="62" height="3" rx="1.5" fill="${G.tab}"/>${gt(150, 322, 'Tags', { size: 13, fill: G.sub })}${line(41, 332, 359, 332)}`;
  b += `${gt(62, 360, '✔', { size: 14 })}${gt(86, 360, 'main', { size: 14 })}${gt(86, 392, 'ks/banana', { size: 14 })}<rect x="42" y="404" width="316" height="32" fill="#ddf4ff"/>${gt(86, 426, 'ks/banana-2', { size: 14, bold: true })}${gt(86, 458, 'ks/banana-3', { size: 14, fill: G.sub })}`;
  if (selected) {
    b += `\n  ${redNote(372, 426, '← main ではなく、これを選ぶ')}`;
    gout(name, H, title, desc, b, [{ n, x: 42, y: 404, w: 316, h: 32, text: '一覧から ks/banana-2 を選ぶ。main ではない' }]);
  } else {
    gout(name, H, title, desc, b, [{ n, x: 40, y: 186, w: r.bwBase, h: 34, text: '「base: main」のボタンを押して、ブランチの一覧を開く' }]);
  }
};
baseListScreen('08-49-step-pr-base-button', 2, false, 'GitHub の PR を作る画面（取り込み先のボタン）',
  'PR を作る画面で、「base: main」のボタンを押すと、ブランチの一覧が開く。');
baseListScreen('08-50-step-pr-base-select', 3, true, 'GitHub の PR を作る画面（取り込み先の選択）',
  '開いたブランチの一覧から ks/banana-2 の行を選ぶ。main ではない。');

// PR の作成フォーム（51〜53）
const TITLE3 = '演習③: sample-menu.txt に4行目を追加';
const BODY3 = ['演習③のPRです。', 'practice/sample-menu.txt に4行目を追加しました。', '取り込み先は、②のブランチ(ks/banana-2)です。', '', '---', '【講師向け】確認後の後片付け', '1. 「Delete branch」を押して、ブランチを削除する'];
const form = (name, title, desc, o) => {
  const H = 650;
  const r = baseRow('ks/banana-2', 'ks/banana-3');
  let b = frame(H, `${URL}/compare/ks/banana-2...ks/banana-3`) + appHeader(CRUMB) + intro() + r.s;
  b += `${gt(40, 244, '✔ Able to merge.', { size: 13, bold: true, fill: G.open })}${gt(160, 244, 'These branches can be automatically merged.', { size: 13, fill: G.sub })}`;
  b += `\n  ${avatar(58, 288, 18, 'ks')}${bar(88, 266, 532, 40)}${gt(102, 292, o.title, { fill: o.title === TITLE3 ? G.text : G.text })}`;
  b += `\n  ${bar(88, 320, 532, 250)}<path d="M89,356 v-30 a5,5 0 0 1 5,-5 h520 a5,5 0 0 1 5,5 v30 z" fill="${G.head}"/>${line(89, 356, 619, 356)}${gt(104, 344, 'Write', { bold: true })}${gt(160, 344, 'Preview', { fill: G.sub })}`;
  b += `${gt(104, 386, 'H', { bold: true, fill: G.sub })}${gt(134, 386, 'B', { bold: true, fill: G.sub })}${gt(162, 386, 'I', { fill: G.sub })}${gt(190, 386, '“', { bold: true, fill: G.sub })}${gt(214, 386, '<>', { mono: 1, fill: G.sub })}${gt(246, 386, 'link', { size: 13, fill: G.sub })}${gt(290, 386, '• list', { size: 13, fill: G.sub })}${line(89, 398, 619, 398)}`;
  if (o.body.length === 0) b += gt(104, 416, 'Add your description here...', { size: 13, fill: G.sub });
  o.body.forEach((l, i) => { b += gt(104, 416 + i * 19, l, { size: 13 }); });
  b += `${line(89, 544, 619, 544)}${gt(104, 562, 'Markdown is supported', { size: 12, fill: G.sub })}${gt(610, 562, 'Paste, drop, or click to add files', { size: 12, fill: G.sub, anchor: 'end' })}`;
  b += `\n  ${gbtn(436, 586, 150, 'Create pull request')}${bar(586, 586, 34, 32, G.green, '#1b7f37')}${caret(597, 600, '#fff')}`;
  b += `\n  ${sidebar(650, 262)}`;
  gout(name, H, title, desc, b, o.items(r));
};
form('08-51-step-pr-base-compare-3', 'GitHub の PR を作る画面（base と compare の確認）',
  'base が ks/banana-2、compare が ks/banana-3 に切り替わった PR の作成画面。base が main のままでないことを確かめる。', {
    title: 'sample-menu.txt に4行目を追加', body: [],
    items: (r) => [
      { n: 4, x: 40, y: 186, w: r.bwBase, h: 34, text: 'base が ks/banana-2、compare が ks/banana-3 になっているのを確かめる' },
      { n: 4, x: r.cx, y: 186, w: r.bwCmp, h: 34 },
    ],
  });
form('08-52-step-pr-title-body-3', 'GitHub の PR を作る画面（タイトルと説明）',
  'PR の作成画面で、タイトルの欄に「演習③: sample-menu.txt に4行目を追加」、説明の欄に決められた説明を入れる。', {
    title: TITLE3, body: BODY3,
    items: () => [
      { n: 5, x: 88, y: 266, w: 532, h: 40, text: 'タイトルの欄と説明の欄に、決められた文章を入れる' },
      { n: 5, x: 88, y: 320, w: 532, h: 250 },
    ],
  });
form('08-53-step-pr-create-3', 'GitHub の PR を作る画面（Create pull request）',
  'タイトルと説明を入れたら、緑の「Create pull request」ボタンを押す。', {
    title: TITLE3, body: BODY3,
    items: () => [
      { n: 6, x: 436, y: 586, w: 150, h: 32, text: '緑の「Create pull request」を押す' },
    ],
  });

// ---- PR のページ（54〜56） ----
const thirdPr = () => {
  const h = prHead(146, TITLE3, '14', 'Open', 'ks/banana-2', 'ks/banana-3');
  const c = comment(262, 'ks commented now', ['演習③のPRです。', 'practice/sample-menu.txt に4行目を追加しました。', '取り込み先は、②のブランチ(ks/banana-2)です。']);
  return { h, c, top: `${h.svg}${prTabs(236, 'conv')}${c.svg}${sidebar(650, 262)}`, y2: 262 + c.h + 24 };
};
{
  const H = 600, p = thirdPr();
  let b = frame(H, `${URL}/pull/14`) + appHeader(CRUMB) + `\n  ${p.top}`;
  const y2 = p.y2;
  b += `\n  ${bar(40, y2, 580, 124)}<circle cx="72" cy="${y2 + 32}" r="14" fill="${G.green}"/><path d="M65,${y2 + 32} l5,5 l9,-10" stroke="#fff" stroke-width="2.5" fill="none"/>${gt(100, y2 + 30, 'This branch has no conflicts with the base branch', { bold: true })}${gt(100, y2 + 52, 'Merging can be performed automatically.', { size: 13, fill: G.sub })}`;
  b += `${gbtn(56, y2 + 66, 188, 'Merge pull request', { caret: true })}${gt(56, y2 + 112, 'You can also merge this with the command line.', { size: 12, fill: G.sub })}${gt(340, y2 + 112, 'View command line instructions.', { size: 12, fill: G.link })}`;
  const bx0 = p.h.base.x - 48, bx1 = p.h.compare.x + p.h.compare.w + 4;
  gout('08-54-step-merge-check', H, 'GitHub の PR のページ（取り込み先の確認）',
    '体験③の PR のページ。タイトルの下に「ks wants to merge 1 commit into ks/banana-2 from ks/banana-3」と出ている。取り込み先は ks/banana-2(②のブランチ)。', b, [
      { n: 1, x: bx0, y: p.h.base.y - 2, w: bx1 - bx0, h: p.h.base.h + 4, bx: bx1, by: p.h.base.y - 2, text: '「into ks/banana-2 from ks/banana-3」と出ている。取り込み先が ks/banana-2(②のブランチ)であることを確かめる' },
    ]);
  gout('08-55-step-merge-button', H, 'GitHub の PR のページ（Merge pull request）',
    '体験③の PR のページの下に、緑の「Merge pull request」ボタンがある。このボタンを押す。', b, [
      { n: 2, x: 56, y: y2 + 66, w: 188, h: 32, text: '緑の「Merge pull request」を押す' },
    ]);
}
{
  const H = 620, p = thirdPr();
  let b = frame(H, `${URL}/pull/14`) + appHeader(CRUMB) + `\n  ${p.top}`;
  const y2 = p.y2;
  b += `\n  ${bar(40, y2, 580, 186)}${bar(56, y2 + 14, 548, 32)}${gt(68, y2 + 35, 'Merge pull request #14 from your-org/ks/banana-3', { size: 13 })}`;
  b += `${bar(56, y2 + 56, 548, 56)}${gt(68, y2 + 78, 'Add an optional extended description…', { size: 13, fill: G.sub })}`;
  b += `${gbtn(56, y2 + 126, 140, 'Confirm merge')}${gbtn(206, y2 + 126, 90, 'Cancel', { primary: false })}`;
  gout('08-56-step-confirm-merge', H, 'GitHub のマージの確認の画面',
    '「Merge pull request」を押すと、マージのメッセージを入れる欄と、「Confirm merge」「Cancel」のボタンが出る。緑の「Confirm merge」ボタンを押すと、マージが実行される。', b, [
      { n: 3, x: 56, y: y2 + 126, w: 140, h: 32, text: '緑の「Confirm merge」を押す(メッセージはそのままでいい)' },
    ]);
}

// ---- Pull requests の一覧（57） ----
{
  const H = 440;
  let b = frame(H, `${URL}/pulls`) + appHeader(CRUMB);
  b += `\n  ${repoTitle(138)}${repoTabs(180, 'pulls')}`;
  b += `\n  ${bar(40, 204, 640, 34)}${icon.magnifier(52, 213)}${gt(80, 226, 'is:pr is:open', { size: 13, fill: G.sub })}${gbtn(700, 204, 160, 'New pull request', { size: 13, h: 34 })}`;
  b += `\n  ${bar(40, 252, 820, 150)}<path d="M41,296 v-38 a5,5 0 0 1 5,-5 h808 a5,5 0 0 1 5,5 v38 z" fill="${G.head}"/>${line(41, 296, 859, 296)}`;
  b += `${icon.pr(56, 265, G.open)}${gt(80, 280, '2 Open', { bold: true })}${gt(160, 280, '1 Closed', { fill: G.sub })}`;
  const row = (y, title, num) => `${icon.pr(56, y + 16, G.open)}${gt(84, y + 24, title, { bold: true, size: 15 })}${gt(84, y + 46, `#${num} opened 10 minutes ago by ks`, { size: 13, fill: G.sub })}`;
  b += row(296, '演習②: sample-menu.txt の2行目を書き換え', 13) + line(41, 350, 859, 350) + row(350, '演習①: wishlist-ks.txt を追加', 12);
  gout('08-57-step-pr-list-open', H, 'GitHub の Pull requests の一覧',
    'Pull requests のタブの一覧。Open の PR として「演習②: sample-menu.txt の2行目を書き換え」の行が出ている。この行を開く。', b, [
      { n: 1, x: 41, y: 297, w: 818, h: 52, bx: 853, by: 297, text: '一覧の「演習②: sample-menu.txt の2行目を書き換え」(Open)の行を開く' },
    ]);
}

// ---- 体験②の PR ページ（58） ----
{
  const H = 620;
  let b = frame(H, `${URL}/pull/13`) + appHeader(CRUMB);
  const h = prHead(146, '演習②: sample-menu.txt の2行目を書き換え', '13', 'Open', 'main', 'ks/banana-2');
  const c = comment(262, 'ks commented 10 minutes ago', ['演習②のPRです。', 'practice/sample-menu.txt の2行目を書き換えました。']);
  b += `\n  ${h.svg}${prTabs(236, 'conv')}${c.svg}${sidebar(650, 262)}`;
  gout('08-58-step-files-changed-tab-2', H, 'GitHub の PR のタブ（体験②の Files changed）',
    '体験②の PR のページ。タイトルの下のタブ(Conversation / Commits / Checks / Files changed)のうち、「Files changed」を開く。', b, [
      { n: 2, x: 342, y: 220, w: 124, h: 22, text: '「Files changed」のタブを開く' },
    ]);
}
