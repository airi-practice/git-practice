// 03章（変更の取り消し）の「やってみよう」で、1手順ごとに付ける画面の模擬図を書き出す。
// 図の赤い枠のそばの番号は、本文の手順の番号と同じ。1つの手順に枠が複数あるときも同じ番号を使い、
// 画面の下の説明の行は、その手順の文だけを最初の枠に付ける。
// 画面の部品は build-tortoise-ch02.js / build-tortoise-ch03.js と同じ作り（そちらは変更しないので、必要な部品をここに写している）。
// 作り直すには: node tools/svg/builds-readme/build-tortoise-ch03-steps.js （docs/images/03-08〜03-19 を書き出す）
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
  // 説明の行は、図の幅に収まるよう折り返す(全角15px・半角8.5pxで見積もる。行頭の約物は前の行に残す)
  const wrap = (str, max) => {
    const out = []; let cur = '', w = 0;
    for (const ch of str) {
      const cw = ch.charCodeAt(0) > 0x2e7f ? 15 : 8.5;
      if (w + cw > max && !'、。」)'.includes(ch)) {
        // 英数字の単語の途中では折り返さない
        const m = /[A-Za-z0-9.\-"]+$/.exec(cur);
        const keep = m && /[A-Za-z0-9.\-"]/.test(ch) && m.index > 0 ? m[0] : '';
        out.push(cur.slice(0, cur.length - keep.length)); cur = keep;
        w = [...cur].reduce((x, c) => x + (c.charCodeAt(0) > 0x2e7f ? 15 : 8.5), 0);
      }
      cur += ch; w += cw;
    }
    out.push(cur);
    return out;
  };
  const notes = items.filter((it) => it.text).map((it) => ({ n: it.n, ls: wrap(`${it.n}. ${it.text}`, W2 - 40) }));
  const LH = notes.reduce((a, o) => a + o.ls.length, 0) * 24 + 16;
  b += `\n  <rect x="0.5" y="${H}" width="${W2 - 1}" height="${LH}" fill="#fff5f5" stroke="#e5b5b5"/>`;
  let ny = H + 26;
  notes.forEach((o) => { o.ls.forEach((l) => { b += `\n  ${S.note({ x: 14, y: ny, text: l })}`; ny += 24; }); });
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

// ---- 2節 手順1: memo.txt をダブルクリックして開く ----
{
  const W = 640, H = 260, fx = 40, fy = 100;
  const b = explorer(W, H, 'sample-project', PATH) + `\n  ${memoFile(fx, fy)}`;
  outA('03-08-step-discard-open-memo', W, H, 'エクスプローラーで memo.txt をダブルクリックする画面',
    'エクスプローラーで sample-project フォルダーを開き、memo.txt をダブルクリックして開く。', b, [
      { n: 1, x: fx - 12, y: fy - 8, w: 90, h: 100, bx: fx - 12, by: fy - 8, text: '`sample-project` フォルダの `memo.txt` をダブルクリックして開く'.replace(/`/g, '') },
    ]);
}

// ---- メモ帳 ----
// target / span: 赤い枠で囲む行。save: true なら「ファイル」のメニューも囲む
const notepad = ({ file, lines, n, target, span = 1, save, text, desc }) => {
  const W = 560, H = 250;
  let b = dlg(W, H, 'memo.txt - メモ帳');
  b += `\n  ${tx(12, 52, 'ファイル(F)', { size: 14 })}${tx(104, 52, '編集(E)', { size: 14 })}${tx(168, 52, '表示(V)', { size: 14 })}`;
  b += `\n  <rect x="8" y="62" width="${W - 16}" height="${H - 62 - 30}" fill="#fff" stroke="#999"/>`;
  lines.forEach((l, i) => { b += `\n  ${tx(18, 88 + i * 24, l, { size: 14 })}`; });
  b += `\n  ${tx(14, H - 10, '1 行、1 列', { size: 12 })}`;
  const items = [{ n, x: 14, y: 70 + target * 24, w: W - 28, h: 24 * span, bx: W - 22, by: 82 + target * 24, text }];
  if (save) items.push({ n, x: 6, y: 36, w: 84, h: 24, bx: 88, by: 38 });
  outA(file, W, H, 'メモ帳で memo.txt を開いた画面', desc, b, items);
};
const BASE = ['はじめてのメモ', '2行目を書き足した'];

notepad({ file: '03-09-step-discard-add-line', lines: [...BASE, '元に戻す練習'], n: 2, target: 2, save: true,
  text: '末尾に新しい1行を付け足して、「ファイル」→「保存」で保存する',
  desc: 'メモ帳で memo.txt の末尾に新しい1行「元に戻す練習」を付け足し、「ファイル」の「保存」で保存する。' });
notepad({ file: '03-12-step-discard-check', lines: BASE, n: 5, target: 0, span: 2,
  text: 'もう一度 memo.txt を開く。付け足した1行がなくなっていれば成功',
  desc: 'memo.txt をもう一度開くと、「はじめてのメモ」と「2行目を書き足した」の2行だけが残り、付け足した1行がなくなっている。' });
notepad({ file: '03-13-step-undo-add-line', lines: [...BASE, '間違えた1行'], n: 2, target: 2, save: true,
  text: '末尾に新しい1行を付け足して、「ファイル」→「保存」で保存する',
  desc: 'メモ帳で memo.txt の末尾に新しい1行「間違えた1行」を付け足し、「ファイル」の「保存」で保存する。' });
notepad({ file: '03-18-step-undo-check-file', lines: BASE, n: 8, target: 0, span: 2,
  text: 'memo.txt を開いて、付け足した1行がなくなっていることを確認する',
  desc: 'memo.txt を開くと、「はじめてのメモ」と「2行目を書き足した」の2行だけが残り、付け足した「間違えた1行」がなくなっている。' });

// ---- 2節 手順3: memo.txt を右クリック → TortoiseGit → Revert... ----
{
  const W = 640, H = 300, fx = 40, fy = 100;
  let b = explorer(W, H, 'sample-project', PATH) + `\n  ${memoFile(fx, fy)}`;
  const main = menu(240, [
    { s: '開く(O)' }, { s: 'プログラムから開く(H)', sub: 1 }, '-', { s: 'Git コミット(C) -> "main"...', ic: '#3a9a4a' },
    { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-', { s: 'コピー(C)' }, { s: '削除(D)' },
  ]);
  const mx = 130, my = 60;
  b += `\n  ${click(mx - 8, my + 10)}\n  ${place(main, mx, my)}`;
  const sub = menu(220, [{ s: 'Show log' }, { s: 'Diff' }, { s: 'Blame' }, '-', { s: 'Revert...' }, { s: 'Delete' }]);
  const sx = mx + 232, sy = my + main.pos['TortoiseGit'];
  b += `\n  ${place(sub, sx, sy)}`;
  outA('03-10-step-discard-menu', W, H, 'memo.txt を右クリックしたメニュー（Revert...）',
    'エクスプローラーで memo.txt を右クリックし、メニューの「TortoiseGit」の中にある「Revert...」(変更を捨てる)を選ぶ。', b, [
      { n: 3, x: mx + 4, y: my + main.pos['TortoiseGit'], bx: mx + 222, by: my + main.pos['TortoiseGit'] + RH / 2, w: 232, h: RH, text: '`memo.txt` を右クリックして、「TortoiseGit」の中にある「Revert...」(変更を捨てる)を選ぶ'.replace(/`/g, '') },
      { n: 3, x: sx + 4, y: sy + sub.pos['Revert...'], bx: sx + 202, by: sy + sub.pos['Revert...'] + RH / 2, w: 212, h: RH },
    ]);
}

// ---- 2節 手順4: Revert の画面 ----
{
  const W = 478, H = 452;
  let b = dlg(W, H, '変更の取り消し - TortoiseGit', { max: true });
  b += `\n  <rect x="10" y="38" width="458" height="346" fill="#fff" stroke="#999"/><path d="M120,39 V383 M179,39 V383 M225,39 V383 M303,39 V383 M381,39 V383" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(16, 56, 'パス', { size: 14 })}${tx(127, 56, '拡張子')}${tx(186, 56, '状態')}${tx(236, 56, '追加した行')}${tx(314, 56, '削除した行')}`;
  b += `\n  <rect x="11" y="64" width="368" height="20" fill="#e5f3ff"/>${chk(14, 79, '', { on: 1 })}<rect x="33" y="65" width="14" height="17" fill="#fff" stroke="#888"/><path d="M36,71 h8 M36,75 h8" stroke="#c0c" stroke-width="1.5"/>`;
  b += `${tx(50, 79, 'memo.txt', { fill: BLUE })}${tx(127, 79, '.txt', { fill: BLUE })}${tx(186, 79, '変更', { fill: BLUE })}${tx(293, 79, '1', { fill: BLUE, anchor: 'end' })}${tx(375, 79, '0', { fill: BLUE, anchor: 'end' })}`;
  b += `\n  ${chk(12, 402, 'すべてを選択/解除(A)', { on: 1 })}`;
  b += `\n  ${btn(177, 421, 85, 'OK', { def: 1 })}${btn(282, 421, 85, 'キャンセル')}${btn(382, 421, 85, 'ヘルプ')}`;
  outA('03-11-step-discard-dialog', W, H, 'TortoiseGit の変更の取り消し画面',
    'TortoiseGit の「変更の取り消し」ダイアログ。一覧の memo.txt にチェックが付いているのを確かめて、OK を押す。', b, [
      { n: 4, x: 11, y: 64, w: 368, h: 20, bx: 395, by: 74, text: '表示された画面で、`memo.txt` にチェックが付いていることを確認して、「OK」を押す'.replace(/`/g, '') },
      { n: 4, x: 177, y: 421, w: 85, h: 26 },
    ]);
}

// ---- 3節 手順2・5: コミット画面 ----
const commitDialog = ({ file, msg, n, text, title, desc, boxes }) => {
  const W = 831, H = 789;
  let b = dlg(W, H, 'コミット - TortoiseGit', { max: true });
  b += `\n  ${tx(6, 52, 'コミット先:')}${tx(95, 52, 'main')}${chk(415, 53, '新しいブランチ')}`;
  b += `\n  ${group(8, 72, 814, 248, 'メッセージ(M):')}`;
  b += `\n  ${field(18, 90, 794, 137)}${tx(26, 112, msg, { size: 14 })}${tx(796, 240, '1/1', { anchor: 'end', size: 12 })}`;
  b += `\n  ${chk(20, 253, '最後のコミットをやり直し(L)')}${chk(20, 279, '著述日時を設定する(D)')}${chk(20, 305, '作者を設定(T)')}`;
  b += `\n  <rect x="212" y="289" width="420" height="24" fill="#f4f4f4" stroke="#ddd"/>${btn(663, 289, 150, 'Signed-off-by を追加 (S)')}`;
  b += `\n  ${group(8, 342, 814, 396, 'Changes made (F5: refresh, double-click on file for diff):')}`;
  b += `\n  ${S.flowText(20, 365, [{ s: 'チェック:', o: { size: 12 } }, { s: 'すべて(A)', o: { bold: 1 } }, { s: '無し(N)', o: { bold: 1 } }, { s: 'バージョン管理外', o: { fill: '#aaa' } }, { s: 'バージョン管理下', o: { bold: 1 } }, { s: '追加', o: { fill: '#aaa' } }, { s: '削除', o: { fill: '#aaa' } }, { s: '変更', o: { bold: 1 } }, { s: 'ファイル', o: { bold: 1 } }, { s: 'サブモジュール', o: { fill: '#aaa' } }].map((p) => ({ ...p, o: { size: 13, fill: TXT, ...p.o } })))}`;
  b += `\n  <rect x="22" y="376" width="790" height="284" fill="#fff" stroke="#999"/>`;
  b += `\n  ${tx(28, 394, 'パス', { size: 14 })}${tx(560, 394, '状態', { size: 14 })}<path d="M24,404 H810" stroke="#e5e5e5"/>`;
  b += `\n  <rect x="24" y="410" width="778" height="20" fill="#d9d9d9"/>${chk(26, 424, '', { on: 1 })}<rect x="43" y="412" width="14" height="16" fill="#fff" stroke="#888"/><path d="M46,418 h8 M46,422 h8" stroke="#c0c" stroke-width="1.5"/>${tx(60, 424, 'memo.txt')}${tx(560, 424, '変更')}`;
  b += `\n  <path d="M44,650 H606" stroke="#999" stroke-width="3"/>`;
  b += `\n  ${chk(20, 688, 'ステージングを使用（実験的)(O)')}${chk(20, 710, 'バージョン管理外のファイルを表示(U)', { on: 1 })}${chk(20, 730, 'サブモジュールを自動的に選択しない')}`;
  b += `\n  ${tx(812, 676, '選択ファイル数 1、全体ファイル数 1', { size: 12, anchor: 'end' })}`;
  b += `\n  ${chk(20, 758, 'プロジェクト全体を表示(W)', { dis: 1 })}${chk(20, 778, 'メッセージのみ (Y)')}`;
  b += `\n  ${btn(511, 758, 98, 'コミット(O)', { def: 1 })}<rect x="609" y="758" width="20" height="26" fill="#fdfdfd" stroke="#adadad"/><path d="M614,769 l5,5 l5,-5" stroke="#555" fill="none"/>${btn(644, 758, 84, 'キャンセル')}${btn(741, 758, 82, 'ヘルプ')}`;
  const B = { msg: { x: 18, y: 90, w: 794, h: 137 }, btn: { x: 511, y: 758, w: 98, h: 26 } };
  outA(file, W, H, title, desc, b, boxes.map((k, i) => ({ n, ...B[k], text: i === 0 ? text : undefined })));
};
commitDialog({ file: '03-14-step-undo-commit', msg: '失敗した変更', n: 4, boxes: ['msg', 'btn'],
  title: 'TortoiseGit のコミット画面（失敗した変更のコミット）',
  desc: 'コミットの画面のメッセージ欄に「失敗した変更」と書き、一覧の memo.txt にチェックが入っているのを確かめて、「コミット」ボタンを押す。',
  text: 'コミットの画面のメッセージ欄に「失敗した変更」と入れて、「コミット」を押す' });
commitDialog({ file: '03-17-step-undo-commit-dialog', msg: 'Revert "失敗した変更"', n: 7, boxes: ['btn', 'msg'],
  title: 'TortoiseGit のコミット画面（打ち消しのコミット）',
  desc: '「Revert change by this commit」を選ぶと、コミットの画面が自動で開く。メッセージ欄には Revert "失敗した変更" と入っているので、そのまま「コミット」ボタンを押す。',
  text: 'コミットの画面が自動で開く。メッセージ欄に Revert "失敗した変更" のような文が入っているので、そのまま「コミット」を押す' });

// ---- 3節 手順3: 空いている場所を右クリック → TortoiseGit → Show log ----
{
  const W = 580;
  const main = menu(300, [
    { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
    { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
    { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
    { s: 'Git 同期(N)...', ic: '#d9a21b' }, { s: 'Git コミット(C) -> "main"...', ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
  ]);
  const sub = menu(240, [{ s: 'Show log' }, { s: 'Repo-browser' }, { s: 'Check for modifications...' }, '-', { s: 'Pull...' }, { s: 'Push...' }]);
  const sx = 302, sy = main.pos['TortoiseGit'];
  const body = `${place(main, 0, 0)}\n  ${place(sub, sx, sy)}`;
  outA('03-15-step-undo-menu-log', W, main.H, 'リポジトリのあるフォルダーを右クリックしたメニュー（Show log）',
    'sample-project フォルダーの何もない所を右クリックし、メニューの「TortoiseGit」の中にある「Show log」(ログを表示)を選ぶ。', body, [
      { n: 5, x: 4, y: main.pos['TortoiseGit'], bx: 282, by: main.pos['TortoiseGit'] + RH / 2, w: 292, h: RH, text: '`sample-project` フォルダの空いている場所を右クリックして、「TortoiseGit」の中にある「Show log」(ログを表示)を選ぶ'.replace(/`/g, '') },
      { n: 5, x: sx + 4, y: sy + sub.pos['Show log'], bx: sx + 222, by: sy + sub.pos['Show log'] + RH / 2, w: 232, h: RH },
    ]);
}

// ---- 3節 手順2: 何もない場所を右クリック → Git Commit... ----
{
  const W = 580;
  const main = menu(300, [
    { s: '表示(V)', sub: 1 }, { s: '並べ替え(O)', sub: 1 }, { s: '最新の情報に更新(E)' }, '-',
    { s: '貼り付け(P)', dis: 1 }, { s: 'ターミナルで開く(T)', ic: '#444' },
    { s: 'Open Git GUI here', ic: '#e8793a' }, { s: 'Open Git Bash here', ic: '#e8793a' }, '-',
    { s: 'Git 同期(N)...', ic: '#d9a21b' }, { s: 'Git コミット(C) -> "main"...', ic: '#3a9a4a' }, { s: 'TortoiseGit', ic: '#6c8bb8', sub: 1 }, '-',
    { s: '新規作成(W)', sub: 1 }, '-', { s: 'ディスプレイ設定(D)', ic: '#3a8ad6' }, { s: '個人用設定(R)', ic: '#3a8ad6' },
  ]);
  const cy = main.pos['Git コミット(C) -> "main"...'];
  outA('03-20-step-undo-menu-commit', W, main.H, 'リポジトリのあるフォルダーを右クリックしたメニュー（Git Commit...）',
    'sample-project フォルダーの何もない所を右クリックし、メニューの「Git コミット」(英語の表示では Git Commit...)を選ぶ。', place(main, 0, 0), [
      { n: 3, x: 4, y: cy, bx: 282, by: cy + RH / 2, w: 292, h: RH, text: '`sample-project` フォルダの何もない場所を右クリックして、「Git Commit...」(コミットする)を選ぶ'.replace(/`/g, '') },
    ]);
}

// ---- ログの画面 ----
const logDlg = (rows, file) => {
  const W = 760, n = rows.length, listH = 26 + n * 24 + 4, dy = listH - 86;
  const H = 400 + dy;
  let b = dlg(W, H, 'ログメッセージ - TortoiseGit', { max: true });
  b += `\n  ${tx(8, 57, 'main', { fill: '#c00' })}<path d="M8,60 h27" stroke="#c00"/>`;
  b += `\n  ${field(170, 41, 400)}${tx(180, 59, '...み条件: 件名, メッセージ, パス, 作者, メール, SHA-1, Ref', { size: 12, fill: '#777' })}${combo(580, 41, 170, '作者メールアドレス')}`;
  b += `\n  <rect x="9" y="76" width="742" height="${listH}" fill="#fff" stroke="#999"/>`;
  b += `\n  <path d="M78,78 V${74 + listH} M168,78 V${74 + listH} M600,78 V${74 + listH}" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 94, 'グラフ')}${tx(85, 94, 'アクション')}${tx(175, 94, 'メッセージ')}${tx(607, 94, '作者')}`;
  b += `\n  <rect x="10" y="102" width="740" height="24" fill="#cce4f7" stroke="#3399ff" stroke-dasharray="2 2"/>`;
  b += `\n  <path d="M23,114 V${114 + (n - 1) * 24}" stroke="#000" stroke-width="2"/>`;
  rows.forEach((r, i) => {
    const cy = 114 + i * 24;
    b += `<circle cx="23" cy="${cy}" r="4" fill="#000"/><path d="M104,${cy - 6} h9 v11 h-9 z M107,${cy} h5 M109.5,${cy - 2.5} v5" fill="#fff" stroke="#2a4fc9" stroke-width="1.5"/>`;
    if (i === 0) b += `<rect x="171" y="104" width="40" height="18" rx="2" fill="#c00"/>${tx(176, 118, 'main', { fill: '#fff', bold: 1, size: 12 })}${tx(220, cy + 4, r)}`;
    else b += tx(175, cy + 4, r);
    b += tx(607, cy + 4, 'your-name');
  });
  b += `\n  <rect x="9" y="${172 + dy}" width="742" height="22" fill="#fff" stroke="#999"/>${tx(12, 188 + dy, 'SHA-1:', { mono: 1, size: 12 })}`;
  b += `\n  <rect x="9" y="${204 + dy}" width="742" height="94" fill="#fff" stroke="#999"/><path d="M400,${205 + dy} V${297 + dy} M460,${205 + dy} V${297 + dy} M510,${205 + dy} V${297 + dy} M590,${205 + dy} V${297 + dy} M670,${205 + dy} V${297 + dy}" stroke="#e8f0f8"/>`;
  b += `\n  ${tx(15, 222 + dy, 'パス')}${tx(407, 222 + dy, '拡張子')}${tx(467, 222 + dy, '状態')}${tx(517, 222 + dy, '追加した行')}${tx(597, 222 + dy, '削除した行')}`;
  b += `\n  ${tx(15, 246 + dy, 'memo.txt', { fill: BLUE })}${tx(407, 246 + dy, '.txt', { fill: BLUE })}${tx(467, 246 + dy, '変更', { fill: BLUE })}${tx(580, 246 + dy, String(file.add), { fill: BLUE, anchor: 'end' })}${tx(660, 246 + dy, String(file.del), { fill: BLUE, anchor: 'end' })}`;
  b += `\n  ${tx(10, 316 + dy, `${n} 件のリビジョンを表示中`, { size: 12 })}${tx(220, 316 + dy, '1 件のリビジョンを選択、0 件のファイルを選択しています。', { size: 12 })}`;
  b += `\n  ${chk(10, 342 + dy, 'すべてのブランチ(A)')}${btn(9, 360 + dy, 110, '更新')}${btn(665, 360 + dy, 86, 'OK')}`;
  return { b, W, H, dy };
};

// ---- 3節 手順4: ログで記録を右クリック → Revert change by this commit ----
{
  const L = logDlg(['失敗した変更', '2行目を追加', 'memo.txt を作成'], { add: 1, del: 0 });
  const MW = 290;
  const m = menu(MW, [{ s: 'Compare with previous revision' }, { s: 'Browse repository' }, { s: 'Create Branch at this version...' }, { s: 'Switch/Checkout to this...' }, '-', { s: 'Revert change by this commit' }]);
  const mx = 300, my = 118;
  const body = L.b + `\n  <g transform="translate(${mx} ${my})">${m.body}</g>`;
  const ry = my + m.pos['Revert change by this commit'];
  outA('03-16-step-undo-revert-menu', L.W, L.H, 'TortoiseGit のログ画面で記録を右クリックしたメニュー',
    'TortoiseGit のログ画面で、一番上の「失敗した変更」の記録を右クリックしたときに出るメニュー。メニューの中の「Revert change by this commit」(この記録の変更を打ち消す)を選ぶ。', body, [
      { n: 6, x: 10, y: 102, w: 740, h: 24, bx: 744, by: 108, text: 'ログの画面で、一番上の「失敗した変更」の記録を右クリックして、「Revert change by this commit」(この記録の変更を打ち消す)を選ぶ' },
      { n: 6, x: mx + 4, y: ry, w: MW - 8, h: 24, bx: mx + MW - 14, by: ry + 12 },
    ]);
}

// ---- 3節 手順7: 打ち消したあとのログ ----
{
  const MSG = 'Revert "失敗した変更"';
  const L = logDlg([MSG, '失敗した変更', '2行目を追加', 'memo.txt を作成'], { add: 0, del: 1 });
  outA('03-19-step-undo-log-after', L.W, L.H, 'TortoiseGit のログ画面（打ち消しの記録が増えた後）',
    'TortoiseGit の「ログメッセージ」ダイアログ。一番上に Revert "失敗した変更" の記録が増え、その下に「失敗した変更」の記録が消えずに残っている。', L.b, [
      { n: 9, x: 10, y: 102, w: 740, h: 24, bx: 744, by: 108, text: 'ログの画面で、「失敗した変更」の記録が残ったまま、一番上に打ち消しの記録が増えていることを確認する' },
      { n: 9, x: 10, y: 126, w: 740, h: 24, bx: 744, by: 132 },
    ]);
}
