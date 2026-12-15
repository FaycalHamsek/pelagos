import type { Lang } from '../lib/i18n';

export interface MythQuizQuestion {
  id: string;
  statement: Record<Lang, string>;
  /** true = Vrai / True, false = Faux / False */
  answer: boolean;
  explanation: Record<Lang, string>;
  source: string;
}

export const MYTH_QUIZ_QUESTIONS: MythQuizQuestion[] = [
  {
    id: 'stop-swimming',
    statement: {
      fr: 'Tous les requins meurent d’asphyxie s’ils arrêtent de nager.',
      en: 'All sharks suffocate and die if they stop swimming.',
    },
    answer: false,
    explanation: {
      fr: 'Faux : seules certaines espèces pélagiques (comme le grand requin blanc ou le mako) dépendent de la ventilation par choc. La majorité des requins benthiques, comme le requin nourrice ou le requin-zèbre, respirent immobiles par pompage buccal.',
      en: 'False: only certain pelagic species (such as great whites and makos) rely on ram ventilation. Many bottom-dwelling sharks, including nurse sharks and zebra sharks, actively pump water over their gills while resting motionless.',
    },
    source: 'NOAA Fisheries / Biology of Sharks',
  },
  {
    id: 'older-than-trees',
    statement: {
      fr: 'Les requins sillonnent les océans depuis plus longtemps que l’apparition des premiers arbres sur Terre.',
      en: 'Sharks have inhabited Earth’s oceans longer than trees have existed on land.',
    },
    answer: true,
    explanation: {
      fr: 'Vrai : les plus anciens fossiles d’écailles de requins remontent à environ 420–450 millions d’années, bien avant l’apparition des premiers arbres (~350 millions d’années) et des dinosaures.',
      en: 'True: the earliest shark scale fossils date back roughly 420–450 million years, predating both the first trees (~350 million years ago) and dinosaurs.',
    },
    source: 'Natural History Museum London',
  },
  {
    id: 'no-cancer',
    statement: {
      fr: 'Grâce à leur squelette cartilagineux, les requins ne peuvent pas développer de cancer.',
      en: 'Thanks to their cartilaginous skeletons, sharks are immune to cancer.',
    },
    answer: false,
    explanation: {
      fr: 'Faux : des dizaines de tumeurs bénignes et malignes (y compris des chondromes du cartilage) ont été scientifiquement documentées chez de nombreuses espèces de requins.',
      en: 'False: dozens of benign and malignant tumors—including tumors of the cartilage itself—have been scientifically documented across multiple shark species.',
    },
    source: 'Cancer Research / Ostrander et al.',
  },
  {
    id: 'greenland-centuries',
    statement: {
      fr: 'Certains requins du Groenland vivants aujourd’hui étaient déjà nés au XVIIe siècle.',
      en: 'Some Greenland sharks alive today were already swimming in the 1600s.',
    },
    answer: true,
    explanation: {
      fr: 'Vrai : la datation au radiocarbone du noyau du cristallin a révélé des espérances de vie estimées entre 270 et 400 ans, faisant de Somniosus microcephalus le vertébré le plus longévif connu.',
      en: 'True: radiocarbon dating of eye-lens proteins revealed estimated lifespans of 270 to 400 years, making Somniosus microcephalus the longest-lived vertebrate known to science.',
    },
    source: 'Science — Nielsen et al. (2016)',
  },
  {
    id: 'hammerhead-breath',
    statement: {
      fr: 'Le requin marteau halicorne retient sa respiration en fermant ses branchies lors de ses plongées profondes.',
      en: 'Scalloped hammerheads hold their breath by closing their gills during deep cold dives.',
    },
    answer: true,
    explanation: {
      fr: 'Vrai : des capteurs biologiques posés à Hawaï ont prouvé qu’il suspend sa ventilation branchiale jusqu’à 20 minutes dans les eaux froides à 800 m pour éviter que son sang ne se refroidisse.',
      en: 'True: biologgers deployed off Hawaii proved they shut gill ventilation for up to 20 minutes during 800 m dives into frigid water to preserve core body heat.',
    },
    source: 'Science — Royer et al. (2023)',
  },
  {
    id: 'human-prey',
    statement: {
      fr: 'Les requins identifient naturellement la chair humaine comme une proie privilégiée.',
      en: 'Sharks naturally target human flesh as a preferred food source.',
    },
    answer: false,
    explanation: {
      fr: 'Faux : l’humain ne fait pas partie de leur régime alimentaire. Les rares morsures sont le plus souvent exploratoires, et on compte moins de 10 décès humains par an dans le monde contre environ 100 millions de requins tués par la pêche.',
      en: 'False: humans are not part of any shark’s natural diet. Rare bites are overwhelmingly exploratory, averaging fewer than 10 human fatalities per year globally versus roughly 100 million sharks killed annually.',
    },
    source: 'International Shark Attack File (ISAF)',
  },
  {
    id: 'zebra-parthenogenesis',
    statement: {
      fr: 'Une femelle requin-zèbre peut donner naissance à des petits viables sans fécondation par un mâle.',
      en: 'A female zebra shark can give birth to viable pups without male fertilization.',
    },
    answer: true,
    explanation: {
      fr: 'Vrai : la parthénogenèse a été confirmée génétiquement chez le requin-zèbre (Stegostoma tigrinum) ainsi que chez quelques autres espèces de requins.',
      en: 'True: parthenogenesis has been genetically confirmed in zebra sharks (Stegostoma tigrinum) as well as a handful of other elasmobranch species.',
    },
    source: 'Scientific Reports — Dudgeon et al. (2017)',
  },
];

export interface QuizEvaluation {
  score: number;
  total: number;
  percentage: number;
  tier: 'expert' | 'explorer' | 'initiate';
  heading: string;
  message: string;
}

export function evaluateQuizScore(score: number, total: number, lang: Lang): QuizEvaluation {
  const safeTotal = Math.max(1, total);
  const percentage = Math.round((score / safeTotal) * 100);

  if (percentage >= 85) {
    return {
      score,
      total,
      percentage,
      tier: 'expert',
      heading: lang === 'fr' ? 'Regard de Biologiste Marin' : 'Marine Biologist’s Eye',
      message:
        lang === 'fr'
          ? 'Aucun cliché hollywoodien ne vous résiste : vous maîtrisez la réalité scientifique des squales.'
          : 'No Hollywood myth gets past you—you see sharks clearly through the lens of marine science.',
    };
  }

  if (percentage >= 55) {
    return {
      score,
      total,
      percentage,
      tier: 'explorer',
      heading: lang === 'fr' ? 'Explorateur Averti' : 'Seasoned Ocean Explorer',
      message:
        lang === 'fr'
          ? 'Solide intuition scientifique ! Quelques subtilités abyssales méritent encore une plongée dans l’Atlas.'
          : 'Strong scientific instincts—just a few deep-sea surprises left to explore in the Atlas.',
    };
  }

  return {
    score,
    total,
    percentage,
    tier: 'initiate',
    heading: lang === 'fr' ? 'Première Plongée' : 'First Dive',
    message:
      lang === 'fr'
        ? 'Les idées reçues ont la vie dure ! Parcourez nos 10 fiches espèces et nos dossiers pour redécouvrir les requins.'
        : 'Old ocean myths die hard! Explore our 10 species profiles and dossiers to see sharks anew.',
  };
}
