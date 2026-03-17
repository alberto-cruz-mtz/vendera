# AGENTS.md — Vendera Codebase Guide

## Project Overview

**Vendera** is a cross-platform desktop application built with [Wails v2](https://wails.io/). It combines a **Go backend** with a **React/TypeScript frontend** served via an embedded WebView. The Go binary embeds the compiled frontend assets; Wails auto-generates typed JS/TS bindings from exported Go methods.

## Architecture

```
vendera/
├── app.go              # Go backend: App struct and exported methods
├── main.go             # Wails bootstrap entry point
├── go.mod / go.sum     # Go module: "vendera", Go 1.23
├── wails.json          # Wails project config (delegates to npm scripts)
├── scripts/            # Shell scripts for cross-platform builds
└── frontend/           # React/TypeScript SPA (Vite-based)
    ├── src/
    │   ├── App.tsx         # Root React component
    │   ├── main.tsx        # React DOM entry point
    │   ├── components/ui/  # shadcn/ui components (owned, not a dep)
    │   └── lib/utils.ts    # cn() utility (clsx + tailwind-merge)
    └── wailsjs/            # Auto-generated Wails IPC bindings (do not edit)
```

**IPC bridge**: Exported methods on Go structs bound via `wails.Run()` become callable as typed async TS functions (e.g., `Greet(arg1: string): Promise<string>`). The `wailsjs/` directory is auto-generated — never edit it manually.

## Build, Dev, and Lint Commands

### Full-Stack Development
```bash
wails dev        # Hot-reload dev mode (opens desktop window)
wails build      # Build for current platform -> build/bin/
```

### Cross-Platform Builds
```bash
./scripts/build.sh                  # Current platform (clean)
./scripts/build-all.sh              # Windows amd64, Linux amd64, macOS arm64+amd64
./scripts/build-windows.sh          # Windows/amd64 only
./scripts/build-linux.sh            # Linux/amd64 only
./scripts/build-macos-arm.sh        # macOS/arm64 only
./scripts/build-macos-intel.sh      # macOS/amd64 only
./scripts/build-macos-universal.sh  # macOS universal binary
```

### Frontend Only (run from `frontend/`)
```bash
npm run dev      # Vite dev server on http://localhost:5173
npm run build    # tsc type-check then Vite bundle
npm run lint     # ESLint across the entire frontend
npm run preview  # Serve production build locally
```

### Go Backend
```bash
go build ./...   # Compile Go packages
go vet ./...     # Go static analysis
```

## Testing

**No test infrastructure currently exists.** There are no Go `*_test.go` files and no frontend test runner configured. If tests are added:

### Go tests (when added)
```bash
go test ./...                        # Run all Go tests
go test ./... -run TestFunctionName  # Run a single test by name
go test -v ./... -run TestFunctionName  # Verbose single test
```

### Frontend tests (if Vitest is added)
```bash
npx vitest run                            # Run all tests once
npx vitest run src/path/to/file.test.tsx  # Run a single test file
npx vitest                                # Watch mode
```

When adding frontend tests, prefer **Vitest** + `@testing-library/react` as it integrates natively with Vite.

## TypeScript Configuration

- **Strict mode** is enabled (`"strict": true`) — all code must pass strict checks.
- **Path alias**: `@/` maps to `src/` (e.g., `import { cn } from "@/lib/utils"`).
- **Target**: ESNext; **module resolution**: `"bundler"`.
- `allowJs` is `false` — TypeScript only in the frontend.
- `noEmit: true` — Vite handles the actual compilation.

## Code Style Guidelines

### General Principles
- No Prettier is configured. Keep formatting consistent with the existing code manually.
- ESLint 9 (flat config) is installed. Run `npm run lint` before committing frontend changes.
- Prefer explicit over implicit — avoid `any`, use proper types.

### Imports

Order imports as follows (no blank lines required between groups but keep logical grouping):
1. React and core framework imports
2. Third-party library imports (Radix UI, CVA, lucide-react, etc.)
3. Internal alias imports (`@/components/...`, `@/lib/...`)
4. Relative imports

Use the `type` keyword for type-only imports:
```ts
import { cva, type VariantProps } from "class-variance-authority"
import { clsx, type ClassValue } from "clsx"
```

### Naming Conventions

| Item | Convention | Example |
|---|---|---|
| React component files | `PascalCase.tsx` | `UserProfile.tsx` |
| shadcn/ui component files | `lowercase.tsx` | `button.tsx`, `card.tsx` |
| React component functions | `PascalCase` | `function UserProfile(...)` |
| Utility/helper files | `camelCase.ts` | `utils.ts`, `formatDate.ts` |
| Utility functions | `camelCase` | `cn()`, `formatDate()` |
| Hooks | `camelCase` with `use` prefix | `useTheme`, `useLocalStorage` |
| CVA variant configs | `camelCase` const | `buttonVariants` |
| CSS custom properties | `kebab-case` | `--color-background`, `--sidebar-ring` |
| Go exported types/funcs | `PascalCase` | `App`, `NewApp()`, `Greet()` |
| Go unexported fields/funcs | `camelCase` | `ctx`, `startup()` |
| Go files | `lowercase` | `app.go`, `main.go` |

### TypeScript / React Patterns

**Component props**: Use `React.ComponentProps<"element">` for native element props, intersected with `VariantProps` for CVA variants:
```tsx
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean
}) { ... }
```

**shadcn/ui components**: Use `data-slot` attributes on root elements for CSS targeting. Follow the existing patterns in `src/components/ui/`.

**Class merging**: Always use the `cn()` helper from `@/lib/utils` for conditional/merged Tailwind classes:
```ts
cn("base-class", className, { "conditional-class": condition })
```

**Non-null assertion**: Use sparingly. Acceptable for guaranteed DOM elements (e.g., `document.getElementById("root")!`).

**Avoid** `React.FC` — use named function declarations with explicit prop types instead.

### Go Patterns

**Error handling**: Use simple `if err != nil` checks and return errors to the caller. For fatal startup errors, `println` is acceptable in `main.go`:
```go
if err := wails.Run(options); err != nil {
    println("Error:", err.Error())
}
```

**Wails methods**: Only exported methods on bound structs are exposed to the frontend. Keep business logic in `app.go`; keep `main.go` to bootstrapping only.

### CSS / Styling

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin — no `tailwind.config.js` needed.
- Design tokens are CSS custom properties (`oklch` color space) defined in `src/style.css`.
- Dark mode uses the `.dark` class selector (not `prefers-color-scheme` media query).
- Add new design tokens to `src/style.css` under `@layer base`.
- Do not import both `index.css` and `style.css` in the same entry — `index.css` is the entrypoint and imports Tailwind; `style.css` contains the full theme.

### File Organization

```
src/
├── App.tsx               # Root component only
├── main.tsx              # Entry point — no business logic here
├── assets/fonts/         # Font files
├── assets/images/        # Static images
├── components/ui/        # shadcn/ui components (generated, then owned)
├── components/           # Custom app components
├── hooks/                # Custom React hooks (use* naming)
└── lib/                  # Shared utilities and helpers
```

New shadcn/ui components should be added to `src/components/ui/` using the shadcn CLI:
```bash
npx shadcn@latest add <component-name>
```

## Wails IPC Bindings

When a new exported Go method is added to `app.go`, regenerate the frontend bindings:
```bash
wails generate module
```
The updated bindings appear in `frontend/wailsjs/go/main/`. Import them as:
```ts
import { MethodName } from "../wailsjs/go/main/App"
// or with the @/ alias if configured for wailsjs:
import { MethodName } from "@/wailsjs/go/main/App"
```

All Wails-bound Go methods return `Promise<T>` on the JS side — always `await` them or chain `.then()`.
