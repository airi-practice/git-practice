// 04章 §2: ゲームのセーブスロットのたとえと、Git の対応。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

let body = `\n  ${t(40, 38, 'ゲームのセーブスロットで、別の展開を試す', { size: SIZE.title, bold: true, anchor: 'start', fill: C.gray.dark })}`;
body += `\n${L.card({ x: 40, y: 62, w: 280, h: 110, color: 'yellow', title: 'スロット1' })}\n  ${t(180, 136, 'いつものデータ', { fill: C.gray.dark })}`;
body += `\n  ${L.arrow({ x1: 330, y1: 124, x2: 570, y2: 124, color: 'gray' })}`;
body += `\n  ${t(450, 100, '途中から分ける', { fill: C.gray.dark })}\n  ${t(450, 156, '元のデータは残る', { fill: C.gray.dark })}`;
body += `\n${L.card({ x: 580, y: 62, w: 280, h: 110, color: 'yellow', title: 'スロット2' })}\n  ${t(720, 136, '別の展開を試すデータ', { fill: C.gray.dark })}`;
[[40, 280, 'Gitでは: 最初のブランチ(main)'], [340, 220, 'Gitでは: ブランチを作る'], [580, 280, 'Gitでは: 新しいブランチ']].forEach(([x, w, s]) => {
  body += `\n  ${L.box({ x, y: 192, w, h: 44, color: 'gray' })}\n  ${t(x + w / 2, 220, s, { fill: C.gray.dark })}`;
});
body += `\n  ${L.box({ x: 40, y: 258, w: 820, h: 84, color: 'yellow' })}`;
body += `\n  ${t(450, 292, 'スロットを選び直せば、どちらのデータでも遊べる。Git では「切り替える」と言うよ', { fill: C.yellow.dark })}`;
body += `\n  ${t(450, 322, 'スロットの中には、セーブ(記録)が並ぶ。分かれる前までの履歴は、2つで共通だよ', { fill: C.yellow.dark })}`;

const y0 = 362;
L.write('04-02-game-slot', L.svg({
  y0,
  title: 'ゲームでスロット1の途中からスロット2を作るたとえと、Git のブランチの対応を示す図',
  desc: 'ゲームで、スロット1のセーブデータの途中から、スロット2を作る。スロット1は元のまま残るので、スロット2で別の展開を試せる。Git では、スロット1が最初のブランチ(名前は main)、途中から分けて作ることがブランチを作ること、スロット2が新しいブランチに当たる。スロットを選び直すことが切り替えに当たる。スロットの中にはセーブ(記録)が並び、分かれる前までの履歴は2つで共通である。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['ゲームのスロットのように、', 'Git も内容を分けて持てるんだ。'] }),
}));
