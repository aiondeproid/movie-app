# 今夜の一本 — 映画発見アプリ 実装計画

## Context

映画好きが「次に観る一本」をワクワクしながら探せるアプリ。核心体験は「今夜の一本を探す」ボタンを押したときのドラマチックな映画お披露目演出。TMDB APIを使った日本語映画情報表示と、観たいリスト管理機能を備える。

---

## 事前準備: TMDB APIキーの取得

1. https://www.themoviedb.org/signup で無料アカウント作成
2. メール認証後、Settings → API へ
3. "Request an API Key" → "Developer" を選択
4. フォーム入力（アプリ名: `今夜の一本`、個人利用でOK）
5. **API Read Access Token**（Bearerトークン）をコピー

---

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router, TypeScript)
- **スタイル**: Tailwind CSS v4
- **データ**: TMDB API v3 (`language=ja-JP`)
- **永続化**: localStorage（DB不要）

---

## ファイル構成

```
/Users/red_s/movie-app/
├── .env.local                          # TMDBキー（コミット禁止）
├── next.config.ts                      # TMDB画像ドメイン許可
├── tailwind.config.ts                  # 映画館テーマカラー
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # ルートレイアウト（フォント・メタデータ）
│   │   ├── page.tsx                    # ホームページ（Hero+フィルター+グリッド）
│   │   ├── globals.css                 # Tailwindディレクティブ + CSS変数
│   │   └── watchlist/
│   │       └── page.tsx                # 観たいリストページ
│   ├── components/
│   │   ├── Hero.tsx                    # 「今夜の一本を探す」ボタン + 演出トリガー
│   │   ├── GenreFilter.tsx             # 横スクロールジャンルピル
│   │   ├── MovieCard.tsx               # ポスター・タイトル・評価・観たいボタン
│   │   ├── MovieGrid.tsx               # レスポンシブグリッド
│   │   ├── MovieModal.tsx              # 映画詳細フルスクリーンモーダル
│   │   ├── RevealOverlay.tsx           # カーテン演出アニメーション
│   │   ├── WatchlistButton.tsx         # ブックマークトグル
│   │   ├── StarRating.tsx              # 星評価表示
│   │   └── Navbar.tsx                  # ロゴ + 観たいリストリンク（バッジ付き）
│   ├── lib/
│   │   ├── tmdb.ts                     # TMDB fetch関数（型付き）
│   │   ├── types.ts                    # TMDBレスポンスの型定義
│   │   └── watchlist.ts                # localStorage読み書きヘルパー
│   └── hooks/
│       ├── useWatchlist.ts             # watchlist.ts をラップするReactフック
│       └── useReveal.ts                # 演出ステートマシン
```

---

## 環境変数

`.env.local`:
```
TMDB_API_KEY=your_bearer_token_here
NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p/w500
```

- `TMDB_API_KEY` → サーバーサイドのみ（Route Handler経由）
- `NEXT_PUBLIC_TMDB_IMAGE_BASE` → クライアントで`<Image>`のsrc構築に使用

---

## テーマカラー（映画館スタイル）

```typescript
// tailwind.config.ts
colors: {
  theater: {
    bg:      '#0a0a0f',  // 漆黒
    surface: '#12121a',  // カード背景
    border:  '#1e1e2e',  // 区切り線
    gold:    '#f5c842',  // マーキーゴールド（メインアクセント）
    amber:   '#d4922a',  // ウォームアンバー
    red:     '#c0392b',  // 削除アクション
    text:    '#e8e0d0',  // オフホワイト
    muted:   '#6b6570',  // サブテキスト
  }
}
// カスタムアニメーション
keyframes: {
  curtainReveal: { カーテンが上から開く },
  dramaticPop:   { スケール+回転でポップイン },
  shimmer:       { ローディングスケルトン用 },
}
```

フォント: Noto Serif JP（見出し）、Noto Sans JP（本文）、`lang="ja"`

---

## 主要コンポーネント仕様

### Hero.tsx
- ビューポート全高セクション、フィルムグレインCSS背景
- 中央に大きいゴールドグラデーションボタン「今夜の一本を探す」
- クリック → `/api/movies/random` を叩く → `RevealOverlay` をトリガー
- Props: `selectedGenreId: number | null`, `onReveal: (movie) => void`

### RevealOverlay.tsx（核心体験）
- Phase 1 (500ms): 黒画面 + 「検索中...」
- Phase 2 (800ms): カーテンアニメーションで映画ポスターが出現
- Phase 3: タイトル・タグライン・評価が `dramaticPop` アニメーションで表示
- ボタン: 「詳細を見る」「観たい！」「もう一本」

### MovieCard.tsx
- ホバー: `scale-105` + ゴールドボーダー
- 日本語タイトル・オリジナルタイトル・星評価・公開年・あらすじ2行
- クリック → `MovieModal` を開く

### MovieModal.tsx
- `fixed inset-0 bg-black/80 backdrop-blur-sm`
- バックドロップ画像（w1280）+ 全情報（runtime、ジャンル等）
- Escapeキーで閉じる

---

## APIレイヤー（Route Handlers）

`TMDB_API_KEY` はサーバーサイドのみ。全TMDB通信はRoute Handler経由。

| エンドポイント | 役割 |
|---|---|
| `GET /api/movies/popular?page=1` | 人気映画一覧 |
| `GET /api/movies/discover?genre=28&page=1` | ジャンル別 |
| `GET /api/movies/[id]` | 映画詳細 |
| `GET /api/movies/random?genre=28` | ランダム1本 |
| `GET /api/genres` | ジャンル一覧（revalidate: 86400） |

`getRandomMovie` の実装: page=1で`total_pages`取得 → `min(total_pages, 100)` 以内のランダムページを取得 → ランダムインデックスで1本選択

---

## ステート管理

### useReveal.ts
```typescript
type RevealState = 'idle' | 'loading' | 'animating' | 'revealed';
// trigger() → loading → animating → revealed
// reroll()  → movie リセット → loading へ戻る
```

### useWatchlist.ts
```typescript
// { watchlist, addMovie, removeMovie, isInWatchlist, toggleMovie }
// マウント時: localStorage 'konya_watchlist' を読む
// 変更時: JSONで書き込む（SSRガード: typeof window !== 'undefined'）
```

---

## 実装順序

1. `npx create-next-app` でブートストラップ → `npm run dev` 確認
2. `.env.local` 作成、curlでTMDB疎通確認
3. `src/lib/types.ts` — 型定義
4. `src/lib/tmdb.ts` — APIレイヤー
5. Route Handlers 5本実装
6. `tailwind.config.ts` + `globals.css` — テーマ適用
7. `layout.tsx` — フォント・レイアウト
8. `<Navbar>` → `<GenreFilter>` + homepage → `<StarRating>` + `<WatchlistButton>`
9. `<MovieCard>` + `<MovieGrid>` — ブラウズ体験完成
10. `watchlist.ts` + `useWatchlist` → `/watchlist` ページ
11. `<MovieModal>` — 詳細表示
12. `useReveal` + `<RevealOverlay>` + `<Hero>` — 核心機能完成
13. ローディングスケルトン・空状態・レスポンシブ調整

---

## 検証方法

| チェック項目 | 確認方法 |
|---|---|
| TMDB疎通 | `curl -H "Authorization: Bearer $TOKEN" ".../popular?language=ja-JP"` |
| ジャンルAPI | `curl localhost:3000/api/genres` → 日本語ジャンル名 |
| 映画グリッド | 日本語タイトルの映画カードが表示される |
| 観たいリスト | 追加後リロード → 保持されている |
| 演出機能 | ボタン押下 → アニメーション → 映画お披露目 |

**シナリオテスト:**
- 「今夜の一本を探す」を複数回 → 毎回違う映画
- ジャンル選択 → グリッド変化 → 演出 → ジャンルに合った映画
- 3本追加 → `/watchlist` → 3本表示
- Escapeキーでモーダルを閉じる
- モバイル幅 → 1カラムグリッド、ジャンルが横スクロール
