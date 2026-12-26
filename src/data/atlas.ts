import type { Lang } from '../lib/i18n';

export type DepthZoneId = 'epipelagic' | 'mesopelagic' | 'bathypelagic';

export interface DepthZoneMeta {
  id: DepthZoneId;
  name: Record<Lang, string>;
  rangeLabel: string;
  minMeters: number;
  maxMeters: number;
  light: Record<Lang, string>;
  temperature: string;
  pressure: string;
  summary: Record<Lang, string>;
}

export const DEPTH_ZONES: DepthZoneMeta[] = [
  {
    id: 'epipelagic',
    name: { fr: 'Zone Épipélagique (Surface)', en: 'Epipelagic Zone (Sunlight)' },
    rangeLabel: '0 – 200 m',
    minMeters: 0,
    maxMeters: 200,
    light: { fr: 'Lumière abondante', en: 'Abundant sunlight' },
    temperature: '12 °C – 30 °C',
    pressure: '1 – 21 atm',
    summary: {
      fr: 'Récifs coralliens, lagons et eaux de surface riches en photosynthèse où chassent la majorité des espèces côtières.',
      en: 'Sunlit coral reefs, lagoons, and surface currents where photosynthesis fuels coastal and reef food webs.',
    },
  },
  {
    id: 'mesopelagic',
    name: { fr: 'Zone Mésopélagique (Crépuscule)', en: 'Mesopelagic Zone (Twilight)' },
    rangeLabel: '200 – 1 000 m',
    minMeters: 200,
    maxMeters: 1000,
    light: { fr: 'Pénombre bleutée', en: 'Fading twilight' },
    temperature: '4 °C – 12 °C',
    pressure: '21 – 101 atm',
    summary: {
      fr: 'Couloir de plongée des grands migrateurs pélagiques (mako, marteau, tigre) à la poursuite des calmars et bancs profonds.',
      en: 'Diving corridor of pelagic hunters (mako, hammerhead, tiger) descending for squid and deep scattering layers.',
    },
  },
  {
    id: 'bathypelagic',
    name: { fr: 'Zone Bathypélagique (Abysses)', en: 'Bathypelagic Zone (Midnight)' },
    rangeLabel: '1 000 – 2 200 m',
    minMeters: 1000,
    maxMeters: 2200,
    light: { fr: 'Obscurité totale', en: 'Perpetual darkness' },
    temperature: '-1 °C – 4 °C',
    pressure: '101 – 221 atm',
    summary: {
      fr: 'Royaume glacial et silencieux où survivent des lignées anciennes au métabolisme ralenti comme le requin du Groenland et le requin lutin.',
      en: 'Frigid, high-pressure realm of slow-metabolism ancient lineages like the Greenland shark and goblin shark.',
    },
  },
];

export type OceanRegionId =
  | 'arctic-north-atlantic'
  | 'tropical-atlantic'
  | 'indo-pacific'
  | 'polynesia-pacific'
  | 'global-pelagic';

export interface OceanRegionMeta {
  id: OceanRegionId;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
  svgCoords: { cx: number; cy: number; rx: number; ry: number };
}

export const OCEAN_REGIONS: OceanRegionMeta[] = [
  {
    id: 'arctic-north-atlantic',
    name: { fr: 'Arctique & Atlantique Nord', en: 'Arctic & North Atlantic' },
    summary: {
      fr: 'Eaux glaciales profondes et courants froids abritant les géants les plus longévifs de la planète.',
      en: 'Sub-zero polar basins and cold currents home to Earth’s longest-lived vertebrates.',
    },
    svgCoords: { cx: 365, cy: 95, rx: 85, ry: 42 },
  },
  {
    id: 'tropical-atlantic',
    name: { fr: 'Atlantique Tropical & Caraïbes', en: 'Tropical Atlantic & Caribbean' },
    summary: {
      fr: 'Récifs coralliens, herbiers et sanctuaires historiques tels que les Bahamas.',
      en: 'Warm coral shelves, seagrass beds, and pioneering sanctuaries such as the Bahamas.',
    },
    svgCoords: { cx: 342, cy: 202, rx: 64, ry: 42 },
  },
  {
    id: 'indo-pacific',
    name: { fr: 'Indo-Pacifique & Mer Rouge', en: 'Indo-Pacific & Red Sea' },
    summary: {
      fr: 'Épicentre mondial de la biodiversité corallienne, foyer du requin-zèbre et du requin à pointes noires.',
      en: 'Global epicenter of reef biodiversity, home to zebra sharks and blacktip reef sharks.',
    },
    svgCoords: { cx: 655, cy: 274, rx: 95, ry: 42 },
  },
  {
    id: 'polynesia-pacific',
    name: { fr: 'Pacifique Tropical & Polynésie', en: 'Tropical Pacific & Polynesia' },
    summary: {
      fr: 'Atolls préservés, monts sous-marins (Cocos, Galápagos) et plus grands sanctuaires marins au monde.',
      en: 'Pristine atolls, seamount highways (Cocos, Galápagos), and Earth’s largest shark sanctuaries.',
    },
    svgCoords: { cx: 108, cy: 256, rx: 82, ry: 50 },
  },
  {
    id: 'global-pelagic',
    name: { fr: 'Haute Mer & Talus Continentaux', en: 'Open Ocean & Continental Slopes' },
    summary: {
      fr: 'Autoroutes transocéaniques parcourues par les grands migrateurs et les chasseurs des grands fonds.',
      en: 'Transoceanic corridors traveled by apex pelagic cruisers and deep-slope ambush hunters.',
    },
    svgCoords: { cx: 480, cy: 325, rx: 120, ry: 45 },
  },
];

export interface SharkSanctuary {
  id: string;
  shortLabel: Record<Lang, string>;
  name: Record<Lang, string>;
  yearEstablished: number;
  areaDisplay: Record<Lang, string>;
  regionId: OceanRegionId;
  x: number;
  y: number;
  highlight: Record<Lang, string>;
}

export const SHARK_SANCTUARIES: SharkSanctuary[] = [
  {
    id: 'bahamas',
    shortLabel: { fr: 'BAHAMAS', en: 'BAHAMAS' },
    name: { fr: 'Sanctuaire des Bahamas', en: 'Bahamas Shark Sanctuary' },
    yearEstablished: 2011,
    areaDisplay: { fr: '630 000 km²', en: '630,000 km²' },
    regionId: 'tropical-atlantic',
    x: 272,
    y: 174,
    highlight: {
      fr: 'Interdiction totale de la pêche commerciale aux requins ; modèle mondial d’écotourisme durable.',
      en: 'Full commercial shark fishing ban; global blueprint for sustainable marine ecotourism.',
    },
  },
  {
    id: 'polynesia',
    shortLabel: { fr: 'POLYNÉSIE', en: 'POLYNESIA' },
    name: { fr: 'Sanctuaire de Polynésie française', en: 'French Polynesia Sanctuary' },
    yearEstablished: 2006,
    areaDisplay: { fr: '4,8 millions km²', en: '4.8 million km²' },
    regionId: 'polynesia-pacific',
    x: 92,
    y: 288,
    highlight: {
      fr: 'L’une des plus vastes zones protégées au monde, sanctuarisant toutes les espèces de requins.',
      en: 'One of Earth’s largest protected marine zones, safeguarding all shark species year-round.',
    },
  },
  {
    id: 'palau',
    shortLabel: { fr: 'PALAOS', en: 'PALAU' },
    name: { fr: 'Sanctuaire des Palaos', en: 'Palau Shark Sanctuary' },
    yearEstablished: 2009,
    areaDisplay: { fr: '600 000 km²', en: '600,000 km²' },
    regionId: 'indo-pacific',
    x: 742,
    y: 224,
    highlight: {
      fr: 'Premier sanctuaire national pour requins créé au monde, démontrant qu’un requin vivant rapporte 100× plus.',
      en: 'The world’s first national shark sanctuary, proving a living reef shark generates far greater economic value.',
    },
  },
  {
    id: 'maldives',
    shortLabel: { fr: 'MALDIVES', en: 'MALDIVES' },
    name: { fr: 'Sanctuaire des Maldives', en: 'Maldives Shark Sanctuary' },
    yearEstablished: 2010,
    areaDisplay: { fr: '900 000 km²', en: '900,000 km²' },
    regionId: 'indo-pacific',
    x: 582,
    y: 224,
    highlight: {
      fr: 'Protection intégrale des récifs et passes océaniques pour les requins gris, baleines et marteaux.',
      en: 'Comprehensive reef and channel protection sheltering reef sharks, whale sharks, and hammerheads.',
    },
  },
  {
    id: 'galapagos',
    shortLabel: { fr: 'GALÁPAGOS', en: 'GALÁPAGOS' },
    name: { fr: 'Réserve Marine des Galápagos', en: 'Galápagos Marine Reserve' },
    yearEstablished: 1998,
    areaDisplay: { fr: '138 000 km²', en: '138,000 km²' },
    regionId: 'polynesia-pacific',
    x: 204,
    y: 254,
    highlight: {
      fr: 'Plus forte biomasse de requins connue au monde autour des îles Darwin et Wolf, reliée au corridor de Cocos.',
      en: 'Highest documented shark biomass on Earth around Darwin and Wolf islands, linked to the Cocos swimway.',
    },
  },
  {
    id: 'revillagigedo',
    shortLabel: { fr: 'REVILLAGIGEDO', en: 'REVILLAGIGEDO' },
    name: { fr: 'Parc National de Revillagigedo', en: 'Revillagigedo National Park' },
    yearEstablished: 2017,
    areaDisplay: { fr: '148 000 km²', en: '148,000 km²' },
    regionId: 'polynesia-pacific',
    x: 158,
    y: 194,
    highlight: {
      fr: 'Plus grande réserve marine sans pêche d’Amérique du Nord : refuge des raies mantas géantes, thons et requins soyeux.',
      en: 'North America’s largest no-take marine reserve, serving as a sanctuary for giant manta rays, tunas, and pelagic sharks.',
    },
  },
];

export interface SpeciesAtlasEntry {
  minDepthMeters: number;
  maxDepthMeters: number;
  depthZones: DepthZoneId[];
  regions: OceanRegionId[];
}

export const SPECIES_ATLAS_META: Record<string, SpeciesAtlasEntry> = {
  'great-white': {
    minDepthMeters: 0,
    maxDepthMeters: 1200,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['global-pelagic', 'arctic-north-atlantic', 'polynesia-pacific'],
  },
  'scalloped-hammerhead': {
    minDepthMeters: 0,
    maxDepthMeters: 1000,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['polynesia-pacific', 'tropical-atlantic', 'indo-pacific', 'global-pelagic'],
  },
  'whale-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 1900,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['indo-pacific', 'tropical-atlantic', 'polynesia-pacific', 'global-pelagic'],
  },
  'tiger-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 1100,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific'],
  },
  'nurse-shark': {
    minDepthMeters: 1,
    maxDepthMeters: 130,
    depthZones: ['epipelagic'],
    regions: ['tropical-atlantic'],
  },
  'greenland-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 2200,
    depthZones: ['mesopelagic', 'bathypelagic'],
    regions: ['arctic-north-atlantic'],
  },
  'shortfin-mako': {
    minDepthMeters: 0,
    maxDepthMeters: 740,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['global-pelagic', 'arctic-north-atlantic', 'tropical-atlantic'],
  },
  'blacktip-reef': {
    minDepthMeters: 0,
    maxDepthMeters: 75,
    depthZones: ['epipelagic'],
    regions: ['indo-pacific', 'polynesia-pacific'],
  },
  'zebra-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 90,
    depthZones: ['epipelagic'],
    regions: ['indo-pacific'],
  },
  'goblin-shark': {
    minDepthMeters: 100,
    maxDepthMeters: 1300,
    depthZones: ['mesopelagic', 'bathypelagic'],
    regions: ['global-pelagic', 'indo-pacific', 'arctic-north-atlantic'],
  },
  'pelagic-thresher': {
    minDepthMeters: 0,
    maxDepthMeters: 300,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['indo-pacific', 'polynesia-pacific'],
  },
  'blue-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 1000,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['arctic-north-atlantic', 'tropical-atlantic', 'global-pelagic'],
  },
  'bull-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 150,
    depthZones: ['epipelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific'],
  },
  'basking-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 1200,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['arctic-north-atlantic', 'global-pelagic'],
  },
  swordfish: {
    minDepthMeters: 0,
    maxDepthMeters: 900,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific', 'global-pelagic'],
  },
  sailfish: {
    minDepthMeters: 0,
    maxDepthMeters: 200,
    depthZones: ['epipelagic'],
    regions: ['indo-pacific', 'polynesia-pacific'],
  },
  'bluefin-tuna': {
    minDepthMeters: 0,
    maxDepthMeters: 1000,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['arctic-north-atlantic', 'tropical-atlantic', 'global-pelagic'],
  },
  'manta-ray': {
    minDepthMeters: 0,
    maxDepthMeters: 1200,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific', 'global-pelagic'],
  },
  'oceanic-whitetip': {
    minDepthMeters: 0,
    maxDepthMeters: 1080,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific', 'global-pelagic'],
  },
  'lemon-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 90,
    depthZones: ['epipelagic'],
    regions: ['tropical-atlantic', 'polynesia-pacific'],
  },
  'leopard-shark': {
    minDepthMeters: 0,
    maxDepthMeters: 90,
    depthZones: ['epipelagic'],
    regions: ['polynesia-pacific'],
  },
  'blue-marlin': {
    minDepthMeters: 0,
    maxDepthMeters: 800,
    depthZones: ['epipelagic', 'mesopelagic'],
    regions: ['tropical-atlantic', 'global-pelagic'],
  },
  'yellowfin-tuna': {
    minDepthMeters: 0,
    maxDepthMeters: 1160,
    depthZones: ['epipelagic', 'mesopelagic', 'bathypelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific', 'global-pelagic'],
  },
  'spotted-eagle-ray': {
    minDepthMeters: 0,
    maxDepthMeters: 80,
    depthZones: ['epipelagic'],
    regions: ['tropical-atlantic', 'indo-pacific', 'polynesia-pacific'],
  },
};

export function filterSpeciesByDepthZone(zone: DepthZoneId | 'all'): string[] {
  if (zone === 'all') return Object.keys(SPECIES_ATLAS_META);
  return Object.entries(SPECIES_ATLAS_META)
    .filter(([, meta]) => meta.depthZones.includes(zone))
    .map(([key]) => key);
}

export function filterSpeciesByOceanRegion(region: OceanRegionId | 'all'): string[] {
  if (region === 'all') return Object.keys(SPECIES_ATLAS_META);
  return Object.entries(SPECIES_ATLAS_META)
    .filter(([, meta]) => meta.regions.includes(region))
    .map(([key]) => key);
}
