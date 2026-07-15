<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

This is a Next.js 16 app (App Router, TypeScript, Tailwind CSS v4, ESLint 9) using `pnpm`. Scripts live in `package.json` (`dev`, `build`, `start`, `lint`).

- Package manager is `pnpm` (see `pnpm-lock.yaml`). Dependencies are refreshed automatically by the startup update script, so you do not need to run install manually.
- Dev server: `pnpm dev` runs Next.js with Turbopack on port 3000 (`http://localhost:3000`). It is a long-running process — start it in a background/tmux session, not a blocking foreground call.
- `pnpm build` and `pnpm dev` both use Turbopack. `pnpm build` runs a full TypeScript typecheck; there is no separate `typecheck` script.
- The demo API route is `src/app/api/greeting/route.ts` (POST only); the interactive client component is `src/app/greeting-demo.tsx`, rendered by `src/app/page.tsx`.
- `sharp` and `unrs-resolver` are intentionally listed under `ignoredBuiltDependencies` in `pnpm-workspace.yaml`; leave them ignored to keep `pnpm install` non-interactive (no build-script approval prompts).
