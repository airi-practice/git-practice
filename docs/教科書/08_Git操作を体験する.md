# 08 Git操作を体験する

この章では、07章で学んだ GitHub とプルリクエスト(PR)を、実際に使って体験する。
仕事でよくある流れを、3つの体験(①②③)で順番にやってみよう。

## 1. 準備

### 始める前に

次の2つが済んでいれば、すぐに始められる。

- TortoiseGit をインストールして、初期設定まで終わっている(README の環境構築)
- GitHub のアカウントを持っている

TortoiseGit のメニュー名は、バージョンや言語設定で表記が少し違うことがある。この章では、英語の表記に日本語の意味を添えて書くよ。

### 3つの体験の全体像

3つの体験で作る PR と、取り込み先は、次のとおりだよ。

![体験①は ks/banana から main への PR、体験②は ks/banana-2 から main への PR で、どちらもマージしない。体験③は ks/banana-3 から ks/banana-2 への PR で、マージする](../images/08-01-three-experiences.svg)

> [!TIP]
> **復習**
>
> - 体験③の PR をマージした。変更が取り込まれるのは、体験①〜③のうち、（　　　）のブランチである
> - 体験③の PR をマージしたあと、`main` に切り替えて内容を見た。③で追加した4行目は、`main` に（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ②(`ks/banana-2`)
> 2. 入っていない(取り込まれたのは②のブランチだけで、②のブランチはまだ `main` に取り込まれていないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### ブランチの名前

自分のブランチの名前は、「自分のイニシャル/好きなフルーツの名前」にする。

![ブランチの名前は、イニシャル(ks)と好きなフルーツ(banana)を / で区切り、半角の英数字で書く。体験②③は後ろに -2、-3 を付ける。みんなが同じ演習用リポジトリを使うので、ほかの人と名前が被らないよう、ファイル名にも同じイニシャルを使う](../images/08-01c-branch-name.svg)

この章では、イニシャルが `ks` で、好きなフルーツがバナナの人を例にして書く。ブランチ名は `ks/banana` になるよ。

> [!TIP]
> **復習**
>
> - イニシャルが `tk`、好きなフルーツがりんごの人が、体験①で作るブランチ名は（　　　）、体験②で作るブランチ名は（　　　）になる
> - 同じ人が、体験③で作るブランチ名は（　　　）になる
> - 同じ人が、体験①で作るファイルの名前を、`practice/` から始めて書くと（　　　）になる
>
> <details>
> <summary>答えを見る</summary>
>
> 1. `tk/apple`、`tk/apple-2`
> 2. `tk/apple-3`
> 3. `practice/wishlist-tk.txt`
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 演習用リポジトリを手元に複製する(クローン)

体験には、この教材用に GitHub 上に用意した、練習用のリポジトリ `git-practice-exercise` を使う。この章では、演習用リポジトリと呼ぶ。
06章で学んだクローンで、自分のパソコンに複製しよう。

![クローンで、GitHub 上の演習用リポジトリを、自分のパソコンに複製する。リポジトリはファイルと変更の履歴をまとめて置く場所で、URL は複製元の場所を示すページの住所](../images/08-01d-clone.svg)

演習用リポジトリの URL は、次のとおりだよ。

```
https://github.com/airi-practice/git-practice-exercise
```

先に、複製先にしたいフォルダー(たとえば「ドキュメント」)を、エクスプローラーで開いておいてね。

1. 何もない場所で右クリックして、「Git Clone...」(クローン)を選ぶ

   ![ドキュメントフォルダーの何もない場所を右クリックして、「Git Clone...」を選ぶ](../images/08-02-step-clone-menu.svg)

2. `URL`(複製元の場所)の欄に、演習用リポジトリの URL を入れる

   ![クローンの画面で、URL の欄に演習用リポジトリの URL を入れる](../images/08-03-step-clone-url.svg)

3. `ディレクトリ`(複製先)の欄の最後が `git-practice-exercise` になっていることを確かめて、OK を押す

   ![クローンの画面で、ディレクトリの欄が git-practice-exercise で終わっていることを確かめて、OK を押す](../images/08-04-step-clone-ok.svg)

複製できると、`git-practice-exercise` フォルダーの中に `practice` フォルダーができている。

> [!TIP]
> **復習**
>
> - クローンした `git-practice-exercise` フォルダーの中で、ファイルを書き換えて保存した。この時点で、GitHub 上の演習用リポジトリの、同じファイルは（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 書き換わらない(クローンで作られたのは複製だから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 用語を先に確認する

このあとの画面に出てくる言葉を、図で先に確認しておこう。

![ローカルは自分のパソコンで、机の上のノートの写しに当たる。リモートは GitHub 上の共有の置き場所で、教室の共有の本棚に当たる。origin は、リモートにつけた名前。HEAD は、いま作業しているブランチの最新の場所で、いま開いているページに挟んだしおりに当たる。基点は、新しいブランチの元になる場所で、ノートを写すときの元のノートに当たる](../images/08-01b-terms-local-remote.svg)

`origin` は、演習用リポジトリをクローンしたときに、自動でつく名前だよ。

> [!TIP]
> **復習**
>
> - ブランチ `ks/apple` でコミットを1つ作った。そのあと、ブランチを作る画面で、基点を `HEAD` のまま新しいブランチ `ks/pear` を作った。`ks/pear` に、そのコミットは（　　　）
> - ファイルを書き換えてコミットした直後、そのコミットがあるのは（　　　）だけである。プッシュすると、（　　　）にも入る
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 入っている(`HEAD` は、いま作業している `ks/apple` の最新の場所で、基点がそこになるから)
> 2. ローカル(自分のパソコン)、リモート(GitHub 上)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

## 2. 体験①: 新しいファイルで PR を作る

新しいファイルを作って、自分のブランチでコミットし、GitHub にプッシュ(送る操作)して、PR を作る。
最後に、PR の URL をスマホに送って、他の人が見られることを確かめるよ。

### 手順1: main をプルする

作業を始める前に、`main` を最新にしておく。共有の置き場所では、ほかの人が先に変更していることがあるからね。
06章で学んだプルを使うよ。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Pull...(プル)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Pull...」を選ぶ](../images/08-05-step-pull-menu.svg)

2. リモート(Remote)が `origin`、リモートブランチ(取得するブランチ)が `main` になっていることを確かめて、OK を押す

   ![プルの画面で、リモートの Remote が origin、リモートブランチが main になっていることを確かめて、OK を押す](../images/08-06-step-pull-ok.svg)

「すでに最新」のような表示が出たら、そのままでいい。取得する新しい変更がなかった、ということだよ。

> [!TIP]
> **復習**
>
> - 同僚が先に GitHub 上の `main` にファイルを追加していた。自分は `main` をプルせずに、新しいブランチを作った。新しいブランチに、同僚が追加したファイルは（　　　）。先にプルしてからブランチを作っていれば、そのファイルは（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ない(自分のパソコンの `main` に、まだ取得していないから)、ある
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順2: ブランチを作る

自分専用のブランチを作る。04章で学んだ、ブランチを作る操作だよ。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Create Branch...(ブランチを作成)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Create Branch...」を選ぶ](../images/08-07-step-branch-menu.svg)

2. 名前の欄(Branch)に、自分のブランチ名(例: `ks/banana`)を入力する

   ![ブランチを作る画面で、Branch の欄に ks/banana と入力する](../images/08-08-step-branch-name-fruit.svg)

3. 基点(Base)が `HEAD (main)` になっていることを確かめる。「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す

   ![ブランチを作る画面で、基点が HEAD (main) になっているのを確かめ、「Switch to new branch」にチェックを入れて、OK を押す](../images/08-10-step-branch-switch-ok.svg)

これで、自分のブランチに切り替わった。ここから先の変更は、自分のブランチにコミットされて、`main` は変わらないよ。

切り替わっていると、右クリックのメニューに `Git Commit -> "ks/banana"...` のように、自分のブランチ名が出るよ。

> [!TIP]
> **復習**
>
> - `main` にある `a.txt` を、新しいブランチに切り替えてから「みかん」を含む内容に書き換えて、コミットした。そのあと `main` に切り替えて `a.txt` を開くと、この書き換えは（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 反映されていない(書き換えは新しいブランチにだけ入って、`main` は変わらないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順3: ファイルを作る

`practice` フォルダーの中に、新しいファイルを作る。
`.gitignore`(`git-practice-exercise` フォルダー直下)と `.gitkeep`(`practice` フォルダーの中)は、はじめから入っているファイルだよ。触らなくていい。

1. `git-practice-exercise` フォルダーの中の `practice` フォルダーを、ダブルクリックして開く

   ![git-practice-exercise フォルダーの中の practice フォルダーをダブルクリックして開く](../images/08-11-step-open-practice.svg)

2. 何もない場所で右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ

   ![practice フォルダーの何もない場所を右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ](../images/08-12-step-new-textfile.svg)

3. 名前を `wishlist-ks.txt` にする(`ks` は自分のイニシャルに変える)。リポジトリの中では、`practice/wishlist-ks.txt` というファイルになる

   - ファイル名にイニシャルを入れるのも、ほかの人のファイルと区別するためだよ
   - 名前の最後の `.txt` は、ファイルの種類を表す部分で、拡張子と呼ぶ。自分で `.txt` を打つと、二重に付いてしまうことがある
   - 拡張子が二重になっていないか、確かめてね
   - 拡張子が見えないときは、エクスプローラー上部の「表示」を押す
   - 開いたメニューの「表示」から、「ファイル名拡張子」にチェックを入れる

   ![新しいファイルの名前の欄に、wishlist-ks.txt と入力する](../images/08-13a-step-file-name-wishlist.svg)

4. ファイルを開いて、「100万円あったら欲しいもの」を5つ書く。1行に1つずつ、改行で区切る。中身は自由に決めていい

   ```
   ゲーミングPC
   世界一周の旅行
   大きなテレビ
   おいしいお肉
   新しい自転車
   ```

   ![メモ帳に、欲しいものを1行に1つずつ、5行書く](../images/08-14-step-write-wishlist.svg)

5. 「ファイル」の「上書き保存」で保存して、閉じる

   ![メモ帳の「ファイル」メニューから「上書き保存」を選ぶ](../images/08-15-step-save-close.svg)

`practice/wishlist-ks.txt` が `practice` フォルダーの中に見えていれば、ファイルができたよ。

> [!TIP]
> **復習**
>
> - 新しいテキスト ドキュメントの名前の欄に、`.txt` まで含めて `memo.txt` と打って確定した。拡張子を表示する設定にすると、このファイルの名前は、（　　　）と見えることがある
>
> <details>
> <summary>答えを見る</summary>
>
> 1. `memo.txt.txt`(自分で打った `.txt` の後ろに、拡張子の `.txt` が付くから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順4: コミットする

ファイルを作っただけでは、まだコミットされていない。コミットで、ファイルを Git に保存する。
その前に、TortoiseGit が新しいファイルをどう扱っているかを、アイコンで確かめよう。

![コミットする前は、practice フォルダーに赤い「!」、wishlist-ks.txt に青い「?」が付く。コミットした後は、どちらにも緑のチェックが付く](../images/tortoise-16-overlay-icons.svg)

コミットする手順は、次のとおりだよ。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、`Git Commit -> "ks/banana"...`(コミットする)を選ぶ

   ![何もない場所を右クリックして、「Git Commit」を選ぶ](../images/08-16-step-commit-menu.svg)

2. 画面の左上の「コミット先」が、自分のブランチになっていることを確かめる。メッセージ欄に「ほしいものリストを追加」と書く

   ![コミットの画面で、コミット先が自分のブランチになっていることを確かめて、メッセージ欄に「ほしいものリストを追加」と書く](../images/08-17-step-commit-new-message.svg)

3. 一覧に、作ったファイル(`practice/wishlist-ks.txt`)が出ていることを確かめて、チェックを入れる。「コミット」ボタンを押す

   - 一覧の「バージョン管理外」という表示は、「このファイルは、まだ Git が管理していない」という意味。コミットすると、管理の対象になる
   - コミットが終わってもアイコンが変わらないときは、エクスプローラーで F5 キーを押して、画面を更新する

   ![コミットの画面で、wishlist-ks.txt にチェックを入れて、「コミット」ボタンを押す](../images/08-18-step-commit-new-ok.svg)

コミットが終わると、`practice` フォルダーと `practice/wishlist-ks.txt` のアイコンが、緑のチェックに変わるよ。
緑のチェックは、「コミット済みで、変更はない」という印だよ。

> [!TIP]
> **復習**
>
> - コミットの画面の一覧で、新しく作った `practice/wishlist-ks.txt` にチェックを入れ忘れたまま、「コミット」を押した。そのあと、エクスプローラーでこのファイルのアイコンを見ると、（　　　）のままである
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 青の「?」(チェックを入れ忘れたので、コミットに含まれず、Git がまだ管理していないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順5: 何をコミットしたのかを、差分で確かめる

差分とは、変更の前と後の違いのこと。コミットで何を保存したのかを、差分で確かめよう。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Show log(ログを表示)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Show log」を選ぶ](../images/08-19-step-log-menu.svg)

2. 一番上のコミット(いまコミットしたもの)を選ぶ

   ![ログの画面で、一番上のコミットを選ぶ](../images/08-20-step-log-select.svg)

3. 下の一覧に出た `practice/wishlist-ks.txt` を、ダブルクリックする

   ![ログの画面の下の一覧で、practice/wishlist-ks.txt をダブルクリックする](../images/08-21-step-log-dblclick.svg)

差分の画面が開く。書いた5行が、意図どおりにコミットできているかを確かめよう。

![差分の画面。A.左は変更前で、新しいファイルなので何もない。B.右は変更後で、追加した行が緑色で示される](../images/tortoise-18-diff-window.svg)

> [!TIP]
> **復習**
>
> - あるコミットの差分を開いたら、左の「変更前」には何もなく、右の「変更後」に緑色の行が5つ並んでいた。このコミットで、そのファイルは（　　　）ことが分かる
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 新しく作られた(追加された)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順6: 自分のブランチをプッシュする

コミットを GitHub にプッシュする(送る)。プッシュ先は、**必ず自分のブランチ**にする。
`main` に直接プッシュすると、みんなが見る完成版に、作りかけの内容が混ざってしまう。プッシュする前に、プッシュ先を確かめよう。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Push...(プッシュ)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Push...」を選ぶ](../images/08-22-step-push-menu.svg)

2. プッシュの画面で、プッシュ先を確かめて、OK を押す

   - ローカル(Local)とリモート(Remote)のブランチ名が、どちらも自分のブランチ(例: `ks/banana`)になっていること。**`main` になっていないか、必ず見る**
   - 宛先のリモートが `origin` になっていること

   ![プッシュの画面で、ローカルとリモートのブランチ名が自分のブランチで、宛先のリモートが origin であることを確かめて、OK を押す](../images/08-24-step-push-ok.svg)

3. 初めてプッシュするときは、GitHub へのサインインを求められることがある。画面の案内に従ってサインインする。

   - サインインは、自分のアカウントで GitHub に入ること
   - ユーザー名を聞かれたら、GitHub の右上のアイコンを押して、「Signed in as」(〜としてサインイン中)の下に出ている名前を入れる

   ![GitHub の右上のアイコンを押すと開くメニューで、「Signed in as」の下に出ている名前がユーザー名](../images/08-24f-step-signed-in-as.svg)

プッシュが終わると、成功したことを示す画面が出る。閉じてかまわないよ。

> [!TIP]
> **復習**
>
> - プッシュの画面で、ローカルもリモートも `ks/banana` にして OK を押した。そのあと、同僚が GitHub で `main` を開くと、体験①で作ったファイルは（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. まだ見えない(コミットが入ったのは `ks/banana` だけで、`main` には入っていないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順7: GitHub で PR を作る

ここからは、ブラウザで GitHub を操作する。

1. ブラウザで、演習用リポジトリのページ(準備でクローンに使った URL のページ)を開く

   ![ブラウザで、演習用リポジトリのページを開く](../images/08-24d-step-open-repo-page.svg)

2. ページの上の黄色い帯の、緑のボタン「Compare & pull request」(比較して PR を作る)を押す

   - 黄色い帯が出ていないときは、ページを更新してみよう

   ![GitHub の演習用リポジトリのページで、黄色い帯の「Compare & pull request」ボタンを押す](../images/08-24e-step-compare-banner.svg)

3. PR を作る画面で、`base` と `compare` を確かめる。タイトルの欄と説明の欄には、次のタイトルと説明を入れる(`ks` は自分のイニシャルに変える)

   - `base` が `main`(取り込み先)、`compare` が自分のブランチ(取り込みたい内容)になっていること
   - 欄にすでに文字が入っているときは、その文字を消してから入れる

   タイトル:

   ```
   体験①: practice/wishlist-ks.txt を追加
   ```

   説明:

   ```
   体験①のPR。
   practice/wishlist-ks.txt を新規作成した。
   ```

   ![PR を作る画面で、base が main、compare が自分のブランチになっていることを確かめて、タイトルの欄と説明の欄に、決められたタイトルと説明を入れる](../images/08-26-step-pr-title-body.svg)

4. 緑の「Create pull request」(PR を作成)ボタンを押す

   ![PR を作る画面で、緑の「Create pull request」ボタンを押す](../images/08-27-step-pr-create.svg)

PR ができて、そのページが開く。

![作った PR のページ。A.アドレス欄の URL が、この PR の URL。ここをコピーする。B.「Open」と出ている(まだ main に取り込まれていない)](../images/github-03-pr-created.svg)

PR を作っただけでは、`main` は変わらない。この PR は、マージしないよ。

> [!TIP]
> **復習**
>
> - 体験①の PR を作る画面で、`base` に自分のブランチ、`compare` に `main` を選んで、PR を作ってしまった。この PR をマージすると、（　　　）の内容が、（　　　）に取り込まれる
> - 同僚が作った PR を、まだマージしていない。自分が `main` をプルして最新にしても、同僚の変更は、自分の `main` に（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. `main`、自分のブランチ(`base` が取り込み先で、`compare` が取り込む内容だから)
> 2. 入らない(マージするまで、同僚の変更は `main` に入らないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順8: PR の URL をスマホに送って、見てみる

PR のページにも、URL(そのページの住所)がある。URL は、ブラウザのアドレス欄に出ているよ。
この URL を送れば、他の人があなたの変更を見られる。スマホで見られることを確かめよう。

1. PR のページのアドレス欄をクリックして、URL をコピーする(Ctrl + C)

   ![PR のページのアドレス欄をクリックして、URL をコピーする](../images/08-28-step-url-copy.svg)

2. LINE やメールなどで、自分のスマホに URL を送る

   ![パソコンでコピーした URL を LINE で自分のスマホに送る](../images/08-29-step-phone-open.svg)

3. スマホで、送った URL を開く

   - サインインを求められたときは、GitHub のアカウントでサインインする

   ![スマホで URL を開くと、パソコンと同じ PR のページが見える](../images/08-29b-step-phone-open-2.svg)

スマホで、PR のタイトルと説明が見えたら成功だよ。
変更をほかの人に見てもらえる、ということだね。

> [!TIP]
> **復習**
>
> - 自分のパソコンの電源を切った。そのあと、同僚が PR の URL を開いたとき、PR のページは（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 見える(PR のデータは GitHub 上にあり、自分のパソコンの中にはないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

## 3. 体験②: ファイルを書き換えて PR を作る

`main` から新しいブランチを作って、ファイルを作る。そのファイルを書き換えて、PR を作る。
書き換える前と後が、どう見えるかを確かめるよ。

### 手順1: main に切り替える

体験②のブランチも、`main` から作る。まず `main` に切り替える。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Switch/Checkout...(ブランチを切り替え)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Switch/Checkout...」を選ぶ](../images/08-30-step-switch-menu.svg)

2. ブランチ(Branch)の欄で `main` を選んで、OK を押す

   ![ブランチの切り替えの画面で、Branch の欄に main を選んで、OK を押す](../images/08-31-step-switch-main-ok.svg)

`main` に切り替えると、体験①で作った `practice/wishlist-ks.txt` が、見えなくなる。
04章で学んだ、ブランチごとに内容が違う、という仕組みだね。

> [!TIP]
> **復習**
>
> - `main` に切り替えたら、体験①で作ったファイルが見えなくなった。そのあと `ks/banana` に切り替え直すと、このファイルは（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. また見える(このファイルのコミットは `ks/banana` に入っているから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順2: main をプルする

切り替えた `main` を、最新にする。体験①と同じ、プルの操作だよ。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Pull...(プル)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Pull...」を選ぶ](../images/08-05-step-pull-menu.svg)

2. リモート(Remote)が `origin`、リモートブランチ(取得するブランチ)が `main` になっていることを確かめて、OK を押す

   ![プルの画面で、リモートの Remote が origin、リモートブランチが main になっていることを確かめて、OK を押す](../images/08-06-step-pull-ok.svg)

プルが終わると、成功したことを示す画面が出る。閉じてかまわないよ。

> [!TIP]
> **復習**
>
> - 同僚が GitHub 上の `main` を更新したあと、自分がプルした。プルで更新されるのは、（　　　）の `main` で、（　　　）の `main` は変わらない
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ローカル(自分のパソコン)、リモート(GitHub 上)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順3: ブランチを作る

体験①と同じ、ブランチを作る操作だよ。名前だけが違う。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Create Branch...(ブランチを作成)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Create Branch...」を選ぶ](../images/08-07-step-branch-menu.svg)

2. 名前の欄に、体験①のブランチ名の後ろに `-2` を付けた名前(例: `ks/banana-2`)を入力する

   ![ブランチを作る画面で、Branch の欄に ks/banana-2 と入力する](../images/08-32-step-branch-name-2.svg)

3. 基点(Base)が `HEAD (main)` になっていることを確かめる。「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す

   ![ブランチを作る画面で、名前が ks/banana-2、基点が HEAD (main) になっているのを確かめ、「Switch to new branch」にチェックを入れて、OK を押す](../images/08-10b-step-branch-switch-ok-2.svg)

これで、`ks/banana-2` に切り替わった。`practice` フォルダーを開くと、`practice/wishlist-ks.txt` は見えないよ。

> [!TIP]
> **復習**
>
> - 体験②のブランチを作る画面で、基点が `HEAD (ks/banana)` になっていた。このまま OK を押すと、新しいブランチの `practice` フォルダーに、体験①で作った `practice/wishlist-ks.txt` は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ある(基点の `ks/banana` の内容から始まるので、体験①のコミットも入ってしまうから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順4: ファイルを作ってコミットする

書き換える元になるファイルを、まず作ってコミットする。メニューの内容を書いた `practice/sample-menu.txt` を作るよ。

1. `practice` フォルダーを、ダブルクリックして開く

   ![git-practice-exercise フォルダーの中の practice フォルダーをダブルクリックして開く](../images/08-11-step-open-practice.svg)

2. 何もない場所で右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ

   ![practice フォルダーの何もない場所を右クリックして、「新規作成」から「テキスト ドキュメント」を選ぶ](../images/08-12b-step-new-textfile-2.svg)

3. 名前を `sample-menu.txt` にする。リポジトリの中では、`practice/sample-menu.txt` というファイルになる

   ![新しいファイルの名前の欄に、sample-menu.txt と入力する](../images/08-13b-step-file-name-menu.svg)

4. ファイルを開いて、次の3行を書く。1行に1つずつ、改行で区切る

   ```
   ランチのメニュー
   カレーライス
   うどん
   ```

   ![メモ帳に、ランチのメニューを1行に1つずつ、3行書く](../images/08-14b-step-write-menu.svg)

5. 「ファイル」の「上書き保存」で保存して、閉じる

   ![メモ帳の「ファイル」メニューから「上書き保存」を選ぶ](../images/08-15b-step-save-close-menu.svg)

6. 何もない場所で右クリックして、`Git Commit -> "ks/banana-2"...`(コミットする)を選ぶ

   ![何もない場所を右クリックして、「Git Commit」を選ぶ](../images/08-16b-step-commit-menu-new-2.svg)

7. 画面の左上の「コミット先」が、自分のブランチ(例: `ks/banana-2`)になっていることを確かめる。メッセージ欄に「sample-menu.txt を追加」と書く

   ![コミットの画面で、コミット先が自分のブランチになっていることを確かめて、メッセージ欄に「sample-menu.txt を追加」と書く](../images/08-17b-step-commit-menu-new-message.svg)

8. 一覧の `practice/sample-menu.txt` にチェックを入れて、「コミット」ボタンを押す

   ![コミットの画面で、sample-menu.txt にチェックを入れて、「コミット」ボタンを押す](../images/08-18b-step-commit-menu-new-ok.svg)

コミットが終わると、`practice/sample-menu.txt` のアイコンに、緑のチェックが付くよ。

> [!TIP]
> **復習**
>
> - `ks/banana-2` で `practice/sample-menu.txt` をコミットした。そのあと `ks/banana` に切り替えて `practice` フォルダーを開くと、`practice/sample-menu.txt` は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 見えない(このコミットは `ks/banana-2` にだけ入っているから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順5: ファイルを書き換えてコミットする

コミットしたファイルを書き換えて、もう一度コミットする。

1. `practice/sample-menu.txt` を、ダブルクリックして開く

   ![practice フォルダーの中の sample-menu.txt をダブルクリックして開く](../images/08-33-step-open-sample-menu.svg)

2. 2行目の「カレーライス」を、自分の好きな食べ物に書き換える(例: ラーメン)

   ![メモ帳で、2行目を書き換える](../images/08-34-step-edit-line2.svg)

3. 「ファイル」の「上書き保存」で保存して、閉じる

   ![メモ帳の「ファイル」メニューから「上書き保存」を選ぶ](../images/08-34b-step-edit-line2-save.svg)

4. 何もない場所で右クリックして、`Git Commit -> "ks/banana-2"...`(コミットする)を選ぶ

   ![何もない場所を右クリックして、「Git Commit」を選ぶ](../images/08-35-step-commit-menu-2.svg)

5. 画面の左上の「コミット先」が、自分のブランチ(例: `ks/banana-2`)になっていることを確かめる。メッセージ欄に「sample-menu.txt の2行目を書き換え」と書く

   ![コミットの画面で、コミット先が ks/banana-2 になっていることを確かめて、メッセージ欄に「sample-menu.txt の2行目を書き換え」と書く](../images/08-36-step-commit-edit-message.svg)

6. 一覧の `practice/sample-menu.txt` にチェックが入っていることを確かめて、「コミット」ボタンを押す

   ![コミットの画面で、sample-menu.txt にチェックが入っていることを確かめて、「コミット」ボタンを押す](../images/08-37-step-commit-edit-ok.svg)

保存すると、`practice/sample-menu.txt` のアイコンは、赤い「!」に変わる。コミットすると、緑のチェックに戻るよ。

これで、このブランチには、「ファイルを追加したコミット」と「書き換えたコミット」の2つができた。

> [!TIP]
> **復習**
>
> - 手順4で、`practice/sample-menu.txt` をコミットした。手順5で書き換えたあとのコミットの画面で、このファイルの状態は、「バージョン管理外」に（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ならない(すでにコミットされて、Git が管理しているから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順6: プッシュする

体験①と同じ、プッシュの操作だよ。ブランチ名だけが違う。
PR を作るには、先にブランチを GitHub にプッシュしておく必要があるからね。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Push...(プッシュ)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Push...」を選ぶ](../images/08-22b-step-push-menu-2.svg)

2. プッシュの画面で、プッシュ先を確かめて、OK を押す

   - ローカル(Local)とリモート(Remote)のブランチ名が、どちらも自分のブランチ(例: `ks/banana-2`)になっていること。**`main` になっていないか、必ず見る**
   - 宛先のリモートが `origin` になっていること

   ![プッシュの画面で、ローカルとリモートのブランチ名が ks/banana-2 で、宛先のリモートが origin であることを確かめて、OK を押す](../images/08-24b-step-push-ok-2.svg)

プッシュが終わると、成功したことを示す画面が出る。閉じてかまわないよ。

> [!TIP]
> **復習**
>
> - プッシュの画面で、ローカルもリモートも `ks/banana-2` にして OK を押した。そのあと、GitHub で体験①のブランチ `ks/banana` を開くと、`practice/sample-menu.txt` は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 見えない(体験②のコミットは `ks/banana-2` にだけ送られたから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順7: PR を作る

体験①と同じ、PR を作る操作だよ。タイトルと説明が違う。

1. ブラウザで、演習用リポジトリのページを開く

   ![ブラウザで、演習用リポジトリのページを開く](../images/08-38b-step-open-repo-page-2.svg)

2. ページの上の黄色い帯の、緑のボタン「Compare & pull request」(比較して PR を作る)を押す

   ![GitHub の演習用リポジトリのページで、黄色い帯の「Compare & pull request」ボタンを押す](../images/08-38c-step-compare-banner-2.svg)

3. PR を作る画面で、`base` と `compare` を確かめる。タイトルの欄と説明の欄には、次のタイトルと説明を入れる

   - `base` が `main`、`compare` が自分のブランチ(例: `ks/banana-2`)になっていること
   - 欄にすでに文字が入っているときは、その文字を消してから入れる

   タイトル:

   ```
   体験②: practice/sample-menu.txt の2行目を書き換え
   ```

   説明:

   ```
   体験②のPR。
   practice/sample-menu.txt を新規作成して、2行目を書き換えた。
   ```

   ![PR を作る画面で、base が main、compare が ks/banana-2 になっていることを確かめて、タイトルの欄と説明の欄に、決められたタイトルと説明を入れる](../images/08-40-step-pr-title-body-2.svg)

4. 緑の「Create pull request」(PR を作成)ボタンを押す

   ![PR を作る画面で、緑の「Create pull request」ボタンを押す](../images/08-27b-step-pr-create-2.svg)

PR ができて、そのページが開く。タイトルの下に「Open」(開いている)と出ていれば、PR は作れているよ。
体験②も、この PR はマージしない。

> [!TIP]
> **復習**
>
> - 体験②の PR を作った直後に、GitHub で `main` の `practice` フォルダーを開いた。`practice/sample-menu.txt` は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ない(PR を作っただけで、マージしていないので、`main` は変わらないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順8: PR で差分を確かめる

PR のページで、書き換えた前と後を確かめよう。
書き換えの前と後は、書き換えのコミットだけを開くと見られるよ。

1. PR のページで、「Commits」(コミット)のタブを開く

   ![PR のページで、「Commits」のタブを開く](../images/08-41b-step-commits-tab.svg)

2. 「sample-menu.txt の2行目を書き換え」のコミットを押す

   ![コミットの一覧で、「sample-menu.txt の2行目を書き換え」のコミットを押す](../images/08-41c-step-commits-list.svg)

コミットの変更内容の画面が開く。

![コミットの変更内容の画面。A.赤い行が、消えた行(書き換える前)。B.緑の行が、増えた行(書き換えた後)](../images/github-04b-commit-diff.svg)

確認する人は、この画面を見て、変更の中身を確かめるよ。

「Files changed」(変更されたファイル)のタブは、`main` と比べた全体の変更を出す。

> [!TIP]
> **復習**
>
> - あるコミットの変更内容で、「うどん」の行が赤、「そば」の行が緑で並んでいる。赤の行は（　　　）、緑の行は（　　　）を表す
> - 体験②の PR の「Files changed」を開いたら、`practice/sample-menu.txt` の行がすべて緑だった。このことから、比べる相手の `main` には、このファイルが（　　　）と分かる
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 書き換える前の内容(消えた行)、書き換えた後の内容(増えた行)
> 2. まだない(存在しない)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

## 4. 体験③: ②のブランチから伸ばして、②に取り込む

②のブランチからさらにブランチを作って、PR を作る。
今度は、取り込み先を `main` ではなく、②のブランチにして、マージまでやるよ。

### 手順1: ②のブランチから、ブランチを作る

体験②が終わった時点で、あなたは②のブランチ(`ks/banana-2`)に切り替わったままのはずだよ。
体験③のブランチは、この②のブランチを基点にして作る。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Create Branch...(ブランチを作成)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Create Branch...」を選ぶ](../images/08-07b-step-branch-menu-2.svg)

2. 名前の欄に、`ks/banana-3` のように、後ろに `-3` を付けた名前を入力する

   ![ブランチを作る画面で、Branch の欄に ks/banana-3 と入力する](../images/08-42-step-branch-name-3.svg)

3. 基点(Base)が `HEAD (ks/banana-2)` になっていることを確かめる。「新しいブランチに切り替える」(Switch to new branch)にチェックを入れて、OK を押す

   - **基点は `HEAD (main)` ではなく、②のブランチにする。** `HEAD (main)` なら、②のブランチに切り替えてから、やり直そう

   ![ブランチを作る画面で、基点が HEAD (ks/banana-2)、つまり②のブランチになっているのを確かめ、「Switch to new branch」にチェックを入れて、OK を押す](../images/08-10c-step-branch-switch-ok-3.svg)

②のブランチから伸ばしたので、③のブランチには、②で作って書き換えた `practice/sample-menu.txt` が、2行目が書き換わった状態で入っているよ。

> [!TIP]
> **復習**
>
> - `tk/peach` の人が、体験③のブランチを作ろうとしたら、ブランチを作る画面の基点が `HEAD (tk/peach)` になっていた。基点を②のブランチにするために、先に切り替えておくブランチは（　　　）である
> - ③のブランチを、基点を `HEAD (main)` のまま作ってしまった。作った直後に `practice` フォルダーを開くと、`practice/sample-menu.txt` は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. `tk/peach-2`(②のブランチ。体験①のブランチ名の後ろに `-2` を付けた名前だから)
> 2. ない(`main` には、`sample-menu.txt` がないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順2: 1行追加してコミットする

1. `practice/sample-menu.txt` を、ダブルクリックして開く

   ![practice フォルダーの中の sample-menu.txt をダブルクリックして開く](../images/08-33-step-open-sample-menu.svg)

2. 3行目「うどん」の最後で Enter キーを押して改行し、4行目に「デザート: 」と好きなデザートを書き足す(例: `デザート: プリン`)

   ![メモ帳で、3行目の最後で改行して、4行目にデザート: プリン と書く](../images/08-44-step-add-line4.svg)

3. 「ファイル」の「上書き保存」で保存して、閉じる

   ![メモ帳の「ファイル」メニューから「上書き保存」を選ぶ](../images/08-44b-step-add-line4-save.svg)

4. 何もない場所で右クリックして、`Git Commit -> "ks/banana-3"...`(コミットする)を選ぶ

   ![何もない場所を右クリックして、「Git Commit」を選ぶ](../images/08-45-step-commit-menu-3.svg)

5. 画面の左上の「コミット先」が、自分のブランチ(例: `ks/banana-3`)になっていることを確かめる。メッセージ欄に「sample-menu.txt に4行目を追加」と書く

   ![コミットの画面で、コミット先が ks/banana-3 になっていることを確かめて、メッセージ欄に「sample-menu.txt に4行目を追加」と書く](../images/08-46-step-commit-add-message.svg)

6. `practice/sample-menu.txt` にチェックが入っていることを確かめて、「コミット」ボタンを押す

   ![コミットの画面で、sample-menu.txt にチェックが入っていることを確かめて、「コミット」ボタンを押す](../images/08-47-step-commit-add-ok.svg)

コミットが終わると、アイコンが、緑のチェックに戻るよ。

> [!TIP]
> **復習**
>
> - ③の4行目をコミットしたあと、②のブランチ `ks/banana-2` に切り替えて `practice/sample-menu.txt` を開いた。このファイルは、全部で（　　　）行である
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 3(4行目のコミットは `ks/banana-3` にだけ入っているから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順3: プッシュする

体験①と同じ、プッシュの操作だよ。ブランチ名だけが違う。
③のブランチも、GitHub にプッシュしておかないと、PR にできないからね。

1. `git-practice-exercise` フォルダーの中の何もない場所で右クリックして、TortoiseGit → Push...(プッシュ)を選ぶ

   ![何もない場所を右クリックして、「TortoiseGit」から「Push...」を選ぶ](../images/08-22c-step-push-menu-3.svg)

2. プッシュの画面で、プッシュ先を確かめて、OK を押す

   - ローカル(Local)とリモート(Remote)のブランチ名が、どちらも自分のブランチ(例: `ks/banana-3`)になっていること。**`main` になっていないか、必ず見る**
   - 宛先のリモートが `origin` になっていること

   ![プッシュの画面で、ローカルとリモートのブランチ名が ks/banana-3 で、宛先のリモートが origin であることを確かめて、OK を押す](../images/08-24c-step-push-ok-3.svg)

プッシュが終わると、成功したことを示す画面が出る。閉じてかまわないよ。

> [!TIP]
> **復習**
>
> - ③のプッシュの画面で、ローカルもリモートも `ks/banana-3` にして OK を押した。そのあと、同僚が GitHub で `ks/banana-2` を開くと、③で追加した4行目は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. まだ見えない(送ったのは `ks/banana-3` だけで、`ks/banana-2` には入っていないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順4: 取り込み先を②のブランチにして、PR を作る

ここが体験③の大事なところだよ。
取り込み先(`base`)は、最初は `main` になっているので、②のブランチに切り替えてから作るよ。

1. ブラウザで、演習用リポジトリのページを開く

   ![ブラウザで、演習用リポジトリのページを開く](../images/08-48b-step-open-repo-page-3.svg)

2. ページの上の黄色い帯の、緑のボタン「Compare & pull request」(比較して PR を作る)を押す

   ![GitHub の演習用リポジトリのページで、黄色い帯の「Compare & pull request」ボタンを押す](../images/08-48c-step-compare-banner-3.svg)

3. `base: main` と書かれたボタンを押す。ブランチの一覧が開く

   ![PR を作る画面で、「base: main」のボタンを押して、ブランチの一覧を開く](../images/08-49-step-pr-base-button.svg)

4. 一覧から、②のブランチ(例: `ks/banana-2`)を選ぶ

   ![ブランチの一覧から、②のブランチ ks/banana-2 を選ぶ。main ではない](../images/08-50-step-pr-base-select.svg)

5. `base` と `compare` を確かめる。タイトルの欄と説明の欄には、次のタイトルと説明を入れる

   - `base` が、②のブランチ(例: `ks/banana-2`)になっていること。**`main` ではない**
   - `compare` が、③のブランチ(例: `ks/banana-3`)になっていること
   - 欄にすでに文字が入っているときは、その文字を消してから入れる
   - 説明の中の `ks/banana-2` は、自分の②のブランチ名に変える

   タイトル:

   ```
   体験③: practice/sample-menu.txt に4行目を追加
   ```

   説明:

   ```
   体験③のPR。
   practice/sample-menu.txt に4行目を追加した。
   取り込み先は、②のブランチ(ks/banana-2)。
   ```

   ![PR を作る画面で、base が ks/banana-2、compare が ks/banana-3 になっていることを確かめて、タイトルの欄と説明の欄に、決められたタイトルと説明を入れる](../images/08-52-step-pr-title-body-3.svg)

6. 緑の「Create pull request」(PR を作成)ボタンを押す

   ![PR を作る画面で、緑の「Create pull request」ボタンを押す](../images/08-53-step-pr-create-3.svg)

PR ができると、PR のページに切り替わる。

> [!TIP]
> **復習**
>
> - ③の PR を作る画面で、`base` を `main` のまま PR を作り、マージした。そのあと、GitHub で②のブランチ `ks/banana-2` の `practice/sample-menu.txt` を開くと、③で追加した4行目は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ない(取り込み先は `base` に選んだ `main` で、②のブランチには入らないから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順5: ②のブランチにマージする

PR ができて、ページが開く。ここでは、PR を確認して、取り込み先である②のブランチにマージする。

1. ページの下の、緑の「Merge pull request」(PR をマージ)ボタンを押す

   - 押す前に、タイトルの下の文を見る
   - 「into ②のブランチ from ③のブランチ」になっていれば、正しい(例: `into ks/banana-2 from ks/banana-3`)

   ![PR のページで、タイトルの下の文が「into ks/banana-2 from ks/banana-3」になっていることを確かめて、ページの下の「Merge pull request」ボタンを押す](../images/08-55-step-merge-button.svg)

2. 確認の表示に変わるので、緑の「Confirm merge」(マージを確定)ボタンを押す

   ![確認の表示で、緑の「Confirm merge」ボタンを押す](../images/08-56-step-confirm-merge.svg)

マージが終わったら、PR のページの表示を見てみよう。

![マージが終わった PR のページ。A.紫の「Merged」(マージ済み)に変わっている。③の変更が、②のブランチに取り込まれた。B.「Delete branch」(ブランチを削除)のボタンは押さない](../images/github-08-merged.svg)

05章で学んだマージを、GitHub の画面から行ったんだ。

「Delete branch」は、GitHub 上のブランチを消すボタンだよ。残しておけば、あとからいつでも中身を見返せるからね。

> [!TIP]
> **復習**
>
> - ③の PR で「Confirm merge」を押した。そのあと、GitHub で②のブランチ `ks/banana-2` の `practice/sample-menu.txt` を開くと、③で追加した4行目は（　　　）
>
> <details>
> <summary>答えを見る</summary>
>
> 1. ある(マージで、③の変更が②のブランチに取り込まれたから)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

### 手順6: ②の PR で、③の変更が増えたか確かめる

体験②で作った PR のページを、もう一度開いてみよう。

1. 演習用リポジトリの「Pull requests」(PR の一覧)のタブから、体験②の PR(「体験②: ...」)を開く

   ![Pull requests のタブの一覧から、「体験②: practice/sample-menu.txt の2行目を書き換え」の PR を開く](../images/08-57-step-pr-list-open.svg)

2. 「Files changed」(変更されたファイル)のタブを開く

   ![体験②の PR のページで、「Files changed」のタブを開く](../images/08-58-step-files-changed-tab-2.svg)

体験③で追加した4行目(`デザート: ...`)が、緑の行で増えているよ。
②のブランチに、③の変更が取り込まれたので、②の PR の変更内容にも加わったんだ。

> [!TIP]
> **復習**
>
> - ③をマージしたあと、体験②の PR で「Files changed」を開いた。`practice/sample-menu.txt` の緑の行は、全部で（　　　）行になる
>
> <details>
> <summary>答えを見る</summary>
>
> 1. 4(体験②の PR は、`main` と比べているので、全部の行が緑になる。そこに③で追加した行が加わる)
>
> ※同じ意味なら、別の言い方でも正解。
>
> </details>

## 体験のまとめ

![3つの体験のまとめ。1.作業は自分専用のブランチで行い、main には直接送らない。2.ブランチをプッシュして GitHub で PR を作ると、他の人が確認できる。3.PR の取り込み先(base)は選べる](../images/08-59-summary.svg)
