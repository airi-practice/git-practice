// 08章（体験①の手順6）の補足図: GitHub の右上のアイコンを押して出るメニューで、ユーザー名を確かめる画面を書き出す。
// 部品は tools/svg/github-mock.js。作り直すには: node tools/svg/builds-readme/build-tortoise-ch08-steps-d.js （docs/images/08-24f を書き出す）
const M = require('../github-mock');
const { G, gt, bar, line, appHeader, repoTitle, repoTabs, frame, outA } = M;

const URL = 'https://github.com/airi-practice/git-practice-exercise';
const CRUMB = ['airi-practice', 'git-practice-exercise'];
{
  const H = 520;
  let b = frame(H, URL) + appHeader(CRUMB) + `\n  ${repoTitle(138)}${repoTabs(180, 'code')}`;
  // 右上のアイコンを押して開いたメニュー
  b += `\n  ${bar(640, 96, 232, 300, '#fff')}`;
  b += `${gt(656, 122, 'Signed in as', { size: 13, fill: G.sub })}${gt(656, 144, 'your-name', { bold: true })}${line(641, 158, 871, 158)}`;
  ['Set status', 'Your profile', 'Your repositories', 'Your projects', 'Your stars', 'Settings'].forEach((s, i) => { b += gt(656, 184 + i * 30, s, { size: 14 }); });
  b += `${line(641, 356, 871, 356)}${gt(656, 380, 'Sign out', { size: 14 })}`;
  outA('08-24f-step-signed-in-as', H,
    'GitHub の右上のアイコンのメニュー(ユーザー名の確かめ方)',
    'GitHub のページの右上のアイコンを押すと、メニューが開く。メニューの一番上の「Signed in as」(〜としてサインイン中)の下に、自分のユーザー名が出ている。',
    b, [{ n: 3, x: 642, y: 106, w: 228, h: 50, bx: 636, by: 106, text: '右上のアイコンを押して開いたメニューの、「Signed in as」(〜としてサインイン中)の下に出ている名前が、ユーザー名' }]);
}
