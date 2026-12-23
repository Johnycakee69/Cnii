# C-Bridge

A clean, ad-free, W3Schools-inspired web platform tailored for beginners transitioning from **pseudocode logic** into the **C programming language**, with structured Problem Questions and real GCC-compiled Problem Solving after every lesson.

## Features
- **34 Complete Lessons** across **Section 1: C Tutorial (24 pages)** and **Section 2: C Functions (10 pages)**, including collapsible **C Syntax** sub-lessons and two checkpoint mini-gauntlets.
- **Pseudocode → C Bridge Cards** on every standard lesson mapping familiar pseudocode patterns directly to real C syntax, strict typing, format specifiers, and memory concepts.
- **Interactive "Try it Yourself" Playground** powered by CodeMirror 6 + local GCC (`gcc -std=c11 -Wall -Wextra -lm`) with custom `stdin`, `Ctrl + Enter` execution, and a 3-second infinite-loop safety timeout.
- **Beginner-Friendly Compiler Error Translator** that pairs raw GCC errors with plain-English fixes for common beginner mistakes.
- **6 Interactive Visual Aids** for `C Arrays`, `C Strings` (`\0`), `C Memory Address`, `C Pointers`, `C Pass By Reference`, and `C Recursion` (call stack stepper).
- **Practice Part A & Part B on Every Lesson:** Trace-the-Output, Spot-the-Bug, and Fill-in-the-Blank questions plus 2–3 progressively scaffolded C coding problems with visible + hidden automated test cases, 3-step progressive hints, and side-by-side reference solution comparison.
- **Persistent Learning Dashboard:** Auto-saved mastery tracking, per-problem code drafts, bookmarks, lesson notes, daily practice streak, JSON backup Export/Import, Quick-Reference C Cheat Sheet modal, and Light/Dark Blossom-Plum themes.

## Prerequisites
- **Node.js** (v18+)
- **GCC** (`gcc` available on `PATH`):
  - Ubuntu / Debian: `sudo apt install build-essential`
  - macOS: `xcode-select --install`
  - Windows: Install GCC via [MSYS2 MinGW-w64](https://www.msys2.org/) and add it to `PATH`

*(If GCC is not installed, C-Bridge detects it via `/api/health`, shows install instructions, and stays usable in graceful study mode.)*

## Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Launch both the local GCC Express backend (port 3001) and Vite frontend (port 5173)
npm run dev
```

Open **http://localhost:5173** in your browser.

## Useful Scripts
- `npm run dev` — Starts both the Express C compiler server and the Vite React frontend concurrently.
- `npm run build` — Runs TypeScript strict type checking (`tsc -b`) and builds the production Vite bundle.
- `npm run verify:solutions` — Compiles and runs every Try-It example and every coding problem’s reference solution against all test cases via GCC.
