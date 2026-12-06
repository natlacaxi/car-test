# Grand Talco Auto — Neighborhood Realism (test indépendant)

Prototype Three.js avec chargement de vrais modèles GLB externes, matériaux PBR intégrés dans les GLB, textures de sol procédurales, ombres et quartier test.

## Structure
- `index.html`
- `style.css`
- `src/main.js`
- `assets/` (réservé aux futurs modèles locaux)

## Installation GitHub Pages
1. Décompresser le ZIP.
2. Mettre `index.html` et `style.css` à la racine du dépôt.
3. Mettre `main.js` dans `src/`.
4. Commit sur la branche publiée et activer GitHub Pages sur `/(root)`.

## Modèles 3D employés
- Maison : Suburban Family House, Mint, GLB 2.8 MB, 19 400 triangles, 3 textures intégrées, CC0 1.0.
  Source : https://mint.gg/free-3d-models/suburban-family-house
- Voiture : Realistic Modern Car, Mint, GLB 1.9 MB, 19 326 triangles, 3 textures intégrées, CC0 1.0.
  Source : https://mint.gg/free-3d-models/realistic-modern-car

Les modèles sont chargés directement depuis le CDN de Mint pour garder le ZIP léger. Une connexion Internet est donc nécessaire et le serveur tiers doit rester accessible. Les licences annoncées sur les pages sources sont CC0 1.0.

## Ce que contient le test
- 6 occurrences de la vraie maison GLB et 2 occurrences de la vraie voiture GLB.
- Textures procédurales de gazon, asphalte et béton.
- Route, trottoirs, marquages, clôtures, haies, arbres, lampadaires et silhouettes urbaines.
- Éclairage directionnel, ombres, brouillard, tone mapping et caméra orbitale.
- Réglage qualité élevée / économie pour tablette.

## Limites à connaître
Ce test est un quartier de présentation explorable à la caméra, pas encore un jeu de conduite. Les modèles GLB téléchargés sont statiques : les roues et les portes ne sont pas animées. Les textures PBR des modèles sont intégrées dans leurs fichiers GLB ; les textures du sol sont générées dans le navigateur. Pour un rendu AAA, il faudra ensuite remplacer progressivement les assets de décor par des scans/objets plus détaillés, ajouter un HDRI de qualité, des LOD, une vraie gestion des collisions et optimiser le nombre d'ombres sur mobile.
