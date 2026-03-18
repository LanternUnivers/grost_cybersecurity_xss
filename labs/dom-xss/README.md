# DOM-Based XSS 演習

## URL

- 脆弱版: http://localhost:3003
- 修正版: http://localhost:3006

## URL 例

- 正常系: `http://localhost:3003/?tab=お知らせ`
- 脆弱入力例: `http://localhost:3003/?tab=<img src=x onerror=alert('dom')>`
- ハッシュ例: `http://localhost:3003/#<svg onload=alert('hash')>`

## 開発者ツールで見る場所

- Elements タブで `#search-output` と `#hash-output` の中身
- Sources タブで `public/app.js`

## 修正版との差分

- 脆弱版は `innerHTML`
- 修正版は `textContent`
- 修正版は CSP も追加
