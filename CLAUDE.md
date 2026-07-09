# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HookHub is a Next.js 16 application using React 19, TypeScript, and Tailwind CSS v4. It's a site for discovering and browsing cool open-source Claude Code hooks, curated from community GitHub repositories.

## Commands

### Development
- `npm run dev` - Start the development server at http://localhost:3000

### Production Build & Run
- `npm run build` - Create optimized production build
- `npm start` - Run the production server

### Code Quality
- `npm run lint` - Run ESLint to check for code style violations

## Code Architecture

### Project Structure
- `app/` - Next.js App Router directory containing all pages and layouts
  - `layout.tsx` - Root layout wrapping all pages with metadata, fonts, and global styles
  - `page.tsx` - Home page component
  - `globals.css` - Global Tailwind CSS and custom styles
- `public/` - Static assets (images, SVGs, etc.)

### Tech Stack
- **Framework**: Next.js 16.2.10 with App Router (not Pages Router)
- **Runtime**: React 19.2.4 with React DOM
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss`
- **Language**: TypeScript 5 with strict mode enabled
- **Linting**: ESLint 9 with Next.js and TypeScript presets

### Configuration Notes
- **Path Alias**: `@/*` resolves to the repository root, enabling cleaner imports
- **Font**: Uses Geist font family loaded via `next/font/google` for automatic optimization
- **TypeScript Strict Mode**: Enabled - all new code must satisfy strict type checking
- **Dark Mode Support**: Already configured in layout and page with Tailwind dark mode utilities

## Important Notes

- The project uses **Next.js 16**, which has breaking changes from earlier versions. Always consult `node_modules/next/dist/docs/` when writing features that interact with Next.js APIs.
- Components in this codebase use functional components with React 19, which has improvements to hooks and server components.
- Tailwind CSS v4 uses PostCSS, which may have syntax or configuration differences from v3. Refer to the Tailwind CSS 4 documentation when using utility classes.
- All TypeScript files must comply with strict mode settings defined in `tsconfig.json`.

## Development Workflow

1. Edit files in the `app/` directory
2. Changes auto-refresh in the development server during `npm run dev`
3. Run `npm run lint` before committing to catch style issues
4. Run `npm run build` to verify the production build succeeds before merging
