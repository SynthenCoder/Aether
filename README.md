# NEPAL-DEMO — 15-Chapter Interactive Demographic Documentary

A React + TypeScript + Vite + Three.js / React Three Fiber experience that tells Nepal's demographic story through a 15-chapter, three-act documentary, with a separate cinematic prologue.

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal. To create a production build:

```bash
npm run build
npm run preview
```

## Controls

- **Enter** starts the experience and enables its synthesized ambient audio.
- **← / →** moves between chapters.
- **Drag** the 3D canvas to orbit; **scroll** to zoom.
- Use the chapter controls to switch population belts, provinces and projection years.
- In Distribution, choose **Explore all 77 districts** to search/filter the district index.
- Use the bottom-right controls for audio volume, mute and fullscreen.
- **C** opens the chapter index, **P** plays or pauses the guided story (16 s per chapter), **?** shows shortcuts, **Esc** closes panels.
- In chapters 4–5 and 7–13, the **Chart** and **Quiz** buttons (bottom right) open a chart card and one quiz question. While the quiz is unanswered, the chart and headline figures are blurred.

## What's included in this edition

- Fifteen numbered chapters organized into three narrative acts, plus a separate prologue.
- Preserved 3D Earth/Nepal scene, population particles, province comparison columns, demographic pyramid, migration-flow illustration and future projection visualization.
- Distinct procedural 3D scene treatments for cultural diversity, urbanization, households, education, labour, fertility, ageing, inclusion and historical change. These new scenes are conceptual illustrations, not measured statistical models.
- Searchable directory of all 77 Nepal districts, filterable by province.
- Responsive layouts, visible keyboard focus, reduced-motion CSS support, and fullscreen control.
- Chapter-transition timeout cleanup.
- Expanded camera presets and navigation across all 15 chapters.

## Data integrity and limitations

This is an educational visualization, not an official statistical information system. The existing project datasets have not been independently re-audited against original publications in this delivery. Treat every inherited figure as provisional until the cited source table, definition and reference year have been checked.

- National and province totals and the historical census series are supplied in `src/data/`; verify them against the original NSO publications before academic or policy use.
- The five-year age pyramid is explicitly schematic; it must not be interpreted as official age-by-sex counts.
- The 2030/2050 population figures are approximate values in the supplied project data, not a verified official projection series. The UI labels these as illustrative scenarios.
- Migration routes are qualitative illustrations, not measured migration volumes.
- The 77-district catalog is a searchable name/province index. It does not contain verified district populations or official district polygons.
- The terrain is a regionally informed procedural visual model, not a measured digital elevation model (DEM).
- Chapters 4–5 and 7–13 now carry a small set of dated, sourced headline facts (see "Chapter facts and references"). Full chapter datasets, district/province breakdowns and data-driven interactions are still to be integrated from the NSO tables. The Nepal Through Time bars use the census totals in `population.json`; every other scene remains a visual metaphor.
- New conceptual environments (households, classroom, labour, fertility, ageing, inclusion and history) are visual metaphors; do not treat their geometry or object counts as data.

### Recommended data completion

Prioritize the National Population and Housing Census 2021 tables and metadata from Nepal's National Statistics Office. Add a source record and reference year to every field, preserve definitions, and document any harmonization across census periods. For education, employment, fertility, disability and migration, use the relevant official census, survey or administrative publication and retain its measurement definition. If a comparable dataset is unavailable, show the gap rather than interpolating values.

## Project structure

- `src/app/` — scene orchestration, presentation and state
- `src/scenes/` — chapter scenes, including the added procedural chapter environments in `StoryScenes.tsx`
- `src/geography/` — Nepal map, terrain and province/district layers
- `src/visualizations/` — population, age, migration and timeline visuals
- `src/data/` — source datasets and metadata
- `src/components/DistrictExplorer.tsx` — searchable 77-district index
- `src/styles/` — global and presentation styles

## Recommended next data upgrade

For a truly map-accurate district explorer, add NSO district-level 2021 population tables and authoritative district-boundary GeoJSON, retain source metadata per field, and render district polygons rather than approximate markers. Do not fill missing values with estimates unless they are clearly labeled and sourced.

## Review patch (interaction, accessibility and runtime)

This patched edition also addresses the supplied code-review findings:

- Arrow-key chapter navigation ignores editable controls and buttons, is disabled on the intro, and Escape closes overlays.
- The district explorer closes on chapter changes and traps keyboard focus while open.
- The intro auto-advance is guarded so it cannot override a chapter the visitor has already selected.
- Selecting the current chapter no longer resets the active filter/year; chapter bounds come from `CHAPTERS.length`.
- The nonfunctional overview legend is no longer displayed as an interactive control.
- drei HTML labels use a low z-index range so they stay below the HUD and modal layers.
- Camera yaw is rebased and interpolated along the shortest angular path; all concurrent camera tweens are cancelled together.
- Pointer cancellation ends drags, and the canvas declares touch gesture ownership.
- Manually allocated visualization resources are explicitly disposed; deterministic belt particles are cached across scene remounts.
- The schematic pyramid does not claim official age-by-sex census counts; its male/female colour split is a visual convention, and future age-band percentages are not displayed as measured statistics.
- Mobile HUD spacing, reduced-motion handling, keyboard labels, empty search state, WebGL fallback, favicon and metadata are improved.
- Whoosh audio noise is generated once per AudioContext and reused.
- Vitest checks cover the schematic pyramid helper and deterministic particle sampling.

Run tests with `npm test`. This environment could not complete `npm install`, so the test suite and production build have not been executed here. The project still has legacy TypeScript looseness; `strict: true` is not enabled in this patch because the full existing codebase needs a dependency-installed type-check and a dedicated migration pass before that can be done safely.


## Geography and visual updates

- Chapter 1 now displays a single **NEPAL** country label instead of the individual city names.
- Chapter 2 city labels are anchored close to their map markers at their mapped locations. Chapter 6 retains its original floating-label treatment.
- The five city marker coordinates are sourced from GeoNames' published Nepal city coordinate listing. They are city-point locations, not official municipal boundary polygons.
- The shared map now uses a continuous, deterministic, five-zone stylised relief surface: Terai, Siwalik/Churia, Middle Mountains, High Mountains, and High Himalaya. Province markers, population particles, district sample markers and migration origins are placed against the same generated surface.
- The terrain is a **visual model, not a measured digital elevation model (DEM)**. It uses a simplified country outline and regionally informed procedural ridges/valleys; it should not be presented as exact altitude or survey-grade geography.
- Chapter 3 now uses **pink for female** and **blue for male**, with a matching on-screen colour key. The age pyramid remains schematic and does not claim to use an official age-by-sex census table; the colour split is a visual convention only.

Geography references:
- Government of Nepal, WECS, *Energy Sector Synopsis Report 2024*: https://wecs.gov.np/source/ESR_2024.pdf
- Government of Nepal, MoHP, *National Adaptation Plan*: https://climate.mohp.gov.np/attachments/article/174/National-Adaptation-Plan-Final.pdf
- GeoNames, *Nepal — 10 Largest Cities*: https://www.geonames.org/NP/largest-cities-in-nepal.html


## Chapter facts and references (chapter-expansion update)

- Animated procedural scenes for chapters 4, 5, 7–13 (stupa and language rings, urban core and ring road, households, classroom, work pillars, generation rings, ageing staircase, inclusion circle, census-series timeline). Motion respects `prefers-reduced-motion`.
- A **Key facts** panel (`src/components/ChapterPanel.tsx`) for those chapters shows dated facts, a source line and a note on what the 3D scene does and does not encode. Headline counters on the left use the same figures.
- Facts live in `src/animations/ChapterAnimations.ts` (`facts`, `source`, `scene`). Each carries its reference year.
- Sources added to `src/data/sources.json`: NSO Census 2021 national and caste/ethnicity/language/religion reports and thematic reports, the 2022 Nepal Demographic and Health Survey (MoHP, New ERA, ICF), and the 2017/18 Nepal Labour Force Survey.

Figures were checked against NSO/CBS and DHS publications and press coverage of them via web search, not against the original tables. Points to confirm in the source tables before academic or policy use: average household size (4.37), the 2021 urban growth rate (1.36%), and the 2022 urban/rural fertility split (2.0 / 2.4, from DHS dissemination slides). Labour figures (2017/18) and fertility (NDHS 2022) are survey estimates, not census counts. Inherited chapter 3 figures (e.g. age 0–14 = 27.8%) were not re-audited here.


## Interactive and premium layer

- **Chart and Quiz cards** (`ChapterPanel.tsx`): click-to-open, one quiz question per chapter with an explanation and a visit score. The chart values repeat figures cited in `ChapterAnimations.ts`. While the quiz is unanswered, the chart and the headline counters are blurred.
- **Chapter index, guided story tour, keyboard help** (`Overlays.tsx`) with focus trapping and Escape handling.
- **Atmosphere**: per-chapter accent colour and light, pointer parallax on the conceptual scenes, drifting starfield, vignette, progress line, redesigned intro. Motion respects `prefers-reduced-motion`.
- **Tests**: `src/__tests__/chapter-content.test.ts` checks chart scales and quiz validity and consistency.

Run `npm install && npm run build && npm test`; layout has not been checked in a browser.

## Credits and final polish

- Cinematic intro credits (Directed by Bhattarai Sarthak; assisted by Luliia, Noha, Nikita and Aashish), closing credits in chapter 15 and in the references overlay, plus page metadata.
- Lighting: key directional light, hemisphere fill, accent rim light, tuned bloom with subtle film grain; glowing floor rims, contact shadows, accent-coloured sparkles and lit windows in the urban scene.
- Visual changes are untested in a browser; check performance on low-end GPUs (Sparkles and ContactShadows can be removed in `SceneManager.tsx`).

## Data accuracy, sharing and presentation (third expansion)

- **Districts:** the explorer now shows all 77 census populations with rank, share of province, a size bar and sorting. District totals match each province and the national count (tested in `data-integrity.test.ts`).
- **Corrected projections:** 30.5M (2030) and 34.6M (2050), UN WPP 2024 medium variant. See `DATA_AUDIT.md` for the full verification table.
- **Share score card:** after answering a quiz question, *Share score* builds a 1200×630 image on a canvas and shares it with the Web Share API, or downloads it as a PNG.
- **Presentation mode (H):** hides controls, goes full screen, keeps title, counters and captions; Esc exits.
- **Captions (T) and narration (V):** one short line per chapter (`Narration.ts`) as subtitles, optionally spoken with the browser's speech synthesis. Starting the story tour turns captions on and, with narration, lengthens each chapter to 22 s.
- **Social preview:** `public/og-image.png` and Open Graph / Twitter tags in `index.html`. Replace the relative image URLs with absolute ones once you know the deployed domain, or most platforms will not show the preview.

## Production expansion: what is where

- **Explore (key E or the Explore button):** `src/explorer/` has Compare, Population map (treemap), Time machine (1981-2021), Explorer (scatter), Migration and Data & methods (links, assumptions, CSV/JSON downloads). It is lazy-loaded.
- **Director's Mode (key D):** a hands-free narrated documentary: full screen, letterboxed, word-synced subtitles, act title cards, ambient sound, ends with credits. Esc exits.
- **Narration:** the browser's best English voice is chosen automatically. For a professional recording, put `ch00.mp3` ... `ch15.mp3` in `public/audio/narration/` (script in `NARRATION_SCRIPT.md`) and list the chapter numbers in `RECORDED` in `src/animations/Narration.ts`; subtitles then follow the recording. A human voice cannot be generated by this project.
- **Ambient sound:** synthesised, one preset per chapter (wind over the mountains, singing-bowl chimes for culture, heartbeat for fertility, clock ticks for history); it ducks under narration.
- **Graphics quality (Help > Graphics quality):** Auto / High / Low. Low drops shadows, sparkles, heavy post-processing and resolution; rendering pauses when the tab is hidden.
- **Fonts:** the identity uses a display serif and a UI sans. They are used when installed; to bundle them put `cormorant-garamond.woff2` and `inter-var.woff2` in `public/fonts/` (the `@font-face` rules are already in `identity.css`). Without them the system serif/sans fallbacks are used.
- **Documentation:** `METHODOLOGY.md`, `DATA_DICTIONARY.md`, `DATA_AUDIT.md`, `NARRATION_SCRIPT.md`, `QA_CHECKLIST.md`, `CHANGELOG.md`, and a CI workflow in `.github/workflows/ci.yml`.
- **Commands:** `npm run check` = type-check + tests; `npm run build` = type-check + production build.
- **QA harness:** `qa/` renders the real HUD and explorer in headless Chromium and screenshots the main flows (see `qa/README.md`).
