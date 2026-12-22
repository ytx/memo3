# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Application Title
- **Application Name**: memo3
- **Window Title**: memo3

## Where to work (since 2026-12-22)

Development happens on the Linux dev machine (cc1) in `~/git/memo3`. The Mac copy of this repo is no longer used.
The shared procedure for Electron / Android / iPhone projects is in my_pve: `~/git/my_pve/docs/app-dev.md`.

- **Run and check on cc1 (no real display)**: wrap commands that need a screen with `cc1-display run`, e.g.
  `MEMO3_USER_DATA=test/.userdata MEMO3_WORKSPACE=test cc1-display run npm run dev`. Take a screenshot with
  `cc1-display shot [n] work/shot.png` and read it. The user can open the screen from the Mac with `bin/cc1-screen` (my_pve).
- **Install**: `npm ci` (the lock file includes the Linux optional dependencies). Keep the repo under the home directory; Electron does not start from `/tmp` on cc1.
- **Check on a real Mac (IME, menus, look and feel)**: ask the user to run `bin/cc1-mac memo3 npm start` on the Mac (my_pve). It copies the current working tree, including uncommitted changes.
- **Builds and releases cannot be done on cc1**: the macOS DMG needs macOS, and the Windows installer needs Wine (not installed on cc1). Do not run `npm run build`, `npm run build-all` or `./release.sh` here.
- **Release**: commit and push first, then the user runs `bin/cc1-mac memo3 --release ./release.sh` on the Mac. `release.sh` bumps the version, commits, tags, builds for macOS and Windows, and uploads to the download site. The user pushes the commit and tag afterwards, then `git pull` here. Never run the release yourself.

## Commands

### Running the Application
- `npm start` - Launch the Electron app in production mode
- `npm run dev` - Launch the Electron app in development mode
- `npm run dev:test` - Launch in development mode against the `test/` folder as the workspace, with user data (settings.json, workspace.json, sessions.json, caches) kept in `test/.userdata/` (gitignored) so the real `~/Library/Application Support/memo3` is untouched
  - Overrides: `MEMO3_USER_DATA=<dir>` changes the userData path; `MEMO3_WORKSPACE=<dir>` is the folder used by first-time setup instead of `~/Documents/memo3`

### Building the Application
- `npm run build` - Build macOS Universal Binary (Intel + Apple Silicon)
- `npm run build-all` - Build for all platforms (macOS arm64, macOS x64, Windows x64)
- Build output is in `dist/` directory

### Development
- No linting or test commands are currently configured
- The application uses Electron 37.4.0, ACE editor 1.43.2, and chokidar 4.0.3
- Auto-save, smart tab management, and session restoration provide VSCode-like editing experience

## Architecture

### Application Structure
This is an Electron-based memo application with ACE editor integration for markdown editing. The app supports VSCode-like multi-tab editing with file-system based management, enhanced search capabilities, and session restoration.

**Main Process (main.js)**
- Manages application lifecycle and window creation with standard title bar
- Handles IPC communication with renderer process
- Manages file-system based data persistence with chokidar file watching
- Filters out temporary files (backup ~, swap .swp, hidden ., .DS_Store, .tmp)
- Implements macOS-specific error handling for IMK (Input Method Kit) issues
- Data is stored in:
  - User-selected root folder - All .md/.txt files (sorted by modification time, descending)
  - `workspace.json` - Multi-workspace configuration (version 2.0 format: workspaces list, active workspace)
  - `settings.json` - Editor configuration (keybindings, themes, font size, line height, whitespace display)
  - `sessions.json` - Per-workspace session states (open tabs, active tab, search presets, active preset per workspace)
  - `tags.json` - Tag definitions and file associations (event-sourced log format for multi-PC sync)

**Renderer Process**
- `index.html` - Main UI with minimal sidebar, draggable tab bar, editor workspace, and dual context menus
- `renderer.js` - Handles smart tab management, drag-and-drop reordering, content-based file creation, and theme integration
- `styles.css` - Dynamic theming system with CSS variables, supports 7+ ACE editor themes
- `preview.html` - Preview window UI with markdown rendering and controls
- `preview-renderer.js` - Markdown to HTML conversion and preview window functionality

**Security**
- `preload.js` - Provides secure bridge between main and renderer processes using contextBridge
- Context isolation is enabled, node integration is disabled

### Key Features
- **Multiple Workspace Support**: Manage multiple project folders with independent sessions, quick switching, and auto-restore
- **File-System Management**: Select root folder, auto-scan .md/.txt files, real-time file watching, filters temporary files
- **Multi-Tab Interface**: Open multiple files in tabs with drag-and-drop tab reordering
- **Per-Workspace Session Restoration**: Each workspace maintains its own session (open tabs, active tab, editor states)
- **Tag Management**: Organize files with color-coded tags, filter by tags, search tags, multi-PC sync support
- **Enhanced Search**: Search both filenames and file content with detailed results display, combinable with tag filters
- **Preset Search**: Save up to 4 search conditions (search text + tag filters) as presets, quick access buttons at sidebar bottom, per-workspace storage
- **Editor Controls**: Font size adjustment, line height adjustment (1.0-2.5), whitespace character display, theme toggle, markdown preview, developer tools access
- **Theme Toggle**: Quick switching between two user-configured themes via 🎨 button
- **Language Toggle (ja/en)**: `translate` icon button between preview and theme toggle switches all UI text between Japanese and English; stored as `language` in settings.json (per device). Strings live in `locales.js` (shared by main, renderer, preview); static HTML uses `data-i18n` / `data-i18n-title` / `data-i18n-placeholder`, dynamic strings use `t(key, params)`. The macOS app menu is rebuilt on language change. Welcome files remain Japanese.
- **Auto-Save**: Automatic save 5 seconds after editing, prevents saving unchanged files
- **Smart New File Creation**: + button creates files when 2+ non-empty lines exist, auto-generates filenames from content
- **File List Display**: Shows title (first non-empty line), filename, full modification date/time, and color-coded icons (untagged: draft, tagged: docs with first tag's color)
- **Context Menus**: Right-click files for rename/delete/tag management, right-click status bar for developer tools, right-click in editor for table operations
- **Markdown Table Editor**: WYSIWYG table editing with modal dialog, supports cell line breaks, column alignment, and full table operations
- **ACE Editor Integration**: Customizable keybindings, themes with app-wide theme matching
- **Tab Management**: Drag-and-drop reordering, smart closing, editor focus on new tab creation, scroll buttons for many tabs, right-click tab for "これ以外のタブを閉じる" / "すべてのタブを閉じる"
- **Selection Stats**: Status bar shows "選択: N行 / M文字" while text is selected (hidden when selection is empty); word/char counts read "単語数 / 文字数" in Japanese and "Words / Chars" in English
- **Keybinding Indicator**: Status bar shows "キーバインド: 標準/Vim/Emacs/Sublime/VSCode", updated on settings save and language change
- **Bullet List Folding**: Custom ACE fold mode (extends markdown fold mode) makes list items with indented children foldable from the gutter; editor context menu offers "折りたたみ/展開", "すべて折りたたむ", "すべて展開"
- **Real-time Updates**: File changes detected automatically, file list order updates on modification
- **External Change Handling**: Auto-reload files modified by external editors, preserves cursor and scroll position
- **Automatic Version Check**: Checks for updates on startup and every 24 hours, displays red update icon when new version available
- **Material Symbols Icons**: Uses Material Symbols for consistent, scalable iconography throughout the UI
  - File icons: `draft` (untagged with default color), `docs` (tagged with first tag's color)
  - UI controls: `folder`, `search`, `preview`, `routine`, `space_bar`, `text_decrease`, `text_increase`, `settings`, `browser_updated`, `sell`
  - All icons use `var(--text-color)` for theme-consistent coloring (except file icons with tag colors)

### IPC Communication Channels
**File Management**
- `get-files` - Retrieve all files from root folder (sorted by modification time)
- `get-root-folder` - Get current root folder path
- `load-file` - Load file content
- `save-file` - Save file content (with change detection)
- `create-file` - Create new file in selected root folder
- `delete-file` - Delete file
- `rename-file` - Rename file (for title-based filename updates)
- `search-files-content` - Search filenames and file content

**Developer Tools**
- `open-dev-tools` - Open developer tools in detached window

**Version Check**
- `check-update` - Check for new version on https://xpenguin.biz/memo3/, returns hasUpdate, currentVersion, latestVersion

**Settings & Session Management**
- `get-settings`, `save-settings` - Editor settings management (includes theme presets, with real-time persistence)
- `get-session`, `save-session` - Per-workspace session state management (open tabs, active tab)
- `select-folder` - Folder selection with immediate UI update (no restart required, adds to workspace list)

**Workspace Management**
- `get-workspaces` - Retrieve all workspaces with active workspace (sorted by last accessed)
- `add-workspace` - Add new workspace with folder selection dialog
- `switch-workspace` - Switch to different workspace (saves current session, loads target session)
- `remove-workspace` - Remove workspace from list (does not delete folder)

**Preview Window**
- `open-preview` - Open markdown preview in separate window
- `update-preview` - Update preview window content
- `request-preview-reload` - Request to reload preview from current active tab
- `preview-update` - Event to notify preview window of content changes
- `reload-preview-content` - Event to request main window to send updated content

**Tag Management**
- `get-tags` - Retrieve all tags and file-tag associations
- `create-tag` - Create new tag with name, color, and order
- `update-tag` - Update tag properties (name or color)
- `delete-tag` - Delete tag and all its file associations
- `add-file-tag` - Associate tag with file
- `remove-file-tag` - Remove tag association from file
- `get-file-tags` - Get all tags associated with a specific file

**URL and External Actions**
- `open-url` - Open URLs in default browser from editor context menu
- `search-google` - Google search for selected text from editor context menu

**Legacy Support (Backwards Compatibility)**
- `get-memos`, `save-memo`, `delete-memo`, `search-memos` - Legacy memo operations

**Events**
- `files-updated` - Notifies renderer when files change

### Advanced Features

**Smart New File Creation**
- **Content-Based Triggering**: Files are created only when 2+ non-empty lines exist
- **Auto-Generated Filenames**: Uses first non-empty line (up to 16 chars) + .md extension
- **Duplicate Handling**: Automatically adds (2), (3), etc. for existing filenames
- **Editor Focus**: New tabs automatically focus on editor for immediate typing
- **Placeholder Text**: Shows "タイトルを入力してください" until content is entered

**Auto-Save and Change Detection**
- **Timed Auto-Save**: Automatically saves files 5 seconds after the last edit
- **IME-Safe Auto-Save**: Detects IME composition state (Japanese input) and defers auto-save until conversion completes
- **Auto-Save Retry**: If IME conversion is in progress, reschedules auto-save to prevent character loss
- **Change Detection**: Compares content before saving to prevent unnecessary file updates
- **Close Auto-Save**: Automatically saves modified files when closing tabs
- **Smart Closing**: Auto-closes unused tabs when opening new files from file list
- **File List Updates**: Automatically updates file order when files are modified
- **Temporary File Filtering**: Ignores editor backup files (~), swap files (.swp), hidden files (.), and system files (.DS_Store, .tmp)

**Enhanced Search System**
- **Dual Search Mode**: Search both filenames and file content simultaneously
- **Results Categorization**: Separate display for filename matches vs content matches
- **Match Text Display**: Shows matched text snippets for each result
- **Line Number Display**: Show line numbers for content matches
- **Visual Indicators**: Color-coded match types (filename: green, content: white)
- **Direct Navigation**: Click search results to open files directly
- **Jump to Line**: Click content match to open file and scroll to specific line
- **Clear Function**: Easy search reset with × button
- **Tag Filter Integration**: Combine text search with tag filters for precise results

**Tag Management System**
- **Tag Creation**: Create tags with custom names and colors from 16-color palette in settings or tag dialog
- **Quick Tag Creation**: Type tag name in search box and press Enter to create instantly
- **Settings Management**: Dedicated "Tags" tab in settings dialog for creating, editing, deleting, and reordering tags
- **Drag & Drop Ordering**: Reorder tags by dragging in settings, order persists across all displays
- **File Tagging**: Right-click files to open tag dialog (sell icon button in file header), click tags to toggle assignment
- **Tag Editing**: Right-click tags in settings or tag dialog for edit/delete menu, unified dialog for name and color
- **Tag Filtering**: Three-state filter (show/hide/none) accessible via Material Symbols sell icon button
- **Filter Clear Button**: "クリア" button in tag filter header to reset all filters at once
- **Visual Indicators**: File header shows tag badges after filename, file list icons show first tag's color
- **Compact Badge Design**: Tags displayed as small, rounded badges (11px font, 6px radius) in file header
- **Consistent Order Display**: Tags appear in same order (defined in settings) across file header, tag filter, and file icon colors
- **Color Palette**: 16 predefined colors (red, pink, purple, blue, cyan, teal, green, lime, yellow, amber, orange, brown)
- **Event-Sourced Sync**: Log-based data structure enables conflict-free multi-PC synchronization
- **Search Integration**: Text search and tag filters work together seamlessly
- **Session Persistence**: Tag filter states saved per workspace session
- **Simplified Dialog**: Tag assignment dialog shows only search box, tag list, and close button for streamlined UX

**Preset Search System**
- **4 Preset Slots**: Save up to 4 search conditions per workspace at sidebar bottom (below file list)
- **Search Condition Storage**: Each preset stores search text and tag filter states
- **Per-Workspace Presets**: Independent preset configurations for each workspace, stored in sessions.json
- **Preset Creation**: Left-click empty (+) button → Opens editor with current search conditions → Set title (1-4 chars, emoji supported) and color → Save
- **Preset Application**: Left-click preset button → Applies search text and tag filters → Updates tag filter button state
- **Preset Editing**: Right-click preset button → Opens editor with existing settings → Modify and save or delete
- **Preset Deletion**: Right-click preset → Select "削除" → Confirmation → Preset removed
- **Active State Display**: Applied preset shows thick border (3px), auto-clears when search conditions manually changed
- **Color Customization**: Choose from 16-color palette (same colors as tags)
- **Clear All Button**: × button clears search text, resets all tag filters, and deactivates preset
- **Button Layout**: 4 preset buttons + clear button in horizontal row, fixed at sidebar bottom
- **Visual Feedback**: Empty presets show + with transparent background, set presets show title with custom color
- **Instant Application**: Clicking preset immediately updates search results and file list
- **Session Persistence**: Presets saved when "保存" or "削除" button pressed in editor dialog

**Multiple Workspace Management**
- **Workspace Selector UI**: Dropdown in sidebar showing current workspace name with add button
- **Quick Switching**: Click workspace name to open dropdown menu with all workspaces (sorted by last accessed)
- **Add Workspace**: + button opens folder selection dialog, adds workspace to list, auto-switches to new workspace
- **Remove Workspace**: Confirmation dialog → "解除" removes from list (does not delete folder)
- **Per-Workspace Sessions**: Each workspace maintains independent session (open tabs, active tab)
- **Automatic Session Save**: Saves current session before switching to different workspace
- **Automatic Session Restore**: Loads saved session when switching back to workspace
- **Unsaved New Tab Protection**: Before switching, checks for unsaved new tabs (files not yet created), prompts to save or cancel
- **Auto-Save Modified Files**: Automatically saves all modified existing files before workspace switch
- **First-Time Setup**: On initial launch, creates ~/Documents/memo3 with welcome files (概要.md, 操作説明.md, サンプル.md)
- **Migration Support**: Automatically migrates old workspace.json and session.json formats to new multi-workspace format

**Session Restoration**
- **Per-Workspace State Persistence**: Saves all open tabs, active tab, and file states per workspace
- **Automatic Restoration**: Restores workspace-specific session on app restart without user intervention
- **File Validation**: Only restores tabs for files that still exist on disk
- **Rename Tracking**: Updates session immediately when files are renamed, ensuring correct restoration
- **Content Restoration**: Reloads file content and maintains editor state
- **Smart Recovery**: Handles missing files gracefully during restoration, restores only existing files

**Tab Management Enhancements**
- **Drag-and-Drop Reordering**: Drag tabs to reorder them with visual feedback
- **Keyboard Navigation**: Ctrl+Tab for next tab, Ctrl+Shift+Tab for previous tab (circular navigation)
- **Tab Scroll Buttons**: Left (‹) and right (›) arrow buttons on either side of tab list for scrolling when many tabs are open
- **Smart Layout**: Left scroll button on left side, right scroll button on right side, prevents overflow issues
- **Smart Button States**: Scroll buttons auto-disable at edges of tab list
- **Flexbox Optimization**: Tab list properly constrained with min-width: 0 to enable horizontal scrolling
- **Dynamic Titles**: Tab titles auto-update based on file content (first non-empty line)
- **Smart Tab Creation**: + button creates new tabs with immediate editor focus
- **Visual States**: Active tabs and hover states clearly indicated

**Theme Integration**
- **Dynamic App Theming**: App colors automatically match selected ACE editor theme
- **CSS Variables**: Uses CSS custom properties for consistent theming
- **Multiple Theme Support**: All 48 ACE themes from the kitchen-sink demo, grouped as Bright (19) and Dark (29); the list lives in `ACE_THEMES` in renderer.js
- **Theme Sample Preview**: Each theme select in Settings has a small read-only ACE sample (markdown snippet) below it that re-renders in the selected theme on change, so the look can be judged before saving
- **Bright/Dark Presets**: Theme 1 selects only Bright themes, Theme 2 only Dark themes; existing settings are normalized on startup (swapped if reversed, defaults GitHub / Monokai otherwise)
- **Derived App Colors**: Seven themes have hand-tuned app color mappings; every other theme's app colors are derived at runtime from the theme CSS via a hidden probe element (background, gutter, keyword, comment colors)
- **Quick Theme Toggle**: 🎨 button allows instant switching between two preset themes configured in settings
- **Settings Preservation**: Theme toggle does not modify the configured theme presets in settings

**File List Improvements**
- **Three-Line Display**: Shows title, filename, and full date/time (YYYY/MM/DD HH:MM)
- **Content-Based Titles**: Uses first non-empty line as display title
- **Color-Coded Icons**: Untagged files show draft icon, tagged files show docs icon with first tag's color
- **Real-Time Sorting**: Automatically reorders by modification time when files change
- **Clean Interface**: Removed file list header and new file button for minimal design

**Context Menu System**
- **File Context Menu**: Right-click files for "ファイル名更新" (filename update) and "削除" (delete)
- **Status Bar Context Menu**: Right-click status bar for "開発者ツール" (developer tools)
- **Editor Context Menu**: Right-click in editor for URL opening, Google search, standard editing functions, bullet list operations, and table operations
- **Bullet List Operations**: Add/remove bullet points for selected lines
  - "箇条書き(-)にする": Add "- " prefix to each selected line (preserves leading whitespace)
  - "箇条書き(1)にする": Add "1. " prefix to each selected line (preserves leading whitespace)
  - "箇条書きをやめる": Remove "- ", "* ", or "1. " prefixes from selected lines
  - "引用部分をコピー": Shown below "コピー" only when the cursor is inside (or on a fence line of) a ``` block; copies the block contents without the fences
  - "```で囲む": Wrap the selected lines (whole lines; current line if nothing selected) in a ``` code fence as a single undoable edit
  - **Tab Key Indent**: Press Tab on bullet list line to increase indentation (adds 2 spaces)
  - **Shift+Tab Outdent**: Press Shift+Tab on bullet list line to decrease indentation (removes 2 spaces)
  - Full Undo/Redo support for all bullet operations
- **Table Operations**: Add/edit markdown tables via context menu
  - "表を追加": Insert new 3×3 table at cursor position
  - "表を編集": Edit existing table when cursor is on table row
  - WYSIWYG editing with visual table interface
  - Full table manipulation: add/delete rows and columns, edit cells, set alignment
- **Smart Positioning**: Context menus automatically adjust position to stay within screen bounds
- **Filename Updates**: Auto-generates new filenames based on file content, preserves extensions
- **Safety Confirmations**: Confirmation dialogs before file deletion

**Advanced Editor Features**
- **URL Detection**: Automatically detects URLs in text, right-click to open in browser
- **Text Selection Search**: Select text and right-click to search on Google
- **Markdown Table Editor**: WYSIWYG table editing in modal dialog
  - **Access**: Right-click in editor → "表を追加" (new table) or "表を編集" (edit table at cursor)
  - **Table Operations**: Add/delete rows (above/below), add/delete columns (left/right)
  - **Cell Editing**: contentEditable cells with Enter key for line breaks (`<br>` tags)
  - **Column Alignment**: Left/center/right alignment controls per column
  - **Default Size**: New tables start as 3 columns × 3 rows (1 header + 2 data rows)
  - **Minimum Size**: 2 columns × 2 rows enforced
  - **Markdown Format**: Standard pipe-delimited syntax with alignment markers (`:---:`, `---:`)
  - **Line Break Support**: Cell content can contain multiple lines using `<br>` in markdown
  - **Preview Integration**: Alignment and line breaks render correctly in preview window
- **Markdown Preview**: Separate window for live markdown preview with dark/light mode toggle
- **Preview Controls**: Theme toggle, print, zoom out, 1:1 (reset), zoom in, reload buttons in top-right corner
- **Preview Reload**: Manually refresh preview content from current active tab
- **Preview Rendering**: Complete markdown support including:
  - Headings (h1-h6) with proper hierarchy and borders
  - Bold, italic, and strikethrough (`~~text~~`)
  - Nested bullet and numbered lists with indentation
  - Code blocks with syntax preservation (no extra line breaks)
  - Inline code with background highlighting
  - Block quotes with proper consolidation
  - Tables with pipe-delimited syntax and alignment (`| Header | Header |`, `:---:`, `---:`)
  - Horizontal rules (`---` and `****`)
  - Links and images
- **Preview Print Support**: Print preview with proper formatting, no scrollbars, word-wrap for long lines
- **Preview Independence**: Preview window shows snapshot of content, doesn't change with tab switching
- **Enhanced Search Box**: Properly positioned search interface with theme integration
- **Emacs Keybinding Support**: Full Emacs-style search navigation with ^S (next), ^R (previous), ^G (close)
- **Smart Search Focus**: Search field interactions automatically return focus to editor
- **System Clipboard Integration**: Complete clipboard synchronization with all applications
- **Multi-layer Clipboard Handling**: ACE events, DOM events, keyboard commands, and context menus
- **Cross-Platform Clipboard**: Works seamlessly on Windows, macOS, and Linux
- **Keybinding-Specific Shortcuts**: Emacs ^W/Alt+W/^Y, standard Ctrl+C/X/V support

**Behavior Examples**
1. **New File Creation**: Click + button → New tab opens with placeholder. Type "Hello" + Enter + "World" → File "Hello.md" created automatically, tab title updates to "Hello"
2. **Tab Reordering**: Drag tabs to reorder them. Visual feedback shows during drag operation
3. **File Renaming**: Right-click file → "ファイル名更新" → Filename updates based on first non-empty line
4. **Theme Switching**: Change ACE theme in settings → App colors automatically match editor theme
5. **Quick Theme Toggle**: Click 🎨 button → Instantly switches between Theme 1 and Theme 2 configured in settings
6. **Developer Tools**: Right-click status bar → "開発者ツール" → Opens in separate window
7. **Smart Positioning**: Right-click near screen edge → Context menu automatically repositions to stay visible
8. **URL Opening**: Type https://example.com → Right-click on URL → "URLを開く" → Opens in default browser
9. **Google Search**: Select "machine learning" text → Right-click → "Googleで検索" → Opens Google search in browser
10. **Emacs Search**: Set Emacs keybinding → ^S opens search → Type query → ^S next match → ^R previous → ^G close
11. **Folder Selection**: Settings → Select folder → File list updates immediately without restart
12. **Clipboard Operations**: Select text → Ctrl+C (or right-click copy) → Switch to another app → Ctrl+V works perfectly
13. **Emacs Clipboard**: Select text → ^W (cut) or Alt+W (copy) → ^Y (yank) → Text transfers to/from system clipboard
14. **Theme Configuration**: Settings → Select Theme 1 (e.g., Monokai) and Theme 2 (e.g., GitHub) → Save → Use 🎨 button to toggle between them
15. **Theme Toggle Preservation**: Click 🎨 button multiple times → Theme switches between configured presets → Settings dialog shows original Theme 1 and Theme 2 values unchanged
16. **External File Modification**: Open file in memo3 → Edit same file in external editor → Save in external editor → memo3 automatically reloads content while preserving cursor position and scroll location
17. **IME-Safe Auto-Save**: Type Japanese text "こんにちは" → Start converting → Auto-save timer triggers → Save is deferred until conversion completes → Press Enter to confirm → Auto-save executes without losing characters
18. **Bullet List Creation**: Select 3 lines of text → Right-click → "箇条書き(-)にする" → Each line gets "- " prefix → Ctrl+Z undoes all at once
19. **Indented Bullet Lists**: Select lines with leading spaces "  item1\n  item2" → Right-click → "箇条書き(-)にする" → Results in "  - item1\n  - item2" (spaces preserved)
20. **First-Time Launch**: Launch memo3 for first time → Creates ~/Documents/memo3 folder → Generates 3 welcome files (概要.md, 操作説明.md, サンプル.md) → Opens with files visible
21. **Add Workspace**: Click + button in workspace selector → Select folder dialog appears → Choose "ProjectA" folder → Workspace added and switched to ProjectA → File list shows ProjectA files
22. **Switch Workspace**: Click "ProjectA" dropdown → Shows "ProjectA" and "memo3" in list → Click "memo3" → Current tabs saved → All tabs closed → memo3 workspace loaded → Previous memo3 tabs restored
23. **Remove Workspace**: Click "ProjectA" dropdown → Hover over "ProjectA" → Click "解除" button → Confirm → ProjectA removed from list → Folder remains on disk, only removed from workspace list
24. **Workspace Session Independence**: Open file1.md and file2.md in "ProjectA" → Switch to "memo3" → Open file3.md → Switch back to "ProjectA" → file1.md and file2.md tabs restored exactly as left
25. **Unsaved New Tab Protection**: Create new tab → Type "Hello\nWorld" → Switch workspace → Dialog appears: "未保存の新規タブがあります: - Hello (2行)" → Click OK → File "Hello.md" saved automatically → Workspace switches
26. **New Tab Keyboard Shortcut**: Press ⌘N (macOS only) → New tab opens with placeholder text → Immediately ready for typing
27. **Empty State UI**: Close all tabs → Center of editor shows large "新しいメモを作成" button → Click button → New tab opens
28. **Unified Button Colors**: New tab (+) button in tab bar matches workspace add (+) button color (blue)
29. **Search with Line Jump**: Type "機能" in search box → Results show matched lines with "行 5" label → Click "行 5" → File opens and scrolls to line 5 with cursor positioned
30. **Bullet List Indentation**: Type "- Item 1" → Press Enter → Type "Item 2" → Press Tab → Line indents to "  - Item 2" → Press Shift+Tab → Line outdents back to "- Item 2"
31. **Create Tag in Settings**: Settings → Tags tab → Type "重要" in search box → Press Enter → New tag created with random color from palette
32. **Reorder Tags**: Settings → Tags tab → Drag "重要" tag above other tags → Order updates everywhere (file header, tag filter, file icon colors)
33. **Assign Tag to File**: Right-click file → "タグを編集" → Tag dialog opens → Click "重要" tag → Tag becomes colored (assigned) → Click again → Tag becomes transparent (unassigned)
34. **Tag Badge Display**: Open file with tags → File header shows tag badges after filename in order → Click sell icon button → Tag dialog opens for editing
35. **Edit Tag**: Settings → Tags tab → Right-click "重要" tag → Select "編集" → Change name to "優先度高" and select red color from palette → Save → Tag updated everywhere
36. **Filter by Tag**: Click tag filter button → Click "優先度高" tag once (shows) → Only files with that tag appear → Click again (hides) → Files with that tag hidden → Click again (none) → All files shown
37. **Clear Tag Filters**: Click tag filter button → Set multiple tags to show/hide → Click "クリア" button in header → All filters reset, all files shown
38. **Tag with Search**: Type "TODO" in search box → Click tag filter button → Set "優先度高" to show → Only files containing "TODO" AND tagged "優先度高" appear
39. **File Icon Colors**: File with tags shows docs icon in file list → Icon color matches first tag's color (by order) → Reorder tags in settings → Icon color updates to new first tag
40. **Add New Table**: Right-click in editor → "表を追加" → Modal dialog opens with 3×3 table → Edit cells (Enter for line breaks) → Set column alignments → Save → Markdown table inserted at cursor
41. **Edit Existing Table**: Position cursor on table row → Right-click → "表を編集" → Modal opens with table data → Add row above/below → Delete column → Edit cells → Change alignment → Save → Table updated in place
42. **Table Cell Line Breaks**: In table editor → Click cell → Type "Line 1" → Press Enter → Type "Line 2" → Save → Markdown shows `Line 1<br>Line 2` → Preview displays as two lines
43. **Table Alignment**: In table editor → Click column header → Click center alignment (■) button → All cells in column get center alignment → Save → Markdown separator shows `:---:` → Preview displays centered text
44. **Create Search Preset**: Set search text "TODO" and tag filter "優先度高" to show → Click empty preset button (+) → Dialog opens with conditions pre-filled → Type title "📝" → Select green color → Click "保存" → Preset button shows 📝 with green background
45. **Apply Search Preset**: Click 📝 preset button → Search text and tag filter instantly applied → Tag filter button turns blue (active) → File list updates → Preset button shows thick border (active state)
46. **Edit Search Preset**: Right-click 📝 preset → Dialog opens with current settings → Change title to "TODO" → Change color to red → Click "保存" → Preset button updates to show TODO in red
47. **Clear All Search**: After applying preset → Click × clear button → Search text cleared → All tag filters reset → Tag filter button returns to normal → Preset active state cleared → All files shown
48. **Tab Navigation with Keyboard**: Open 3 files in tabs → Press Ctrl+Tab → Switches to next tab → Press Ctrl+Tab again → Switches to third tab → Press Ctrl+Tab once more → Returns to first tab (circular) → Press Ctrl+Shift+Tab → Goes back to third tab
49. **Line Height Adjustment**: Settings → Editor tab → Change line height from 1.5 to 2.0 → Save → All editor text now has wider spacing between lines
50. **About Tab**: Settings → About tab → Click "GitHub リポジトリ" → Opens https://github.com/ytx/memo3 in browser → Click "ダウンロードサイト" → Opens download page → Click "Buy Me A Coffee" → Opens donation page
51. **Version Check on Startup**: Launch memo3 → App checks https://xpenguin.biz/memo3/ for new version → If newer version exists (e.g., 1.0.4 > 1.0.3) → Red update icon appears next to settings button → Click icon → Opens download page in browser
52. **Periodic Version Check**: App running for 24 hours → Automatic version check runs → If update available → Red update icon appears

**Process Management**
- **Cross-Platform Exit**: App terminates completely on window close (Windows, macOS, Linux)
- **Clean Shutdown**: All timers and resources are properly cleaned up on exit
- **Session Auto-Save**: Session state saved on every tab operation for maximum reliability

**macOS Specific Error Handling**
- **IMK Error Suppression**: Handles `IMKCFRunLoopWakeUpReliable` errors from macOS Input Method Kit without crashing
- **GPU Compositing Disabled**: Prevents display compositor issues that can cause input method conflicts
- **Uncaught Exception Handling**: Specifically filters and handles IMK-related errors while preserving normal error handling
- **Safe Dock Icon Setting**: Gracefully handles dock icon setting failures