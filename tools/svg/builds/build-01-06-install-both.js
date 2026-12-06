// 01章 §2: Git と TortoiseGit を README の手順で入れ、右クリックのメニューで確かめる流れの図。
const L = require('../rich-lib');
const { C, t, SIZE } = L;

const cardAt = (x, color, title, lines) => {
  let s = L.card({ x, y: 62, w: 240, h: 200, color, title });
  lines.forEach((l, i) => {
    const parts = l.split('README.md');
    if (parts.length === 2) {
      // ファイル名は 15 の等幅の太字(svg-rules §4)
      s += `\n  <text x="${x + 120}" y="${130 + i * 24}" font-size="15" fill="${C[color].dark}" text-anchor="middle">${L.esc(parts[0])}<tspan font-family="Consolas,'Courier New',monospace" font-weight="bold">README.md</tspan>${L.esc(parts[1])}</text>`;
    } else s += `\n  ${t(x + 120, 130 + i * 24, l, { fill: C[color].dark, bold: i === 0 })}`;
  });
  return s;
};

const menu = `
  <rect x="650" y="172" width="220" height="78" rx="8" fill="#ffffff" stroke="${C.yellow.main}" stroke-width="2"/>
  ${t(760, 196, 'フォルダの何もない所で右クリック', { size: SIZE.note, fill: C.yellow.dark })}
  <rect x="664" y="208" width="192" height="30" rx="6" fill="${C.yellow.light}" stroke="${C.yellow.main}" stroke-width="1.5"/>
  ${t(760, 229, 'TortoiseGit', { size: SIZE.body, bold: true, fill: C.yellow.dark })}`;

const body = `\n  ${t(450, 38, 'Git と TortoiseGit を入れて、右クリックのメニューで確かめる', { size: SIZE.title, bold: true })}
${cardAt(40, 'gray', 'Git を入れる', ['この教材の説明書 README.md の', '「4. 環境構築手順」にある', '「4-2. Git のインストール」', 'に沿って入れる'])}
  ${L.badge({ cx: 60, cy: 82, n: '1', color: 'gray' })}
  ${L.arrow({ x1: 288, y1: 162, x2: 322, y2: 162, color: 'gray' })}
${cardAt(330, 'gray', 'TortoiseGit を入れる', ['同じ「4. 環境構築手順」の', '「4-3. TortoiseGit の', 'インストール」に沿って入れる'])}
  ${L.badge({ cx: 350, cy: 82, n: '2', color: 'gray' })}
  ${L.arrow({ x1: 578, y1: 162, x2: 612, y2: 162, color: 'gray' })}
${L.card({ x: 620, y: 62, w: 240, h: 200, color: 'yellow', title: '入れ終わったら' })}
  ${t(740, 130, 'メニューに「TortoiseGit」', { fill: C.yellow.dark, bold: true })}
  ${t(740, 154, 'が出るようになる', { fill: C.yellow.dark, bold: true })}
${menu}
  ${L.badge({ cx: 640, cy: 82, n: '3', color: 'yellow' })}
`;

const y0 = 282;
L.write('01-06-install-both', L.svg({
  y0,
  title: 'Git と TortoiseGit を入れる流れ',
  desc: '次の章に進む前に、この教材の説明書 README.md の「4. 環境構築手順」に沿って、1.「4-2. Git のインストール」で Git を入れ、2.「4-3. TortoiseGit のインストール」で TortoiseGit を入れる。3. 入れ終わると、フォルダの何もない所で右クリックしたときに、メニューに「TortoiseGit」という項目が出るようになる。',
  body,
  footer: L.foot({ W: 900, y0, pose: 'wave', lines: ['先に Git、次に TortoiseGit の順に', '入れてね。メニューに出たら成功だよ。'] }),
}));
