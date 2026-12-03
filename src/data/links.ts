/** Verified source pages. Each URL was returned by a search or fetch while building the project. */
export type Link = {label: string; url: string};
export const LINKS: Record<string, Link> = {
  portal: {label: 'NSO Census 2021 results portal', url: 'https://censusresults.nsonepal.gov.np'},
  national: {label: 'NSO Census 2021 National Report (English, PDF)', url: 'https://censusnepal.cbs.gov.np/results/files/result-folder/National%20Report_English.pdf'},
  composition: {label: 'NSO Thematic Report: Population Composition of Nepal (PDF)', url: 'https://censusresults.nsonepal.gov.np/files/result-folder/Final%20Population%20Composition.pdf'},
  caste: {label: 'NSO Report on Caste/ethnicity, Language & Religion (PDF)', url: 'https://censusnepal.cbs.gov.np/results/files/result-folder/Caste%20Ethnicity_report_NPHC_2021.pdf'},
  housing: {label: 'NSO Thematic Report: Housing and Household (PDF)', url: 'https://censusresults.nsonepal.gov.np/files/result-folder/Housing%20Household%20Report.pdf'},
  ndhs: {label: 'DHS Program: Nepal Demographic and Health Survey 2022 materials (PDF)', url: 'https://www.dhsprogram.com/pubs/pdf/DM183/DM183.pdf'},
  nlfs: {label: 'NSO data portal: Nepal Labour Force Survey 2017/18', url: 'https://data.nsonepal.gov.np/dataset/nepal-labour-force-survey-2018'},
  wpp: {label: 'UN DESA: World Population Prospects 2024', url: 'https://www.un.org/development/desa/pd/node/4327'},
  wpp2050: {label: 'UN WPP 2024 medium variant for Nepal (via PopulationPyramid.net)', url: 'https://www.populationpyramid.net/nepal/2050/'},
  history: {label: 'CBS census history by province and district (CityPopulation.de reproduction)', url: 'https://www.citypopulation.de/en/nepal/admin'},
  tables: {label: 'Census 2021 results summarised (Wikipedia, citing NSO)', url: 'https://en.wikipedia.org/wiki/2021_Nepal_census'},
  absent: {label: 'Trend of Absent Population in Nepal (NepJOL)', url: 'https://www.nepjol.info/index.php/bcj/article/view/98828'},
  absentCount: {label: 'Rising Nepal: census total excludes 2,190,592 absentees', url: 'https://risingnepaldaily.com/news/26937'},
  age: {label: 'Kathmandu Post: Nepal is ageing as children’s share shrinks', url: 'https://kathmandupost.com/national/2023/03/25/nepal-is-ageing-as-children-s-share-in-population-shrinks'},
  disability: {label: 'Kathmandu Post: rise in disabled population', url: 'https://kathmandupost.com/national/2023/03/31/accidents-insurgency-blamed-for-rise-in-disabled-population'},
  groups: {label: 'Kathmandu Post: caste/ethnic groups rise to 142', url: 'https://kathmandupost.com/national/2023/06/03/number-of-caste-ethnicity-in-nepal-increases-to-142'},
};
/** Links shown with each chapter's chart. */
export const CHAPTER_LINKS: Record<number, string[]> = {
  4: ['caste', 'groups'], 5: ['national', 'tables'], 7: ['housing', 'national'], 8: ['national', 'tables'], 9: ['nlfs'],
  10: ['ndhs'], 11: ['age', 'composition'], 12: ['disability', 'national'], 13: ['history', 'national'], 14: ['wpp', 'wpp2050'],
};
