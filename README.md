# Babaye Cuisine

Site de recettes de Babaye Cuisine (reprise du blog babayecuisine.canalblog.com).

- `public/` : le site (page, photos) et l'administration (`public/admin/`, Decap CMS).
- `content/recettes/` : une fiche par recette, modifiée depuis l'administration.
- `scripts/build.mjs` : assemble les fiches dans `public/recettes.json` à chaque mise en ligne.
- `netlify.toml` : réglages de Netlify.

Ajouter ou modifier une recette : aller sur `/admin/` et se connecter avec GitHub.

Aperçu sur l'ordinateur : `node scripts/build.mjs` puis `python3 -m http.server 8766 -d public`.
