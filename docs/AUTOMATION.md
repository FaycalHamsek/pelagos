# Automatisation quotidienne des Chroniques Scientifiques — PELAGOS

PELAGOS est déjà structuré pour accueillir une publication quotidienne automatisée d'articles scientifiques vulgarisés dans `src/content/actualites/fr/` et `src/content/actualites/en/`.

## Architecture du pipeline

```text
[Cron quotidien (GitHub Actions)]
        │
        ▼
1. Collecte des nouvelles publications (OpenAlex API / CrossRef / flux RSS)
   ex. requêtes : "elasmobranch" OR "shark" OR "Selachimorpha"
        │
        ▼
2. Vulgarisation éditoriale via LLM (FR + EN avec translationKey commun)
   → Sortie JSON stricte conforme au schéma `actualiteInputSchema`
        │
        ▼
3. Validation & écriture Markdown via `npm run ingest -- article.json`
   (schéma Zod, échappement YAML sécurisé, blocage automatique des doublons)
        │
        ▼
4. `npm run check && npm run test && npm run build`
        │
        ▼
5. Commit sur `main` → déploiement statique automatique (Vercel / Netlify / GitHub Pages)
```

## Sources scientifiques gratuites recommandées

- **OpenAlex API** (gratuit, sans clé obligatoire) :
  `https://api.openalex.org/works?search=shark+OR+elasmobranch&sort=publication_date:desc&per-page=10`
- **CrossRef API** :
  `https://api.crossref.org/works?query=shark+biology+conservation&sort=published&order=desc&rows=10`
- **Flux RSS institutionnels** : NOAA Fisheries, IUCN Shark Specialist Group, Nature Marine Biology.

## Contrat JSON attendu par `npm run ingest`

Le script `scripts/ingest-article.ts` accepte soit un objet JSON unique, soit un tableau `[frArticle, enArticle]` partageant le même `translationKey` :

```json
[
  {
    "lang": "fr",
    "translationKey": "mako-migration-2026-12-20",
    "title": "Les requins makos ajustent leur route face au réchauffement du Gulf Stream",
    "publishedAt": "2026-12-20",
    "summary": "Un suivi satellitaire sur cinq ans montre un déplacement vers le nord des couloirs de chasse du requin mako.",
    "sourceName": "Marine Ecology Progress Series",
    "sourceUrl": "https://www.int-res.com/example-mako-study",
    "originalStudyTitle": "Thermal shifts reshape North Atlantic shortfin mako corridors",
    "studyYear": 2026,
    "topic": "ecologie",
    "topicLabel": "Écologie",
    "speciesSlugs": ["requin-mako"],
    "readingTimeMinutes": 4,
    "author": "Rédaction PELAGOS",
    "pipelineSource": "automated",
    "body": "Paragraphe d'introduction vulgarisé...\n\n## Ce que révèle le suivi satellite\n\nSuite de l'article..."
  },
  {
    "lang": "en",
    "translationKey": "mako-migration-2026-12-20",
    "title": "Shortfin Makos Shift Hunting Corridors as the Gulf Stream Warms",
    "publishedAt": "2026-12-20",
    "summary": "Five years of satellite tracking reveal a northward shift in open-ocean mako migration corridors.",
    "sourceName": "Marine Ecology Progress Series",
    "sourceUrl": "https://www.int-res.com/example-mako-study",
    "originalStudyTitle": "Thermal shifts reshape North Atlantic shortfin mako corridors",
    "studyYear": 2026,
    "topic": "ecologie",
    "topicLabel": "Ecology",
    "speciesSlugs": ["shortfin-mako"],
    "readingTimeMinutes": 4,
    "author": "PELAGOS Editorial",
    "pipelineSource": "automated",
    "body": "Accessible introductory paragraph...\n\n## What satellite tags revealed\n\nRest of the dispatch..."
  }
]
```

## Commande locale

```bash
# Depuis un fichier JSON
npm run ingest -- ./draft-article.json

# Depuis stdin
cat ./draft-article.json | npm run ingest -- -
```

## Exemple de workflow GitHub Actions (`.github/workflows/daily-science.yml`)

```yaml
name: Daily PELAGOS Science Dispatch
on:
  schedule:
    - cron: '0 7 * * *' # Tous les jours à 07h00 UTC
  workflow_dispatch:

jobs:
  publish-dispatch:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      # Étape future : script scraper + vulgarisation LLM générant /tmp/dispatch.json
      # - run: node scripts/scrape-and-summarize.mjs > /tmp/dispatch.json
      # - run: npm run ingest -- /tmp/dispatch.json
      - run: npm run check && npm test && npm run build
```
