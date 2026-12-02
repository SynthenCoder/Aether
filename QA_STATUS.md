# Delivery QA status

## Checks completed

- Confirmed the chapter registry contains a prologue plus 15 numbered chapters.
- Confirmed the scene registry and camera preset list each contain 16 entries (prologue + 15 chapters).
- Confirmed the district catalog contains 77 entries.
- Transpiled all 43 TypeScript/TSX source files with the globally available TypeScript transpiler; no syntax diagnostics were reported.

## Checks not completed

- `npm install` did not complete in the available environment (dependency installation timed out).
- Consequently, the dependency-backed TypeScript project check, Vite production build and Vitest suite could not be run.
- Browser/Chrome visual testing, responsive-device testing and GPU-memory profiling were not available.

Do not treat the application as production-verified until these checks have been run on a machine with dependencies installed. Start with `npm install`, then `npm run build` and `npm test`.

## Chapter-expansion update

- Re-ran a per-file syntax check (TypeScript, no module resolution); no syntax errors in `StoryScenes.tsx`, `ChapterPanel.tsx`, `ChapterAnimations.ts` or `Presentation.tsx`.
- Still not run: `npm install`, `tsc --noEmit`, `vite build`, `vitest`, and any browser/WebGL visual check (no network or GPU here). Scene layout, panel overlap with the HUD on small screens and frame rate are untested; run `npm run build`, `npm test` and click through chapters 4–13.

## Interactive-layer update

- Syntax check passed for all new and edited files. The content-integrity assertions in `chapter-content.test.ts` were executed with `tsx` outside vitest and passed (9 factual chapters, 3 facts each, valid charts, quizzes and pins).
- Not run: `npm install`, `tsc --noEmit`, `vite build`, vitest itself and any browser check. Please verify in a browser: pin positions against each scene, panel/HUD overlap on small screens, dialog focus handling, tour timing and frame rate with the extra lights and parallax.

## Chart/Quiz simplification

- Facts panel and 3D pins removed from the UI; Chart and Quiz are click-to-open with blur-until-answered. Syntax check and content assertions (run via tsx) pass. Not run: install, build, vitest, browser. Please check the card positions and the blur on the headline counters in a browser.

## Credits and lighting polish

- Syntax check passes. Not run: install, build, vitest, browser. Verify the intro credits layout on small screens, bloom/exposure on the map chapters after the added lights, and frame rate.

## Data accuracy, sharing and presentation update

- Executed with `tsx` (outside vitest): district/province/national sums, district counts per province, sample-marker consistency, projection values, chapter content checks and narration length; all pass. Syntax check passes for all new and edited files.
- Not run: install, build, vitest, browser. Please check in a browser: canvas score card and Web Share (works on HTTPS or localhost; desktop browsers may fall back to download), fullscreen and Esc handling in presentation mode, speech-synthesis voices, caption position against the counters on small screens, and the district explorer layout with three controls.
