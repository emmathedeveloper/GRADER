# Grader Codebase Architecture

Grader is an Electron desktop application for **student result computation and printing** tailored to Nigerian K–12 schools (Nursery 1–3, Primary 1–6, JSS 1–3, and SS 1–3). It organizes school data hierarchically by **Academic Session → Term → Class → Student → Subject** and tracks Continuous Assessment (`firstCAScore`, `secondCAScore`) and `examScore` per subject.

> **Project status:** Early scaffolding / active development. Session, term, and class browsing work against an in-memory backend; student management, score entry, result computation, persistence, and printing are not yet implemented.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Desktop shell | Electron 30, `electron-builder`, `electron-updater`, `electron-log` |
| Build & bundler | Vite 5, `vite-plugin-electron` (`simple`), `vite-plugin-electron-renderer` |
| Package manager | Bun (`bun.lock`) |
| Language | TypeScript 5 (`strict: true`) |
| UI framework | React 18 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, `@fontsource-variable/space-grotesk` |
| Component library | shadcn/ui **Base UI port** (`style: "base-lyra"`, `@base-ui/react`), `class-variance-authority`, `lucide-react`, `cn` |
| Routing | TanStack Router (file-based, hash history, auto-generated `src/routeTree.gen.ts`) |
| State management | Zustand 5 (one store per feature) |
| Forms & validation | TanStack Form (`@tanstack/react-form`) + Zod 4 |

---

## Directory Layout

```text
Grader/
├── electron/                          # Electron main & preload processes
│   ├── main.ts                        # App bootstrap, registers IPC, opens splash window
│   ├── preload.ts                     # Exposes window.ipcRenderer via contextBridge
│   ├── electron-env.d.ts              # ProcessEnv & Window.ipcRenderer type declarations
│   └── features/
│       ├── api/                       # Domain backend (currently in-memory arrays)
│       │   ├── index.ts               # GraderAPI class & IPC handlers
│       │   ├── terms.ts               # Static list of 3 terms (1st, 2nd, 3rd Term)
│       │   ├── classes.ts             # Static list of 15 classes (nursery1..ss3)
│       │   └── subjects.ts            # Nigerian curriculum subjects & eligible classes
│       ├── updater/
│       │   └── index.ts               # GraderUpdater wrapping electron-updater
│       └── window-manager/
│           ├── index.ts               # App window configs (splash, updater, main)
│           └── manager.ts             # WindowManager class & goto-window IPC
├── shared/                            # Code shared between main and renderer
│   ├── types.ts                       # Core domain & window config TypeScript types
│   └── constants.ts                   # sessionsList (10 academic sessions from 2024/2025)
├── src/                               # React renderer process
│   ├── main.tsx                       # RouterProvider (hash history) entry point
│   ├── index.css                      # Tailwind v4 theme tokens, typography, scrollbar hiding
│   ├── routeTree.gen.ts               # Auto-generated TanStack Router tree (do not edit)
│   ├── lib/
│   │   └── utils.ts                   # Re-exports cn; provides bytesToMB
│   ├── routes/
│   │   ├── __root.tsx                 # Root layout (<Outlet />)
│   │   └── index.tsx                  # "/" route validating ?view=splash|updater|main
│   ├── screens/                       # Top-level window views
│   │   ├── splash.tsx                 # Splash screen shown on startup
│   │   ├── updater.tsx                # Auto-update UI & download progress
│   │   └── main.tsx                   # Main workspace (empty state or crumbs + slider)
│   ├── components/
│   │   ├── ui/                        # shadcn/ui Base UI components
│   │   └── shared/
│   │       └── form-field-info.tsx    # TanStack Form validation error display helper
│   └── features/                      # Feature-sliced UI + Zustand stores
│       ├── navigation/                # Multi-column sliding navigation & breadcrumbs
│       │   ├── store.tsx              # useNavigationStore & navigationSections registry
│       │   └── components/
│       │       ├── navigation-crumbs.tsx
│       │       ├── navigation-slider.tsx
│       │       └── navigation-slide-wrapper.tsx
│       ├── session/                   # Academic session list, cards, creation dialog
│       │   ├── store.ts
│       │   └── components/
│       ├── term/                      # Term list & cards for selected session
│       │   ├── store.ts
│       │   └── components/
│       ├── classes/                   # Class list & cards for selected term
│       │   ├── store.ts
│       │   └── components/
│       └── students/                  # Student store & create-student dialog (WIP)
│           ├── store.ts
│           └── components/
├── .github/workflows/release.yml      # Windows CI build & draft GitHub release
├── components.json                    # shadcn/ui CLI configuration (base-lyra)
├── dev-app-update.yml                 # electron-updater dev config
├── electron-builder.json              # Packaging & GitHub publish configuration
├── index.html                         # HTML shell (<body class="dark">)
├── tsconfig.json                      # TS config & path aliases (@src, @shared, @screens)
└── vite.config.ts                     # Vite + Tailwind + TanStack Router + Electron config
```

---

## Path Aliases

Configured identically in `tsconfig.json` and `vite.config.ts` (for renderer, main, and preload builds):

- `@src/*` → `./src/*`
- `@shared/*` → `./shared/*`
- `@screens/*` → `./src/screens/*`

---

## Runtime Architecture

### 1. Multi-Process Electron Model

```text
┌─────────────────────────┐      contextBridge       ┌───────────────────────────────┐
│   Electron Main Process │ ◄─── window.ipcRenderer ─► │    React Renderer Process     │
│  - WindowManager        │       (preload.ts)        │  - TanStack Router (?view=…)  │
│  - GraderUpdater        │                           │  - Zustand feature stores     │
│  - GraderAPI (in-mem)   │                           │  - shadcn/ui (Base UI)        │
└─────────────────────────┘                           └───────────────────────────────┘
```

- `electron/main.ts` registers IPC handlers from `appUpdater`, `windowManager`, and `graderAPI` when the app is ready, then opens the `splash` window.
- `electron/preload.ts` exposes a thin `window.ipcRenderer` wrapper (`on`, `off`, `send`, `invoke`, `removeAllListeners`). All renderer-to-main calls go through this global.
- Dev tools and reload shortcuts (`Ctrl+Shift+I` / `Ctrl+Shift+R`) are enabled only when `!app.isPackaged`.

### 2. Window Lifecycle & Routing

Every Electron window loads the **same renderer bundle** (`VITE_DEV_SERVER_URL` in dev, `dist/index.html` in production) with a `view` query parameter. `src/routes/index.tsx` validates `?view` with Zod and renders the matching screen:

1. **`splash`** (`750×400`, frameless): Displayed for 5 seconds on `did-finish-load`, then closed automatically as `updater` opens.
2. **`updater`** (`400×700`, frameless): Triggers `check-for-update` on mount.
   - If no update is available, waits 2 seconds and sends `goto-window` (`{ name: 'main', closeSender: true }`).
   - If an update is available, shows version/release notes with Download / "I'll do it later" actions.
   - On download completion, `electron-updater` calls `quitAndInstall()`.
3. **`main`** (min `1200×800` on non-Linux, maximized on `ready-to-show`): Loads sessions on mount. Shows an empty-state CTA (`CreateSessionDialog`) when no sessions exist, otherwise renders `NavigationCrumbs` (when `crumbData` is non-empty) and `NavigationSlider`.

The application menu is disabled (`Menu.setApplicationMenu(null)`).

### 3. Main Workspace Navigation Pattern

Instead of separate routes for drill-down screens, `src/features/navigation/` implements a **horizontal sliding master-detail layout**:

- `navigationSections` registers four ordered panels: `sessions` → `terms` → `classes` → `students`.
- `useNavigationStore` tracks `currentView`, `viewData`, and `crumbData`.
- `NavigationSlider` translates horizontally by `-(currentViewIndex * 300)px`.
- `NavigationSlideWrapper` sizes panels with index `<= currentViewIndex` to `--navigation-small-section-width` (`300px`) and panels after it to `--navigation-large-section-width` (`calc(100vw - 300px)`).
- Selecting a **Session** sets `selectedSession` and updates breadcrumbs (`TermsList` reacts and fetches terms).
- Selecting a **Term** sets `selectedTerm` and calls `goTo('terms')` (`ClassList` reacts and fetches classes).
- Selecting a **Class** sets `selectedClass` and calls `goTo('classes')` (currently reveals a placeholder `Students` panel).

---

## Domain Model (`shared/types.ts` & `electron/features/api/`)

### Entity Hierarchy

```text
Session (e.g. "2024/2025")
 └── Term × 3 ("1st Term", "2nd Term", "3rd Term")
      └── SchoolClass × 15 (nursery1–3, primary1–6, jss1–3, ss1–3)
           └── Student
                └── StudentSubject[] (filtered from curriculum by eligibleClasses)
                     ├── isOffering: boolean
                     ├── isTrade: boolean
                     ├── firstCAScore: number
                     ├── secondCAScore: number
                     └── examScore: number
```

- `shared/constants.ts` defines `sessionsList` with 10 consecutive academic years starting at `2024/2025`.
- `electron/features/api/index.ts` auto-provisions all 3 terms and all 15 classes (each with its own generated UUID `id` plus `classId` slug from `classList`) whenever `createSession(name)` runs.
- `electron/features/api/subjects.ts` defines the Nigerian curriculum subject catalog:
  - Shared across multiple levels (e.g., English Language, Mathematics, Social Studies, Computer Science, CRS, Nigerian History, Digital Technologies).
  - Level-specific sets for **Nursery**, **Primary**, **JSS**, and **SSS**.
  - **Trade subjects** (`isTrade: true`) for JSS (`Trade Subjects`) and SSS (6 vocational/trade options where students choose one).

---

## IPC Contract

| Channel | Pattern | Direction | Request Payload | Response / Effect | Source |
| --- | --- | --- | --- | --- | --- |
| `sessions:create` | `invoke`/`handle` | Renderer → Main | `{ name: string }` | Creates `Session` + 3 `Term`s + 45 `SchoolClass`es; returns `Session` | `electron/features/api/index.ts` |
| `sessions:get` | `invoke`/`handle` | Renderer → Main | none | Returns `Session[]` | `electron/features/api/index.ts` |
| `terms:get` | `invoke`/`handle` | Renderer → Main | `{ sessionId: string }` | Returns `Term[]` for session | `electron/features/api/index.ts` |
| `classes:get` | `invoke`/`handle` | Renderer → Main | `{ termId: string }` | Returns `SchoolClass[]` for term | `electron/features/api/index.ts` |
| `students:create` | `invoke`/`handle` | Renderer → Main | `Student` (intended `Omit<Student, 'subjects'>`) | Appends student with filtered subjects (currently returns `undefined`) | `electron/features/api/index.ts` |
| `goto-window` | `send`/`on` | Renderer → Main | `{ name: SupportedAppWindows, closeSender?: boolean }` | Opens target window and optionally closes sender | `electron/features/window-manager/manager.ts` |
| `check-for-update` | `send`/`on` | Renderer → Main | none | Runs `autoUpdater.checkForUpdates()` | `electron/features/updater/index.ts` |
| `download-update` | `send`/`on` | Renderer → Main | none | Runs `autoUpdater.downloadUpdate()` | `electron/features/updater/index.ts` |
| `checking` | `send`/`on` | Main → Updater | none | Emitted when update check starts | `electron/features/updater/index.ts` |
| `available` | `send`/`on` | Main → Updater | `UpdateInfo` | Emitted when update is found | `electron/features/updater/index.ts` |
| `not-available` | `send`/`on` | Main → Updater | none | Emitted when up to date | `electron/features/updater/index.ts` |
| `error` | `send`/`on` | Main → Updater | `string` (`err.message`) | Emitted on updater error | `electron/features/updater/index.ts` |
| `download-progress` | `send`/`on` | Main → Updater | `ProgressInfo` | Download progress updates | `electron/features/updater/index.ts` |
| `update-downloaded` | `send`/`on` | Main → Updater | `ProgressInfo` | Followed by `autoUpdater.quitAndInstall()` | `electron/features/updater/index.ts` |

---

## Renderer Stores (Zustand)

| Store | State | Actions |
| --- | --- | --- |
| `useNavigationStore` (`src/features/navigation/store.tsx`) | `currentView`, `viewData`, `crumbData` | `goTo`, `navigateCrumbsExternal` |
| `useSessionStore` (`src/features/session/store.ts`) | `status`, `sessions`, `selectedSession` | `loadSessions`, `createSession`, `setSelectedSession` (`deleteSession` is an empty stub) |
| `useTermsStore` (`src/features/term/store.ts`) | `selectedTerm` | `getTermsForSession`, `setSelectedTerm` |
| `useClassesStore` (`src/features/classes/store.ts`) | `selectedClass` | `getClassesForTerm`, `setSelectedClass` |
| `useStudentsStore` (`src/features/students/store.ts`) | `selectedStudent` | `setSelectedStudent`, `createStudent` |

---

## UI & Styling Conventions

- Dark mode is enabled globally via `<body class="dark">` in `index.html`.
- Font family is **Space Grotesk Variable** (`--font-sans` and `--font-heading`).
- Global CSS hides WebKit scrollbars (`::-webkit-scrollbar { display: none }`).
- Components in `src/components/ui/` are generated with shadcn/ui's **Base UI** style (`base-lyra`), so composition uses Base UI's `render` prop rather than Radix's `asChild`.
- Class names are merged with `cn` from the `cn` npm package (also re-exported by `@src/lib/utils`).

---

## Build, Packaging & Release

- `bun run dev` — Starts Vite dev server with Electron hot reload.
- `bun run typecheck` — Runs `tsc` (`noEmit: true`).
- `bun run build` — Runs `tsc && vite build && electron-builder`.
- `bun run lint` — Runs ESLint across `.ts`/`.tsx` with `--max-warnings 0`.
- `bun run release` — Runs `electron-builder --publish always`.
- `.github/workflows/release.yml` runs on pushes to the `release` branch on `windows-2022` using Bun, compiles, and publishes a draft GitHub release (`emmathedeveloper/GRADER`).

---

## Known Issues & Incomplete Areas

1. **No persistence yet:** `electron/features/api/index.ts` stores `sessions`, `terms`, `classes`, and `students` in module-level arrays, so all data is lost when the app closes.
2. **Incomplete student feature:** No `students:get` IPC handler or student list UI exists yet (`navigationSections` renders a placeholder `<div>Students</div>`). `CreateStudentDialog` is not yet wired into any screen, and its form submit button is missing `type="submit"` / form linkage.
3. **`createStudent` bugs & type mismatches:**
   - `electron/features/api/index.ts` filters `subjects` using `s.eligibleClasses.includes(data.classId)`, but `eligibleClasses` contains level slugs (e.g., `"nursery1"`, `"jss1"`, `"ss1"`) whereas `SchoolClass.id` is a UUID and `SchoolClass.classId` holds the slug.
   - `createStudent` does not generate an `id` or return the created student.
   - `useStudentsStore.createStudent` does not `await` `window.ipcRenderer.invoke(...)`.
4. **Type mismatch in `electron/features/api/classes.ts`:** `classList` is typed as `SchoolClass[]`, but entries only have `{ id, name }` (missing `classId`, `termId`, `sessionId`).
5. **Empty stubs:** `GraderAPI.createTerm()`, `GraderAPI.createClass()`, and `useSessionStore.deleteSession()`.
6. **WindowManager closed listener bug:** `electron/features/window-manager/manager.ts` sets `this.windowConfigs[name].window = win` inside `win.on("closed", ...)` instead of `null`.
7. **Breadcrumb bugs:** `navigateCrumbsExternal` replaces `crumbData` with a single-item array `[d]` rather than building the hierarchy, and `NavigationCrumbs` renders fragments without a `key` prop.
8. **Nested button triggers in dialogs:** `CreateSessionDialog` and the footer `DialogClose` in `CreateStudentDialog` wrap `<Button>` inside `<DialogTrigger>` / `<DialogClose>` instead of passing `render={<Button ... />}`.
9. **Leftover template/previous-project identifiers:**
   - `electron-builder.json` has `"appId": "com.emmathedeveloper.heybible"`.
   - `dev-app-update.yml` points to `repo: heybible-releases`.
   - `package.json` `rebuild` script references `keytar`, which is not a dependency.
   - `electron/features/updater/index.ts` unconditionally sets `autoUpdater.forceDevUpdateConfig = true`.
10. **Not yet built:** Score entry UI, CA/exam total & grade computation, class position/ranking, remarks/attendance, report card templates, and PDF/print output.
