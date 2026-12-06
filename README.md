# オバンボ特定ツール

Phasmophobia日本語チートシートとマップエクスプローラを左右に表示し、ゲーム内の経過時間の「分」からオバンボの状態を判定する静的Webツールです。

## GitHub Pagesで公開する

1. このフォルダの `dist` 内にある3ファイルをGitHubリポジトリのルートへ配置します。
2. GitHubの **Settings → Pages** を開きます。
3. **Deploy from a branch** を選び、`main` ブランチの `/(root)` を指定して保存します。

判定は `minute % 4` が `0` または `3` のとき「穏やか」、`1` または `2` のとき「攻撃的」です。

## このツールについて
MIT Licenceで公開しています。
ChatGPTにテキトーに作らせたので全く動作は保証できません。

## Third-party content

このプロジェクトは、以下の第三者Webサイトをiframeで表示しています。第三者のソースコードや素材を、このリポジトリへ複製・再配布するものではありません。

- [Unofficial Phasmophobia Cheat Sheet](https://tybayn.github.io/phasmo-cheat-sheet/?lang=jp) — Ty Bayn / Zero-Network
- [Map Explorer](https://zero-network.net/phasmo-cheat-sheet/map-explorer/) — Zero-Network
- Map images — Fantismal

これらの第三者コンテンツには、それぞれの著作権およびライセンスが適用されます。このリポジトリのMIT Licenseは、このリポジトリに含まれる独自のラッパーコードにのみ適用されます。
