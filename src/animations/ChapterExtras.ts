import pop from '../data/population.json';

/** Interactive extras layered on top of CHAPTERS. Every figure repeats a value already cited in the chapter facts. */
export type Bar = {label: string; value: number; max: number; unit?: string; dec?: number};
export type Quiz = {q: string; options: string[]; answer: number; explain: string};
export type Extra = {barsTitle: string; bars: Bar[]; barsNote: string; quiz: Quiz};

/** Per-chapter accent colour (index 0 = prologue). */
export const ACCENTS = ['#5ee1ff', '#5ee1ff', '#7be0a8', '#ff7ab6', '#f2c14e', '#5aa9ff', '#ff9f5a', '#ffb07a', '#8fd6ff', '#7be0a8', '#ff8fb5', '#b6a4ff', '#5ee1d2', '#e6c27a', '#9ad0ff', '#5ee1ff'];

export const EXTRAS: Record<number, Extra> = {
  4: {barsTitle: 'Five largest caste/ethnic groups · % of population', barsNote: 'NSO Census 2021. 142 groups were recorded in total.',
    bars: [{label: 'Chhetri', value: 16.45, max: 20, unit: '%', dec: 2}, {label: 'Hill Brahmin', value: 11.29, max: 20, unit: '%', dec: 2}, {label: 'Magar', value: 6.9, max: 20, unit: '%', dec: 2}, {label: 'Tharu', value: 6.2, max: 20, unit: '%', dec: 2}, {label: 'Tamang', value: 5.62, max: 20, unit: '%', dec: 2}],
    quiz: {q: 'How many caste/ethnic groups did Census 2021 record?', options: ['110', '125', '142', '159'], answer: 2, explain: '142 groups were recorded, up from 125 in 2011. The census also recorded 124 mother tongues.'}},
  5: {barsTitle: 'Population by municipality type · 2021', barsNote: 'NSO Census 2021. “Urban” means municipalities, an administrative label.',
    bars: [{label: 'Urban municipalities', value: 66.17, max: 100, unit: '%', dec: 2}, {label: 'Rural municipalities', value: 33.83, max: 100, unit: '%', dec: 2}],
    quiz: {q: 'What share of people lived in urban municipalities in 2021?', options: ['33.83%', '50.00%', '66.17%', '80.00%'], answer: 2, explain: 'About 19.3 million people (66.17%). Remember this is an administrative classification, not a measure of built-up area.'}},
  7: {barsTitle: 'Average household size · people per household', barsNote: 'NSO Census 2021 and 2011.',
    bars: [{label: '2011', value: 4.88, max: 5.5, dec: 2}, {label: '2021', value: 4.37, max: 5.5, dec: 2}],
    quiz: {q: 'Compared with 2011, the average household in 2021 was…', options: ['Larger', 'Smaller', 'Exactly the same'], answer: 1, explain: 'It fell from 4.88 people in 2011 to about 4.37 in 2021.'}},
  8: {barsTitle: 'Literacy rate, age 5+ · 2021', barsNote: 'NSO Census 2021. Male–female gap: 14.2 percentage points.',
    bars: [{label: 'All', value: 76.2, max: 100, unit: '%', dec: 1}, {label: 'Male', value: 83.6, max: 100, unit: '%', dec: 1}, {label: 'Female', value: 69.4, max: 100, unit: '%', dec: 1}],
    quiz: {q: 'What was the female literacy rate (age 5+) in Census 2021?', options: ['55.0%', '69.4%', '76.2%', '83.6%'], answer: 1, explain: '69.4% for women, against 83.6% for men and 76.2% overall.'}},
  9: {barsTitle: 'Labour force participation · NLFS 2017/18', barsNote: 'Survey estimate (CBS, 19th ICLS definitions), not a census count.',
    bars: [{label: 'All', value: 38.5, max: 100, unit: '%', dec: 1}, {label: 'Male', value: 53.8, max: 100, unit: '%', dec: 1}, {label: 'Female', value: 26.3, max: 100, unit: '%', dec: 1}],
    quiz: {q: 'In the 2017/18 labour force survey, what share of women were in the labour force?', options: ['11.4%', '26.3%', '38.5%', '53.8%'], answer: 1, explain: '26.3% of women versus 53.8% of men. 11.4% is the overall unemployment rate.'}},
  10: {barsTitle: 'Total fertility rate · births per woman', barsNote: 'NDHS 2022 (urban/rural and 2022) and NDHS 2016. Survey estimates.',
    bars: [{label: '2016', value: 2.3, max: 3, dec: 1}, {label: '2022', value: 2.1, max: 3, dec: 1}, {label: 'Urban 2022', value: 2.0, max: 3, dec: 1}, {label: 'Rural 2022', value: 2.4, max: 3, dec: 1}],
    quiz: {q: 'What was Nepal’s total fertility rate in the 2022 NDHS?', options: ['1.5', '2.1', '2.9', '3.4'], answer: 1, explain: '2.1 births per woman, close to the commonly cited replacement level, down from 2.3 in 2016.'}},
  11: {barsTitle: 'Share of population aged 60+', barsNote: 'NSO Census 2011 and 2021.',
    bars: [{label: '2011', value: 8.13, max: 12, unit: '%', dec: 2}, {label: '2021', value: 10.21, max: 12, unit: '%', dec: 2}],
    quiz: {q: 'The share of people aged 60+ rose from 8.13% in 2011 to…', options: ['6.50%', '10.21%', '12.80%', '15.00%'], answer: 1, explain: 'It reached 10.21% in 2021 as birth and death rates both declined.'}},
  12: {barsTitle: 'Reported disability · % of population', barsNote: 'NSO censuses. Question sets changed between rounds; read trends with care.',
    bars: [{label: '2001', value: 0.46, max: 3, unit: '%', dec: 2}, {label: '2011', value: 1.94, max: 3, unit: '%', dec: 2}, {label: '2021', value: 2.2, max: 3, unit: '%', dec: 2}],
    quiz: {q: 'What share of people reported a disability in Census 2021?', options: ['0.46%', '1.94%', '2.20%', '4.50%'], answer: 2, explain: '2.2% (647,744 people). Definitions and question wording strongly affect disability prevalence.'}},
  13: {barsTitle: 'Census population totals · millions', barsNote: 'CBS/NSO census series as supplied in this project. Boundaries and methods vary across rounds.',
    bars: (pop.census as [number, number][]).map(([y, v]) => ({label: y === 1952 ? '1952/54' : String(y), value: v, max: 30, unit: 'M', dec: 2})),
    quiz: {q: 'What was Nepal’s average annual population growth rate between 2011 and 2021?', options: ['0.92%', '1.35%', '2.10%', '3.00%'], answer: 0, explain: '0.92% a year, the lowest in recent census history. Total population reached 29.16 million.'}},
};
