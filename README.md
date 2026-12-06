# オバンボ特定ツール

Phasmophobia日本語チートシートを左右2面に表示し、現在時刻の「分」からオバンボの状態を判定する静的Webツールです。

## GitHub Pagesで公開する

1. このフォルダの `dist` 内にある3ファイルをGitHubリポジトリのルートへ配置します。
2. GitHubの **Settings → Pages** を開きます。
3. **Deploy from a branch** を選び、`main` ブランチの `/(root)` を指定して保存します。

判定は `minute % 4` が `0` または `3` のとき「穏やか」、`1` または `2` のとき「攻撃的」です。
