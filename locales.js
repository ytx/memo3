// 言語リソース（メインプロセス・レンダラー・プレビューで共用）
// 使い方: t('key') / t('key', { name: 'x' })  … {name} が置換される
(function (root) {
  const LOCALES = {
    ja: {
      // --- ヘッダー / サイドバー ---
      'search.placeholder': 'ファイル名・本文検索...',
      'search.clear': '検索をクリア',
      'tagFilter.button': 'タグフィルター',
      'tagFilter.title': 'タグフィルター',
      'tagFilter.clear': 'クリア',
      'tagFilter.clearTitle': 'フィルターをクリア',
      'preset.clearAll': '検索条件をクリア',
      'folder.select': 'フォルダを選択してください',
      'file.none': 'ファイルが選択されていません',
      'file.editTags': 'タグを編集',
      'btn.preview': 'プレビュー',
      'btn.language': '言語切り替え (日本語 / English)',
      'btn.themeToggle': 'テーマ切り替え',
      'btn.whitespace': '空白文字の表示/非表示',
      'btn.fontDecrease': 'フォントサイズを小さく',
      'btn.fontIncrease': 'フォントサイズを大きく',
      'btn.settings': '設定',
      'btn.update': '新しいバージョンが利用可能です',
      'tab.scrollLeft': '左へスクロール',
      'tab.scrollRight': '右へスクロール',
      'tab.new': '新しいメモを作成',
      'empty.new': '新しいメモを作成',
      'status.ready': 'Ready',
      'status.words': 'Words: {n}',
      'status.chars': 'Chars: {n}',
      'status.selection': '選択: {lines}行 / {chars}文字',
      'status.keybinding': 'キーバインド: {name}',
      'status.keybindingTitle': '現在のキーバインド（設定で変更できます）',

      // --- 設定ダイアログ ---
      'settings.title': '設定',
      'settings.tab.editor': 'エディタ',
      'settings.tab.tags': 'タグ',
      'settings.tab.about': 'About',
      'settings.keybinding': 'キーバインド:',
      'settings.keybinding.default': '標準',
      'settings.theme1': 'テーマ1 (Bright):',
      'settings.theme2': 'テーマ2 (Dark):',
      'settings.fontSize': 'フォントサイズ:',
      'settings.lineHeight': '行間:',
      'settings.wordWrap': '折り返し表示',
      'settings.showLineNumbers': '行番号を表示',
      'settings.language': '言語:',
      'settings.tagSearch': 'タグ検索:',
      'settings.tagSearch.placeholder': 'タグを検索... (Enterで新規作成)',
      'settings.tagList': 'タグ一覧:',
      'settings.clear': 'クリア',
      'about.version': 'バージョン',
      'about.loading': '読み込み中...',
      'about.github': 'GitHub リポジトリ',
      'about.githubDesc': 'ソースコードを見る',
      'about.download': 'ダウンロードサイト',
      'about.downloadDesc': '最新版を入手',
      'about.coffeeDesc': '開発を支援する',
      'common.save': '保存',
      'common.cancel': 'キャンセル',
      'common.close': '閉じる',
      'common.delete': '削除',
      'common.edit': '編集',
      'common.none': '(なし)',

      // --- タグダイアログ ---
      'tagDialog.placeholder': 'タグを検索または追加...',
      'tagDialog.clear': 'クリア',
      'tagDialog.empty': 'タグがありません',
      'tagEdit.title': 'タグを編集',
      'tagEdit.name': 'タグ名:',
      'tagEdit.namePlaceholder': 'タグ名',
      'tagEdit.color': '色:',
      'tagEdit.preview': 'プレビュー',
      'tag.deleteConfirm': 'タグ「{name}」を削除しますか？\nこのタグが割り当てられているすべてのファイルから削除されます。',
      'tag.deleteConfirmShort': 'このタグを削除しますか？',
      'tag.exists': 'タグ「{name}」は既に存在します。',

      // --- プリセット ---
      'preset.title': 'プリセット編集',
      'preset.titleLabel': 'タイトル (1-4文字):',
      'preset.titlePlaceholder': '例: 📝、TODO',
      'preset.color': 'ボタンの色:',
      'preset.conditions': '検索条件:',
      'preset.searchText': '検索文字列:',
      'preset.tags': 'タグ:',
      'preset.assignCurrent': '現在の検索条件を割り当てる',
      'preset.show': '表示',
      'preset.hide': '非表示',
      'preset.titleRequired': 'タイトルを入力してください（1-4文字）',
      'preset.titleTooLong': 'タイトルは4文字以内で入力してください',
      'preset.deleteConfirm': 'このプリセットを削除しますか？',

      // --- 表エディタ ---
      'table.title': '表を編集',
      'table.addRowAbove': '+行(上)',
      'table.addRowBelow': '+行(下)',
      'table.deleteRow': '行削除',
      'table.addColLeft': '+列(左)',
      'table.addColRight': '+列(右)',
      'table.deleteCol': '列削除',
      'table.selectRow': '行を選択してください',
      'table.selectCol': '列を選択してください',
      'table.minRows': '最低1行は必要です',
      'table.minCols': '最低2列は必要です',
      'table.notFound': 'カーソル位置に表が見つかりません',
      'table.invalid': '表の形式が正しくありません',

      // --- コンテキストメニュー ---
      'ctx.editTags': 'タグを編集',
      'ctx.rename': 'ファイル名更新',
      'ctx.delete': '削除',
      'ctx.devtools': '開発者ツール',
      'ctx.closeOtherTabs': 'これ以外のタブを閉じる',
      'ctx.closeAllTabs': 'すべてのタブを閉じる',
      'ctx.openUrl': 'URLを開く',
      'ctx.googleSearch': 'Googleで検索',
      'ctx.cut': '切り取り',
      'ctx.copy': 'コピー',
      'ctx.copyCodeFence': '引用部分をコピー',
      'ctx.paste': '貼り付け',
      'ctx.find': '検索',
      'ctx.replace': '置換',
      'ctx.bulletDash': '箇条書き(-)にする',
      'ctx.bulletNumber': '箇条書き(1)にする',
      'ctx.bulletRemove': '箇条書きをやめる',
      'ctx.codeFence': '```で囲む',
      'ctx.foldToggle': '折りたたみ/展開',
      'ctx.foldAll': 'すべて折りたたむ',
      'ctx.unfoldAll': 'すべて展開',
      'ctx.tableEdit': '表を編集',
      'ctx.tableAdd': '表を追加',

      // --- ワークスペース ---
      'ws.add': '追加する',
      'ws.remove': '解除',
      'ws.added': 'ワークスペース「{name}」を追加しました',
      'ws.addFailed': 'ワークスペースの追加に失敗しました',
      'ws.switched': 'ワークスペースを切り替えました',
      'ws.switchFailed': 'ワークスペースの切り替えに失敗しました',
      'ws.missingConfirm': 'ワークスペースフォルダが存在しません。リストから削除しますか？',
      'ws.removeConfirm': 'ワークスペース「{name}」をリストから削除しますか？\n\n※フォルダ自体は削除されません。',
      'ws.removed': 'ワークスペースをリストから削除しました',
      'ws.removeFailed': 'ワークスペースの削除に失敗しました',
      'ws.unsavedTitle': '未保存の新規タブがあります：\n{list}\n\nどうしますか？',
      'ws.unsavedChoices': '\n\n[OK] 保存して切り替え\n[キャンセル] 切り替えをキャンセル',
      'ws.unsavedItem': '  - {preview} ({n}行)',
      'ws.selectFolderDialog': 'ワークスペースフォルダを選択',

      // --- ステータスメッセージ ---
      'msg.selectFolderHint': 'Ctrl+O でフォルダを選択してください',
      'msg.fileLoaded': 'ファイルを読み込みました',
      'msg.fileLoadFailed': 'ファイルの読み込みに失敗しました: {error}',
      'msg.error': 'エラー: {error}',
      'msg.noFolder': 'フォルダが選択されていません',
      'msg.titlePlaceholder': 'タイトルを入力してください',
      'msg.fileCreated': 'ファイル「{name}」を作成しました',
      'msg.fileCreatedSimple': 'ファイルを作成しました',
      'msg.fileCreateFailed': 'ファイルの作成に失敗しました: {error}',
      'msg.fileNamePrompt': 'ファイル名を入力してください (.md または .txt):',
      'msg.fileNameExt': 'ファイル名は .md または .txt で終わる必要があります',
      'msg.noFile': 'ファイルが選択されていません',
      'msg.noChanges': '変更がありません',
      'msg.saved': '保存しました',
      'msg.saveFailed': '保存に失敗しました: {error}',
      'msg.searchError': '検索中にエラーが発生しました',
      'msg.searchNoResults': '検索結果が見つかりませんでした',
      'search.matchFilename': 'ファイル名',
      'search.line': '行 {n}',
      'msg.themeChanged': 'テーマを {name} に変更',
      'msg.whitespaceOn': '空白文字を表示中',
      'msg.whitespaceOff': '空白文字を非表示',
      'msg.fontSize': 'フォントサイズ: {n}px',
      'msg.previewOpened': 'プレビューウィンドウを開きました',
      'msg.renamed': 'ファイル名を「{name}」に更新しました',
      'msg.renameError': 'ファイル名更新エラー: {error}',
      'msg.renameNoChange': 'ファイル名に変更はありませんでした',
      'msg.readError': 'ファイル読み込みエラー: {error}',
      'msg.renameFailed': 'ファイル名の更新に失敗しました',
      'msg.deleteConfirm': '「{name}」を削除しますか？\nこの操作は元に戻せません。',
      'msg.deleted': 'ファイル「{name}」を削除しました',
      'msg.deleteError': '削除エラー: {error}',
      'msg.deleteFailed': 'ファイルの削除に失敗しました',
      'msg.settingsSaved': '設定を保存しました',
      'msg.fileListRefreshed': 'ファイルリストを更新しました',
      'msg.codeFenceCopied': '引用部分をコピーしました',
      'msg.languageChanged': '言語を日本語に切り替えました',

      // --- メニュー（メインプロセス） ---
      'menu.file': 'ファイル',
      'menu.openFolder': 'フォルダを開く',
      'menu.newMemo': '新しいメモ',
      'menu.save': '保存',
      'menu.settings': '設定',
      'menu.edit': '編集',
      'menu.view': '表示',
      'menu.window': 'ウインドウ',
      'menu.nextTab': '次のタブ',
      'menu.previousTab': '前のタブ',
      'menu.closeTab': 'タブを閉じる',

      // --- プレビュー ---
      'preview.title': 'プレビュー',
      'preview.themeToggle': 'テーマ切り替え',
      'preview.print': '印刷',
      'preview.zoomOut': '縮小',
      'preview.zoomReset': '等倍',
      'preview.zoomIn': '拡大',
      'preview.reload': '再読み込み',
      'preview.waiting': 'プレビュー表示待機中...'
    },

    en: {
      'search.placeholder': 'Search file names and content...',
      'search.clear': 'Clear search',
      'tagFilter.button': 'Tag filter',
      'tagFilter.title': 'Tag filter',
      'tagFilter.clear': 'Clear',
      'tagFilter.clearTitle': 'Clear filters',
      'preset.clearAll': 'Clear search conditions',
      'folder.select': 'Select a folder',
      'file.none': 'No file selected',
      'file.editTags': 'Edit tags',
      'btn.preview': 'Preview',
      'btn.language': 'Switch language (日本語 / English)',
      'btn.themeToggle': 'Toggle theme',
      'btn.whitespace': 'Show/hide whitespace',
      'btn.fontDecrease': 'Decrease font size',
      'btn.fontIncrease': 'Increase font size',
      'btn.settings': 'Settings',
      'btn.update': 'A new version is available',
      'tab.scrollLeft': 'Scroll left',
      'tab.scrollRight': 'Scroll right',
      'tab.new': 'Create a new memo',
      'empty.new': 'Create a new memo',
      'status.ready': 'Ready',
      'status.words': 'Words: {n}',
      'status.chars': 'Chars: {n}',
      'status.selection': 'Selection: {lines} lines / {chars} chars',
      'status.keybinding': 'Keybinding: {name}',
      'status.keybindingTitle': 'Current keybinding (change it in Settings)',

      'settings.title': 'Settings',
      'settings.tab.editor': 'Editor',
      'settings.tab.tags': 'Tags',
      'settings.tab.about': 'About',
      'settings.keybinding': 'Keybinding:',
      'settings.keybinding.default': 'Default',
      'settings.theme1': 'Theme 1 (Bright):',
      'settings.theme2': 'Theme 2 (Dark):',
      'settings.fontSize': 'Font size:',
      'settings.lineHeight': 'Line height:',
      'settings.wordWrap': 'Word wrap',
      'settings.showLineNumbers': 'Show line numbers',
      'settings.language': 'Language:',
      'settings.tagSearch': 'Search tags:',
      'settings.tagSearch.placeholder': 'Search tags... (Enter to create)',
      'settings.tagList': 'Tags:',
      'settings.clear': 'Clear',
      'about.version': 'Version',
      'about.loading': 'Loading...',
      'about.github': 'GitHub repository',
      'about.githubDesc': 'View the source code',
      'about.download': 'Download site',
      'about.downloadDesc': 'Get the latest version',
      'about.coffeeDesc': 'Support development',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.close': 'Close',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.none': '(none)',

      'tagDialog.placeholder': 'Search or add tags...',
      'tagDialog.clear': 'Clear',
      'tagDialog.empty': 'No tags',
      'tagEdit.title': 'Edit tag',
      'tagEdit.name': 'Tag name:',
      'tagEdit.namePlaceholder': 'Tag name',
      'tagEdit.color': 'Color:',
      'tagEdit.preview': 'Preview',
      'tag.deleteConfirm': 'Delete tag "{name}"?\nIt will be removed from every file it is assigned to.',
      'tag.deleteConfirmShort': 'Delete this tag?',
      'tag.exists': 'Tag "{name}" already exists.',

      'preset.title': 'Edit preset',
      'preset.titleLabel': 'Title (1-4 chars):',
      'preset.titlePlaceholder': 'e.g. 📝, TODO',
      'preset.color': 'Button color:',
      'preset.conditions': 'Search conditions:',
      'preset.searchText': 'Search text:',
      'preset.tags': 'Tags:',
      'preset.assignCurrent': 'Assign current search conditions',
      'preset.show': 'show',
      'preset.hide': 'hide',
      'preset.titleRequired': 'Enter a title (1-4 characters)',
      'preset.titleTooLong': 'Title must be 4 characters or fewer',
      'preset.deleteConfirm': 'Delete this preset?',

      'table.title': 'Edit table',
      'table.addRowAbove': '+Row (above)',
      'table.addRowBelow': '+Row (below)',
      'table.deleteRow': 'Delete row',
      'table.addColLeft': '+Col (left)',
      'table.addColRight': '+Col (right)',
      'table.deleteCol': 'Delete column',
      'table.selectRow': 'Select a row',
      'table.selectCol': 'Select a column',
      'table.minRows': 'At least one row is required',
      'table.minCols': 'At least two columns are required',
      'table.notFound': 'No table found at the cursor position',
      'table.invalid': 'The table format is invalid',

      'ctx.editTags': 'Edit tags',
      'ctx.rename': 'Update file name',
      'ctx.delete': 'Delete',
      'ctx.devtools': 'Developer tools',
      'ctx.closeOtherTabs': 'Close other tabs',
      'ctx.closeAllTabs': 'Close all tabs',
      'ctx.openUrl': 'Open URL',
      'ctx.googleSearch': 'Search on Google',
      'ctx.cut': 'Cut',
      'ctx.copy': 'Copy',
      'ctx.copyCodeFence': 'Copy code block contents',
      'ctx.paste': 'Paste',
      'ctx.find': 'Find',
      'ctx.replace': 'Replace',
      'ctx.bulletDash': 'Make bullet list (-)',
      'ctx.bulletNumber': 'Make numbered list (1.)',
      'ctx.bulletRemove': 'Remove list markers',
      'ctx.codeFence': 'Wrap in ``` code block',
      'ctx.foldToggle': 'Fold / Unfold',
      'ctx.foldAll': 'Fold all',
      'ctx.unfoldAll': 'Unfold all',
      'ctx.tableEdit': 'Edit table',
      'ctx.tableAdd': 'Insert table',

      'ws.add': 'Add workspace',
      'ws.remove': 'Remove',
      'ws.added': 'Added workspace "{name}"',
      'ws.addFailed': 'Failed to add workspace',
      'ws.switched': 'Switched workspace',
      'ws.switchFailed': 'Failed to switch workspace',
      'ws.missingConfirm': 'The workspace folder does not exist. Remove it from the list?',
      'ws.removeConfirm': 'Remove workspace "{name}" from the list?\n\nThe folder itself will not be deleted.',
      'ws.removed': 'Removed workspace from the list',
      'ws.removeFailed': 'Failed to remove workspace',
      'ws.unsavedTitle': 'There are unsaved new tabs:\n{list}\n\nWhat would you like to do?',
      'ws.unsavedChoices': '\n\n[OK] Save and switch\n[Cancel] Cancel switching',
      'ws.unsavedItem': '  - {preview} ({n} lines)',
      'ws.selectFolderDialog': 'Select workspace folder',

      'msg.selectFolderHint': 'Press Ctrl+O to select a folder',
      'msg.fileLoaded': 'File loaded',
      'msg.fileLoadFailed': 'Failed to load file: {error}',
      'msg.error': 'Error: {error}',
      'msg.noFolder': 'No folder selected',
      'msg.titlePlaceholder': 'Enter a title',
      'msg.fileCreated': 'Created file "{name}"',
      'msg.fileCreatedSimple': 'File created',
      'msg.fileCreateFailed': 'Failed to create file: {error}',
      'msg.fileNamePrompt': 'Enter a file name (.md or .txt):',
      'msg.fileNameExt': 'File name must end with .md or .txt',
      'msg.noFile': 'No file selected',
      'msg.noChanges': 'No changes',
      'msg.saved': 'Saved',
      'msg.saveFailed': 'Failed to save: {error}',
      'msg.searchError': 'An error occurred during search',
      'msg.searchNoResults': 'No results found',
      'search.matchFilename': 'File name',
      'search.line': 'Line {n}',
      'msg.themeChanged': 'Theme changed to {name}',
      'msg.whitespaceOn': 'Showing whitespace',
      'msg.whitespaceOff': 'Hiding whitespace',
      'msg.fontSize': 'Font size: {n}px',
      'msg.previewOpened': 'Preview window opened',
      'msg.renamed': 'File renamed to "{name}"',
      'msg.renameError': 'Rename error: {error}',
      'msg.renameNoChange': 'File name unchanged',
      'msg.readError': 'File read error: {error}',
      'msg.renameFailed': 'Failed to update file name',
      'msg.deleteConfirm': 'Delete "{name}"?\nThis cannot be undone.',
      'msg.deleted': 'Deleted file "{name}"',
      'msg.deleteError': 'Delete error: {error}',
      'msg.deleteFailed': 'Failed to delete file',
      'msg.settingsSaved': 'Settings saved',
      'msg.fileListRefreshed': 'File list refreshed',
      'msg.codeFenceCopied': 'Copied code block contents',
      'msg.languageChanged': 'Language switched to English',

      'menu.file': 'File',
      'menu.openFolder': 'Open Folder',
      'menu.newMemo': 'New Memo',
      'menu.save': 'Save',
      'menu.settings': 'Settings',
      'menu.edit': 'Edit',
      'menu.view': 'View',
      'menu.window': 'Window',
      'menu.nextTab': 'Next Tab',
      'menu.previousTab': 'Previous Tab',
      'menu.closeTab': 'Close Tab',

      'preview.title': 'Preview',
      'preview.themeToggle': 'Toggle theme',
      'preview.print': 'Print',
      'preview.zoomOut': 'Zoom out',
      'preview.zoomReset': 'Actual size',
      'preview.zoomIn': 'Zoom in',
      'preview.reload': 'Reload',
      'preview.waiting': 'Waiting for preview content...'
    }
  };

  const SUPPORTED = ['ja', 'en'];
  let currentLanguage = 'ja';

  function normalizeLanguage(lang) {
    if (!lang) return null;
    const short = String(lang).toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.includes(short) ? short : null;
  }

  function setLanguage(lang) {
    currentLanguage = normalizeLanguage(lang) || 'ja';
    return currentLanguage;
  }

  function getLanguage() {
    return currentLanguage;
  }

  function t(key, params) {
    const dict = LOCALES[currentLanguage] || LOCALES.ja;
    let text = dict[key];
    if (text === undefined) text = LOCALES.ja[key];
    if (text === undefined) return key;
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }

  // data-i18n / data-i18n-title / data-i18n-placeholder 属性を持つ要素を一括翻訳（レンダラー用）
  function applyToDocument(doc) {
    if (!doc) return;
    doc.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    doc.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = t(el.getAttribute('data-i18n-title'));
    });
    doc.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    doc.documentElement.lang = currentLanguage;
  }

  const api = { LOCALES, SUPPORTED, t, setLanguage, getLanguage, normalizeLanguage, applyToDocument };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.I18N = api;
    root.t = t;
  }
})(typeof window !== 'undefined' ? window : globalThis);
