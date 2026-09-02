# La Propriété — Site web

Ce repo contient **2 versions** du site web pour *La Propriété*, une compagnie d'entretien ménager (résidentiel, post-rénovation, commercial). La page racine (`index.html`) sert de sélecteur entre les deux versions afin de permettre un **déploiement Netlify unique**.

## Structure

```
/
├── index.html        → Page de sélection (liens vers /v1 et /v2)
├── v1/                → Version 1 : "Élégance Prestige" (style navy/or classique)
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── v2/                → Version 2 : "Moderne & Dynamique" (style navy/or contemporain)
│   ├── index.html
│   ├── styles.css
│   └── script.js
└── netlify.toml       → Configuration de déploiement Netlify
```

## Infos de la compagnie

- **Nom** : La Propriété
- **Couleurs** : Navy (`#0b1f3a`) + Blanc, accent Or (`#c9a227`)
- **Services** :
  - Ménage résidentiel régulier
  - Ménage post-rénovation
  - Ménage commercial
- **Téléphone** : 514-562-5734
- **Courriel** : info@laproprietesdm.ca

## Déploiement sur Netlify

1. Connectez ce repo à Netlify (New site from Git).
2. Build command : *(aucune — site statique)*
3. Publish directory : `.` (racine du repo)
4. Le site sera accessible via l'URL Netlify → page de sélection à la racine, puis `/v1/` ou `/v2/` pour chaque version.

Une fois la version préférée choisie avec le client, on peut soit :
- Garder la page de sélection et rediriger `/` vers la version choisie, ou
- Supprimer l'autre version et déplacer le contenu choisi à la racine.

## Développement local

Ouvrez simplement `index.html` dans un navigateur, ou lancez un serveur local :

```bash
npx serve .
```
