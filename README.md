# XSSの理解を深める初心者セキュリティ勉強会 ハンズオン環境

このリポジトリは、初心者向け勉強会「XSSの理解を深める初心者セキュリティ勉強会」のための資料とハンズオン環境です。

勉強会 URL:
- https://grost.connpass.com/event/386655/

この環境では、以下の 3 種類の XSS を脆弱版と修正版で見比べながら学べます。

- 反射型 XSS
- 蓄積型 XSS
- DOM-Based XSS

## 勉強会の概要

この勉強会で学べること:
- XSS とは何か
- 反射型、蓄積型、DOM-Based XSS の違い
- なぜ危険なコードになるのか
- どう直すべきか
- 脆弱な実装と安全な実装の見比べ方

XSS が危険な理由:
- 他人のブラウザで攻撃者の JavaScript が動く
- ログイン中ユーザの画面改ざんや不正操作のきっかけになる
- 管理者が閲覧したときの被害が大きくなりやすい

初心者が最初に気を付けること:
- 入力値検証だけで安心しない
- 保存時より表示時の対策を重視する
- `innerHTML` を安易に使わない
- テンプレートエンジンの自動エスケープを外さない

## ディレクトリ構成

```text
.
├─ README.md
├─ AGENTS.md
├─ ToDo.md
├─ docker-compose.yml
├─ docs/
│  └─ workshop.md
├─ labs/
│  ├─ reflected-xss/
│  │  ├─ vulnerable/
│  │  ├─ fixed/
│  │  └─ README.md
│  ├─ stored-xss/
│  │  ├─ vulnerable/
│  │  ├─ fixed/
│  │  └─ README.md
│  ├─ dom-xss/
│  │  ├─ vulnerable/
│  │  ├─ fixed/
│  │  └─ README.md
│  └─ secure-examples/
└─ scripts/
   └─ reset-stored-data.sh
```

## 起動方法

```bash
docker compose up --build
```

```bash
docker compose down
```

```bash
bash scripts/reset-stored-data.sh
```

受講者向けの 3 行説明:
1. `docker compose up --build` を実行する
2. ブラウザで各 URL を開く
3. 必要なら `bash scripts/reset-stored-data.sh` で投稿データを初期化する

## 各演習の URL 一覧

- 反射型 XSS 脆弱版: http://localhost:3001
- 蓄積型 XSS 脆弱版: http://localhost:3002
- DOM-Based XSS 脆弱版: http://localhost:3003
- 反射型 XSS 修正版: http://localhost:3004
- 蓄積型 XSS 修正版: http://localhost:3005
- DOM-Based XSS 修正版: http://localhost:3006

## 学習の進め方

1. まず正常系を触る
2. 次に危険な入力を試す
3. どこで発火したか確認する
4. ソースコードを読む
5. 修正版を見る
6. 対策の要点を言語化する

## 各演習で扱う内容

### 反射型 XSS

- クエリパラメータをそのまま HTML に埋め込む危険性
- サーバ側で未エスケープ出力すると何が起きるか
- 修正版では HTML エスケープと CSP を確認する

危険な入力例:
- `<img src=x onerror=alert('reflected')>`

発火箇所:
- 検索結果画面のキーワード表示

### 蓄積型 XSS

- 投稿内容が保存され、後から別ユーザが見ても実行される危険性
- 一覧画面や管理者確認欄が危険になりやすいこと
- 修正版では保存データでも表示時対策が重要であること

危険な入力例:
- `<img src=x onerror=alert('stored')>`

発火箇所:
- 投稿一覧
- 管理者確認欄

### DOM-Based XSS

- `location.search` や `location.hash` をブラウザ側で扱う危険性
- `innerHTML` が危険な理由
- 修正版では `textContent` と CSP を確認する

危険な入力例:
- `http://localhost:3003/?tab=<img src=x onerror=alert('dom')>`
- `http://localhost:3003/#<svg onload=alert('hash')>`

発火箇所:
- `#search-output`
- `#hash-output`

## 原因の見どころ

サーバ側で危険な出力をしている箇所:
- [result.ejs](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/reflected-xss/vulnerable/views/result.ejs)
- [index.ejs](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/stored-xss/vulnerable/views/index.ejs)

クライアント側で危険な DOM 操作をしている箇所:
- [app.js](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/dom-xss/vulnerable/public/app.js)

入力値検証だけでは防げない理由:
- HTML、属性値、JavaScript、URL で必要な対策が違う
- 保存時に安全そうでも、表示場所が変わると危険になる
- `<script>` を弾いても別の書き方が残る

## 対策

- HTML エスケープ
- コンテキストに応じたエスケープ
- `innerHTML` の代わりに `textContent`、`createElement`、`append`
- テンプレートエンジンの自動エスケープ
- CSP の基本
- Cookie に `HttpOnly` を付ける意義
- サニタイズの位置づけ
- フレームワーク依存の安全機構

対策の補助資料:
- [workshop.md](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/docs/workshop.md)
- [README.md](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/secure-examples/README.md)

## よくあるトラブルと対処法

- `docker compose` が失敗する
  - Docker Desktop などで Docker Engine が起動しているか確認する
- すでに 3001-3006 番ポートが使われている
  - 使っているプロセスを止めるか、`docker-compose.yml` の公開ポートを変更する
- 蓄積型 XSS の投稿が残っていて演習をやり直したい
  - `bash scripts/reset-stored-data.sh` を実行してから再読み込みする
- 修正版でも文字列が出るだけで違いが分かりにくい
  - 開発者ツールの Elements タブで、HTML として解釈されているか、文字列として表示されているかを見る

## 注意事項

- この環境は勉強会用の演習環境です
- わざと脆弱なコードを含みます
- 本番利用しないでください
- ローカル環境でのみ利用してください
- 公開サーバへデプロイしないでください

## 関連ファイル

- [workshop.md](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/docs/workshop.md): 日本語資料
- [README.md](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/reflected-xss/README.md): 反射型 XSS 演習手順
- [README.md](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/stored-xss/README.md): 蓄積型 XSS 演習手順
- [README.md](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/dom-xss/README.md): DOM-Based XSS 演習手順

## 完了条件との対応

- 3 種類の XSS を脆弱版と修正版で実演可能
- 日本語資料あり
- 脆弱箇所に原因解説コメントあり
- 対策手法を資料とコードで説明
- `docker compose up --build` で一括起動
- 初心者向けに学習手順を整理
