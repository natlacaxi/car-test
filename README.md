# Grand Talco Auto — Sandbox 3D

Petit environnement indépendant pour tester le rendu d'une maison et d'une voiture avant toute intégration dans le vrai jeu.

## Lancer le test

### Option recommandée : GitHub Pages
1. Crée un dépôt GitHub vide, par exemple `gta-sandbox`.
2. Décompresse cette archive.
3. Envoie **tout le contenu** du dossier à la racine du dépôt : `index.html`, `style.css` et `src/main.js`.
4. Dans GitHub : **Settings → Pages**.
5. Choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis sauvegarde.
6. Ouvre l'adresse GitHub Pages fournie par GitHub.

Le navigateur doit avoir une connexion Internet, car Three.js et OrbitControls sont chargés depuis jsDelivr.

### Test local
Un serveur web local est nécessaire pour les modules JavaScript. Ouvrir directement `index.html` avec `file://` peut être bloqué par le navigateur.

## Commandes
- Souris ou doigt : tourner la caméra.
- Molette ou pincement : zoomer.
- Clic droit ou déplacement à deux doigts : déplacer la vue.

## Sécurité / isolation
- Ce projet est autonome : il ne modifie aucun fichier du jeu principal.
- Aucun backend, compte utilisateur, stockage distant ou appel à une API personnelle.
- La seule dépendance externe est Three.js, téléchargée depuis jsDelivr au chargement.
- Pour une isolation réseau totale, télécharge les fichiers Three.js et OrbitControls dans le dépôt et adapte les imports.

## Structure
```text
/
├── index.html
├── style.css
├── README.md
└── src/
    └── main.js
```

## À savoir
Les objets sont construits avec des géométries Three.js (primitives), pas avec des modèles 3D externes. C'est volontaire pour ce premier banc de test : léger, modifiable et sans dépendance à GTA.
