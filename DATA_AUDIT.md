# NEPAL-DEMO data audit and completion checklist

This document distinguishes inherited datasets from newly added conceptual chapter scenes. No new demographic observations were fabricated for the expanded chapters.

| Chapter | Topic | Current data / visual status | Data still required for a fully evidence-led chapter |
|---|---|---|---|
| 01 | Nepal: The Introduction | Inherited national indicators and overview scene | Verified in the audit pass below (population, density 198, growth 0.92%, 7 provinces, 77 districts) |
| 02 | Geography & Population Distribution | Existing stylised terrain, belt controls, province/district explorer | Official boundary GeoJSON/TopoJSON and DEM. District populations are now included and verified; district density and growth are not yet included |
| 03 | The People of Nepal | Inherited schematic age pyramid; pink/blue key retained | Official age-by-sex counts for the remaining age bands. Broad groups (27.83 / 61.96 / 10.21%) are verified. The 17 five-year bars are now calibrated to the official ten-year totals; the split inside each decade is still estimated and sex-by-age is not shown |
| 04 | Ethnic & Cultural Diversity | Chapter facts added: 142 caste/ethnic groups, 124 mother tongues, 10 religions, top groups (Census 2021) — Conceptual cultural scene and editorial framing | Census tables for caste/ethnicity, mother tongue and religion with definitions and year |
| 05 | Urbanization | Chapter facts added: 66.17% urban-municipality population, urban density 373/km² (Census 2021) — Procedural city-scape illustration | Census urban/rural classification, municipality time series and settlement boundaries |
| 06 | Migration | Existing qualitative migration scene retained | Origin-destination matrices, internal migration definitions and international migration measures |
| 07 | Families & Households | Chapter facts added: 6,666,937 households; average size 4.37 vs 4.88 in 2011 — Conceptual household scene | Household size, composition, headship and living-arrangement tables |
| 08 | Education & Literacy | Chapter facts added: literacy 76.2% (M 83.6 / F 69.4), age 5+ (Census 2021) — Conceptual classroom scene | Literacy, attainment and school-participation tables by age, sex, province and year |
| 09 | Employment & Labour Force | Chapter facts added: LFPR 38.5% (F 26.3 / M 53.8), unemployment 11.4% (NLFS 2017/18, survey) — Conceptual sector/work scene | Labour-force participation, employment status, occupation and sector tables with survey metadata |
| 10 | Births & Fertility | Chapter facts added: TFR 2.1 (2022) vs 2.3 (2016); urban 2.0 / rural 2.4 (NDHS 2022, survey) — Conceptual fertility rings | Official fertility/birth-rate series and regional breakdowns with source definitions |
| 11 | Ageing Nepal | Chapter facts added: aged 60+ 10.21% (2021) vs 8.13% (2011) — Conceptual ageing scene | Age-specific population, life expectancy and dependency-ratio time series |
| 12 | Social Inclusion & Disability | Chapter facts added: disability 2.2% / 647,744 (2021); 1.94% (2011); 0.46% (2001); question-wording caveat — Conceptual inclusion scene | Disability prevalence and accessibility/inclusion indicators with question wording and definitions |
| 13 | Nepal Through Time | Scene bars now follow the supplied census series; growth 0.92%/yr 2011–21 — Conceptual census timeline scene; inherited historical series remains elsewhere | Harmonized historical census tables and boundary/methodology notes |
| 14 | Nepal 2050: The Future | Projection visual and year control; totals now UN WPP 2024 medium variant (30.5M / 34.6M) | 2030 and 2050 totals corrected to UN WPP 2024 medium variant; pyramid shapes for those years remain illustrative |
| 15 | Nepal's Demographic Destiny | Conclusion scene and synthesis | Update narrative once all chapter datasets have been verified |

## Rules for adding data

1. Store the original value, unit, reference year, source, table/page and definition.
2. Do not mix census observations, survey estimates and projections without explicit labels.
3. Never infer a missing district or subgroup value from a national average.
4. Label conceptual scene elements as illustrative; object counts and geometry are not statistics.
5. Add tests for data transformations and consistency checks whenever a new dataset is introduced.

## Verification pass (data-accuracy update)

Checked against NSO/CBS and UN publications and press coverage of them, found by web search:

| Item | Result |
|---|---|
| Age 0–14 / 15–59 / 60+ (ch. 3) | Confirmed: 27.83% / 61.96% / 10.21% (8,115,575 / – / 2,977,318). Stored values 27.8 / 62.0 / 10.2 are correct roundings. An earlier doubt (33.84%) came from a poor secondary source |
| Province populations | Confirmed; they sum to 29,164,578 |
| Ecological belts | Confirmed: Mountain 6.08%, Hill 40.31%, Terai 53.61% |
| District populations (all 77) | Added. Province sums match exactly and the national sum is 29,164,578. Values were transcribed from a published reproduction of the NSO district table, so confirm against the NSO national report before formal use. Catalog spellings that differ from the census table are kept with a `censusTableName` field |
| Projections (ch. 14) | **Corrected.** 2030 was 32M and 2050 34M; UN WPP 2024 medium variant gives 30.51M and 34.64M. UN estimates use their own base and differ from the census count |
| Absentees abroad | Confirmed: 2,190,592 (about 2.2M; 82.2% male) |
| Urban share and growth | Confirmed: 66.17%, urban growth 1.36% a year |
| Households and size | Confirmed: 6,666,937 households; size 4.37 (2011: 4.88) |
| Remittances about 23% of GDP (2022) | Not re-verified in this pass |
| Pyramid bands beyond broad groups | Still schematic by design |

## Production-expansion verification

| Item | Result |
|---|---|
| Census history 1981-2021, 7 provinces and 77 districts | Added from CBS tables (CityPopulation.de reproduction). All 385 district values sum to their province totals, and provinces sum to the national total, in all five census years (tested) |
| Annual growth formula | ln ratio over exact census-date interval reproduces published rates: national 0.92%, Bhaktapur 3.35%, Ramechhap -1.67%, Chitwan 2.07%, Lumbini 1.24% |
| District density and sex ratio (77) | Transcribed from the published NSO table. Implied areas (population / density) match published province areas within 0.2% for Koshi, Madhesh, Bagmati and Sudurpashchim. Sex ratios fall between 81.4 and 129.4 |
| Province density and sex ratio | Transcribed; densities agree with population / area |
| Official ten-year age totals (2021) | 0-9 5,205,710 ... 80+ 287,523; sum 29,164,578. Used to calibrate the five-year bars |
| Absent population 2001 / 2011 / 2021 | 762,181 / 1,921,494 / 2,190,592 confirmed. 2021 sex split 1,799,675 men (82.2%) and 390,917 women. Headline total excluding absentees 29,164,578; including 31,355,170 |
| Destination shares 2021 | India 34% confirmed in two independent summaries. Middle East 36.7%, ASEAN 9.1%, other Asia 5.7% come from one researcher's summary of NSO tables: confirm against NSO Table 19. Remainder (14.5%) is computed |
| Place of birth 2021 | Same local unit 20,117,395; other local unit in same district 2,612,713; other district 5,690,225; other country 734,663 (CityPopulation.de reproduction of CBS) |
| Projection assumptions | Totals 30.51M / 31.80M / 34.64M (2030/2035/2050); TFR 1.86 / 1.81 / 1.73; age shares for 2030 and 2048 from UN WPP 2024 reproductions (PopulationPyramid.net, Worldometer). Two sources gave different median ages for 2030, so median age is not shown |
| Remittances (about 23% of GDP) | A press summary gives 22.7% for FY2023 and 25.5% for FY2015/16; the project's rounded 23% label remains unverified against the central bank |
