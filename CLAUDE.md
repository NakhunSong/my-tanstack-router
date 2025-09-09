# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Primary Commands
- `pnpm dev` or `pnpm start` - Start development server on port 3000
- `pnpm build` - Build for production (runs Vite build and TypeScript compilation)
- `pnpm serve` - Preview production build
- `pnpm test` - Run tests with Vitest

### Code Quality
- `pnpm lint` - Run ESLint
- `pnpm format` - Run Prettier
- `pnpm check` - Run Prettier write and ESLint fix

## Architecture Overview

### Tech Stack
- **Framework**: React 19 with TypeScript
- **Routing**: TanStack Router with file-based routing
- **Build Tool**: Vite with auto code-splitting enabled
- **Styling**: Tailwind CSS v4
- **Testing**: Vitest with jsdom environment
- **Validation**: Zod

### Project Structure
- `/src/routes/` - File-based routes managed by TanStack Router
  - `__root.tsx` - Root layout with Header component and dev tools
  - `_auth.tsx` - Auth layout route
  - Routes are automatically generated into `routeTree.gen.ts` (read-only)
- `/src/components/` - Reusable React components
- `@/` alias resolves to `/src/` directory

### Key Configuration
- **TypeScript**: Strict mode enabled, using ES2022 target
- **Vite Config**: 
  - TanStack Router plugin with auto code-splitting
  - Path aliases configured (`@/` → `./src/`)
  - Vitest test configuration included
- **Router Config** (in `main.tsx`):
  - Preload strategy: `intent`
  - Scroll restoration enabled
  - Structural sharing enabled

### Important Notes
- `routeTree.gen.ts` is auto-generated - never edit directly
- Routes are created by adding files to `/src/routes/`
- Use `<Link>` component from `@tanstack/react-router` for SPA navigation
- Layout components use `<Outlet />` to render child routes