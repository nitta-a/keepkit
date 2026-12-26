# Release notes

## [0.28.28] - 2026-12-26

### 日本語

- テスト用の間接依存 `parse5` を 8.1.1 に更新し、サービス拒否の脆弱性に対応しました。
- エディターを閉じた後のフォーカス復帰テストが非同期処理を待つようにしました。

### English

- Update the test-only transitive dependency `parse5` to 8.1.1 to address a denial-of-service vulnerability.
- Wait for asynchronous focus restoration in the editor test.

## [0.28.27] - 2026-12-19

### 日本語

- 開発サーバーの脆弱性に対応するため、Vite を 8.3.8 に更新しました。
- Next.js サンプルの間接依存である semver を 6.3.2 と 7.8.6 に更新し、バージョン範囲の解析時に発生する ReDoS に対応しました。

### English

- Update Vite to 8.3.8 to fix a development server vulnerability.
- Update transitive semver dependencies in the Next.js examples to 6.3.2 and 7.8.6 to fix ReDoS in range parsing.

## [0.28.26] - 2026-11-30

### 日本語

- 保存解除でボタンがアンマウントされた場合も通知と Undo を利用できるようにしました。
- コレクション作成欄の配置を共通化し、折りたたみ見出しと入力時のフォーカスを改善しました。
- Core の `KeepButton` に操作完了後の `onToggleSuccess` を追加しました。

### English

- Preserve removal feedback and Undo when the save button unmounts.
- Share collection creation layout and improve the collapsed disclosure and input focus.
- Add `onToggleSuccess` to the core `KeepButton` for successful actions.

## [0.28.25] - 2026-11-30

### 日本語

- 保存後パネルのコレクション作成欄を、最初は折りたたんで表示できるようにしました。
- 独自の一覧行で、カードのスタイルを適用せずにキーボード移動を利用できます。
- コレクション作成欄、絞り込み、管理画面の配置と文字のスタイルを調整しました。

### English

- Allow the collection creation form in the save panel to start collapsed.
- Enable keyboard navigation for custom list rows without applying card styling.
- Adjust layout and typography for collection creation, filters, and management.

## [0.28.24] - 2026-11-28

### 日本語

- 公開状態の再検証で、値が `undefined` のオブジェクトのプロパティを除いて変更を比較し、不要な書き込みを防ぎます。

### English

- Ignore object properties with `undefined` values when comparing revalidated items, avoiding unnecessary writes.

## [0.28.23] - 2026-11-28

### 日本語

- 保存アイテムの再検証で状態やメタデータに変化がない場合、不要な書き込みを省き、更新日時を維持します。
- 単件・一括確認の両方に対応し、状態、メタデータ、`resolveItem` による実際の変更は引き続き保存します。

### English

- Skip unnecessary writes and preserve timestamps when item revalidation finds no status or metadata changes.
- Apply this to single and batch checks while continuing to persist actual status, metadata, and `resolveItem` changes.

## [0.28.22] - 2026-11-28

### 日本語

- 保存ボタンのUndoで、解除前の保存日時、メモ、コレクション所属を復元します。Undoは既定で5秒間有効です。
- 日本語以外の辞書で、確認できない状態と保存解除の通知を明確にしました。
- `editorProps.showSaveButton` と保存失敗時の再試行を文書化しました。

### English

- Save button Undo restores the original saved time, note, and collection memberships. Undo is available for five seconds by default.
- Clarify unverified status and removal from saved items in non-Japanese locale dictionaries.
- Document `editorProps.showSaveButton` and retry after a save failure.

## [0.28.21] - 2026-11-28

### 日本語

- 保存ボタンの失敗表示をそのボタン自身の操作に限定し、再操作時にクリアします。
- 保存ボタンの既定の読み上げ名を一定にし、保存状態を `aria-pressed` で伝えます。
- 日本語の保存解除通知と確認できない状態の表現を修正しました。
- 未分類フィルターの値を `KEEP_UNCATEGORIZED` として公開しました。
- IndexedDB のデータベース名と、Tailwind v4 での部品別 CSS の読み込み方を明記しました。

### English

- Limit a save button's error state to its own failed action and clear it on retry.
- Keep the default accessible save button name stable and communicate saved state with `aria-pressed`.
- Clarify Japanese removal and unknown-status messages.
- Export the uncategorized filter value as `KEEP_UNCATEGORIZED`.
- Document IndexedDB database naming and layered component CSS imports for Tailwind v4.

## [0.28.20] - 2026-11-28

### 日本語

- `revalidateMany` による一括再検証を追加し、複数アイテム確認時の単件通信を減らします。
- メタデータの `undefined` 値を保存前に除外し、テーマをポータルへ継承します。
- `KeepCollectionManager` の削除操作を既定で無効にしました。再度有効にするには `allowDelete={true}` を指定してください。
- メモ入力を無効にした場合は、保存ボタンに通常の保存ラベルを表示します。
- Tailwind v4 のレイヤー読み込み方法と、coreを含む部品別サイズを文書化しました。

### English

- Added batch revalidation through `revalidateMany` to reduce per-item requests.
- Strip `undefined` metadata values before persistence and inherit themes into portals.
- `KeepCollectionManager` now hides deletion by default. Set `allowDelete={true}` to restore delete controls.
- Show the ordinary save label when note input is disabled.
- Document Tailwind v4 layer imports and per-component bundle sizes including core.

## [0.28.19] - 2026-11-28

- 言語別辞書と軽量Providerを追加し、必要な言語だけを部品と一緒に読み込めるようにしました。保存後パネルの `renderEditor` で、ホストの部品を使って編集・コレクション作成を描画できます。
- Added individual locale dictionaries and lightweight providers for loading the selected language with UI components. The post-save panel's `renderEditor` supports host controls for editing and collection creation.

## [0.28.18] - 2026-11-28

- UIの既定テーマはホストの `.dark` に従います。完成色とshadcn v3のHSL数値列を区別し、主色と影を同じ配色に揃えました。Providerの共通アイコンと、保存後にホストのDrawerを使う `renderPanel` も利用できます。[移行ガイド](./MIGRATION.md)と[部品別のgzipサイズ](./packages/keepkit-ui/README.md#component-bundle-sizes)を参照してください。
- The UI now follows the host's `.dark` class by default and distinguishes complete colors from shadcn v3 HSL channels. Provider icons and the save popover's `renderPanel` let hosts share icons and supply their own drawer. See the [migration guide](./MIGRATION.md) and [per-component gzip sizes](./packages/keepkit-ui/README.md#component-bundle-sizes).

## [0.28.16] - 2026-11-02

### 日本語

- 保存後の編集ポップオーバーをビューポートに合わせて配置し、ポータル表示で親要素のクリッピングを避けます。`portalContainer`で表示先を指定できます。
- 保存ボタンの読み上げラベルに項目名を含め、読み込み中・更新中は操作を無効にします。
- KeepItem IDが保存scope内でtarget typeをまたいで一意であることを明記しました。

### English

- Position the post-save editor popover within the viewport and render it through a portal to avoid clipping by parent elements. `portalContainer` lets hosts choose the container.
- Include the item title in save button accessible labels and disable interaction while loading or mutating.
- Document that KeepItem IDs are unique across target types within a storage scope.

## [0.28.15] - 2026-11-02

### 日本語

- Next.js Pages Routerの例をVitestへ移行し、HTTPハンドラーとSSRの統合テストを追加しました。
- ViteとVitestを更新しました。

### English

- Migrated the Next.js Pages Router example to Vitest and added integration tests for its HTTP handler and SSR data loading.
- Updated Vite and Vitest.

## [0.28.14] - 2026-11-01

### 日本語

- `createAuthenticatedSyncKit`で`scope`を指定せず`getScope`を使う場合、scopeが解決するまで未送信キューの再開と送信を待つようにしました。再起動直後に、キュー内の書き込みが別アカウントのトークンで送信される問題を修正しました。
- scope未指定のセッションで共有`queue`を使う場合は、scopeを持たない操作だけを送信し、他アカウントの操作はキューに残します。
- アカウントを扱う`createAuthenticatedSyncKit`（`scope`・`getScope`・`setScope`を利用）でホスト指定の`local`を共有する場合、未ログインのセッションはscopeを持たないアイテム・コレクション・所属だけを表示・削除するようにしました。ログアウト中の`clear()`で他アカウントのローカルデータが消える問題を修正しました。
- `AuthenticatedSyncTransport.pushCollection`がサーバーの結果を返せるようにし、認証付きキットでもコレクションのrevisionを保存して競合を通知するようにしました。認証付きキットに`resolveCollectionSyncConflict`を追加しました。
- pullしたアイテムの`revision`がローカルと異なる場合は、`updatedAt`が古くてもサーバー版を採用するようにしました。古い時刻のローカル版を残して競合を解決した後、他の端末が古いrevisionに留まり続ける問題を修正しました。
- `SyncStorageAdapter`に`itemPullMode: "snapshot"`を追加しました。`pull()`の結果を完全なアイテム一覧として扱い、他の端末で削除されたアイテムをローカルからも削除します。削除対象は、サーバー受理済み（`revision`あり）で未送信の変更がないアイテムだけです。既定の`"merge"`では従来どおり削除しません。
- 共有localStorage同期キューの追加・削除をWeb Locks APIで直列化し、複数タブからのオフライン書き込みが互いに消える問題を修正しました。Web Locks非対応ブラウザーでは安全でない更新を拒否します。
- 認証・一時エラーを除く4xx同期エラーの操作をキューに残したまま、後続の独立した操作を同期できるようにしました。`getSyncState().rejectedOperations`で失敗を確認し、`resolveRejectedSyncOperation`で再試行または破棄できます。
- パックした公開パッケージを利用側プロジェクトで検証する統合テストと、HTTP APIを介した同期の統合テストを追加し、CIで実行するようにしました。

### English

- `createAuthenticatedSyncKit` with `getScope` and no static `scope` now waits for the scope before resuming or sending the pending queue, so queued writes are no longer sent with another account's token after a restart.
- Unscoped sessions over a shared `queue` now send only unscoped operations and keep other accounts' operations queued.
- When an account-aware `createAuthenticatedSyncKit` (using `scope`, `getScope`, or `setScope`) shares a host-supplied `local` adapter, a signed-out session now reads and removes only unscoped items, collections, and memberships, so `clear()` while signed out no longer deletes other accounts' local data.
- `AuthenticatedSyncTransport.pushCollection` can now return the server result, so the authenticated kit stores collection revisions and reports conflicts. The authenticated kit also exposes `resolveCollectionSyncConflict`.
- Pulled items whose `revision` differs from the local copy now replace it even when their `updatedAt` is older, so other devices no longer stay on a stale revision after a conflict is resolved by keeping an older local edit.
- Added `itemPullMode: "snapshot"` to `SyncStorageAdapter`. It treats `pull()` results as the complete item list and removes items deleted on another device. Only server-acknowledged items (with a `revision`) without pending local changes are removed. The default `"merge"` mode still never deletes.
- Shared localStorage sync queue additions and removals are now serialized across tabs with the Web Locks API, preventing one tab's offline writes from overwriting another's. Unsafe writes are rejected in browsers without Web Locks.
- Non-authentication, non-transient 4xx sync failures stay queued while later independent operations continue. Hosts can inspect `getSyncState().rejectedOperations` and use `resolveRejectedSyncOperation` to retry or discard an operation.
- Added integration tests that install the packed packages into consumer projects and exercise synchronization over an HTTP API, and run them in CI.

## [0.28.9] - 2026-10-12

### 日本語

- 記事・リンクの保存と再訪に合わせた読書表示と行内一括選択を追加しました。既存の表示とCoreの保存形式は維持します。
- URLだけでリンクを保存できるようにし、タイトルがない新規保存ではドメイン名を使います。編集の自動保存、エラー時の再試行、コレクション作成と画面幅・テーマの操作性を改善しました。
- メインデモとコレクションデモを更新し、利用例・README画像・テストを追加しました。

### English

- Added an opt-in reading presentation and inline bulk selection for saving and revisiting links, while preserving existing presentation defaults and Core storage formats.
- Link capture now accepts a URL alone and uses its domain when a new link has no title. Improved autosave retry, collection creation, responsive layouts, and theme accessibility.
- Updated both demos and added usage examples, README screenshots, and tests.

## [0.28.8] - 2026-10-10

### 日本語

- 個人用リンクライブラリのデモを刷新し、URL保存、Inbox・Pinned・Unread・Archive・コレクションによる整理、検索、タグ、メモ、一括操作を追加しました。
- ブラウザー内保存、JSONバックアップ、リンク追加ショートカットに対応し、デモの主要操作をテストしました。

### English

- Refreshed the personal link library demo with URL capture, Inbox/Pinned/Unread/Archive/collection organization, search, tags, notes, and bulk actions.
- Added browser-local persistence, JSON backups, and a link-capture shortcut, with coverage for the main demo workflows.

## [0.28.7] - 2026-10-07

### 日本語

- 項目・コレクションの結合識別に`tenantId`と`userId`を含め、同じIDを持つ別scopeのデータ、メモ、開封日時、名前、所属を分離して保持します。
- スコープ付きadapterが別scopeのバックアップを変更前に拒否し、未指定scope・空scope・空文字のscope IDの扱いを明確にしました。
- 同じadapterへのコース所属の追加・削除・並べ替えを直列化し、LocalStorageとIndexedDBで並行変更時の所属と順序を保ちます。
- 同じlocalStorageキーへの履歴・鑑賞記録・進行位置の更新をWeb Locks APIでタブ間直列化します。APIが使えないブラウザーでは書き込み前に型付きエラーを返します。

### English

- Scope-aware item and collection identities preserve same-ID records, notes, last-opened timestamps, names, and memberships from different users or tenants.
- Scoped adapters reject backups containing another scope before mutation, and scope behavior is documented for omitted, empty, and empty-string identifiers.
- Serialized course membership additions, removals, and reorders on the same adapter preserve memberships and ordering in LocalStorage and IndexedDB.
- Web Locks serialize same-key history, viewing-record, and progress writes across browser tabs. Browsers without the API receive typed errors before writes begin.

## [0.28.6] - 2026-10-07

### 日本語

- 同じストレージインスタンス内の履歴・鑑賞記録・進行位置の並行更新を直列化し、保存先が利用できない書き込みは型付きエラーにしました。
- 保存解除で複数コースの所属も消し、旧単一所属項目を重複なくscope単位で移行する`migrateLegacyCollectionMemberships()`を追加しました。別scopeの同ID定義は移行先名として扱いません。
- 空のバックアップを含むスコープ付き置換を修正し、復元結果に適用数・失敗段階・欠落した定義名・データ種別を含めました。
- 所属同期、コレクション版・競合結果契約、履歴の文脈、鑑賞記録の作成／更新日時、見出しIDの読書位置を補完しました。
- スコープ間で同じアイテムIDと未送信の同期操作を保持し、スコープ付きキュー削除・全消去を対象範囲へ限定しました。同期削除のscope伝播と所属の削除順を修正し、コレクション競合では選択したローカル状態がリモートの改名・削除に反転しないようにしました。音声IDを進行位置へ保持します。

### English

- Serialized history, viewing-record, and progress writes within one storage instance; writes now throw typed errors when persistent storage is unavailable.
- Item removal now clears memberships, and `migrateLegacyCollectionMemberships()` migrates legacy single-collection fields by scope without reapplying cleared memberships or mistaking another scope's same-ID definition for a match.
- Fixed scoped replacement for empty backups and added applied counts, failure stage, missing legacy names, and included data types to restore results.
- Added membership sync, collection revision/conflict results, history context, viewing-record creation/update timestamps, and heading-ID reading positions.
- Preserved matching item IDs and pending sync operations across scopes, limited scoped queue removal and clearing to the active scope, forwarded scope through sync deletions, ordered membership cleanup before parent deletes, honored the selected local collection state in conflicts, and retained audio IDs in progress records.

## [0.28.5] - 2026-10-07

### 日本語

- 保存とは独立した閲覧履歴、鑑賞日時とメモを持つ鑑賞記録、保持件数設定を追加しました。
- 同じガイドを複数コースへ登録し、コースごとに順序を維持できるようにしました。
- コレクション定義と所属を含むバックアップv2を追加し、v1のアイテムのみのバックアップも復元できるようにしました。
- コレクション定義のscope付き端末間同期と、コース・ガイド別の読書／音声進行位置保存を追加しました。
- 言語またはコンテンツ版を記録した進行位置は、一致する期待値を指定しないと復元しないようにしました。

### English

- Added independent open history with a configurable retention limit and separate self-reported viewing records with notes.
- Added multi-course memberships with independent ordering for each course.
- Added backup v2 for collection definitions and memberships while retaining support for item-only v1 backups.
- Added scoped cross-device collection-definition sync and course, reading, and audio progress storage.
- Progress tagged with a language or content version is withheld unless matching compatibility values are provided.

## [0.28.4] - 2026-09-27

### 日本語

- 空のコレクションと変更した名前をブラウザー内に永続化し、再読み込み後に復元できるようにしました。
- 標準 localStorage、IndexedDB、fallback、ユーザースコープに対応し、独自の`StorageAdapter`では任意のコレクション保存メソッドで拡張できます。
- コレクション削除時に保存アイテムの所属も解除し、永続化に失敗した場合は表示を更新しないようにしました。

### English

- Persisted empty collections and renamed labels in browser storage so they survive reloads.
- Added support for localStorage, IndexedDB, fallback storage, and scoped storage; custom `StorageAdapter` implementations can opt in with optional collection methods.
- Collection deletion now unassigns saved items and leaves the displayed state unchanged when persistence fails.

## [0.28.3] - 2026-09-26

### 日本語

- `inactiveForMs` は未閲覧アイテムでは `savedAt` を基準に判定するよう修正しました。
- `recordOpen()` が `updatedAt` を変更しないようにし、同期・mergeでは `lastOpenedAt` を独立して保持します。
- `KeepActiveFiltersSummary` に Clear / Reset の区別とActivity条件ごとの個別解除を追加しました。
- Activity期間を分・時間・日へ自然に表示し、`KeepRediscoveryPanel` と `KeepLastActivity` で再発見理由を表示できるようにしました。
- Inboxで未分類アイテムのnote、tag、collectionを整理し、一括移動・archive・pinできるようにしました。
- `KeepListQuery.organization` と `createInboxQuery()` を追加しました。
- 名前付きSaved Viewの保存、再適用、pin、名前変更、削除を追加しました。データはアイテム保存と分離し、URL共有・履歴と連携します。

### English

- `inactiveForMs` now uses `savedAt` for never-opened items.
- `recordOpen()` no longer changes `updatedAt`; sync and merge preserve `lastOpenedAt` independently.
- `KeepActiveFiltersSummary` now distinguishes Clear from Reset and removes composite Activity conditions individually.
- Activity durations use minute/hour/day scales, and `KeepRediscoveryPanel` / `KeepLastActivity` explain rediscovery results.
- Added Inbox triage for unassigned items, including note/tag edits and batch collection moves, archive, and pin actions.
- Added `KeepListQuery.organization` and `createInboxQuery()`.
- Added named Saved Views with persistence, apply, pin, rename, and delete; applied queries integrate with shareable URLs and browser history.

## [0.28.2] - 2026-09-21

### 日本語

#### 改善

- `KeepActiveFiltersSummary` が検索、タグ、コレクション、Activity、アーカイブ範囲、結果件数を表示できるようにしました。
- 各フィルターを個別に解除でき、「すべての条件をクリア」で初期 query 状態へ戻せるようにしました。
- Activity フィルターの表示文言を16ロケールへ追加しました。

### English

#### Improved

- `KeepActiveFiltersSummary` now exposes search, tag, collection, activity, archive-scope, and result-count state.
- Individual filters can be removed, and “Clear all filters” restores the initial query state.
- Added activity-filter labels across all 16 built-in locales.

## [0.28.0] - 2026-09-14

### 日本語

#### 追加

- `KeepTourProvider`、`useKeepTour`、`KeepFloatingTour`を追加しました。
- Portal固定UI、折りたたみ、位置調整、同一タブの巡回状態復元に対応しました。
- `collection-demo`に「順番に見る」導線と詳細表示を追加しました。

### English

#### Added

- Added `KeepTourProvider`, `useKeepTour`, and `KeepFloatingTour`.
- Added a portal-rendered fixed UI with collapse, placement controls, and same-tab tour recovery.
- Added a “順番に見る” entry point and detail view to `collection-demo`.

## [0.26.4] - 2026-09-05

### 日本語

#### 修正

- 複数のdemo buildが同時に実行されても、`@keepkit/ui`の型宣言を競合して削除しないように修正しました。
- rootのTurbo typecheckでNext.js exampleがUIパッケージのDTS生成完了後に検証されるようにしました。

### English

#### Fixed

- Prevented concurrent demo builds from racing while generating `@keepkit/ui` declarations.
- Ensured Next.js examples in the root Turbo typecheck see the completed UI package DTS output.

## [0.26.3] - 2026-09-05

### 日本語

#### 追加・修正

- `apps/collection-demo` に、最小構成と高度な操作を切り替えて確認できる `KeepCollection` デモを追加しました。
- demo を単独で dev 起動・ビルドした場合も、`@keepkit/ui/theme.css` が事前生成されるようにしました。

### English

#### Added and fixed

- Added `apps/collection-demo`, a `KeepCollection` demo with minimal and advanced modes.
- Ensured `@keepkit/ui/theme.css` is generated before standalone demo dev and build commands.

## [0.26.2] - 2026-09-05

### 日本語

#### 修正

- Workspaceの空コンテンツが空の領域枠を生成しないように修正しました。
- Collectionツールバーのグループに明示的な`role="group"`を付与しました。

### English

#### Fixed

- Prevented empty Workspace content from generating empty region frames.
- Added an explicit `role="group"` to grouped Collection toolbar regions.

## [0.26.1] - 2026-09-05

### 日本語

#### 修正

- リリース検証時のBiome整形チェックに合格するよう、VS Code設定のフォーマットを修正しました。

### English

#### Fixed

- Fixed the VS Code settings formatting so the release validation workflow passes its Biome check.

## [0.26.0] - 2026-09-05

### 日本語

#### 追加・改善

- `KeepWorkspace`に領域別の`surface`（`plain` / `compact` / `panel`）と有限の`sectionGap`を追加しました。空のslotは枠を生成しません。
- `KeepCollection`に`toolbarLayout="grouped"`、`toolbarVariant="panel"`、`toolbarStart` / `toolbarEnd` slotを追加し、検索・ソート・フィルターをローカライズされたARIAグループへ整理しました。
- `KeepItemCard`に`cardVariant`を追加し、カードとsurfaceを個別に調整できるテーマトークンとWorkspace用CSS exportを公開しました。

### English

#### Added and changed

- Added per-region `surface` (`plain` / `compact` / `panel`) and finite `sectionGap` options to `KeepWorkspace`; empty slots do not create frames.
- Added `toolbarLayout="grouped"`, `toolbarVariant="panel"`, and `toolbarStart` / `toolbarEnd` slots to `KeepCollection`, with localized ARIA groups for query and filter controls.
- Added `cardVariant` to `KeepItemCard`, independent card/surface theme tokens, and a public Workspace stylesheet export.

## [0.25.0] - 2026-09-05

### 日本語

#### 追加・改善

- `KeepCollection reorderable`にドラッグ、Space把持、矢印キー並び替え、ドロップ位置表示、Undoを統合しました。
- `KeepItemCard showEditButton`と標準QuickEditorダイアログ、`editSlot`を追加しました。
- `archiveScope`（`active` / `archived` / `all`）とURL同期、16言語のラベルを追加しました。
- `useKeepCollections({ targetType, orderBy })`を追加し、QuickEditorとコレクション選択UIへ接続しました。
- `KeepTourBar`に`getItemHref`、`getBackHref`、`onNavigate`を追加しました。

### English

#### Added and changed

- Integrated drag, Space-to-grab, arrow-key reordering, drop indicators, and undo into `KeepCollection reorderable`.
- Added the standard QuickEditor dialog through `KeepItemCard showEditButton`, with `editSlot` customization.
- Added `archiveScope` (`active` / `archived` / `all`), URL synchronization, and labels across all 16 locales.
- Added `useKeepCollections({ targetType, orderBy })` and connected it to QuickEditor and collection selectors.
- Added `getItemHref`, `getBackHref`, and `onNavigate` to `KeepTourBar` for host routing integration.

## [0.23.2] - 2026-09-05

### 日本語

#### 追加・改善

- `KeepCollection features`で標準カードのピン留め、アーカイブ、タグ表示を個別に切り替えられるようにしました。
- `itemCardProps`の`showPinButton`、`showArchiveButton`、`showTags`を指定した場合は、コレクション設定より優先するようにしました。
- UIパッケージのREADMEに、機能を絞った構成例を追加しました。

### English

#### Added and changed

- Added independent `KeepCollection features` toggles for standard card pinning, archiving, and tag display.
- Explicit `itemCardProps` values for `showPinButton`, `showArchiveButton`, and `showTags` take precedence over collection features.
- Added focused feature-configuration examples to the UI package documentation.

## [0.19.0] - 2026-09-04

### 日本語

#### 追加・改善

- `KeepActiveFiltersSummary`で検索語と選択タグをチップ表示し、個別解除と一括クリアを行えるようにしました。
- `KeepEmptyState`が保存アイテム未登録と絞り込み結果0件を区別し、結果0件ではフィルターをクリアして復帰できるようにしました。
- `KeepShortcutHint`、`KeepTourBar showShortcutHint`、`KeepNoteEditor showShortcutHint`でキーボード操作を視覚的に確認できるようにしました。
- `mergeProps` / `createSlot`を追加し、`asChild`のclassName、style、ARIA属性、イベントハンドラ合成を共通化しました。

### English

#### Added and changed

- Added `KeepActiveFiltersSummary` chips for search and selected tags, with individual removal and clear-all actions.
- `KeepEmptyState` now distinguishes an empty storage from zero filtered results and provides filter recovery for the latter.
- Added `KeepShortcutHint`, `KeepTourBar showShortcutHint`, and `KeepNoteEditor showShortcutHint` for visible keyboard-operation hints.
- Added shared `mergeProps` / `createSlot` utilities for composing `asChild` className, style, ARIA attributes, and event handlers.

## [0.17.0] - 2026-09-04

### 日本語

#### 追加・改善

- `KeepItem.order`と`reorderItems` / `moveItem`を追加し、既存ストレージで保存アイテムの巡回順を永続化できるようにしました。
- `getKeepNavigationState`と`useKeepNavigator`で、現在・前・次のアイテムと進行度を取得できるようにしました。
- `KeepTourBar` / `KeepNavigator`、`useKeepTourShortcuts`、`KeepReorderableList`を追加しました。
- Core、UI、demoのテストと公開パッケージ検証を更新しました。

### English

#### Added and changed

- Added `KeepItem.order`, `reorderItems`, and `moveItem` for persisted saved-item route ordering with existing storage adapters.
- Added `getKeepNavigationState` and `useKeepNavigator` for current, previous, next, and progress state.
- Added `KeepTourBar` / `KeepNavigator`, `useKeepTourShortcuts`, and `KeepReorderableList`.
- Updated Core, UI, and demo tests plus publishable-package verification.

## [0.16.0] - 2026-09-04

### 日本語

#### 追加・改善

- `KeepItemCardSkeleton`と`KeepList loadingCount`を追加し、初回ロード時のレイアウトシフトを抑制しました。`prefers-reduced-motion`にも対応します。
- `KeepUiProvider onFeedback`と`useKeepToastFeedback`を追加し、保存、削除、Undo復元、同期成功／失敗、stale pruneを外部通知へ接続できるようにしました。
- `KeepItemCard.Media / Content / Title / Tags / Actions`のCompound APIを追加し、既存のprops形式も維持しました。
- `layout="auto"`とコンテナクエリにより、サイドバーやモーダルなど配置領域の幅に応じて一覧列数を切り替えられるようにしました。
- demoとUIテストを更新し、`@keepkit/core`と`@keepkit/ui`を`0.16.0`へ更新しました。

### English

#### Added and changed

- Added `KeepItemCardSkeleton` and `KeepList loadingCount` to reduce initial layout shift, with `prefers-reduced-motion` support.
- Added `KeepUiProvider onFeedback` and `useKeepToastFeedback` for save, remove, undo restoration, sync success/failure, and stale-prune notifications.
- Added composable `KeepItemCard.Media / Content / Title / Tags / Actions` parts while preserving the existing props-based card API.
- Added `layout="auto"` and container queries so list columns respond to the placement container, including sidebars and modals.
- Updated the demo and UI tests, and bumped `@keepkit/core` and `@keepkit/ui` to `0.16.0`.

## [0.15.0] - 2026-09-03

### 日本語

#### 追加・改善

- opt-inの`@keepkit/ui/theme.css`へ、カード、検索・ソート、ページング、タグ、編集、一括操作、状態・同期UIの枠、面色、影、hover、focus、disabled表現を追加しました。
- 保存、検索、並び替え、ページ移動、削除、タグ、ノート、再試行、同期、バックアップ、Undoへ依存なしの装飾アイコンと`data-keep-action`を追加しました。
- `default`、`ocean`、`forest`、`sunset`、`lavender`のカラーテーマと、選択肢を列挙する`keepThemeNames`を追加しました。`theme`は`mode`、`density`、`radius`と組み合わせられます。
- デモを`KeepCollection`、`KeepItemCard`、`KeepNoteEditor`中心の構成へ変更し、テーマ切替、検索、ソート、タグフィルター、ページングを確認できるようにしました。
- CSS未導入、render props、`asChild`、ローカライズ、ARIA名、既存の`KeepButton.icons`を維持しました。
- `@keepkit/core`と`@keepkit/ui`を`0.15.0`へ更新しました。

### English

#### Added and changed

- Expanded the opt-in `@keepkit/ui/theme.css` with borders, surfaces, shadows, hover, focus, and disabled treatments across cards, query controls, pagination, tags, editors, bulk actions, status, and sync UI.
- Added dependency-free decorative icons and `data-keep-action` hooks for save, search, sort, pagination, removal, tags, notes, retry, sync, backup, and undo actions.
- Added `default`, `ocean`, `forest`, `sunset`, and `lavender` color themes plus the exported `keepThemeNames` list. Themes compose with `mode`, `density`, and `radius`.
- Rebuilt the demo around `KeepCollection`, `KeepItemCard`, and `KeepNoteEditor`, with live theme switching, search, sorting, tag filtering, and pagination.
- Preserved CSS-free usage, render props, `asChild`, localization, accessible names, and existing `KeepButton.icons` overrides.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.15.0`.

## [0.14.0] - 2026-09-02

### 日本語

#### 追加・改善

- `KeepLayout`、`KeepList`、`KeepCollection`のレイアウト指定を安定した`data-layout`属性へ統一し、テーマCSSからレスポンシブに適用できるようにしました。
- `KeepItemCard`と`KeepItemStatusBadge`の状態表示を強化し、期限切れ・削除済み・制限付きアイテムを明示できるようにしました。
- 外部詳細リンクに`target="_blank"`と`rel="noreferrer"`を既定設定し、利用できないアイテムのリンクを無効化しました。
- 同期競合復旧ダイアログにローカル／リモートの更新日時とメモの比較表示、busy・errorのアクセシビリティ属性を追加しました。
- テーマCSSのダークモード、reduced-motion、保存アニメーション、状態別スタイル、16言語の追加ラベルを整備しました。
- `@keepkit/core`と`@keepkit/ui`を`0.14.0`へ更新しました。

### English

#### Added and changed

- Standardized `data-layout` attributes across `KeepLayout`, `KeepList`, and `KeepCollection` so responsive layouts can be applied from theme CSS.
- Strengthened status presentation in `KeepItemCard` and `KeepItemStatusBadge` for expired, removed, and restricted items.
- Added safe defaults of `target="_blank"` and `rel="noreferrer"` for external detail links and disabled links for unavailable items.
- Added local/remote updated-at and note previews plus busy and error accessibility attributes to the sync recovery dialog.
- Improved theme CSS for dark mode, reduced motion, save feedback animation, state styling, and the additional labels across all 16 locales.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.14.0`.

## [0.13.0] - 2026-09-01

### 日本語

#### 追加・改善

- `KeepThemeProvider`、`default`／`compact`／`minimal`／`rounded`／`high-contrast`／`dark`プリセット、shadcn/ui互換の`--keep-*`トークン、Tailwind CSS v4の`@keepkit/ui/tailwind.css`を追加しました。
- Viewer向けカード／一覧レイアウト、レスポンシブトークン、状態別スタイル、reduced-motion、高コントラスト、Lucide等の`KeepButton`アイコン差し替えを追加しました。
- `@keepkit/ui/styles/base.css`、`button.css`、`collection.css`、`sync.css`の機能別importを追加しました。
- `@keepkit/core`と`@keepkit/ui`を`0.13.0`へ更新しました。

### English

#### Added and changed

- Added `KeepThemeProvider`, six theme presets, shadcn-compatible `--keep-*` tokens, and the Tailwind CSS v4 `@keepkit/ui/tailwind.css` entry point.
- Added Viewer card/list layouts, responsive tokens, state styling, reduced-motion and high-contrast support, and replaceable `KeepButton` icons for Lucide-style components.
- Added feature-level CSS imports: `@keepkit/ui/styles/base.css`, `button.css`, `collection.css`, and `sync.css`.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.13.0`.

## [0.12.0] - 2026-08-31

### 日本語

#### 追加・改善

- npm公開時にCore公開後のレジストリ反映を待機し、Core/UIのタグ・README・package.json・公開済みパッケージを自動検証するリリースゲートを追加しました。
- `@keepkit/ui`に16言語の完全な標準ラベル辞書とロケールaliasを追加しました。
- `createAuthenticatedSyncKit`を追加し、リクエストごとのトークン取得、401/403通知、user/tenant scope分離、永続オフラインキュー、scope変更時のキャッシュパージを提供します。
- `KeepItemStatusBadge`、`KeepStaleNotice`、`KeepPruneStaleButton`を追加し、期限切れ・削除済みアイテムの再取得と一括削除に対応しました。
- `KeepSyncStatusBanner`、`KeepSyncRecoveryDialog`、同期競合のローカル優先／サーバー優先／手動マージを追加しました。
- `@keepkit/ui/theme.css`とCSS変数による任意テーマ、ダークモード、モバイル向けタイポグラフィを追加しました。
- `@keepkit/core`と`@keepkit/ui`を`0.12.0`へ更新しました。

### English

#### Added and changed

- Added release gates that wait for npm registry propagation after the core publish and verify package versions, README versions, and isolated latest-package installation before completion.
- Added complete built-in label dictionaries for all 16 supported locales with locale aliases.
- Added `createAuthenticatedSyncKit` with per-request token loading, 401/403 callbacks, user/tenant scope isolation, durable offline queues, and cache purging on scope changes.
- Added `KeepItemStatusBadge`, `KeepStaleNotice`, and `KeepPruneStaleButton` for expired or removed items, retry actions, and bulk cleanup.
- Added `KeepSyncStatusBanner`, `KeepSyncRecoveryDialog`, and local/server/manual conflict resolution for sync recovery.
- Added optional `@keepkit/ui/theme.css` with CSS variables, dark mode, and mobile typography.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.12.0`.

## [0.11.0] - 2026-08-31

### 日本語

#### 追加・改善

- `encodeKeepListQuery` / `decodeKeepListQuery`と`KeepCollection urlSync`を追加し、検索・タグ・ソート・ページをURL、戻る／進む、共有URLと同期できるようにしました。`createNextPagesRouterAdapter`でNext.js Pages Routerにも接続できます。
- `KeepCollection` / `KeepList`に`list`、`grid`、`compact`のレスポンシブレイアウトプリセットを追加し、`KeepItemCard`にサムネイル、タグ、詳細リンク、保存解除の差し替えAPIを追加しました。
- `KeepBulkActions`に`page`、`query`、`all`の選択範囲を追加し、検索結果全体と全保存アイテムを一括操作できるようにしました。
- `removeItemWithUndo` / `removeItemsWithUndo`、`undoLastRemoval`、`KeepUndo`を追加しました。期限内の復元、同期エラー時の自動復元に対応します。
- `ja`、`en`、`ko`、`zh-CN`、`zh-TW`の標準ラベル辞書を追加し、既存の`labels`で個別ラベルを上書きできるようにしました。
- `ScopedStorageAdapter`、`ScopedSyncQueueAdapter`、`createKeepKitPreset`を追加し、ユーザー／テナント単位の保存・キュー・バックアップ導入を簡略化しました。
- `autoRevalidation`で一覧表示後、一定間隔、オンライン復帰時の再検証を自動化できるようにしました。
- `@keepkit/core`と`@keepkit/ui`を`0.11.0`へ更新しました。

### English

#### Added and changed

- Added `encodeKeepListQuery` / `decodeKeepListQuery` and `KeepCollection urlSync` for URL-shared search, tag, sort, and page state, including browser back/forward. `createNextPagesRouterAdapter` connects to the Next.js Pages Router without a Next dependency.
- Added responsive `list`, `grid`, and `compact` layout presets to `KeepCollection` / `KeepList`, plus thumbnail, tag, detail-link, and remove customization to `KeepItemCard`.
- Added `page`, `query`, and `all` selection scopes to `KeepBulkActions` for bulk actions across the current page, the full search result, or every saved item.
- Added `removeItemWithUndo` / `removeItemsWithUndo`, `undoLastRemoval`, and `KeepUndo`, including timed restoration and automatic restoration after a sync failure.
- Added built-in `ja`, `en`, `ko`, `zh-CN`, and `zh-TW` label dictionaries; individual labels still override the dictionary.
- Added `ScopedStorageAdapter`, `ScopedSyncQueueAdapter`, and `createKeepKitPreset` to simplify user/tenant-isolated storage, queues, and backups.
- Added `autoRevalidation` for validation after hydration, on an interval, and when the browser reconnects.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.11.0`.

## [0.10.0] - 2026-08-31

### 日本語

#### 追加・改善

- `KeepItemCard`に詳細ページ用の`href`、`onOpen`、差し替え可能な`linkComponent`、新しいタブ指定を追加しました。利用できない保存対象のリンクは無効化されます。
- `KeepItem`に`status`と`statusReason`を追加し、`KeepProvider`の`validateItem` / `resolveItem`で期限切れ・削除済み・非公開状態を再検証できるようにしました。
- `SyncStorageAdapter`にユーザー／テナント単位のキュー分離、再試行、バックオフ、`retrySync()`を追加しました。
- `@keepkit/ui`にJSONのエクスポート／インポート、merge / replace選択、結果件数、容量エラー表示を行う`KeepBackup`を追加しました。
- `@keepkit/core`と`@keepkit/ui`を`0.10.0`へ更新しました。

### English

#### Added and changed

- Added `href`, `onOpen`, replaceable `linkComponent`, and new-tab options to `KeepItemCard`; unavailable saved items now disable detail links.
- Added `status` and `statusReason` to `KeepItem`, with `KeepProvider` `validateItem` / `resolveItem` hooks for expired, removed, and private content.
- Added user/tenant queue isolation, retries, backoff, and `retrySync()` to `SyncStorageAdapter`.
- Added `KeepBackup` to `@keepkit/ui` for JSON export/import, merge/replace selection, result counts, and quota-error messaging.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.10.0`.

## [0.9.0] - 2026-08-31

### 日本語

#### 追加・改善

- `@keepkit/ui`の各UIプリミティブに`data-state`、処理中の`data-loading="true"`、無効状態の`data-disabled="true"`を追加し、ホストアプリのCSS/Tailwindから状態を直接装飾できるようにしました。
- `@keepkit/core/react`に`KeepErrorBoundary`を追加し、`KeepProvider`、`KeepCollection`、`KeepList`で`fallback`、`onBoundaryError`、`boundaryResetKey`を利用できるようにしました。
- demoとNext.js Examplesで`exactOptionalPropertyTypes`を有効化し、strictなconsumer設定での型互換性を検証しました。
- READMEにMinimal Starter Recipeとdata属性・エラー境界の利用方法を追加しました。
- `@keepkit/core`と`@keepkit/ui`を`0.9.0`へ更新しました。

### English

#### Added and changed

- Added `data-state`, `data-loading="true"` while work is pending, and `data-disabled="true"` to UI primitives so host CSS and Tailwind data variants can style state directly.
- Added `KeepErrorBoundary` to `@keepkit/core/react`; `KeepProvider`, `KeepCollection`, and `KeepList` now accept `fallback`, `onBoundaryError`, and `boundaryResetKey`.
- Enabled `exactOptionalPropertyTypes` in the demo and Next.js examples to verify compatibility with strict consumer configurations.
- Added a Minimal Starter Recipe and documented data attributes and render-error boundaries in the READMEs.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.9.0`.

## [0.8.0] - 2026-08-31

### 日本語

#### 追加・改善

- `KeepTagEditor`がIME変換中のEnterをタグ追加として処理しないようにしました。
- `KeepBulkActions`に表示中アイテム向けの`isAllSelected` / `toggleSelectAll`状態とヘルパーを追加しました。ページやquery外の選択は全解除時も維持されます。
- GitHub Actionsで`@keepkit/core`のnpm反映を確認してから`@keepkit/ui`を公開し、公開済みバージョンを隔離環境から検証するようにしました。
- Next.js Pages Router / App Router Examplesをpnpm workspaceへ追加し、Turbo経由のbuild / typecheckをCIで実行するようにしました。
- `@keepkit/core`と`@keepkit/ui`を`0.8.0`へ更新しました。

### English

#### Added and changed

- Guarded `KeepTagEditor` so Enter during IME composition is not treated as a tag submission.
- Added `isAllSelected` / `toggleSelectAll` state and helpers to `KeepBulkActions` for visible items, preserving selections outside the current page or query when deselecting.
- Updated GitHub Actions to wait for `@keepkit/core` to propagate on npm before publishing `@keepkit/ui`, then verify the exact release versions in an isolated environment.
- Added both Next.js examples to the pnpm workspace and run their Turbo build/typecheck tasks in CI.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.8.0`.

## [0.7.0] - 2026-08-31

### 日本語

#### 追加・改善

- `@keepkit/ui`の実装を`KeepButton`、`KeepList`、`KeepCollection`、編集・一括操作・状態表示などのコンポーネント単位へ分割し、公開importを維持しました。
- `KeepNoteEditor`に既定300msのデバウンス保存、`debounceMs={0}`、Ctrl/Cmd+Enterによる保存を追加しました。
- `KeepAnnouncer`を追加し、既存の`KeepAnnouncements`と同じ通知機構を単一コンポーネント名でも利用できるようにしました。
- `@keepkit/ui`自身にTesting Library、jsdom、Vitestによるキーボード・ARIA属性・デバウンス保存テストを追加しました。
- 公開後の隔離ディレクトリで`@keepkit/core@latest`と`@keepkit/ui@latest`をimport検証するリリースステップを追加しました。
- `@keepkit/core`と`@keepkit/ui`を`0.7.0`へ更新しました。

### English

#### Added and changed

- Split `@keepkit/ui` into component-level modules for buttons, lists, collections, editing, bulk actions, and status UI while preserving public imports.
- Added 300ms debounced note saving to `KeepNoteEditor`, configurable with `debounceMs={0}`, plus Ctrl/Cmd+Enter confirmation.
- Added `KeepAnnouncer` as a singular alias for the existing `KeepAnnouncements` live-region mechanism.
- Added package-local Testing Library, jsdom, and Vitest coverage for keyboard interaction, ARIA attributes, and debounced note persistence.
- Added a post-publish isolated-directory import verification for `@keepkit/core@latest` and `@keepkit/ui@latest`.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.7.0`.

## [0.6.0] - 2026-08-31

### 日本語

#### 追加・改善

- `@keepkit/ui`の実装をUIコンテキスト、クエリ操作、選択操作などの機能別モジュールへ分割し、既存の公開importは維持しました。
- `KeepSearchInput`に既定300msのデバウンスと`debounceMs`を追加しました。
- `KeepSortSelect`の保存日時／更新日時ラベルを明確化し、`KeepPagination`に番号ボタンと`aria-current="page"`を追加しました。
- `KeepItemCheckbox`を公開し、`KeepBulkActions`にrender propsのヘッドレス状態APIを追加しました。
- `KeepTagEditor`で入力欄が空のときBackspaceで最後のタグを削除できるようにしました。
- `KeepKitProvider`が`KeepAnnouncements`を内包し、保存・削除・ノート更新の通知をアプリ全体で利用できるようにしました。
- Next.js App RouterのServer Componentとclient boundaryの公式サンプルを`examples/next-app-router`に追加しました。
- `@keepkit/core`と`@keepkit/ui`を`0.6.0`へ更新しました。

### English

#### Added and changed

- Split `@keepkit/ui` into feature-oriented modules for UI context, query controls, and selection while preserving the existing public imports.
- Added a 300ms default debounce to `KeepSearchInput`, configurable through `debounceMs`.
- Clarified saved/updated date labels in `KeepSortSelect` and added numbered buttons with `aria-current="page"` to `KeepPagination`.
- Published `KeepItemCheckbox` and added a render-prop headless state API to `KeepBulkActions`.
- `KeepTagEditor` now removes the last tag with Backspace when its input is empty.
- `KeepKitProvider` now includes `KeepAnnouncements` so save, remove, and note-update feedback is available app-wide.
- Added an official Next.js App Router example in `examples/next-app-router` showing the Server Component and client-boundary split.
- Updated `@keepkit/core` and `@keepkit/ui` to `0.6.0`.

## [0.5.0] - 2026-08-31

### 日本語

#### 破壊的変更

- `KeepItemInput`を`id`付きの最小入力に統一し、`savedAt` / `updatedAt`はKeepKitが生成するようにしました。
- `useKeepItem(id, payload)`を`useKeepItem(item)`へ変更しました。
- `useKeepShortcut({ id, itemPayload })`を`useKeepShortcut({ item })`へ変更しました。
- `KeepListOptions`を`KeepListQuery`へ変更し、`search`、`sort`、`pagination`に一覧条件を統一しました。
- UIコンポーネントの`options` / `listOptions`を`query`へ変更しました。
- `createKeepKit`の戻り値を`Provider`、`Button`、`Collection`、`useContext`、`useItem`、`useList`、`useShortcut`へ整理しました。

#### 追加・改善

- `KeepKitProvider`を追加し、coreの状態管理とUIラベル設定を一つのProviderに統合しました。
- `KeepCollection`を追加し、検索、ソート、ページング、状態表示、ARIA通知を標準化しました。
- `@keepkit/ui`から主要なstorage adapterを利用できるようにし、通常のReactアプリでは依存パッケージを一つに集約しました。
- `useKeepList`と`queryKeepItems`がページ情報、次ページ有無、前ページ有無を返すようにしました。

### English

#### Breaking changes

- Simplified `KeepItemInput` to an ID-based minimal input; KeepKit now owns persistence timestamps.
- Replaced `useKeepItem(id, payload)` with `useKeepItem(item)`.
- Replaced `useKeepShortcut({ id, itemPayload })` with `useKeepShortcut({ item })`.
- Replaced `KeepListOptions` with `KeepListQuery`, consolidating conditions under `search`, `sort`, and `pagination`.
- Renamed UI `options` / `listOptions` props to `query`.
- `createKeepKit` now returns `Provider`, `Button`, `Collection`, `useContext`, `useItem`, `useList`, and `useShortcut`.

#### Added and changed

- Added `KeepKitProvider` to combine core state and UI labels.
- Added `KeepCollection` with built-in search, sorting, pagination, status states, and live announcements.
- Re-exported the primary storage adapters from `@keepkit/ui` for a shorter standard React setup.
- Added page metadata and navigation flags to `useKeepList` and `queryKeepItems`.

## [0.4.0] - 2026-08-31

### 日本語

#### 破壊的変更

- `@keepkit/ui` のpeer dependencyを `@keepkit/core >=0.4.0` に更新しました。
- `KeepItemCard.getImageUrl` を廃止し、`getImageProps`、`imageComponent`、`renderImage` による画像差し替えAPIへ移行しました。

#### 追加・改善

- `KeepSearchInput`、`KeepSortSelect`、`KeepPagination` を追加しました。
- `KeepTagEditor`、`KeepBulkActions` と複数選択・一括削除・一括タグ更新を追加しました。
- `KeepUiProvider`、`labels`、`locale`、`labelResolver` によるUI全体のラベル管理を追加しました。
- `KeepAnnouncements` とcoreの `lastChange` により、保存・削除・ノート保存の成功を `aria-live` で通知できるようにしました。
- Next.js 15 Pages Router、SSR/hydration、Jest、Testing Library、Next Imageの公式サンプルを拡充しました。
- UI動作テストとヘッドレスUIのカスタマイズ仕様ドキュメントを拡充しました。

### English

#### Breaking changes

- Updated the `@keepkit/ui` peer dependency to `@keepkit/core >=0.4.0`.
- Replaced `KeepItemCard.getImageUrl` with the structured `getImageProps`, `imageComponent`, and `renderImage` image API.

#### Added and changed

- Added `KeepSearchInput`, `KeepSortSelect`, and `KeepPagination`.
- Added `KeepTagEditor`, `KeepBulkActions`, multi-item selection, bulk deletion, and bulk tag updates.
- Added app-wide labels through `KeepUiProvider`, `labels`, `locale`, and `labelResolver`.
- Added `KeepAnnouncements` and core `lastChange` support for `aria-live` success messages after saves, removals, and note saves.
- Expanded the official Next.js 15 Pages Router example with SSR/hydration, Jest, Testing Library, and Next Image guidance.
- Expanded UI behavior tests and headless customization documentation.

## [0.3.0] - 2026-08-31

### 日本語

- `@keepkit/ui` パッケージを追加し、`KeepList`、`KeepItemCard`、`KeepTagFilter`、`KeepNoteEditor`、`KeepEmptyState`、`KeepStatus` を提供します。CSSフレームワークに依存せず、render props、`asChild`、`className`、多言語ラベルAPIに対応します。
- `KeepButton` に `savedAriaLabel`、`unsavedAriaLabel`、状態を受け取る `getAriaLabel` を追加しました。
- `revalidateKeepItems` / `reconcileKeepItems` / `isKeepItemMetadataStale` と、React向けの `refreshItemMetadata` / `revalidateItems` を追加しました。
- Next.js Pages RouterのSSR/hydration、Jest・jsdom、認証付きAPI、オフライン復帰同期の公式サンプルを `examples/next-pages-router` に追加しました。
- 公開APIの移行手順を [MIGRATION.md](./MIGRATION.md) に整理しました。

### English

- Added the independently publishable `@keepkit/ui` package with `KeepList`, `KeepItemCard`, `KeepTagFilter`, `KeepNoteEditor`, `KeepEmptyState`, and `KeepStatus`. It has no CSS framework dependency and supports render props, `asChild`, `className`, and localized labels.
- Added `savedAriaLabel`, `unsavedAriaLabel`, and state-aware `getAriaLabel` to `KeepButton`.
- Added `revalidateKeepItems` / `reconcileKeepItems` / `isKeepItemMetadataStale` and React APIs for `refreshItemMetadata` / `revalidateItems`.
- Added an official Next.js Pages Router example covering SSR/hydration, Jest/jsdom, authenticated APIs, and offline-resume synchronization in `examples/next-pages-router`.
- Added the public API upgrade checklist in [MIGRATION.md](./MIGRATION.md).

## [0.2.0] - 2026-08-31

### 日本語

#### 破壊的変更

- `@keepkit/core` のルートexportを廃止しました。フレームワーク中立のAPIは `@keepkit/core/core`、React APIは `@keepkit/core/react`、ストレージは `@keepkit/core/storage`、スキーマ処理は `@keepkit/core/schema` からimportしてください。
- `queryKeepItems` と `getTagCounts` をReact hookから分離し、フレームワーク中立の `@keepkit/core/core` に移動しました。

### English

#### Breaking changes

- Removed the `@keepkit/core` root export. Import framework-neutral APIs from `@keepkit/core/core`, React APIs from `@keepkit/core/react`, storage adapters from `@keepkit/core/storage`, and schema helpers from `@keepkit/core/schema`.
- Moved `queryKeepItems` and `getTagCounts` out of the React hook module and into the framework-neutral `@keepkit/core/core` entry point.

## [0.1.0] - 2026-08-31

### 日本語

KeepKit の初回公開リリースです。

#### 追加・変更

- お気に入り向けの命名を保存・コレクション向けの命名へ整理し、`KeepProvider`、`KeepButton`、`useKeepItem`、`useKeepList` を追加しました。
- `KeepItem<TMeta>` で、アイテムID、保存・更新時刻、任意の `targetType` と `note`、型付け可能な `meta` を扱えるようにしました。
- `StorageAdapter<TMeta>` を非同期APIとして整理し、`getAll`、`set`、`remove`、`clear` を共通インターフェースにしました。
- ブラウザの `localStorage` を使う `LocalStorageAdapter` を追加し、SSR環境やストレージにアクセスできない環境でもimportできるようにしました。
- `mergeKeepItems` とアダプターの `merge` により、ローカルアイテムとリモートアイテムを更新時刻で統合できるようにしました。
- 保存・削除・エラーのイベントハンドラーと、複数タブでのストレージ変更の再読み込みに対応しました。
- `StorageAdapter.subscribe` によるマルチタブ同期、失敗時のロールバックを伴う楽観的更新、`createKeepKit<TMeta>()` による型付きAPIセットを追加しました。
- `KeepItem.tags` と `useKeepList` のタグ絞り込み・ソート、`KeepButton` の render props / `asChild`、ノート更新イベントを追加しました。
- Providerの保存・削除・再読み込みを直列化し、`isHydrated` / `isMutating`、タグ更新・一括操作を追加しました。
- `KeepStorageQuotaError` などのストレージエラー型、`createStorageAdapter`、失敗件数を返せるversion付きJSONバックアップAPIを追加しました。
- `useSyncExternalStore` ベースの内部ストア、検索・ページネーション用クエリ、タグ一括付与/除去を追加しました。
- `IndexedDBAdapter` と `@keepkit/core/storage` サブパス、プラグインの保存前後フック、`schemaVersion` / `migrateMeta` を追加しました。
- `@keepkit/core/core`、`@keepkit/core/react`、`@keepkit/core/schema` のサブパスを追加し、React非依存コードとReact bindingを分離して利用できるようにしました。`KeepProvider initialItems` による初期スナップショット注入にも対応しました。

#### 破壊的変更

- 旧 `FavoriteButton`、`FavoriteProvider`、`useFavorites`、`FavoriteStorage` などのAPIは新しい `Keep*` APIに置き換わりました。既存の利用箇所は移行が必要です。

### English

This is the first public release of KeepKit.

#### Added and changed

- Reworked the favorites-oriented naming around saved collections and added `KeepProvider`, `KeepButton`, `useKeepItem`, and `useKeepList`.
- Added `KeepItem<TMeta>` with an item ID, save and update timestamps, optional `targetType` and `note`, and typed `meta` data.
- Defined `StorageAdapter<TMeta>` as an async persistence API with `getAll`, `set`, `remove`, and `clear`.
- Added `LocalStorageAdapter` for browser `localStorage`, with safe imports for SSR and environments where storage is unavailable.
- Added `mergeKeepItems` and adapter-level `merge` support for reconciling local and remote items by update time.
- Added save, remove, and error event handlers, plus refreshes triggered by storage changes in other tabs.
- Added adapter-level multi-tab subscriptions, optimistic updates with rollback on failure, and `createKeepKit<TMeta>()` for app-wide typed components and hooks.
- Added item tags with list filtering/sorting, render props / `asChild` support for `KeepButton`, and note-update events.
- Serialized provider mutations and refreshes, exposed `isHydrated` / `isMutating`, and added bulk tag/removal actions.
- Added typed storage errors, `createStorageAdapter`, and versioned JSON backup utilities with failure counts.
- Added a `useSyncExternalStore`-based internal store, query-style search/pagination, and bulk tag add/remove operations.
- Added `IndexedDBAdapter` through the `@keepkit/core/storage` subpath, plugin before/after hooks, and `schemaVersion` / `migrateMeta` support.
- Added `@keepkit/core/core`, `@keepkit/core/react`, and `@keepkit/core/schema` subpaths so framework-neutral code can avoid the React binding, plus `KeepProvider initialItems` for injected initial snapshots.

#### Breaking changes

- The former `FavoriteButton`, `FavoriteProvider`, `useFavorites`, and `FavoriteStorage` APIs have been replaced by the new `Keep*` API. Existing consumers need to migrate.
