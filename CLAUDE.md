# CLAUDE.md : Doyle's Chronicles: The Cursed Gold

## Projet

Action-RPG 2D en pixel art, en français, sur navigateur. Héros : Patrick « Paddy » Doyle. Prototype en cours : Acte 1 (Dusty Fork), de S00 jusqu'à la sortie de la forge après la validation de Gédéon (S04).

## Source de vérité

Les décisions de jeu sont dans `docs/`. En cas de conflit, suivre cet ordre :

1. `docs/gdd/doyles_chronicles_gdd_consolide_v1_8.md` : GDD maître. Les décisions marquées VALIDÉ priment.
2. `docs/gdd/amendement_v1_8_phaser.md` : implémentation technique Phaser 3. Remplace les passages DoyleJS de tous les documents antérieurs.
3. `docs/scenario/scenario_acte1.md` : scènes, quêtes, dialogues et textes du prototype.
4. `docs/production/brief_art_prototype.md` et `docs/production/prototype_acte1_suivi.md` : production art et suivi.
5. `docs/personnages/fiches_personnages.md` : fiches des personnages.

Ne jamais utiliser les versions antérieures du GDD (v1.2 à v1.7) : elles décrivent DoyleJS, un dash retiré en v1.6 et une carte de 1280×448 px.

## Stack technique

- Phaser 3 (JavaScript ou TypeScript, à trancher au premier commit du code). Navigateur uniquement, aucune application native.
- `pixelArt: true`, `roundPixels: true`. Logique à 60 Hz.
- Résolution logique 480×270, affichage entier ×4 sur 1920×1080.
- Tuiles 32×32 px, grille unique pour extérieurs, intérieurs et donjons.
- Paddy : 48×64 px. PNJ : environ 48×64 px. Ennemis de base : environ 48×48 px. Portraits de dialogue : 64×64 px.
- Carte `a1_town` : 80×28 tuiles, soit 2560×896 px.
- Cartes : éditeur Tiled, exportées en JSON, sans marge ni espace entre les tuiles.
- Textes : `locales/fr/*.json` (`ui.json`, `lore.json`, `items.json`, `scenario_acte1.json`, `ending.json`). Clés en `snake_case` anglais, valeurs en français, variables entre accolades, repli sur le français.
- Sauvegarde : manuelle uniquement, via START puis Sauvegarder, stockée dans `localStorage` avec validation des données.
- Audio : Web Audio, débloqué au premier clic ou toucher. Bouton de coupure du son obligatoire. Le jeu reste jouable sans son.

## Contrôles

- A : interaction et validation des dialogues (clavier L ou Espace).
- B : Couteau Bowie (clavier J).
- C : outil équipé, Lasso à partir de Q4 (clavier K).
- START : menu (clavier Entrée ou Échap).
- Déplacement : flèches ou ZQSD/WASD, 8 directions.
- Pas de dash, pas de bottes à éperons.

## Constantes verrouillées

- `KNIFE_PRICE = 5`
- `SPIRIT_MAX = 120`
- `SPIRIT_REGEN_MOVE = 1` (par seconde en mouvement)
- `SPIRIT_REGEN_IDLE = 2` (par seconde à l'arrêt)
- Santé : départ 4 trèfles (8 PV), maximum 20 trèfles (40 PV). Dégâts comptés en demi-trèfles. Jamais de cœurs.
- 4 fragments de trèfle = +1 trèfle et soin complet.
- Banque : plafond 999 $. Pépites ordinaires : plafond 99.

## Règles visuelles (à respecter pour tout asset ou toute UI)

- Jamais de cœurs : uniquement des trèfles verts à quatre feuilles.
- Jamais d'effet lumineux sur les yeux de Paddy.
- Jamais d'enseigne sur les bâtiments. Panneaux indicateurs : poteaux vierges, texte en boîte de dialogue.
- Bâtiments de la ville en bois uniquement (le puits fait exception).
- Un seul slot d'outil dans le HUD, en haut à droite.
- Pas d'isométrie vraie (losanges, grille 2:1). Extérieurs en vue Metal Slug X, intérieurs en pseudo-isométrie sur la grille commune.
- Pixel art net : aucun flou, aucun anti-crénelage.

## Règles de travail

- Lire le fichier avant de le modifier. Ne pas relire un fichier qui n'a pas changé.
- Ne pas inventer de chiffres de jeu, de textes ou de décisions. Les points marqués À DÉFINIR ou À VÉRIFIER dans les docs sont à demander, pas à deviner.
- Avant d'affirmer une API, une version ou un nom de paquet (Phaser, Tiled, etc.), vérifier dans le code ou la documentation officielle.
- Ne pas commiter de fichiers de secrets.
- Le prototype ne contient aucune pépite maudite et aucun ennemi (seulement le mannequin d'entraînement).

## Points ouverts connus

- Maquette de la ville : le format 21:9 n'est pas exactement 80×28 tuiles (2,86:1 contre 2,33:1). Le recadrage doit être vérifié sur le fichier source.
- Brief art §2.3 et §4.4 : indiquent encore 1280×448 px au lieu de 2560×896 px.
- Test « PC et téléphone » : le GDD v1.8 (§17) et le suivi le demandent, alors que l'amendement place le mobile en phase ultérieure. À trancher.
- Nom de l'ancien facteur : « Sully » dans les fiches, « à définir » dans le scénario et le suivi.
- Portraits Gédéon, Martha Dunn, Billy, Paddy : le suivi indique À FAIRE, les fiches citent des fichiers existants. À vérifier.
