// 04章: 導入。取り消すより先に別の場所で試す考え方と、ブランチ(履歴の枝分かれ)、章の流れ。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const steps = [
  { x: 40, color: 'gray', title: '03章', l: ['記録した変更を', '取り消す方法'] },
  { x: 330, color: 'yellow', title: 'この章', l: ['取り消すより先に、', '別の場所で試す考え方'] },
  { x: 620, color: 'gray', title: '最後に', l: ['別の場所を作って行き来し、', 'memo.txt の変化を確かめる'] },
];
let body = `\n  ${t(450, 38, '作業を別々の場所に分けて進める', { size: SIZE.title, bold: true })}`;
steps.forEach((s, i) => {
  body += `\n${L.card({ x: s.x, y: 62, w: 240, h: 120, color: s.color, title: s.title })}`;
  body += `\n  ${L.badge({ cx: s.x + 4, cy: 66, n: String(i + 1), color: 'gray' })}`;
  s.l.forEach((l, k) => { body += `\n  ${t(s.x + 120, 140 + k * 22, l, { fill: C[s.color].dark, size: SIZE.body })}`; });
  if (i < 2) body += `\n  ${L.arrow({ x1: s.x + 244, y1: 117, x2: s.x + 286, y2: 117, color: 'gray', width: 4 })}`;
});
// 枝分かれの図
body += `
  ${L.box({ x: 40, y: 196, w: 820, h: 130, color: 'gray' })}
  ${t(60, 222, '別の場所に分けると、記録の流れ(履歴)も途中から2本になる', { size: SIZE.body, bold: true, anchor: 'start', fill: C.gray.dark })}
  <path d="M110 296 H330" stroke="${C.gray.main}" stroke-width="4" stroke-linecap="round"/>
  <path d="M330 296 C360 296 365 258 395 258 H610" stroke="${C.green.main}" stroke-width="4" stroke-linecap="round" fill="none"/>
  ${[130, 210, 290].map((x) => `<circle cx="${x}" cy="296" r="9" fill="${C.gray.main}"/>`).join('')}
  ${[440, 520].map((x) => `<circle cx="${x}" cy="258" r="9" fill="${C.green.main}"/>`).join('')}
  ${t(110, 322, 'いまの内容の流れ', { size: SIZE.note, bold: true, anchor: 'start', fill: C.gray.dark })}
  ${t(440, 244, '試す内容の流れ', { size: SIZE.note, bold: true, anchor: 'start', fill: C.green.dark })}
  ${t(640, 278, '分かれたあとは、', { anchor: 'start', fill: C.gray.dark })}
  ${t(640, 302, '別々に記録を積める', { anchor: 'start', fill: C.gray.dark })}`;

const y0 = 342;
L.write('04-06-chapter-intro', L.svg({
  y0,
  title: '04章の流れ。03章の取り消す方法の次に、取り消すより先に別の場所で試す考え方を学び、最後に別の場所を作って行き来する図',
  desc: '上の段は章の流れで、番号の順に進む。1. 03章で記録した変更を取り消す方法を学ぶ。2. この章では取り消すより先に別の場所で試す考え方を学ぶ。3. 最後に別の場所を作って行き来し、memo.txt の変化を確かめる。下の段は、記録の流れ（履歴）が、いまの内容の流れから試す内容の流れへ途中で2本に分かれる様子で、分かれたあとは別々に記録を積める。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'think', lines: ['この章では、別の場所の作り方と', '行き来のしかたを体験するよ。', '上の図で、枝の分かれ目を目で追ってみてね。'] }),
}));
