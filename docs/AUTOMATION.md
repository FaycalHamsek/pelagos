# Automatisation quotidienne des Chroniques Scientifiques — PELAGOS

PELAGOS intègre désormais un pipeline complet prêt à tourner chaque jour :

```text
[GitHub Actions Cron — .github/workflows/daily-science.yml]
        │
        ▼
1. `npm run scrape:daily` (`scripts/fetch-daily-science.ts`)
   • Interroge l'API gratuite OpenAlex sur les dernières publications requins
   • Détecte automatiquement les thèmes et les espèces PELAGOS concernées (FR + EN)
   • Vulgarise en FR + EN via `GEMINI_API_KEY` ou `OPENAI_API_KEY`
     (ou génère une synthèse déterministe propre si aucune clé LLM n'est définie)
        │
        ▼
2. `ingestArticleBatch` (`scripts/ingest-article.ts`)
   • Validation Zod stricte (`http(s)` uniquement, échappement YAML sécurisé)
   • Déduplication automatique par `sourceUrl` (FR et EN séparés)
   • Écriture atomique dans `src/content/actualites/fr/` et `src/content/actualites/en/`
        │
        ▼
3. `npm run check && npm test && npm run build`
   • Met à jour automatiquement `/actualites`, `/en/news`, l'accueil, `/search.json`, `/rss.xml`, `/en/rss.xml` et `/sitemap.xml`
```

## Tester le scraper dès maintenant en local

```bash
# Aperçu sans écrire aucun fichier (gratuit, sans clé API requise)
npm run scrape:daily -- --dry-run --limit=2

# Ingérer réellement 1 nouvelle étude en FR + EN
npm run scrape:daily -- --limit=1

# Avec vulgarisation éditoriale par Gemini ou OpenAI :
GEMINI_API_KEY=ta_cle npm run scrape:daily -- --limit=1
```

## Activer la publication quotidienne sur GitHub

1. Pousse le dossier `pelagos/` sur un dépôt GitHub.
2. *(Optionnel mais recommandé pour des articles très rédactionnels)* Ajoute le secret `GEMINI_API_KEY` ou `OPENAI_API_KEY` dans **Settings → Secrets and variables → Actions**.
3. Le workflow [.github/workflows/daily-science.yml](../.github/workflows/daily-science.yml) se déclenche automatiquement chaque matin à **07h00 UTC** (et peut aussi être lancé manuellement depuis l'onglet **Actions**).
4. Branche ton dépôt sur **Vercel**, **Netlify** ou **GitHub Pages** : chaque commit du bot déclenche la mise en ligne automatique !
