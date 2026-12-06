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
  notes.forEach((it) => wrap(`${it.n}. ${it.text}`).forEach((l, i) => lines.push(i === 0 ? l : '   ' + l)));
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

// ---- メモ帳 ----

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
  b += `\n  ${S.flowText(20, 365, [{ s: 'チェック:', o: { size: 12 } }, { s: 'すべて(A)', o: { bold: 1 } }, { s: '無し(N)', o: { bold: 1 } }, { s: 'バージョン管理外', o: { fill: '#aaa' } }, { s: 'バージョン管理下', o: { bold: 1 } }, { s: '追加', o: { fill: '#aaa' } }, { s: '削除', o: { fill: '#aaa' } }, { s: '変更', o: { bold: 1 } }, { s: 'ファイル', o: { bold: 1 } }, { s: 'サブモジュール', o: { fill: '#aaa' } }].map((p) => ({ ...p, o: { size: 13, fill: TXT, ...p.o } })))}`;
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

// ---- プッシュの画面 ----

// ---- GitHub: PR を作る画面 ----
const URL = 'https://github.com/airi-practice/git-practice-exercise';
const CRUMB = ['airi-practice', 'git-practice-exercise'];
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
baseListScreen('08-49-step-pr-base-button', 3, false, 'GitHub の PR を作る画面（取り込み先のボタン）',
  'PR を作る画面で、「base: main」のボタンを押すと、ブランチの一覧が開く。');
baseListScreen('08-50-step-pr-base-select', 4, true, 'GitHub の PR を作る画面（取り込み先の選択）',
  '開いたブランチの一覧から ks/banana-2 の行を選ぶ。main ではない。');

// PR の作成フォーム（51〜53）
const TITLE3 = '体験③: practice/sample-menu.txt に4行目を追加';
const BODY3 = ['体験③のPR。', 'practice/sample-menu.txt に4行目を追加した。', '取り込み先は、②のブランチ(ks/banana-2)。'];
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
form('08-52-step-pr-title-body-3', 'GitHub の PR を作る画面（タイトルと説明）',
  'PR の作成画面で、base が ks/banana-2、compare が ks/banana-3 になっているのを確かめ、タイトルの欄に「体験③: practice/sample-menu.txt に4行目を追加」、説明の欄に決められた説明を入れる。', {
    title: TITLE3, body: BODY3,
    items: (r) => [
      { n: 5, x: 40, y: 186, w: r.bwBase, h: 34, text: '上の base が ks/banana-2(main ではない)、compare が ks/banana-3 になっているのを確かめて、タイトルの欄と説明の欄に、決められた文章を入れる' },
      { n: 5, x: r.cx, y: 186, w: r.bwCmp, h: 34 },
      { n: 5, x: 88, y: 266, w: 532, h: 40 },
      { n: 5, x: 88, y: 320, w: 532, h: 250 },
    ],
  });
form('08-53-step-pr-create-3', 'GitHub の PR を作る画面（Create pull request）',
  'タイトルと説明を入れたら、緑の「Create pull request」ボタンを押す。', {
    title: TITLE3, body: BODY3,
    items: () => [
      { n: 6, x: 436, y: 586, w: 150, h: 32, text: '緑の「Create pull request」(PR を作成)を押す' },
    ],
  });

// ---- PR のページ（54〜56） ----
const thirdPr = () => {
  const h = prHead(146, TITLE3, '14', 'Open', 'ks/banana-2', 'ks/banana-3');
  const c = comment(262, 'ks commented now', ['体験③のPR。', 'practice/sample-menu.txt に4行目を追加した。', '取り込み先は、②のブランチ(ks/banana-2)。']);
  return { h, c, top: `${h.svg}${prTabs(236, 'conv')}${c.svg}${sidebar(650, 262)}`, y2: 262 + c.h + 24 };
};
{
  const H = 600, p = thirdPr();
  let b = frame(H, `${URL}/pull/14`) + appHeader(CRUMB) + `\n  ${p.top}`;
  const y2 = p.y2;
  b += `\n  ${bar(40, y2, 580, 124)}<circle cx="72" cy="${y2 + 32}" r="14" fill="${G.green}"/><path d="M65,${y2 + 32} l5,5 l9,-10" stroke="#fff" stroke-width="2.5" fill="none"/>${gt(100, y2 + 30, 'This branch has no conflicts with the base branch', { bold: true })}${gt(100, y2 + 52, 'Merging can be performed automatically.', { size: 13, fill: G.sub })}`;
  b += `${gbtn(56, y2 + 66, 188, 'Merge pull request', { caret: true })}${gt(56, y2 + 112, 'You can also merge this with the command line.', { size: 12, fill: G.sub })}${gt(340, y2 + 112, 'View command line instructions.', { size: 12, fill: G.link })}`;
  const bx0 = p.h.base.x - 10, bx1 = p.h.compare.x + p.h.compare.w + 4;
  gout('08-55-step-merge-button', H, 'GitHub の PR のページ（Merge pull request）',
    '体験③の PR のページ。タイトルの下に「ks wants to merge 1 commit into ks/banana-2 from ks/banana-3」と出ていて、取り込み先は ks/banana-2(②のブランチ)。ページの下の緑の「Merge pull request」ボタンを押す。', b, [
      { n: 1, x: bx0, y: p.h.base.y - 2, w: bx1 - bx0, h: p.h.base.h + 4, bx: bx1, by: p.h.base.y - 2, text: 'タイトルの下の「into ks/banana-2 from ks/banana-3」で、取り込み先が ks/banana-2(②のブランチ)であることを確かめて、ページの下の緑の「Merge pull request」(PR をマージ)を押す' },
      { n: 1, x: 56, y: y2 + 66, w: 188, h: 32 },
    ]);
}
{
  const H = 620, p = thirdPr();
  let b = frame(H, `${URL}/pull/14`) + appHeader(CRUMB) + `\n  ${p.top}`;
  const y2 = p.y2;
  b += `\n  ${bar(40, y2, 580, 186)}${bar(56, y2 + 14, 548, 32)}${gt(68, y2 + 35, 'Merge pull request #14 from airi-practice/ks/banana-3', { size: 13 })}`;
  b += `${bar(56, y2 + 56, 548, 56)}${gt(68, y2 + 78, 'Add an optional extended description…', { size: 13, fill: G.sub })}`;
  b += `${gbtn(56, y2 + 126, 140, 'Confirm merge')}${gbtn(206, y2 + 126, 90, 'Cancel', { primary: false })}`;
  gout('08-56-step-confirm-merge', H, 'GitHub のマージの確認の画面',
    '「Merge pull request」を押すと、マージのメッセージを入れる欄と、「Confirm merge」「Cancel」のボタンが出る。緑の「Confirm merge」ボタンを押すと、マージが実行される。', b, [
      { n: 2, x: 56, y: y2 + 126, w: 140, h: 32, text: '緑の「Confirm merge」(マージを確定)を押す' },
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
  b += row(296, '体験②: practice/sample-menu.txt の2行目を書き換え', 13) + line(41, 350, 859, 350) + row(350, '体験①: practice/wishlist-ks.txt を追加', 12);
  gout('08-57-step-pr-list-open', H, 'GitHub の Pull requests の一覧',
    'Pull requests のタブの一覧。Open の PR として「体験②: practice/sample-menu.txt の2行目を書き換え」の行が出ている。この行を開く。', b, [
      { n: 1, x: 41, y: 297, w: 818, h: 52, bx: 853, by: 297, text: '一覧の「体験②: practice/sample-menu.txt の2行目を書き換え」(Open)の行を開く' },
    ]);
}

// ---- 体験②の PR ページ（58） ----
{
  const H = 620;
  let b = frame(H, `${URL}/pull/13`) + appHeader(CRUMB);
  const h = prHead(146, '体験②: practice/sample-menu.txt の2行目を書き換え', '13', 'Open', 'main', 'ks/banana-2', 4);
  const c = comment(262, 'ks commented 10 minutes ago', ['体験②のPR。', 'practice/sample-menu.txt を新規作成して、2行目を書き換えた。']);
  b += `\n  ${h.svg}${prTabs(236, 'conv')}${c.svg}${sidebar(650, 262)}`;
  gout('08-58-step-files-changed-tab-2', H, 'GitHub の PR のタブ（体験②の Files changed）',
    '体験②の PR のページ。タイトルの下のタブ(Conversation / Commits / Checks / Files changed)のうち、「Files changed」を開く。', b, [
      { n: 2, x: 342, y: 220, w: 124, h: 22, text: '「Files changed」(変更されたファイル)のタブを開く' },
    ]);
}
