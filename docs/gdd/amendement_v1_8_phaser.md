# DOYLE'S CHRONICLES: THE CURSED GOLD
## Amendement v1.8 : moteur Phaser 3, navigateur uniquement

**Base :** GDD consolidé v1.7.
**Portée :** ce document remplace les passages techniques du GDD v1.7 et du brief art. La version consolidée v1.8 sera produite à la prochaine réécriture complète du GDD. En cas de conflit, cet amendement l'emporte sur v1.7.
**Date :** 07/12/2026.

---

## 1. Décisions

| Sujet | Décision |
|---|---|
| Moteur | **Phaser 3** (JavaScript/TypeScript). **DoyleJS est abandonné.** |
| Cible | **Navigateur uniquement**, aucune application native (ni PC natif, ni app mobile). |
| Mobile | Cible navigateur. Priorité au PC pour le prototype, puis adaptation tactile du même build. |
| Portage console rétro | Mega Drive / SGDK, sujet ultérieur, sans impact sur le développement actuel. |
| Résolution logique | **480×270** (inchangée). |
| Affichage PC | **1920×1080**, mise à l'échelle **entière ×4** avec rendu pixel art (pas de flou). |
| Assets | **Pas de redessin.** Les tailles du GDD §13.2 et du brief restent valables (tuiles 32×32, Paddy 48×64, portraits 64×64). |

---

## 2. Passages à remplacer dans le GDD v1.7

### §0.1 Hiérarchie des documents
- **Remplacer** « 3. Le GDD DoyleJS/Web définit l'implémentation navigateur prioritaire : responsive, caméra, ergonomie tactile, rendu pixel art HD×2 et techniques web. »
- **Par** : « 3. Le présent GDD et l'amendement technique v1.8 définissent l'implémentation navigateur (Phaser 3) : affichage, caméra, ergonomie PC puis tactile, rendu pixel art. »

### §0.1, règle générale
- **Remplacer** « prototype jouable complet de l'Acte 1 sur Web (DoyleJS) » **par** « prototype jouable complet de l'Acte 1 sur navigateur (Phaser 3) ».

### §0.2, décisions de v1.2 (ligne Priorité de production)
- **Remplacer** « Version Web (DoyleJS), prototype jouable de l'Acte 1 en priorité » **par** « Version navigateur (Phaser 3), prototype jouable de l'Acte 1 en priorité ».

### §1, Identité
- **Remplacer** « Plateforme prioritaire : Navigateur Web PC et mobile (DoyleJS) » **par** « Plateforme : navigateur web (Phaser 3), PC d'abord, puis mobile via le même build ».

### En-tête du GDD
- **Remplacer** « Plateforme prioritaire de développement : Navigateur Web PC et mobile (DoyleJS, ...) » **par** « Plateforme : navigateur web (Phaser 3) ».

### §12, Contrôles
- **Clavier (PC)** : inchangé (Flèches ou ZQSD/WASD ; A : L ou Espace ; B : J ; C : K ; START : Entrée ou Échap).
- **Mobile (navigateur, après le PC)** : croix directionnelle tactile et boutons tactiles A, B, C, START. Pas d'autre interface tactile requise pour le prototype.
- Remplacer la phrase « Mobile : croix directionnelle tactile + boutons tactiles A/B/C et START. » par « Mobile (navigateur, phase ultérieure) : croix directionnelle tactile et boutons tactiles A/B/C et START. »

### §15, Sauvegarde
- Inchangé dans le fond (sauvegarde manuelle). Le stockage reste `localStorage` du navigateur.

### §16, Technique Web : à remplacer intégralement

**Remplacer le titre** « Technique Web (DoyleJS, prioritaire) » **par** « Technique (Phaser 3, navigateur) ».

**Remplacer le contenu** par :

- **Moteur :** Phaser 3, en JavaScript ou TypeScript.
- **Rendu pixel art :** `pixelArt: true` (filtrage au plus proche voisin, pas de lissage), `roundPixels: true`.
- **Résolution logique :** 480×270 px.
- **Affichage :** échelle entière ×4 sur 1920×1080. Sur une fenêtre de taille différente, l'échelle est réduite à un entier pour garder des pixels nets, avec des marges noires si nécessaire.
- **Boucle :** fixe à 60 Hz (logique), rendu synchronisé.
- **Caméra :** extérieurs, suit Paddy en vue de face (Metal Slug X), zone morte 32×24 px, lissage souple, bornée aux limites de la carte. Intérieurs et donjons : même caméra et même grille, rendu pseudo-isométrique.
- **Grille unique :** une seule grille de tuiles et de collisions pour tous les lieux.
- **Cartes :** éditeur Tiled, exportées au format JSON et chargées par Phaser.
- **Données :** dialogues, quêtes, flags et textes en JSON (`locales/fr/`, voir §18).
- **Sauvegarde :** `localStorage`, manuelle uniquement.
- **Cible :** navigateur PC (prototype) puis mobile (phase ultérieure). Aucune application native.

### §17, Prochaines étapes
- **Remplacer** « 4. Intégrer les paramètres de tuning verrouillés ... dans le moteur Web DoyleJS. » **par** « 4. Intégrer les paramètres de tuning verrouillés (KNIFE_PRICE, SPIRIT_MAX, SPIRIT_REGEN_MOVE, SPIRIT_REGEN_IDLE) dans le moteur Phaser 3. »

---

## 3. Passages à corriger dans le brief art (`production/brief_art_prototype.md`)

1. **§1, Le jeu en bref** : remplacer « prototypé sur navigateur (DoyleJS, Canvas 2D) » par « prototypé sur navigateur (Phaser 3) ».
2. **§2.2, Rendu pixel art** : supprimer la ligne « Lueur violette pour les pépites maudites (une seule pépite visible dans le prototype : aucune en réalité). » Le prototype ne contient aucune pépite.
3. **§5, Livrables** : le format PNG reste valable. Ajouter : « Les cartes sont livrées au format Tiled (TMX ou JSON) avec les tilesets PNG associés. »

---

## 4. Effets sur le planning

- **Aucun redessin d'asset.** Les maquettes validées restent utilisables.
- **Nouvelle étape technique :** mise en place du projet Phaser 3, de la configuration d'affichage ×4, et de l'import des cartes Tiled. À réaliser avant l'intégration des dialogues.
