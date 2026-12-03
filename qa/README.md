# Browser QA harness

`harness.tsx` renders the real `Presentation` component (HUD, toolbar, chapter cards, explorer, director mode) without the 3D canvas. `zustand.ts` and `gsap.ts` are small stand-ins so it can be bundled with esbuild alone; `shoot.js` drives it in headless Chromium through the main flows at desktop, tablet and phone sizes, fails on any console error, and saves screenshots.

It does **not** test the WebGL scene, real animation timing, real audio or speech, or real devices. Use it as a fast layout and runtime-error check; the full manual list is in `../QA_CHECKLIST.md`.

Paths in these files point at the sandbox where they were written (`/home/claude/NEPAL-DEMO`, `/opt/npm-tools`, `/opt/pw-browsers`). Edit them for your machine, then:

```
esbuild qa/harness.tsx --bundle --outdir=qa/out --jsx=automatic --loader:.css=css \
  --alias:zustand=./qa/zustand.ts --alias:gsap=./qa/gsap.ts
node qa/shoot.js
```
