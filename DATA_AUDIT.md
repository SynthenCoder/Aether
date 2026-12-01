# NEPAL-DEMO data audit and completion checklist

This document distinguishes inherited datasets from newly added conceptual chapter scenes. No new demographic observations were fabricated for the expanded chapters.

| Chapter | Topic | Current data / visual status | Data still required for a fully evidence-led chapter |
|---|---|---|---|
| 01 | Nepal: The Introduction | Inherited national indicators and overview scene | Re-verify population, density, growth and province/district metadata against NSO 2021 |
| 02 | Geography & Population Distribution | Existing stylised terrain, belt controls, province/district explorer | Official boundary GeoJSON/TopoJSON, DEM, verified district population and density tables |
| 03 | The People of Nepal | Inherited schematic age pyramid; pink/blue key retained | Official age-by-sex census counts for every displayed age band |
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
| 14 | Nepal 2050: The Future | Existing approximate projection visual and year control | Verified official projection tables and explicit scenario assumptions |
| 15 | Nepal's Demographic Destiny | Conclusion scene and synthesis | Update narrative once all chapter datasets have been verified |

## Rules for adding data

1. Store the original value, unit, reference year, source, table/page and definition.
2. Do not mix census observations, survey estimates and projections without explicit labels.
3. Never infer a missing district or subgroup value from a national average.
4. Label conceptual scene elements as illustrative; object counts and geometry are not statistics.
5. Add tests for data transformations and consistency checks whenever a new dataset is introduced.
