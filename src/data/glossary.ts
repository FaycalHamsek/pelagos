import type { Lang } from '../lib/i18n';
import { normalizeSearchText, tokenizeSearch } from '../lib/text';

export type GlossaryCategory = 'anatomie' | 'ecologie' | 'conservation' | 'methodes';

export interface GlossaryTerm {
  id: string;
  category: GlossaryCategory;
  term: Record<Lang, string>;
  definition: Record<Lang, string>;
  exampleSpecies?: Record<Lang, string>;
}

export const GLOSSARY_CATEGORIES: Array<{
  key: GlossaryCategory | 'tous';
  label: Record<Lang, string>;
}> = [
  { key: 'tous', label: { fr: 'Tous les termes', en: 'All terms' } },
  { key: 'anatomie', label: { fr: 'Anatomie & Physiologie', en: 'Anatomy & Physiology' } },
  { key: 'ecologie', label: { fr: 'Écologie & Océan', en: 'Ecology & Ocean' } },
  { key: 'conservation', label: { fr: 'Conservation & Droit', en: 'Conservation & Policy' } },
  { key: 'methodes', label: { fr: 'Méthodes Scientifiques', en: 'Research Methods' } },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'elasmobranche',
    category: 'anatomie',
    term: { fr: 'Élasmobranche', en: 'Elasmobranch' },
    definition: {
      fr: 'Sous-classe de poissons cartilagineux regroupant l’ensemble des requins et des raies (dont la raie manta), caractérisés par un squelette sans os calcifiés, 5 à 7 fentes branchiales et des denticules dermiques.',
      en: 'Subclass of cartilaginous fishes uniting all sharks and rays (including manta rays), defined by a boneless cartilaginous skeleton, 5–7 gill slits, and dermal denticles.',
    },
    exampleSpecies: { fr: 'Tous les requins & la raie manta', en: 'All sharks & giant manta ray' },
  },
  {
    id: 'rete-mirabile',
    category: 'anatomie',
    term: { fr: 'Rete mirabile', en: 'Rete mirabile' },
    definition: {
      fr: 'Réseau dense d’artères et de veines disposées à contre-courant qui récupère la chaleur métabolique produite par les muscles afin de réchauffer les organes vitaux dans les eaux froides.',
      en: 'A dense counter-current web of arteries and veins that recycles metabolic muscle heat to keep swimming muscles, eyes, or brains warm in frigid waters.',
    },
    exampleSpecies: { fr: 'Grand requin blanc, mako, thon rouge', en: 'Great white, shortfin mako, bluefin tuna' },
  },
  {
    id: 'endothermie-regionale',
    category: 'anatomie',
    term: { fr: 'Endothermie régionale', en: 'Regional endothermy' },
    definition: {
      fr: 'Capacité rare chez certains poissons pélagiques à maintenir certaines zones du corps (muscles nageurs, cerveau, rétines) jusqu’à 10 à 20 °C au-dessus de la température de l’océan.',
      en: 'Rare physiological ability among elite pelagic fishes to maintain core muscles, brain, or eyes 10–20 °C warmer than surrounding seawater.',
    },
    exampleSpecies: { fr: 'Espadon, thon rouge, lamnidés', en: 'Swordfish, bluefin tuna, lamnid sharks' },
  },
  {
    id: 'ampoules-de-lorenzini',
    category: 'anatomie',
    term: { fr: 'Ampoules de Lorenzini', en: 'Ampullae of Lorenzini' },
    definition: {
      fr: 'Organes électrorécepteurs situés autour du museau des requins et raies, remplis d’un gel conducteur capables de détecter des champs électriques infimes émis par le rythme cardiaque d’une proie enfouie.',
      en: 'Gel-filled electroreceptor pores clustered around the snouts of sharks and rays, able to detect micro-volt electric fields from a hidden prey’s heartbeat.',
    },
    exampleSpecies: { fr: 'Requin-marteau halicorne, grand blanc', en: 'Scalloped hammerhead, great white' },
  },
  {
    id: 'denticules-dermiques',
    category: 'anatomie',
    term: { fr: 'Denticules dermiques', en: 'Dermal denticles' },
    definition: {
      fr: 'Micro-écailles en émail et dentine recouvrant la peau des requins. Leur géométrie en V canalise les micro-turbulences, réduit la traînée hydrodynamique et protège l’épiderme contre les parasites.',
      en: 'Microscopic tooth-like enamel scales covering shark skin whose V-shaped ridges suppress micro-turbulence, reduce drag, and discourage biofouling.',
    },
    exampleSpecies: { fr: 'Requin mako, requin peau bleue', en: 'Shortfin mako, blue shark' },
  },
  {
    id: 'osmoregulation',
    category: 'anatomie',
    term: { fr: 'Osmorégulation', en: 'Osmoregulation' },
    definition: {
      fr: 'Ensemble des mécanismes rénaux et hormonaux régulant l’équilibre en eau et en sels minéraux de l’organisme. Chez le requin-bouledogue, elle permet de passer sans danger de la mer aux fleuves d’eau douce.',
      en: 'Kidney and hormonal regulation balancing internal water and salts, uniquely adaptable in bull sharks so they can transition seamlessly into freshwater rivers.',
    },
    exampleSpecies: { fr: 'Requin-bouledogue', en: 'Bull shark' },
  },
  {
    id: 'ventilation-forcee',
    category: 'anatomie',
    term: { fr: 'Ventilation forcée obligatoire', en: 'Obligate ram ventilation' },
    definition: {
      fr: 'Mode respiratoire imposant à l’animal de nager bouche entrouverte en permanence pour forcer un courant d’eau oxygénée sur ses branchies, contrairement aux espèces benthiques qui pompent l’eau à l’arrêt.',
      en: 'Breathing strategy requiring continuous forward swimming with mouth slightly open to drive oxygenated water over the gills, unlike benthic pump-breathing species.',
    },
    exampleSpecies: { fr: 'Thon rouge, mako, grand requin blanc', en: 'Bluefin tuna, shortfin mako, great white' },
  },
  {
    id: 'rostre',
    category: 'anatomie',
    term: { fr: 'Rostre', en: 'Bill / Rostrum' },
    definition: {
      fr: 'Prolongement osseux ou cartilagineux antérieur de la tête. Chez l’espadon et le voilier, ce rostre sert d’arme de frappe latérale rapide pour étourdir les bancs de poissons.',
      en: 'Elongated anterior projection of the snout. In swordfish and sailfish, the rigid bony bill slashes laterally at high speed to stun schooling prey.',
    },
    exampleSpecies: { fr: 'Espadon, voilier, requin lutin', en: 'Swordfish, sailfish, goblin shark' },
  },
  {
    id: 'branchiospines',
    category: 'anatomie',
    term: { fr: 'Branchiospines (peignes filtrants)', en: 'Gill rakers' },
    definition: {
      fr: 'Structures en peignes portées par les arcs branchiaux qui retiennent le zooplancton microscopique tout en laissant s’échapper l’eau filtrée chez les géants filtreurs.',
      en: 'Comb-like filtering structures lining the gill arches of giant filter feeders, trapping microscopic zooplankton while letting water flow out.',
    },
    exampleSpecies: { fr: 'Requin-baleine, requin-pèlerin, raie manta', en: 'Whale shark, basking shark, manta ray' },
  },
  {
    id: 'convergence-evolutive',
    category: 'ecologie',
    term: { fr: 'Convergence évolutive', en: 'Convergent evolution' },
    definition: {
      fr: 'Phénomène par lequel des lignées très éloignées (comme les requins lamnidés et les thons rouges, séparés depuis 420 millions d’années) développent indépendamment les mêmes solutions anatomiques face aux contraintes de la haute mer.',
      en: 'Independent evolution of remarkably similar anatomy and warm-blooded physiology in distantly related lineages (such as lamnid sharks and bluefin tuna) shaped by open-ocean physics.',
    },
    exampleSpecies: { fr: 'Requin mako & thon rouge', en: 'Shortfin mako & Atlantic bluefin tuna' },
  },
  {
    id: 'pelagique-mesopelagique',
    category: 'ecologie',
    term: { fr: 'Pélagique, mésopélagique & bathypélagique', en: 'Pelagic, mesopelagic & bathypelagic' },
    definition: {
      fr: 'Étages verticaux de la haute mer : épipélagique (0–200 m, zone éclairée), mésopélagique (200–1 000 m, zone crépusculaire) et bathypélagique (au-delà de 1 000 m, obscurité totale).',
      en: 'Vertical depth layers of the open ocean: sunlit epipelagic (0–200 m), twilight mesopelagic (200–1,000 m), and pitch-black bathypelagic (beyond 1,000 m).',
    },
    exampleSpecies: { fr: 'Requin du Groenland, espadon, requin peau bleue', en: 'Greenland shark, swordfish, blue shark' },
  },
  {
    id: 'mesopredateur',
    category: 'ecologie',
    term: { fr: 'Mésoprédateur & cascade trophique', en: 'Mesopredator & trophic cascade' },
    definition: {
      fr: 'Prédateur de niveau intermédiaire régulé par les super-prédateurs. La disparition des grands requins déséquilibre toute la pyramide alimentaire (phénomène de libération des mésoprédateurs).',
      en: 'Mid-level predator kept in check by apex predators. Removing top sharks triggers trophic cascades that destabilize coral reef and pelagic food webs.',
    },
    exampleSpecies: { fr: 'Requins de récif, grands mérous, vivaneaux', en: 'Reef sharks, groupers, snappers' },
  },
  {
    id: 'liste-rouge-uicn',
    category: 'conservation',
    term: { fr: 'Liste Rouge UICN (CR, EN, VU, NT, LC)', en: 'IUCN Red List (CR, EN, VU, NT, LC)' },
    definition: {
      fr: 'Référentiel scientifique mondial évaluant le risque d’extinction des espèces : En danger critique (CR), En danger (EN), Vulnérable (VU), Quasi menacé (NT) et Préoccupation mineure (LC).',
      en: 'Global scientific standard classifying extinction risk: Critically Endangered (CR), Endangered (EN), Vulnerable (VU), Near Threatened (NT), and Least Concern (LC).',
    },
  },
  {
    id: 'cites-annexe-ii',
    category: 'conservation',
    term: { fr: 'CITES (Annexe I & II)', en: 'CITES (Appendix I & II)' },
    definition: {
      fr: 'Convention internationale régulant le commerce d’espèces sauvages. L’inscription à l’Annexe II impose aux États exportateurs de prouver scientifiquement que les captures ne nuisent pas à la survie de l’espèce (avis de commerce non préjudiciable).',
      en: 'International wildlife trade treaty. Appendix II listings require exporting nations to issue science-based Non-Detriment Findings proving harvests are sustainable.',
    },
  },
  {
    id: 'finning',
    category: 'conservation',
    term: { fr: 'Finning (pêche aux ailerons)', en: 'Shark finning' },
    definition: {
      fr: 'Pratique consistant à trancher les nageoires d’un requin en mer puis à rejeter la carcasse par-dessus bord. Interdite dans les eaux européennes mais encore présente dans certaines zones de haute mer mal contrôlées.',
      en: 'Practice of slicing off a shark’s fins at sea and discarding the body overboard. Banned in EU waters, it still occurs across poorly monitored high-seas fisheries.',
    },
  },
  {
    id: 'prises-accessoires',
    category: 'conservation',
    term: { fr: 'Prises accessoires (Bycatch)', en: 'Bycatch' },
    definition: {
      fr: 'Captures accidentelles d’espèces non ciblées (requins bleus, raies mantas, tortues, jeunes espadons) dans les palangres, filets dérivants et sennes de la pêche industrielle.',
      en: 'Unintended capture of non-target marine life (including blue sharks, manta rays, sea turtles, and juvenile swordfish) in industrial longlines and nets.',
    },
  },
  {
    id: 'sanctuaire-requins',
    category: 'conservation',
    term: { fr: 'Sanctuaire marin à requins', en: 'Shark sanctuary' },
    definition: {
      fr: 'Zone économique exclusive entière où toute pêche commerciale ciblant les requins ainsi que le commerce de leurs produits sont interdits (ex. Palaos, Bahamas, Maldives, Polynésie française).',
      en: 'Entire national maritime zone prohibiting all commercial shark fishing and trade in shark products (e.g., Palau, Bahamas, Maldives, French Polynesia).',
    },
  },
  {
    id: 'adne',
    category: 'methodes',
    term: { fr: 'ADNe (ADN environnemental)', en: 'eDNA (Environmental DNA)' },
    definition: {
      fr: 'Fragments génétiques laissés par les animaux marins dans l’eau ou les sédiments (mucus, cellules). Filtrer quelques litres d’eau suffit désormais à détecter la présence d’espèces rares sans jamais les capturer.',
      en: 'Trace genetic material shed into seawater or seabed sediments via mucus and skin cells, allowing biologists to detect rare species from a simple water sample.',
    },
  },
  {
    id: 'telemetrie-acoustique',
    category: 'methodes',
    term: { fr: 'Télémétrie acoustique & satellitaire', en: 'Acoustic & satellite telemetry' },
    definition: {
      fr: 'Pose de balises électroniques miniaturisées enregistrant profondeur, température et trajectoire d’un animal marin sur plusieurs mois ou années pour cartographier ses corridors migratoires.',
      en: 'Miniaturized electronic tags recording depth, temperature, and ocean tracks over months or years to map migratory corridors and diving behavior.',
    },
  },
  {
    id: 'isotopes-stables',
    category: 'methodes',
    term: { fr: 'Isotopes stables (δ13C / δ15N)', en: 'Stable isotopes (δ13C / δ15N)' },
    definition: {
      fr: 'Signatures chimiques mesurées dans les tissus ou les vertèbres qui renseignent sur le régime alimentaire (niveau trophique via δ15N) et les habitats fréquentés au fil des saisons (via δ13C).',
      en: 'Chemical signatures measured in tissues or vertebrae revealing an animal’s trophic level (δ15N) and seasonal habitat migrations (δ13C).',
    },
  },
  {
    id: 'philopatrie-natale',
    category: 'ecologie',
    term: { fr: 'Philopatrie natale', en: 'Natal philopatry' },
    definition: {
      fr: 'Comportement d’une femelle adulte qui revient précisément dans sa zone de naissance (mangrove, baie ou récif) pour mettre bas sa propre portée, parfois plus d’une décennie plus tard.',
      en: 'Tendency of mature females to return to the exact nursery lagoon, mangrove, or reef where they were born to deliver their own offspring.',
    },
    exampleSpecies: { fr: 'Requin-citron, Requin-marteau', en: 'Lemon shark, Hammerhead' },
  },
  {
    id: 'chromatophores',
    category: 'anatomie',
    term: { fr: 'Chromatophores', en: 'Chromatophores' },
    definition: {
      fr: 'Cellules pigmentaires spécialisées permettant à certains grands pélagiques d’allumer instantanément des rayures ou flashs bleu électrique pour communiquer ou désorienter un banc de proies.',
      en: 'Specialized pigment-bearing skin cells that allow billfish to flash bright electric-blue stripes within milliseconds during coordinated hunts.',
    },
    exampleSpecies: { fr: 'Voilier, Makaire bleu', en: 'Sailfish, Atlantic blue marlin' },
  },
  {
    id: 'rostre',
    category: 'anatomie',
    term: { fr: 'Rostre (épée pélagique)', en: 'Rostrum (pelagic bill)' },
    definition: {
      fr: 'Prolongement osseux de la mâchoire supérieure (plat et tranchant chez l’espadon, cylindrique et rugueux chez le makaire et le voilier) utilisé par coups latéraux pour assommer les proies.',
      en: 'Elongated bony extension of the upper jaw (flat and blade-like in swordfish, rounded in marlins and sailfish) used to slash and stun schooling prey.',
    },
    exampleSpecies: { fr: 'Espadon, Voilier, Makaire bleu', en: 'Swordfish, Sailfish, Blue marlin' },
  },
  {
    id: 'cephalofoil',
    category: 'anatomie',
    term: { fr: 'Céphalofoil', en: 'Cephalofoil' },
    definition: {
      fr: 'Extension latérale aplatie de la tête des requins-marteaux qui offre une vision binoculaire à 360°, démultiplie la surface électroréceptrice et agit comme un aileron de manœuvre hydrodynamique.',
      en: 'Hammer-shaped lateral expansion of the head in hammerhead sharks, delivering 360° binocular vision, wide electroreception, and agile lift.',
    },
    exampleSpecies: { fr: 'Requin-marteau halicorne', en: 'Scalloped hammerhead' },
  },
  {
    id: 'ligne-laterale',
    category: 'anatomie',
    term: { fr: 'Ligne latérale', en: 'Lateral line' },
    definition: {
      fr: 'Canal sensoriel courant le long des flancs des poissons et requins, tapissé de neuromastes qui détectent les moindres vibrations, courants et mouvements de proies à distance.',
      en: 'Mechanosensory canal running along the flanks of sharks and fishes, lined with neuromasts that detect pressure waves and prey vibrations from afar.',
    },
  },
  {
    id: 'palangre-pelagique',
    category: 'conservation',
    term: { fr: 'Palangre pélagique (longline)', en: 'Pelagic longline' },
    definition: {
      fr: 'Engin de pêche industrielle pouvant déployer des dizaines de kilomètres de ligne et des milliers d’hameçons en haute mer ; principale source de prises accessoires de requins, makaires et tortues.',
      en: 'Industrial fishing gear deploying tens of kilometers of mainline and thousands of baited hooks across open seas, and the primary driver of pelagic shark and billfish bycatch.',
    },
  },
];

export function filterGlossaryTerms(
  terms: readonly GlossaryTerm[],
  category: GlossaryCategory | 'tous',
  query: string,
  lang: Lang
): GlossaryTerm[] {
  const tokens = tokenizeSearch(query);
  return terms.filter((item) => {
    if (category !== 'tous' && item.category !== category) return false;
    if (tokens.length === 0) return true;
    const haystack = normalizeSearchText(
      `${item.term[lang]} ${item.term.fr} ${item.term.en} ${item.definition[lang]} ${item.exampleSpecies?.[lang] ?? ''}`
    );
    return tokens.every((t) => haystack.includes(t));
  });
}
