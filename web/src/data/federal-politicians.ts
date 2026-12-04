export const axes = [
  { name: 'Taxes & Public Services', ends: 'Higher taxes / more services ↔ lower taxes / fewer services', topics: 'Taxation, redistribution and public services.' },
  { name: 'Markets & Regulation', ends: 'More regulation / intervention ↔ freer markets / deregulation', topics: 'Competition, consumer protection and business regulation.' },
  { name: 'Civil Liberties & State Authority', ends: 'Civil liberties / less state power ↔ state authority / security', topics: 'Privacy, surveillance, policing and due process.' },
  { name: 'Social Values', ends: 'Progressive social policy ↔ traditional social values', topics: 'Social institutions and cultural policy; abortion and transgender policy are assessed separately.' },
  { name: 'Climate & Energy', ends: 'Aggressive decarbonisation ↔ fossil fuel continuity', topics: 'Emissions targets, energy sources and transition policy.' },
  { name: 'Immigration & Borders', ends: 'Open / welcoming ↔ restrictive / enforcement-focused', topics: 'Asylum policy, visa pathways and enforcement are distinct subtopics.' },
  { name: 'Abortion Policy', ends: 'Broad access / fewer restrictions ↔ restricted access', topics: 'Access, legal restrictions and service provision.' },
  { name: 'Transgender Rights & Policy', ends: 'Recognition / rights ↔ restrictions on recognition / rights', topics: 'Legal recognition, discrimination protections and access to services.' },
] as const;
export type EvidenceSource = { source: string; url: string; date: string; rationale: string };
export type Assessment = ({ score: number } & EvidenceSource) | { score: null } | { conflicting: true; sources: [EvidenceSource, EvidenceSource, ...EvidenceSource[]] };
const known = (score: number, date: string, source: string, url: string, rationale: string): Assessment => ({ score, date, source, url, rationale });
const build = (entries: Record<number, Assessment>): Assessment[] => axes.map((_, i) => entries[i] ?? { score: null });
export const politicians = [
 { name: 'Anthony Albanese', role: 'Prime Minister; Labor member for Grayndler', profile: 'https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=R36', assessments: build({
  4: known(-50, '18 September 2025', 'Prime Minister: 2035 climate target', 'https://www.pm.gov.au/media/setting-australias-2035-climate-change-target', 'A 62–70% emissions reduction target by 2035 supports substantial decarbonisation; it does not establish support for ending all fossil fuels.')
 }) },
 { name: 'Angus Taylor', role: 'Opposition Leader; Liberal member for Hume', profile: 'https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=231027', assessments: build({
  0: known(50, '26 November 2026', 'Taylor: address to the House on the economy', 'https://www.liberal.org.au/2026/11/26/address-to-the-house-of-representatives-economy', 'Calls for recurring income tax cuts and lower spending; this does not describe all public services.'),
  4: known(50, '28 July 2026', 'Taylor: oil refinery and carbon policy', 'https://www.liberal.org.au/2026/07/28/labor-must-scrap-carbon-tax-to-make-wa-oil-refinery-a-reality', 'Calls to scrap net zero, indicating less intervention for decarbonisation; it does not establish a position on every energy source.')
 }) },
 { name: 'Larissa Waters', role: 'Greens senator for Queensland', profile: 'https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=192970', assessments: build({
  0: known(-50, '13 March 2026', 'Waters: property tax concessions', 'https://greens.org.au/news/media-release/labor-wasted-billions-property-tax-breaks', 'Calls to end property investor tax concessions and redirect funds into public and affordable housing.'),
  4: known(-75, '15 September 2025', 'Waters: National Climate Risk Assessment', 'https://cdn.greens.org.au/news/media-release/chilling-revelations-national-climate-risk-assessment-make-net-zero-2035', 'Calls for net zero by 2035 and criticises new coal and gas projects, indicating stronger decarbonisation.'),
  6: known(-50, '20 July 2022', 'Waters: abortion in public hospitals', 'https://greens.org.au/news/media-release/abortion-should-be-available-public-hospitals', 'Calls for public hospital provision and reduced cost barriers, without establishing a view on every restriction.')
 }) },
 { name: 'David Pocock', role: 'Independent senator for the Australian Capital Territory', profile: 'https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=256136', assessments: build({
  4: known(-75, '31 May 2023', 'Pocock: 75% emissions reduction by 2035', 'https://www.davidpocock.com.au/from_laggard_to_leader_australia_s_time_to_shine_in_climate_action', 'Calls for a 75% reduction target by 2035 and rapid transition to a low-carbon economy.')
 }) },
 { name: 'Pauline Hanson', role: 'One Nation senator for Queensland', profile: 'https://www.aph.gov.au/Senators_and_Members/Parliamentarian?MPID=BK6', assessments: build({
  5: known(75, '11 February 2025', 'Hanson: immigration policy announcement', 'https://onenation.org.au/news/deport-illegal-immigrants', 'Calls for lower visa intake, deportations and temporary protection visas: visa pathways, enforcement and asylum respectively.')
 }) },
];


