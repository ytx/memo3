# memo3 iOS/iPadOS版 実装メモ

## 目的
- Electron版 memo3 (github.com/ytx/memo3) の iPhone / iPad 版を作る
- Mac版と同じ Dropbox フォルダを共有し、メモとタグを相互に読み書きできるようにする

## 技術方針
- SwiftUI、iOS 17 以上（暫定）
- ファイルアクセスは「ファイル」アプリ経由（Dropbox の File Provider）。Dropbox API は使わない
  - 初回は `.fileImporter(allowedContentTypes: [.folder])` でワークスペースのフォルダを選択
  - security-scoped bookmark を保存し、次回以降はピッカーなしで開く
  - 読み書きは必ず `startAccessingSecurityScopedResource` と `NSFileCoordinator` を通す
    （まだダウンロードされていないファイルの取得と、同期の安定のため）

## データ仕様（Mac版との互換）
- メモ：フォルダ直下の `.md` / `.txt`。更新日時の新しい順に表示
- 除外するもの：`~` で終わるファイル、`.swp`、`.tmp`、隠しファイル（`.` で始まる名前）、`.DS_Store`
- 一覧のタイトル：最初の空でない行
- 新規ファイル名の規則（renderer.js 1196行付近と同じ）
  - 1行目から先頭の `#` と空白を除く → 16文字で切る → `<>:"/\|?*` を除去 → 空なら `untitled`
  - 拡張子は `.md`。同じ名前があれば `名前(2).md`、`名前(3).md`…
  - 2行以上の内容が入力された時点でファイルを作成する
- 自動保存：編集してから5秒後。内容が変わっていなければ保存しない。日本語の変換中（markedText がある間）は保存を延期する

## タグ（main.js 160〜340行と同じ方式）
- ファイル：`memo3-tags-{hostname}.json`（端末ごとに1つ）
- 形式：`{version:"1.0", hostname, tags, fileTags, tagLogs, fileTagLogs}`
  - tagLogs：`{action: create|update|delete, tagId, data:{name,color,order}, timestamp(ISO8601), hostname}`
  - fileTagLogs：`{action: add|remove, filePath, tagId, timestamp, hostname}`
  - filePath にはパスではなく**ファイル名**が入る
- 読み込み：全 `memo3-tags-*.json` のログを合わせる
  - tagLogs は `timestamp|hostname|action|tagId`、fileTagLogs は `timestamp|hostname|action|filePath|tagId` をキーに重複を除く
  - 時刻順に再生して現在の状態を作る（fileTag の add は、そのタグが存在する場合だけ有効）
- 書き込み：iOS 端末自身のファイルだけに書く。hostname は端末固定のID（例：`iphone-xxxx`、`ipad-xxxx`）
- タグの色は16色パレット（Mac版と同じ値を使う）
- settings.json と sessions.json は Mac 側だけの設定なので共有しない

## MVP の範囲
1. フォルダの選択と一覧表示（更新日時順）
2. 閲覧・編集、自動保存、新規作成（自動命名）
3. ファイル名と本文の検索（本文はアプリ内にキャッシュ。SwiftData か SQLite）
4. タグの表示・付け外し・絞り込み（Mac版と互換）
5. Markdown プレビュー（preview-renderer.js を WKWebView で流用する案）

後回しにするもの：タブ、テーマ切り替え、プリセット検索、表エディタ、複数ワークスペース

## 外部での変更の反映
- アプリが前面に戻ったときと一覧を表示したときに更新日時を比べ、変わっていれば再読み込みする
- 編集中のファイルが外で変わったら、カーソル位置を保ったまま再読み込みする

## エディタと Emacs キーバインド（iPad＋外付けキーボード）
- まず方法B（ACE を WKWebView に載せ、ACE の Emacs キーバインドを使う）を実機で試す
  - 確認すること：Ctrl 系のキーが JS まで届くか、日本語入力（変換中）の挙動、C-Space
- 問題があれば方法A（UITextView か TextKit 2 に自前で実装）に切り替える
  - `UIKeyCommand` に `wantsPriorityOverSystemBehavior = true` を付ける。細かい制御は `pressesBegan`
  - 実装する範囲：C-a/e/f/b/n/p/d/h/k/y/v、M-f/b/v/</>（Meta は Option キー。Esc も Meta の代わりに使える）、
    マーク＋C-w/M-w、C-s/C-r のインクリメンタル検索、C-g、C-x の2打鍵キー
  - markedText がある間はキーバインドを無効にして IME に任せる
- 注意：C-Space は iPadOS の入力切り替えと衝突しやすい → 地球儀キーで切り替える運用にするか、C-@ にもマークを割り当てる
- ⌘N（新規作成）などの Cmd 系ショートカットは別に定義して共存させる

## Caps を Ctrl として使う
- アプリ側では実装しない。iPadOS の設定で変更する：
  設定 → 一般 → キーボード → ハードウェアキーボード → 修飾キー → Caps Lock → Control

## 既知の課題
- Dropbox のファイルがダウンロードされていない場合、初回の全文検索が遅い → キャッシュで対応
- ファイル名を変えるとタグが外れる（タグのキーがファイル名のため。Mac版と同じ仕様）
