#!/bin/bash

# エラー時に即座に終了
set -e

# 色定義
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== memo3 Release Script ===${NC}\n"

# 現在のバージョンを取得
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo -e "Current version: ${GREEN}${CURRENT_VERSION}${NC}\n"

# バージョン番号を分解
IFS='.' read -r MAJOR MINOR PATCH <<< "$CURRENT_VERSION"

# バージョン選択肢を計算
VERSION_AS_IS="$CURRENT_VERSION"
VERSION_PATCH="$MAJOR.$MINOR.$((PATCH + 1))"
VERSION_MINOR="$MAJOR.$((MINOR + 1)).0"
VERSION_MAJOR="$((MAJOR + 1)).0.0"

# バージョン選択
echo "Select version to release:"
echo "  0: as is       (${VERSION_AS_IS})"
echo "  1: patch       (${VERSION_PATCH})"
echo "  2: minor       (${VERSION_MINOR})"
echo "  3: major       (${VERSION_MAJOR})"
echo ""
read -p "Enter choice [0-3]: " CHOICE

case $CHOICE in
  0)
    NEW_VERSION="$VERSION_AS_IS"
    ;;
  1)
    NEW_VERSION="$VERSION_PATCH"
    ;;
  2)
    NEW_VERSION="$VERSION_MINOR"
    ;;
  3)
    NEW_VERSION="$VERSION_MAJOR"
    ;;
  *)
    echo -e "${RED}Invalid choice. Exiting.${NC}"
    exit 1
    ;;
esac

echo -e "\n${GREEN}Selected version: ${NEW_VERSION}${NC}\n"

# バージョンが変更される場合のみpackage.jsonを更新
if [ "$NEW_VERSION" != "$CURRENT_VERSION" ]; then
  echo -e "${BLUE}Updating package.json...${NC}"

  # package.jsonのバージョンを更新
  npm version "$NEW_VERSION" --no-git-tag-version

  # git commit と tag を作成
  echo -e "${BLUE}Creating git commit and tag...${NC}"
  git add package.json package-lock.json
  git commit -m "chore: bump version to ${NEW_VERSION}"
  git tag "v${NEW_VERSION}"

  echo -e "${GREEN}Version updated and committed.${NC}\n"
else
  echo -e "${YELLOW}Version unchanged (as is).${NC}\n"
fi

# ビルド実行
echo -e "${BLUE}Running npm run build-all...${NC}"
rm -rf dist
npm run build-all

if [ $? -ne 0 ]; then
  echo -e "${RED}Build failed. Exiting.${NC}"
  exit 1
fi

echo -e "${GREEN}Build completed successfully.${NC}\n"

# DMGファイル名を変更
echo -e "${BLUE}Renaming DMG files...${NC}"
if [ -f "dist/memo3-${NEW_VERSION}.dmg" ]; then
  mv "dist/memo3-${NEW_VERSION}.dmg" "dist/memo3-${NEW_VERSION}-intel-x64.dmg"
  echo "  Renamed: memo3-${NEW_VERSION}.dmg → memo3-${NEW_VERSION}-intel-x64.dmg"
fi

if [ -f "dist/memo3-${NEW_VERSION}-arm64.dmg" ]; then
  mv "dist/memo3-${NEW_VERSION}-arm64.dmg" "dist/memo3-${NEW_VERSION}-apple-arm64.dmg"
  echo "  Renamed: memo3-${NEW_VERSION}-arm64.dmg → memo3-${NEW_VERSION}-apple-arm64.dmg"
fi
echo ""

# ビルド成果物の確認
if [ ! -d "dist" ]; then
  echo -e "${RED}dist directory not found. Exiting.${NC}"
  exit 1
fi

DMG_COUNT=$(ls dist/*.dmg 2>/dev/null | wc -l)
EXE_COUNT=$(ls dist/*.exe 2>/dev/null | wc -l)

echo -e "${BLUE}Build artifacts:${NC}"
echo "  DMG files: $DMG_COUNT"
echo "  EXE files: $EXE_COUNT"
echo ""

if [ "$DMG_COUNT" -eq 0 ] && [ "$EXE_COUNT" -eq 0 ]; then
  echo -e "${RED}No build artifacts found. Exiting.${NC}"
  exit 1
fi

# index.html / index-en.html の生成
echo -e "${BLUE}Generating index.html and index-en.html...${NC}"

# ファイル情報を収集
DMG_FILES=(dist/*.dmg)
EXE_FILES=(dist/*.exe)

# ダウンロードページを生成する
#   $1: 言語 (ja | en)
#   $2: 出力ファイル
generate_index_html() {
  local LANG_CODE="$1"
  local OUT="$2"

  # 言語ごとの文言
  local T_DESC T_LANG_LINK T_LANG_LINK_HREF T_NO_MAC T_NO_WIN
  local T_NOTICE_TITLE T_NOTICE_INTRO T_NOTICE_STEP1 T_NOTICE_STEP2 T_NOTICE_OUTRO
  if [ "$LANG_CODE" = "en" ]; then
    T_DESC="A markdown memo application built with Electron"
    T_LANG_LINK="日本語"
    T_LANG_LINK_HREF="index.html"
    T_NO_MAC="No macOS builds available"
    T_NO_WIN="No Windows builds available"
    T_NOTICE_TITLE="If macOS says the app \"is damaged and can't be opened\""
    T_NOTICE_INTRO="This app is not notarized by Apple, so macOS Gatekeeper may block the first launch. The file itself is not damaged. Use one of the following to open it."
    T_NOTICE_STEP1="After moving memo3 to the <code>Applications</code> folder, run the following in Terminal, then open the app as usual<br><code>xattr -cr /Applications/memo3.app</code>"
    T_NOTICE_STEP2="If you see \"cannot verify the developer\", open System Settings → Privacy &amp; Security and click \"Open Anyway\" at the bottom (on macOS 14 or earlier, right-click the app in Finder → \"Open\" also works)"
    T_NOTICE_OUTRO="Once it has launched successfully, it opens normally by double-clicking from then on."
  else
    T_DESC="Electronベースのマークダウンメモアプリケーション"
    T_LANG_LINK="English"
    T_LANG_LINK_HREF="index-en.html"
    T_NO_MAC="macOS 版はありません"
    T_NO_WIN="Windows 版はありません"
    T_NOTICE_TITLE="「壊れているため開けません」と表示される場合"
    T_NOTICE_INTRO="このアプリは Apple の公証（notarization）を受けていないため、macOS の Gatekeeper が初回起動をブロックすることがあります。ファイル自体は壊れていません。次のいずれかの方法で起動できます。"
    T_NOTICE_STEP1="memo3 を <code>アプリケーション</code> フォルダに入れたあと、ターミナルで次のコマンドを実行してから通常どおり開く<br><code>xattr -cr /Applications/memo3.app</code>"
    T_NOTICE_STEP2="「開発元を確認できません」と表示される場合は、システム設定 →「プライバシーとセキュリティ」を開き、一番下の「このまま開く」を押す（macOS 14 以前は Finder で右クリック →「開く」でも可）"
    T_NOTICE_OUTRO="一度起動できれば、次回以降は通常どおりダブルクリックで開けます。"
  fi

  # HTMLヘッダー生成
  cat > "$OUT" << EOF
<!DOCTYPE html>
<html lang="${LANG_CODE}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>memo3 - Download</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .container {
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-width: 600px;
      width: 100%;
      padding: 40px;
    }
    h1 {
      color: #333;
      font-size: 32px;
      margin-bottom: 10px;
      text-align: center;
    }
    .version {
      color: #667eea;
      font-size: 18px;
      text-align: center;
      margin-bottom: 30px;
      font-weight: 500;
    }
    .description {
      color: #666;
      text-align: center;
      margin-bottom: 40px;
      line-height: 1.6;
    }
    .downloads {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .platform {
      margin-bottom: 20px;
    }
    .platform h2 {
      color: #555;
      font-size: 18px;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #f0f0f0;
    }
    .file-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .download-link {
      display: flex;
      align-items: center;
      padding: 15px 20px;
      background: #f8f9fa;
      border-radius: 8px;
      text-decoration: none;
      color: #333;
      transition: all 0.2s;
      border: 2px solid transparent;
    }
    .download-link:hover {
      background: #667eea;
      color: white;
      border-color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }
    .download-icon {
      font-size: 24px;
      margin-right: 12px;
    }
    .download-info {
      flex: 1;
    }
    .download-name {
      font-weight: 600;
      font-size: 14px;
    }
    .download-size {
      font-size: 12px;
      opacity: 0.7;
      margin-top: 4px;
    }
    .no-files {
      color: #999;
      text-align: center;
      padding: 20px;
      font-style: italic;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
      text-align: center;
      color: #999;
      font-size: 14px;
    }
    .footer a {
      color: #667eea;
      text-decoration: none;
    }
    .footer a:hover {
      text-decoration: underline;
    }
    .lang-switch {
      text-align: right;
      margin-bottom: 10px;
      font-size: 13px;
    }
    .lang-switch a {
      color: #667eea;
      text-decoration: none;
    }
    .lang-switch a:hover {
      text-decoration: underline;
    }
    .notice {
      margin-top: 12px;
      padding: 14px 16px;
      background: #fff8e1;
      border: 1px solid #ffe082;
      border-radius: 8px;
      color: #5d4037;
      font-size: 13px;
      line-height: 1.7;
    }
    .notice strong {
      display: block;
      margin-bottom: 6px;
      color: #e65100;
    }
    .notice ol {
      margin: 6px 0 0 20px;
    }
    .notice code {
      background: #f1e7d0;
      padding: 1px 6px;
      border-radius: 4px;
      font-family: Menlo, Monaco, Consolas, monospace;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="lang-switch"><a href="${T_LANG_LINK_HREF}">${T_LANG_LINK}</a></div>
    <h1>memo3</h1>
    <div class="version">Version ${NEW_VERSION}</div>
    <div class="description">
      ${T_DESC}
    </div>

    <div class="downloads">
EOF

  # macOS セクション生成
  if [ "$DMG_COUNT" -gt 0 ]; then
    cat >> "$OUT" << 'EOF'
      <div class="platform">
        <h2>🍎 macOS</h2>
        <div class="file-list">
EOF

    local dmg FILENAME FILESIZE
    for dmg in "${DMG_FILES[@]}"; do
      if [ -f "$dmg" ]; then
        FILENAME=$(basename "$dmg")
        FILESIZE=$(du -h "$dmg" | cut -f1)
        cat >> "$OUT" << EOF
          <a href="${FILENAME}" class="download-link">
            <span class="download-icon">📦</span>
            <div class="download-info">
              <div class="download-name">${FILENAME}</div>
              <div class="download-size">${FILESIZE}</div>
            </div>
          </a>
EOF
      fi
    done

    cat >> "$OUT" << EOF
        </div>
        <div class="notice">
          <strong>${T_NOTICE_TITLE}</strong>
          ${T_NOTICE_INTRO}
          <ol>
            <li>${T_NOTICE_STEP1}</li>
            <li>${T_NOTICE_STEP2}</li>
          </ol>
          ${T_NOTICE_OUTRO}
        </div>
      </div>
EOF
  else
    cat >> "$OUT" << EOF
      <div class="platform">
        <h2>🍎 macOS</h2>
        <div class="no-files">${T_NO_MAC}</div>
      </div>
EOF
  fi

  # Windows セクション生成
  if [ "$EXE_COUNT" -gt 0 ]; then
    cat >> "$OUT" << 'EOF'
      <div class="platform">
        <h2>🪟 Windows</h2>
        <div class="file-list">
EOF

    local exe
    for exe in "${EXE_FILES[@]}"; do
      if [ -f "$exe" ]; then
        FILENAME=$(basename "$exe")
        FILESIZE=$(du -h "$exe" | cut -f1)
        cat >> "$OUT" << EOF
          <a href="${FILENAME}" class="download-link">
            <span class="download-icon">📦</span>
            <div class="download-info">
              <div class="download-name">${FILENAME}</div>
              <div class="download-size">${FILESIZE}</div>
            </div>
          </a>
EOF
      fi
    done

    cat >> "$OUT" << 'EOF'
        </div>
      </div>
EOF
  else
    cat >> "$OUT" << EOF
      <div class="platform">
        <h2>🪟 Windows</h2>
        <div class="no-files">${T_NO_WIN}</div>
      </div>
EOF
  fi

  # HTMLフッター生成
  cat >> "$OUT" << 'EOF'
    </div>

    <div class="footer">
      <p>Built with Electron and ACE Editor</p>
    </div>
  </div>
</body>
</html>
EOF
}

generate_index_html ja dist/index.html
generate_index_html en dist/index-en.html

echo -e "${GREEN}index.html and index-en.html generated.${NC}\n"

# アップロード
echo -e "${BLUE}Uploading to lolipop3:web/xpenguin.biz/memo3/${NC}"

# .dmg ファイルをアップロード（先にファイルをアップロード）
if [ "$DMG_COUNT" -gt 0 ]; then
  echo "Uploading .dmg files..."
  scp dist/*.dmg lolipop3:web/xpenguin.biz/memo3/
fi

# .exe ファイルをアップロード
if [ "$EXE_COUNT" -gt 0 ]; then
  echo "Uploading .exe files..."
  scp dist/*.exe lolipop3:web/xpenguin.biz/memo3/
fi

# index.html / index-en.html をアップロード（最後にページを更新）
echo "Uploading index.html and index-en.html..."
scp dist/index.html dist/index-en.html lolipop3:web/xpenguin.biz/memo3/

echo -e "\n${GREEN}=== Release completed successfully! ===${NC}"
echo -e "Version: ${GREEN}${NEW_VERSION}${NC}"
echo -e "Uploaded to: ${BLUE}lolipop3:web/xpenguin.biz/memo3/${NC}"

# Git push のリマインダー
if [ "$NEW_VERSION" != "$CURRENT_VERSION" ]; then
  echo -e "\n${YELLOW}Don't forget to push commits and tags:${NC}"
  echo "  git push origin main"
  echo "  git push origin v${NEW_VERSION}"
fi

echo ""
