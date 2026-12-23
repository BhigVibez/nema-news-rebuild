export interface MdaItem {
  name: string;
  shortName?: string;
  role: string;
  logo: string;
  url: string;
  internal?: boolean;
}

export const MDAS: MdaItem[] = [
  { name: 'NEMA', shortName: 'NEMA', role: 'National Emergency Management Agency', logo: '/logos/nema.png', url: 'https://nema.gov.ng/' },
  { name: 'NiMet', shortName: 'NiMet', role: 'Nigerian Meteorological Agency', logo: '/logos/nimet.png', url: 'https://nimet.gov.ng/' },
  { name: 'NIHSA', shortName: 'NIHSA', role: 'Nigeria Hydrological Services Agency', logo: '/logos/nihsa.png', url: 'https://nihsa.gov.ng/' },
  { name: 'NASRDA', shortName: 'NASRDA', role: 'National Space Research and Development Agency', logo: '/logos/nasrda.png', url: 'https://nasrda.gov.ng/' },
  { name: 'NCC', shortName: 'NCC', role: 'Nigerian Communications Commission', logo: '/logos/ncc.png', url: '/mda/ncc', internal: true },
  { name: 'NCDC', shortName: 'NCDC', role: 'Nigeria Centre for Disease Control', logo: '/logos/ncdc.jpg', url: 'https://ncdc.gov.ng/' },
  { name: 'Federal Ministry of Health & Social Welfare', shortName: 'Health', role: 'Health emergencies & epidemic response', logo: '/logos/fmoh.png', url: 'https://health.gov.ng/' },
  { name: 'Federal Ministry of Environment', shortName: 'Environment', role: 'Environment, drought & climate risk', logo: '/logos/fmenv.png', url: 'https://environment.gov.ng/' },
  { name: 'Federal Ministry of Water Resources', shortName: 'Water', role: 'Dams, reservoirs & flood routing', logo: '/logos/fmwr.webp', url: 'https://waterresources.gov.ng/' },
  { name: 'Federal Ministry of Agriculture & Food Security', shortName: 'Agriculture', role: 'Food security & livestock support', logo: '/logos/fmagric.png', url: 'https://agriculture.gov.ng/' },
  { name: 'FRSC', shortName: 'FRSC', role: 'Federal Road Safety Corps', logo: '/logos/frsc.png', url: 'https://frsc.gov.ng/' },
  { name: 'NSCDC', shortName: 'NSCDC', role: 'Nigeria Security & Civil Defence Corps', logo: '/logos/nscdc.png', url: 'https://nscdc.gov.ng/' },
  { name: 'NOA', shortName: 'NOA', role: 'National Orientation Agency', logo: '/logos/noa.png', url: 'https://www.noa.gov.ng/' },
  { name: 'ECOWAS', shortName: 'ECOWAS', role: 'Economic Community of West African States', logo: '/logos/ecowas.png', url: 'https://www.ecowas.int/' },
];
