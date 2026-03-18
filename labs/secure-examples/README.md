# secure-examples

このディレクトリは、各演習に共通する対策の要点を短く確認するための補助資料です。

## HTML コンテキスト

- テンプレートでは生 HTML 出力を避ける
- EJS なら `<%= value %>` を基本にする

## 属性値コンテキスト

- `href="${userInput}"` のように文字列連結しない
- URL は `new URL()` や `encodeURIComponent()` で組み立てる

## JavaScript コンテキスト

- サーバから埋め込む場合は JSON 化して渡す
- 文字列リテラルへ直接つなげない

## URL コンテキスト

- クエリ文字列やハッシュをそのまま HTML へ戻さない
- 表示だけなら `textContent` を使う

## `innerHTML` の代わり

- `textContent`
- `createElement`
- `append`
- `setAttribute`

## テンプレートエンジンの自動エスケープ

- 自動エスケープは「通常の表示 API を使い続ける」ことで効きます
- 「生 HTML を入れる API」に切り替えると安全機構を外します

## CSP の基本例

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'
```

## `HttpOnly` Cookie の意義

- JavaScript から Cookie を読み出しにくくする
- ただし XSS そのものは防げない

## サニタイズの位置づけ

- 「危険文字を消せば終わり」ではない
- まずは出力時対策を優先し、必要な場面でだけサニタイズを検討する
