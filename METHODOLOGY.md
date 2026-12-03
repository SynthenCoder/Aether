# Methodology

This project is a visual and educational atlas of Nepal's population. It is built so that every number on screen can be traced to a source, and so that illustration is never mistaken for data.

## 1. Four kinds of content

| Kind | Meaning | Examples |
|---|---|---|
| **Census** | Counts from the National Population and Housing Census (NSO/CBS) | 29,164,578 people; district populations; age groups; literacy; households; disability |
| **Survey** | Sample estimates with sampling error and their own definitions | Fertility 2.1 (NDHS 2022); labour force participation 38.5% (NLFS 2017/18) |
| **Projection** | UN World Population Prospects 2024, medium variant: a scenario, not a forecast | 30.51M (2030), 34.64M (2050) |
| **Illustrative** | Visual metaphor with no data of its own | 3D scenes, migration routes, the split inside each ten-year age group, the 2030/2050 pyramid blend |

The interface labels survey, projection and illustrative content where it appears (chart footers, scene notes, the SCENARIO badge, the Data & methods tab).

## 2. Indicators and formulas

- **Annual growth rate** = ln(P_end / P_start) / years x 100, where years is the exact interval between census dates (22 Jun 1981, 22 Jun 1991, 28 May 2001, 22 Jun 2011, 25 Nov 2021). This reproduces NSO's published rates (national 0.92%, Bhaktapur 3.35%, Ramechhap -1.67%).
- **Historical series (1981-2021)** are CBS/NSO totals for the current 2015 province and district boundaries. District values sum to province totals and province totals sum to the national count in every census year (enforced by tests).
- **Density and sex ratio** are NSO's published 2021 values. District areas implied by density agree with published province areas to within 0.2%.
- **Age pyramid.** The census publishes ten-year groups. Each is divided between two five-year bars using an assumed shape, so decade totals are exact and the split inside each decade is estimated. The male/female split by age is not shown (bars are symmetric).
- **Headline population** (29,164,578) excludes 2,190,592 people absent abroad; including them gives 31,355,170.
- **"Urban"** follows NSO's administrative classification of municipalities (66.17%), not a measure of built-up area. UN urban shares use a different definition and are not comparable.
- **Treemap.** Rectangle area is proportional to 2021 population (squarified layout). It is a chart, not a boundary map.
- **Correlation** in the explorer is Pearson's r across 77 districts, on log-transformed axes where the axis is log. It describes association, not cause.

## 3. Projection assumptions

Source: UN DESA, World Population Prospects 2024, medium variant. Total fertility 1.86 (2030) falling to 1.73 (2050); population 30.51M (2030), 31.80M (2035), 34.64M (2050); aged 0-14 about 26.0% in 2030 and 20% by 2048; aged 65+ 7.1% in 2030 and about 10.5% by 2048. UN estimates use their own base year and differ from the census count. The model does not represent migration shocks, policy change or shocks such as disasters. The 2030 and 2050 pyramids in the 3D scene blend the calibrated 2021 shape toward an illustrative older profile and are not UN age-sex tables.

## 4. Verification procedure

1. Every figure is recorded with its reference year and source (`ChapterAnimations.ts`, `ChapterExtras.ts`, `links.ts`).
2. Hierarchical data are checked by arithmetic: districts -> provinces -> nation, in five census years.
3. Derived values are checked against independently published values (growth rates, implied areas).
4. Narration, charts and quizzes repeat only figures that appear in the chapter facts (tests compare them).
5. Tests run in CI (`npm run check`).

`DATA_AUDIT.md` lists what was verified, what was corrected and what remains unverified.

## 5. Known limitations

- Several figures were gathered by web search from NSO publications, the DHS Program, UN pages and press or reproductions of them, not by reading the original NSO tables. Confirm against the NSO national report before formal citation.
- District boundaries and elevation are not included; the 3D map outline and terrain are simplified.
- Migration destination shares come from a summary of NSO Table 19; India (34%) is reported in two independent summaries, other shares in one.
- The labour (2017/18) and fertility (2022) figures are surveys and are not directly comparable with 2021 census counts.
- Disability prevalence depends strongly on the questions asked.

## 6. Updating the data

1. Replace values in `src/data/*.json` and `ChapterAnimations.ts` / `ChapterExtras.ts`.
2. Update `links.ts` and `sources.json`.
3. Run `npm run check`; the integrity tests fail if sums or cross-references no longer hold.
4. Record the change in `DATA_AUDIT.md`.
