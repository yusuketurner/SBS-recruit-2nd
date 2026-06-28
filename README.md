# 山陰物流サービス 採用サイト

株式会社山陰物流サービス（SBS山陰）の採用サイトです。
コンセプトは **「何歳になっても、挑戦できる。」**、コーポレートメッセージは
**「地元のインフラを支えるパートナーとして地域社会に貢献」**。

SBSのネイビー／ブルーをベースに、NIKE流の巨大タイポと写真主体のインパクトを
組み合わせた、静的（HTML/CSS/JS）の多階層サイトです。

---

## ページ構成

| ファイル | ページ |
|---|---|
| `index.html` | TOP（会社紹介・代表メッセージ・各ページ導線・お知らせ・採用ムービー・SNS） |
| `interview.html` | 社員インタビュー（4名） |
| `career.html` | キャリア形成（3つの仕組み＋成長ステップ） |
| `work-style.html` | 働き方・福利厚生（1日の流れ＋福利厚生） |
| `numbers.html` | 数字で見るSBS山陰（統計・グラフ） |
| `requirements.html` | 募集要項（職種別タブ＋選考フロー） |
| `entry.html` | エントリーフォーム（※デモ。実送信なし） |

## ディレクトリ

```
.
├── index.html ほか各HTML
└── assets/
    ├── css/   style.css（共通） / hero.css（ヒーロー） / home.css / sub.css
    ├── js/    main.js（共通） / hero.js（ヒーロー演出）
    └── img/   写真素材
```

## 特徴

- **ヒーローのカットシーケンス演出**：トラックが走り込み → 色フラッシュ →
  写真カット切替 → 見出しが焼き込まれる、という一連のアニメーション。
  （`hero.css` / `hero.js`。`prefers-reduced-motion` にも対応）
- **スクロール連動アニメーション**、数字のカウントアップ、グラフ描画。
- **レスポンシブ対応**（PC / タブレット / スマホ）。
- フォントは Google Fonts（Anton / Noto Sans JP）をCDN読込。

---

## 公開方法（GitHub Pages）

1. このフォルダ一式をリポジトリに push します。
   ```bash
   git add .
   git commit -m "Add recruit site"
   git push origin main
   ```
2. GitHub のリポジトリ → **Settings → Pages** を開く。
3. **Source** を `Deploy from a branch`、Branch を `main` / `/(root)` に設定して Save。
4. 数分後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

> すべて相対パスで作成しているため、サブディレクトリ公開でもそのまま動作します。

## カスタマイズの要点

- **色**：`assets/css/style.css` 冒頭の `:root` 変数（`--navy` `--sky` `--accent` ほか）。
- **ヒーローの写真／コピー**：`index.html` の `.cuts` 内の画像と `.hero-h` のテキスト。
- **お知らせ**：`index.html` の `.news-list`。
- **数値**：`numbers.html`（`data-count` 属性、棒グラフの `data-w`/`data-val`）。

## 注意事項

- エントリーフォームは**デモ**です。実際に送信するには、フォーム送信先
  （メール送信サービスやフォームバックエンド）の実装が別途必要です。
- `numbers.html` の各数値はサンプル（イメージ）です。実数値に差し替えてください。
- お知らせ「すべて見る」やSNSの Instagram / X はダミーリンク（`#`）です。
- 写真素材の利用可否・権利関係はご確認のうえ公開してください。
