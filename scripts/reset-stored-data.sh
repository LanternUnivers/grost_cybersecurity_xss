#!/usr/bin/env bash
set -eu

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

cp "$ROOT_DIR/labs/stored-xss/vulnerable/data/seed-posts.json" \
  "$ROOT_DIR/labs/stored-xss/vulnerable/data/posts.json"
cp "$ROOT_DIR/labs/stored-xss/fixed/data/seed-posts.json" \
  "$ROOT_DIR/labs/stored-xss/fixed/data/posts.json"

echo "stored-xss の投稿データを初期化しました。"
