# Data dictionary

All files are in `src/data/`. "Type" uses the classes in `METHODOLOGY.md`.

| File | Content | Fields / units | Type | Checks |
|---|---|---|---|---|
| `history.json` | Census totals 1981-2021 | `years`, `national[5]`, `provinces{name:[5]}`, `districts{name:[5]}` (people, current boundaries) | Census | District, province and national sums tested for all 5 years |
| `district-catalog.json` | 77 districts | `name`, `province`, `population2021`, `density` (per km2), `sexRatio` (males per 100 females), `censusTableName` (when spelling differs), `geometry` ("not-included") | Census | Sums to province totals; implied area within 1% (4 provinces) |
| `provinces.json` | 7 provinces | `name`, `pop` (2021), map position fields | Census | Sums to 29,164,578 |
| `province-metrics.json` | Province density and sex ratio; ecological belts | `provinces[]`, `national`, `belts[]` (Mountain 6.08%, Hill 40.31%, Terai 53.61%) | Census | Belt shares sum to 1 |
| `districts.json` | Ten sample districts with map markers | `name`, `province`, `pop`, position | Census + illustrative position | Matches the catalog |
| `population.json` | National census series 1952/54-2021, belts | `census[[year,total]]`, `national2021`, `belts[]` | Census | Series verified against CBS |
| `age-structure.json` | Age data | `decades2021` (official ten-year counts), `schematic2021` (17 five-year bars calibrated to the decades), `schematic2021_original`, `illustrative2050`, `labels`, `note` | Census + illustrative | Decade totals match census; bars match decades within 0.05 points |
| `projections.json` | Totals used by the future chapter | `unWpp2024MediumApproxMillion`, `blend`, `note` | Projection | Tested |
| `projection-assumptions.json` | Assumptions behind the scenario | `totalsMillion`, `tfr`, `ageShare`, `unUrbanShare`, `caveats` | Projection | Source noted |
| `migration-census.json` | Absentees, destinations, place of birth | `absentees{2001,2011,2021}`, `sex2021`, `destinations2021Pct`, `placeOfBirth2021`, totals with and without absentees | Census (summarised) | Sex and totals tested; destinations: see `destinationsNote` |
| `sources.json` | Reference list | strings | n/a | n/a |
| `links.ts` | Verified source URLs and which chapter shows which link | `LINKS`, `CHAPTER_LINKS` | n/a | Each URL was returned by a search or fetch |

Code-level content: `ChapterAnimations.ts` (stats, three dated facts and a source per factual chapter), `ChapterExtras.ts` (chart values and one quiz question per factual chapter, chapter accent colours), `Narration.ts` (one narration line per chapter).
