# DOYLE'S CHRONICLES: THE CURSED GOLD
## Brief de production art : prototype Acte 1

**Destinataire :** un autre assistant ou un artiste, pour produire les assets du prototype.
**Version :** 0.2 (07/12/2026). Corrections : moteur Phaser 3 (DoyleJS abandonné), suppression de la ligne sur les pépites, format des cartes Tiled.
**Référence obligatoire :** GDD consolidé v1.7, section 13 (direction artistique), et amendement v1.8 (`gdd/amendement_v1_8_phaser.md`). En cas de conflit, le GDD fait foi.

---

## 1. Le jeu en bref

*Doyle's Chronicles: The Cursed Gold* est un action-RPG 2D en pixel art, développé avec Phaser 3 pour navigateur (PC d'abord, puis mobile via le même build). Le héros, Patrick « Paddy » Doyle, est un jeune immigrant irlandais (20 ans) qui arrive dans l'Ouest américain du XIXe siècle, en pleine ruée vers l'or. Il découvre que certaines pépites contiennent une énergie ancienne, le Sang Minéral.

Ce brief couvre uniquement le **prototype jouable** : de l'arrivée en gare jusqu'à la sortie de la forge de Dusty Fork, une petite ville-frontière. Le ton est léger et humoristique, avec des enjeux écologiques en arrière-plan.

---

## 2. Règles de style (obligatoires)

### 2.1 Perspective

- **Extérieurs :** vue de face légèrement en plongée, style *Metal Slug X*. Les façades sont parallèles à l'écran et face au joueur. Les toits sont visibles depuis légèrement au-dessus. Le sol est une bande horizontale. **Aucune isométrie ni diagonale** dans les extérieurs.
- **Intérieurs :** vue pseudo-isométrique, sans losanges ni grille 2:1. Les intérieurs utilisent la **même grille** que l'extérieur (tuiles de 32×32).
- **Pas de 3D**, pas de rendu vectoriel lisse.

### 2.2 Rendu pixel art

- Pixel art 16-bit net. Le jeu est affiché en 480×270, agrandi à ×4 sur PC : les pixels doivent rester francs. **Aucun flou, aucun anti-crénelage, aucun dégradé lissé.**
- **Contours sombres nets de 1 px** autour des personnages, ennemis, meubles, objets interactifs.
- Lumière chaude directionnelle (en haut à gauche, ou lanternes et forges).
- Environ **3 à 4 tons par matière** : bois brun chaud patiné, terre ocre poussiéreuse, métal sombre.
- Textures pixelisées (planches, terre battue, pierre). Pas d'aplats plastiques.

### 2.3 Dimensions

| Élément | Taille |
|---|---|
| Tuile de décor | 32×32 px |
| Personnages (Paddy, PNJ, habitants) | environ 48×64 px |
| Mannequin, épouvantail | environ 48×64 px |
| Portrait de dialogue | 64×64 px |
| Carte de ville de référence | 80×28 tuiles (1280×448 px) |
| Résolution logique du jeu | 480×270 px |

### 2.4 Interdictions strictes

1. **Jamais de cœurs** : uniquement des trèfles à quatre feuilles verts pour la santé.
2. **Jamais d'effet lumineux ou magique sur les yeux** de Paddy.
3. **Jamais d'enseigne** sur les bâtiments. Chaque lieu est reconnaissable à ses détails visuels (étoile pour le shérif, boîte aux lettres rouge pour la poste, poteau rayé pour le barbier, etc.).
4. **Jamais de pierre ni de brique** dans la ville : bâtiments en bois uniquement.
5. **Jamais de dash ni de bottes à éperons** : le dash est retiré du jeu.
6. **Jamais de multi-slots d'outils** dans le HUD.

### 2.5 Panneaux indicateurs

Poteaux en bois, de la taille d'un personnage, planche vierge. Illisibles à l'écran. Le texte s'affiche dans une boîte de dialogue, comme dans *Zelda: A Link to the Past*.

---

## 3. Palette et ambiance

- **Ville :** bois brun, terre ocre, toits de tôle ou de bardeaux, touches de rouge (barbier, poste), de bleu (toit de la poste), d'or (Bazar, quincaillerie).
- **Forge :** foyer orange, métal sombre, fers à cheval, enclume.
- **Saloon :** bois sombre, rouge bordeaux, lampes à huile.
- **Train :** métal, bois, rouge et or pour la classe luxe.
- **Ambiance :** poussière, soleil bas, sol usé, détails de vie (poules, caisses, barils, chariots).

---

## 4. Assets à produire

### 4.1 Portraits (64×64 px, style *Shining Force*)

Les maquettes suivantes existent déjà et doivent être **réduites à 64×64** et vérifiées en lisibilité : Le Shérif, Otis (« Le Contrôleur »), Olga, Mme Pickett, Lulu, Ezekiel, M. Pillbury, Silas Hobbs (« Le Barbier »).

**À créer :**
- **Gédéon** : ancien cavalier, moustache, tenue militaire usée, regard posé et direct.
- **Martha Dunn** : habitante près du puits, fatiguée, polie, un brin mélancolique. Cheveux clairs ramassés, châle sombre.
- **Billy** : petit et trapu, grand chapeau noir disproportionné, bandana rouge, veste sombre usée, sourcils expressifs. Expression comique.
- **Paddy** : cheveux roux, taches de rousseur, chapeau brun à épinglette trèfle, chemise crème, gilet vert forêt. Expressions d'enthousiasme, de surprise, de gêne.
- **Ancien facteur** : nom et apparence à définir (en attente).

Expressions utiles : neutre, parle, surpris, en colère, content.

### 4.2 Sprites de personnages (environ 48×64 px)

**Paddy (priorité) :**
- Marche (8 directions) : **déjà validé** (sprites de référence).
- Couteau, combo à trois coups (bouton B) : **à créer**, avec le coup de base et le combo.
- Dégâts et KO : **à créer**.
- Lasso (bouton C) : hors prototype, utile pour les tests.
- **Pas de dash.**

**Billy :** fuite (course vers l'arrière), saut du train, geste de chapeau (scène scriptée du train).

**PNJ de la ville (une silhouette chacun, 4 directions minimum) :**
- Otis, Olga, Gédéon, Mme Pickett, Lulu, Ezekiel, Silas Hobbs, Martha Dunn, M. Pillbury, le shérif, l'ancien facteur.
- Habitants : 3 à 4 silhouettes variées (homme, femme, enfant) pour la rue.

**Décor d'entraînement :** un mannequin en bois et un épouvantail, environ 48×64 px.

### 4.3 Objets (environ 16×16 à 32×32 px)

- **Lettres** (3 exemplaires, dont une tombée sous une caisse) : enveloppe scellée.
- **Caisse** (poussable et soulevable), **seau** (à remplir au puits), **serviettes** (tombées au sol).
- **Couteau Bowie** : vue en main (B) et icône d'inventaire.
- **Trèfle** (icône de santé, états plein, demi, vide).

### 4.4 Cartes et décor (grille 32×32)

**Ville, `a1_town` (extérieur, Metal Slug X) :**
- Grand-rue horizontale, centre de la ville avec un puits.
- Saloon (double largeur, deux étages, portes battantes, balcon).
- Banque (façade en bois, coffre-fort visible).
- Le Bazar de Pillbury (auvent rayé, caisses et sacs devant).
- Bureau de poste (boîte aux lettres rouge, toit bleu).
- Bureau du shérif (étoile sur la façade, fenêtres à barreaux).
- Forge d'Olga (enclume, foyer, fers à cheval), avec une cour derrière.
- Pompes funèbres (draperies noires, couronnes sur la porte).
- Barbier (poteau rayé rouge et blanc).
- Gare (quai en bois, locomotive, château d'eau).
- Mairie et église (en fond, sans drapeau).
- Écuries près de la Grand-rue.
- Habitations en bois, cheminées, quelques poules.
- Un **passage libre** entre chaque bâtiment, pour que le personnage circule partout.

**Train, `a1_train` (vue de côté, défilement horizontal) :**
- 5 wagons, d'avant en arrière : classe luxe (rouge et or), bar, classe éco (deux wagons), wagon de marchandises.
- La poursuite traverse le bar, deux wagons éco et le wagon de marchandises.

**Intérieurs (pseudo-isométrique, grille 32×32) :**
- Bureau de poste, bureau du shérif, forge, cour de la forge (mannequin, épouvantail), saloon (salle, comptoir), Bazar de Pillbury, barbier, pompes funèbres.
- Chaque intérieur contient des meubles et objets (étagères, tonneaux, caisses).

**Format des cartes :** les cartes sont livrées pour l'éditeur **Tiled** (fichier TMX ou JSON), avec leurs tilesets en PNG. Chaque tileset utilise une grille de 32×32 px, sans marge ni espace entre les tuiles.

---

## 5. Livrables et format

- **Sprites, objets, portraits :** PNG, fond transparent.
- **Cartes :** fichiers Tiled (TMX ou JSON) et tilesets PNG associés, fond opaque.
- **Nommage :** `snake_case`, par catégorie : `portrait_olga.png`, `sprite_paddy_idle_s.png`, `tileset_ville.png`, `map_a1_town.tmx`.
- **Dossiers :** `portraits/`, `sprites/`, `objets/`, `cartes/`, `tilesets/`.
- **Ordre de priorité :** (1) sprites de Paddy (couteau, combo), (2) PNJ de la gare et de Q1, (3) cartes `a1_town`, `a1_forge`, `a1_forge_cour`, (4) portraits restants, (5) intérieurs secondaires.

---

## 6. Contexte narratif utile (pour les PNJ)

- **Paddy :** immigrant irlandais, 20 ans, optimiste et impatient. Il arrive avec 10 $ volés par Billy dans le train.
- **Otis :** contrôleur de la gare, serviable et bavard, fier de son train.
- **Mme Pickett :** postière efficace et pressée, qui cherche un remplaçant au facteur.
- **Le shérif :** pragmatique, peu bavard, en patrouille, revient au bureau plus tard.
- **Ezekiel :** croque-mort calme et morbide, humour noir.
- **Lulu :** propriétaire du saloon, directe et maternelle.
- **Olga :** forgeronne, bourrue et honnête, amie de Gédéon. Elle ne vend pas le couteau sans un entraînement.
- **Gédéon :** ancien de la cavalerie, maître d'armes de la cour, posé et exigeant.
- **Silas Hobbs :** barbier nerveux et tatillon.
- **Martha Dunn :** habitante près du puits, fatiguée et polie.
- **M. Pillbury :** marchand du Bazar, sympathique, « le sourire qui vend ».
- **Billy :** voleur comique, parle parfois de lui à la troisième personne.

---

## 7. Points ouverts (ne pas inventer)

- Nom et apparence de l'ancien facteur.
- Aucun PNJ autochtone dans le prototype n'a de nom réel. Ils sont désignés par leur rôle (le Guerrier, l'Ancien, la Femme du village, le Chasseur). **Ne pas dessiner de costumes ou de symboles d'une nation précise** sans documentation.
- Aucun ennemi dans le prototype, seul le mannequin d'entraînement.
- Pierre dans les intérieurs : non tranchée, à éviter dans le prototype.

---

## 8. Ce que ce brief ne couvre pas

Donjons, Actes 2 à 8, pépites maudites, Vance, Chaske et le village du peuple de Chaske, fins, cinématiques. Ces éléments sont dans le GDD v1.7, et ne doivent pas être produits avant validation.
