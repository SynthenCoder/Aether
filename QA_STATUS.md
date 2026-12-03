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

## Production-expansion QA (what was and was not verified)

Done in this environment:
- **Type-check:** every project TypeScript/TSX file was compiled with the project's `tsconfig` settings, with third-party libraries (React, three, R3F, drei, postprocessing, gsap, zustand, vitest) replaced by permissive stubs. This checks the project's own logic and types, not its use of those libraries' real type definitions.
- **Tests executed** through a minimal vitest-compatible runner: `chapter-content`, `data-integrity`, `explorer` and `accessibility` (23 tests) all pass. These cover data sums, formulas, treemap geometry, subtitle word mapping and WCAG contrast of every text colour and chapter accent.
- Not executed here: `visualization-data.test.ts` (it imports three.js).
- JSON files parse; the 77-district history sums exactly in five census years.

Not possible here (see `QA_CHECKLIST.md`): `npm install`, `vite build`, real vitest, any browser or device run, mobile testing, Lighthouse, screen-reader testing, frame-rate and memory measurements, and checking how speech voices sound. The layout of the HUD, toolbar, captions and explorer at small sizes is untested.

Known risks to check first: toolbar width at 1024-1280 px; caption position against counters on phones; fullscreen/Esc behaviour in Safari; speech synthesis on iOS (needs a user gesture); drei `Sparkles`/`ContactShadows` cost on low-end GPUs (Low quality removes them).

## Browser pass (headless Chromium, HUD and explorer only)

Using the harness in `qa/`, the real HUD, toolbar, chapter Chart/Quiz cards, act cards, Director's Mode, help, chapter index, sources overlay and all six explorer tabs were rendered and driven in Chromium at 1440x900, 1024x768 and 390x844. No console errors or exceptions occurred in any flow. Screenshots were reviewed and these defects were found and fixed:

- Subtitles and the SCENARIO badge were pushed off-screen (a fade-in animation's final `transform: none` cancelled their centring transform).
- Chart bars in the Compare tab collapsed to nothing, then had inconsistent track lengths between rows; fixed with fixed-width value columns.
- Migration flow labels were clipped; treemap labels overflowed small rectangles.
- Time-machine chart axis read "0M" (values were already in millions).
- Explorer colour scale collided with an existing `.legend` class and rendered as a vertical bar; a province-label class also collided.
- Mobile: the toolbar overlapped the title, audio controls overlapped the chapter navigation, the treemap was too small to read, the message showed through open cards.
- Intro: a hard-edged gradient wedge in the corners.
- Chapter intro messages still said "this chapter reserves quantitative comparisons..." beside charts that now show them; all were rewritten.
- A build warning risk from font files that do not exist (the rules now list installed fonts only).
- Narration files were probed over the network on every chapter; recordings are now opt-in through `RECORDED`.

Still **not** verified: the WebGL 3D scenes in any browser (lighting, terrain, shadows, sparkles, parallax, frame rate), `vite build` and the real bundle size, real audio and speech output, other browsers (Firefox, Safari), real phones and tablets, touch interaction, screen readers, Lighthouse, long-session memory. Treat `QA_CHECKLIST.md` as open.
