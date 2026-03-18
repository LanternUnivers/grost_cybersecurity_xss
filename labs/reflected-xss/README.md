# 反射型 XSS 演習

## URL

- 脆弱版: http://localhost:3001
- 修正版: http://localhost:3004

## 学習の流れ

1. まず `http://localhost:3001/search?keyword=ノートPC` にアクセスする
2. 次に `http://localhost:3001/search?keyword=<img src=x onerror=alert('reflected')>` を試す
3. 検索結果の「検索キーワード」に何が表示されるか確認する
4. [vulnerable/views/result.ejs](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/reflected-xss/vulnerable/views/result.ejs) を読む
5. [fixed/views/result.ejs](/mnt/c/Users/naoki/Downloads/grost_cybersecurity_xss/labs/reflected-xss/fixed/views/result.ejs) と差分を見る

## 発火箇所

- 検索結果画面のキーワード表示部分

## 修正版との差分

- 脆弱版は `<%- keyword %>` で未エスケープ出力
- 修正版は `<%= keyword %>` で HTML エスケープ
- 修正版は CSP ヘッダも追加
