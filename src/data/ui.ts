import type { Lang } from '../lib/i18n';

export interface UiDictionary {
  siteTagline: string;
  issueLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchEmptyPrompt: string;
  searchNoResults: string;
  closeLabel: string;
  menuLabel: string;
  switchLangLabel: string;
  themeToggleLabel: string;
  themeDarkLabel: string;
  themeLightLabel: string;
  navAriaLabel: string;
  videoPlayerAriaLabel: string;
  dispatchBannerLabel: string;
  atlasNavLabel: string;
  atlasTag: string;
  atlasTitle: string;
  atlasSubtitle: string;
  atlasCtaLabel: string;
  rssLabel: string;
  coverTag: string;
  readFullArticle: string;
  editorsChoices: string;
  viewAllStories: string;
  scienceDispatches: string;
  scienceDispatchesSubtitle: string;
  viewAllDispatches: string;
  speciesPreviewTitle: string;
  speciesPreviewSubtitle: string;
  exploreIndex: string;
  openComparator: string;
  dossiersTitle: string;
  readDossier: string;
  newsletterHeading: string;
  newsletterBody: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  newsletterInvalid: string;
  newsletterConfirmedPrefix: string;
  newsletterReset: string;
  speciesPageTitle: string;
  speciesPageSubtitle: string;
  speciesCountUnit: string;
  filterAll: string;
  filterSearchPlaceholder: string;
  filterIucnAll: string;
  sortLabel: string;
  sortName: string;
  sortLengthDesc: string;
  sortLengthAsc: string;
  sortThreatDesc: string;
  noSpeciesMatch: string;
  resetFilters: string;
  comparatorTag: string;
  comparatorTitle: string;
  comparatorSubtitle: string;
  comparatorDiverLabel: string;
  comparatorShowAll: string;
  comparatorReset: string;
  comparatorMaxLength: string;
  factSheetTitle: string;
  factScientificName: string;
  factTaxonomy: string;
  factIucn: string;
  factMaxLength: string;
  factMaxDepth: string;
  factLifespan: string;
  factDiet: string;
  factDistribution: string;
  readingTimePrefix: string;
  readingTimeUnit: string;
  byPrefix: string;
  backToSpecies: string;
  backToDispatches: string;
  backToHome: string;
  relatedSpeciesTitle: string;
  relatedDispatchesTitle: string;
  relatedDossiersTitle: string;
  mentioningSpeciesTitle: string;
  studyBoxTitle: string;
  studyOriginalTitle: string;
  studyJournal: string;
  studyYear: string;
  studyPipelineEditorial: string;
  studyPipelineAutomated: string;
  studyReadOriginal: string;
  studySpeciesMentioned: string;
  dispatchesPageTag: string;
  dispatchesPageTitle: string;
  dispatchesPageSubtitle: string;
  dispatchesSearchPlaceholder: string;
  noDispatchesMatch: string;
  podcastPageTag: string;
  podcastPageTitle: string;
  podcastPageSubtitle: string;
  podcastFormatAll: string;
  podcastFormatDoc: string;
  podcastFormatReport: string;
  podcastFormatAudio: string;
  watchOnYoutube: string;
  videoBlockedNotice: string;
  libraryPageTag: string;
  libraryPageTitle: string;
  libraryPageSubtitle: string;
  bookConsult: string;
  notFoundTag: string;
  notFoundTitle: string;
  notFoundBody: string;
  footerManifesto: string;
  copyright: string;
  searchTypeLabels: {
    espece: string;
    actualite: string;
    dossier: string;
    video: string;
    livre: string;
  };
}

export const UI: Record<Lang, UiDictionary> = {
  fr: {
    siteTagline: 'Revue & Encyclopédie • Requins & Grands Pélagiques',
    issueLabel: 'Édition 2026 • Biologie, Science & Océan',
    searchLabel: 'Rechercher',
    searchPlaceholder: 'Rechercher une espèce, une étude, un dossier, un livre…',
    searchEmptyPrompt: 'Tapez un mot-clé : requin blanc, génome, marteau, conservation…',
    searchNoResults: 'Aucun résultat trouvé pour cette recherche.',
    closeLabel: 'Fermer',
    menuLabel: 'Menu',
    switchLangLabel: 'Passer en anglais',
    themeToggleLabel: 'Changer le thème clair ou sombre',
    themeDarkLabel: 'Nuit',
    themeLightLabel: 'Jour',
    navAriaLabel: 'Navigation principale',
    videoPlayerAriaLabel: 'Lecteur vidéo',
    dispatchBannerLabel: 'CHRONIQUE SCIENTIFIQUE PELAGOS',
    atlasNavLabel: 'Atlas',
    atlasTag: 'Atlas Océanique',
    atlasTitle: 'Profondeurs & Sanctuaires',
    atlasSubtitle:
      'Explorez la colonne d’eau de la surface jusqu’aux abysses et parcourez la carte mondiale des habitats et sanctuaires à requins.',
    atlasCtaLabel: "Explorer l'Atlas",
    rssLabel: 'Flux RSS',
    coverTag: 'En Couverture',
    readFullArticle: "Lire l'article complet",
    editorsChoices: 'Les Favoris de la Rédaction',
    viewAllStories: "Voir l'index complet",
    scienceDispatches: 'Chroniques Scientifiques',
    scienceDispatchesSubtitle:
      'La recherche marine récente vulgarisée, sourcée et reliée aux fiches de l’encyclopédie.',
    viewAllDispatches: 'Toutes les chroniques',
    speciesPreviewTitle: "L'Index des Espèces",
    speciesPreviewSubtitle:
      'Quatorze requins et quatre grands pélagiques emblématiques, des récifs coralliens aux abysses arctiques.',
    exploreIndex: "Explorer l'index complet",
    openComparator: 'Comparateur de tailles',
    dossiersTitle: 'Grands Dossiers',
    readDossier: 'Lire le dossier',
    newsletterHeading: "Recevez le meilleur de l'Océan.",
    newsletterBody:
      'Rejoignez la communauté PELAGOS avec notre lettre éditoriale hebdomadaire : découvertes scientifiques vulgarisées, fiches espèces et enjeux marins.',
    newsletterPlaceholder: 'Votre adresse email…',
    newsletterButton: "S'abonner",
    newsletterInvalid: 'Veuillez saisir une adresse email valide.',
    newsletterConfirmedPrefix: 'Inscription enregistrée pour',
    newsletterReset: 'Modifier',
    speciesPageTitle: "L'Index des Espèces",
    speciesPageSubtitle:
      'Quatorze requins et quatre grands pélagiques (espadon, voilier, thon rouge, raie manta) pour comprendre la diversité du grand large.',
    speciesCountUnit: 'espèces répertoriées',
    filterAll: 'Tous',
    filterSearchPlaceholder: 'Filtrer par nom, nom latin, famille…',
    filterIucnAll: 'Statut UICN : Tous',
    sortLabel: 'Trier',
    sortName: 'Ordre alphabétique',
    sortLengthDesc: 'Plus grand au plus petit',
    sortLengthAsc: 'Plus petit au plus grand',
    sortThreatDesc: 'Plus menacé en premier',
    noSpeciesMatch: 'Aucune espèce ne correspond à ces critères.',
    resetFilters: 'Réinitialiser les filtres',
    comparatorTag: 'Échelle Anatomique',
    comparatorTitle: 'Comparateur de Tailles',
    comparatorSubtitle:
      'Sélectionnez les espèces ci-dessous pour comparer leur longueur maximale à l’échelle face à un plongeur humain de 1,80 m.',
    comparatorDiverLabel: 'Plongeur humain (référence)',
    comparatorShowAll: 'Tout afficher',
    comparatorReset: 'Sélection initiale',
    comparatorMaxLength: 'Longueur max.',
    factSheetTitle: 'Fiche Scientifique',
    factScientificName: 'Nom scientifique',
    factTaxonomy: 'Ordre & Famille',
    factIucn: 'Statut UICN',
    factMaxLength: 'Longueur max.',
    factMaxDepth: 'Profondeur',
    factLifespan: 'Longévité',
    factDiet: 'Régime alimentaire',
    factDistribution: 'Répartition',
    readingTimePrefix: 'Temps de lecture :',
    readingTimeUnit: 'min',
    byPrefix: 'Par',
    backToSpecies: "Retour à l'Index des Espèces",
    backToDispatches: 'Retour aux Chroniques Scientifiques',
    backToHome: "Retour à l'accueil",
    relatedSpeciesTitle: 'Autres espèces à explorer',
    relatedDispatchesTitle: 'Autres chroniques scientifiques',
    relatedDossiersTitle: 'Poursuivre la lecture',
    mentioningSpeciesTitle: 'Études récentes sur cette espèce',
    studyBoxTitle: 'Source Scientifique',
    studyOriginalTitle: 'Publication originale',
    studyJournal: 'Revue / Institution',
    studyYear: 'Année',
    studyPipelineEditorial: 'Sélection Rédaction',
    studyPipelineAutomated: 'Veille Scientifique',
    studyReadOriginal: 'Consulter la source originale',
    studySpeciesMentioned: 'Espèces concernées',
    dispatchesPageTag: 'Veille & Vulgarisation',
    dispatchesPageTitle: 'Chroniques Scientifiques',
    dispatchesPageSubtitle:
      'Des études récentes sur la biologie, la génétique et la conservation des requins, rendues accessibles sans sacrifier la rigueur.',
    dispatchesSearchPlaceholder: 'Filtrer par sujet, revue ou mot-clé…',
    noDispatchesMatch: 'Aucune chronique ne correspond à ce filtre.',
    podcastPageTag: 'Médiathèque',
    podcastPageTitle: 'À Écouter & Regarder',
    podcastPageSubtitle:
      'Documentaires, reportages et conférences sélectionnés pour plonger au cœur des requins et des grands pélagiques.',
    podcastFormatAll: 'Tous les formats',
    podcastFormatDoc: 'Documentaires',
    podcastFormatReport: 'Reportages',
    podcastFormatAudio: 'Podcasts',
    watchOnYoutube: 'Ouvrir sur YouTube',
    videoBlockedNotice:
      'Cette chaîne restreint la lecture intégrée hors de YouTube. Vous pouvez la visionner directement sur la plateforme.',
    libraryPageTag: 'La Sélection Littéraire',
    libraryPageTitle: 'Club de Lecture',
    libraryPageSubtitle:
      'Quinze ouvrages essentiels sélectionnés par la rédaction pour approfondir votre regard sur les requins, les grands pélagiques et le monde marin.',
    bookConsult: 'Consulter',
    notFoundTag: 'Erreur 404',
    notFoundTitle: 'Hors des zones cartographiées',
    notFoundBody:
      'La page que vous recherchez semble s’être perdue dans les abysses. Retournez à la surface pour poursuivre votre exploration.',
    footerManifesto:
      'La revue éditoriale bilingue dédiée à la science marine, aux requins et aux grands pélagiques du grand large.',
    copyright: 'Copyright © PELAGOS, 2026. Tous droits réservés.',
    searchTypeLabels: {
      espece: 'Espèce',
      actualite: 'Chronique',
      dossier: 'Dossier',
      video: 'Vidéo / Audio',
      livre: 'Livre',
    },
  },
  en: {
    siteTagline: 'Editorial Journal & Encyclopedia • Sharks & Great Pelagics',
    issueLabel: '2026 Edition • Biology, Science & Ocean',
    searchLabel: 'Search',
    searchPlaceholder: 'Search a species, scientific study, dossier, book…',
    searchEmptyPrompt: 'Try a keyword: great white, genome, hammerhead, conservation…',
    searchNoResults: 'No results found for this query.',
    closeLabel: 'Close',
    menuLabel: 'Menu',
    switchLangLabel: 'Switch to French',
    themeToggleLabel: 'Toggle light or dark theme',
    themeDarkLabel: 'Dark',
    themeLightLabel: 'Light',
    navAriaLabel: 'Main navigation',
    videoPlayerAriaLabel: 'Video player',
    dispatchBannerLabel: 'PELAGOS SCIENCE DISPATCH',
    atlasNavLabel: 'Atlas',
    atlasTag: 'Ocean Atlas',
    atlasTitle: 'Depths & Sanctuaries',
    atlasSubtitle:
      'Descend through the vertical ocean column from sunlit reefs to the abyss, and explore global shark habitats and protected sanctuaries.',
    atlasCtaLabel: 'Explore the Atlas',
    rssLabel: 'RSS Feed',
    coverTag: 'Cover Story',
    readFullArticle: 'Read full story',
    editorsChoices: "Editor's Choices",
    viewAllStories: 'Explore full index',
    scienceDispatches: 'Science Dispatches',
    scienceDispatchesSubtitle:
      'Recent marine research translated into clear editorial stories and linked to our encyclopedia.',
    viewAllDispatches: 'All science dispatches',
    speciesPreviewTitle: 'The Species Index',
    speciesPreviewSubtitle:
      'Fourteen iconic sharks and four great pelagic giants explored from coral lagoons to the Arctic abyss.',
    exploreIndex: 'Explore full index',
    openComparator: 'Size Comparator',
    dossiersTitle: 'Editorial Dossiers',
    readDossier: 'Read dossier',
    newsletterHeading: 'Receive the best of the Ocean.',
    newsletterBody:
      'Join the PELAGOS community with our free weekly editorial dispatch: accessible shark science, field stories, and marine conservation.',
    newsletterPlaceholder: 'Your email address…',
    newsletterButton: 'Subscribe',
    newsletterInvalid: 'Please enter a valid email address.',
    newsletterConfirmedPrefix: 'Subscription saved for',
    newsletterReset: 'Change',
    speciesPageTitle: 'The Species Index',
    speciesPageSubtitle:
      'Fourteen sharks and four great pelagics (swordfish, sailfish, bluefin tuna, manta ray) revealing the diversity of open-ocean giants.',
    speciesCountUnit: 'catalogued species',
    filterAll: 'All',
    filterSearchPlaceholder: 'Filter by name, Latin name, family…',
    filterIucnAll: 'IUCN Status: All',
    sortLabel: 'Sort',
    sortName: 'Alphabetical',
    sortLengthDesc: 'Largest to smallest',
    sortLengthAsc: 'Smallest to largest',
    sortThreatDesc: 'Most threatened first',
    noSpeciesMatch: 'No species match these filters.',
    resetFilters: 'Reset filters',
    comparatorTag: 'Anatomical Scale',
    comparatorTitle: 'Size Comparator',
    comparatorSubtitle:
      'Toggle species below to compare their maximum recorded length to scale alongside a 1.80 m human diver.',
    comparatorDiverLabel: 'Human diver (reference)',
    comparatorShowAll: 'Show all',
    comparatorReset: 'Default selection',
    comparatorMaxLength: 'Max. length',
    factSheetTitle: 'Scientific Data Sheet',
    factScientificName: 'Scientific name',
    factTaxonomy: 'Order & Family',
    factIucn: 'IUCN Status',
    factMaxLength: 'Max. length',
    factMaxDepth: 'Depth range',
    factLifespan: 'Lifespan',
    factDiet: 'Diet',
    factDistribution: 'Distribution',
    readingTimePrefix: 'Reading time:',
    readingTimeUnit: 'min',
    byPrefix: 'By',
    backToSpecies: 'Back to Species Index',
    backToDispatches: 'Back to Science Dispatches',
    backToHome: 'Back to home',
    relatedSpeciesTitle: 'More species to explore',
    relatedDispatchesTitle: 'More science dispatches',
    relatedDossiersTitle: 'Continue reading',
    mentioningSpeciesTitle: 'Recent research on this species',
    studyBoxTitle: 'Scientific Source',
    studyOriginalTitle: 'Original publication',
    studyJournal: 'Journal / Institution',
    studyYear: 'Year',
    studyPipelineEditorial: 'Editorial Selection',
    studyPipelineAutomated: 'Science Watch',
    studyReadOriginal: 'View original source',
    studySpeciesMentioned: 'Featured species',
    dispatchesPageTag: 'Science Watch',
    dispatchesPageTitle: 'Science Dispatches',
    dispatchesPageSubtitle:
      'Peer-reviewed discoveries in shark biology, genetics, and conservation, distilled clearly without losing scientific accuracy.',
    dispatchesSearchPlaceholder: 'Filter by topic, journal, or keyword…',
    noDispatchesMatch: 'No dispatches match this filter.',
    podcastPageTag: 'Media Library',
    podcastPageTitle: 'Listen & Watch',
    podcastPageSubtitle:
      'Curated documentaries, field reports, and talks exploring sharks and great pelagic ocean giants.',
    podcastFormatAll: 'All formats',
    podcastFormatDoc: 'Documentaries',
    podcastFormatReport: 'Reports',
    podcastFormatAudio: 'Podcasts',
    watchOnYoutube: 'Open on YouTube',
    videoBlockedNotice:
      'This channel restricts embedded playback outside YouTube. Watch it directly on the platform.',
    libraryPageTag: 'The Reading List',
    libraryPageTitle: 'PELAGOS Library',
    libraryPageSubtitle:
      'Fifteen essential books selected by our editors to deepen your understanding of sharks, great pelagics, and the living ocean.',
    bookConsult: 'View book',
    notFoundTag: 'Error 404',
    notFoundTitle: 'Beyond charted waters',
    notFoundBody:
      'The page you are looking for appears to have drifted into the abyss. Return to the surface to continue exploring.',
    footerManifesto:
      'The bilingual editorial journal dedicated to marine science, sharks, and great pelagic ocean giants.',
    copyright: 'Copyright © PELAGOS, 2026. All rights reserved.',
    searchTypeLabels: {
      espece: 'Species',
      actualite: 'Dispatch',
      dossier: 'Dossier',
      video: 'Video / Audio',
      livre: 'Book',
    },
  },
};
