# DOYLE'S CHRONICLES: THE CURSED GOLD

## Game Design Document (GDD) consolidé

**Version :** 1.8. Intègre l'amendement technique v1.8 : moteur Phaser 3, navigateur uniquement (PC puis mobile via le même build, aucune application native), DoyleJS abandonné. Corrige la carte de Dusty Fork (80×28 tuiles de 32 px, soit 2560×896 px) et la faute « v alidation » de la forge. Base : v1.7 (périmètre du prototype jusqu'à la sortie de la forge, vente immédiate du couteau, blocage de la sortie). Le détail des scénarios, quêtes et dialogues reste dans le document `scenario_acte1` (v0.6).
**Plateforme :** Navigateur web (**Phaser 3**), PC d'abord, puis mobile via le même build.
**Plateforme rétro envisagée (portage / cible secondaire) :** Sega Mega Drive / Genesis (**SGDK**), sujet ultérieur.
**Genre :** Action-aventure / action-RPG 2D, vue de face légèrement en plongée (extérieurs), pseudo-isométrique (intérieurs et donjons)
**Direction artistique :** Pixel art 16-bit rétro net (affichage ×4 sur PC), vue Metal Slug X en extérieur, style « baston en intérieur / cave » pour les intérieurs
**Langue :** Français pour l'instant (voir §18 pour le format multilingue)
**Statut :** Document maître évolutif. Distinguer décisions validées, contenu de référence, concepts et points restant à définir.

---

## 0. Convention et hiérarchie

- **VALIDÉ** : décision explicite confirmée par le créateur du projet.
- **RÉFÉRENCE** : élément repris des GDD précédents, à conserver tant qu'il n'est pas contredit par une décision validée.
- **CONCEPT** : direction ou idée présente dans les sources, mais pas finalisée.
- **À DÉFINIR** : décision ou règles précises encore manquantes (notamment pour les Actes 2 à 8).
- **À VÉRIFIER** : élément à tester, documenter ou contrôler (technique, culture, équilibre, état de production).

### 0.1 Hiérarchie des documents

1. Ce **GDD consolidé v1.8** est la référence générale du jeu et des décisions validées.
2. Le **document de scénario de l'Acte 1** (`scenario_acte1`, v0.6) fait foi pour les scènes, quêtes, dialogues, textes des panneaux et séquences de lore. Il sera complété plus tard, ainsi que les textes de fin.
3. L'**amendement technique v1.8** définit l'implémentation navigateur (Phaser 3) : affichage, caméra, ergonomie PC puis tactile, rendu pixel art. Il est intégré dans ce document.
4. Les portages ou adaptations console (Mega Drive / SGDK) doivent respecter les règles de jeu canoniques sans altérer les mécaniques de l'Acte 1.

**Règle générale validée :** La priorité est donnée à la réalisation d'un **prototype jouable complet de l'Acte 1 sur navigateur (Phaser 3)**, de S00 jusqu'à la sortie de la forge après l'entraînement de Gédéon (S04). Les choix propres au support navigateur peuvent adapter la présentation et les interactions tactiles, mais ne modifient pas la logique de jeu, les chiffres validés ou le nombre de boutons d'action sans validation.

### 0.2 Décisions explicites de consolidation

Décisions du 29/11/2026 (v1.2), inchangées sauf mention :

| Sujet | Décision validée |
|---|---|
| Titre | **Doyle's Chronicles: The Cursed Gold** (inchangé dans toutes les langues) |
| Priorité de production | **Version navigateur (Phaser 3)**, prototype jouable de l'Acte 1 en priorité |
| Âge Paddy | **20 ans** |
| Âge Billy | **22 ans** |
| Âge Vance | **55 ans** |
| Âge Chaske | **35 ans** |
| Santé initiale | **4 trèfles verts** (8 PV, à raison de 1 trèfle = 2 PV) ; **jamais de cœurs** |
| Santé maximale | **20 trèfles verts** (40 PV) |
| Économie historique | Prix réalistes XIXe siècle en dollars entiers (Couteau Bowie à **5 $**, plafond bourse **999 $**) |
| Couteau Bowie | Achat à la Forge d'Olga dans l'Acte 1 pour **5 $** (vente immédiate, voir v1.7) |
| Argent du couteau | Parcours obligatoire garanti en ville : **Quête Courrier (+2 $)** + **Quête Coup de main en ville (+3 $)** = **5 $** |
| Commandes | Trois boutons d'action **A / B / C**, plus **START** (**révisé en v1.6**, voir §12) |
| START | Menu complet : inventaire, sauvegarde, carte, carnet et autres options prévues |
| Mobile | Les éléments de l'interface et commandes nécessaires sont cliquables/tactiles |
| HUD | HUD canonique commun : trèfles verts, jauge bleue, dollars/pépites, **1 seul slot d'outil actif** (**révisé en v1.6** : sur le bouton C) |
| Jauge spirituelle | Plafond **120** ; recharge **passive** (+1/s en mouvement, +2/s au repos immobile, coupée en cas de dégâts) |
| Dash (Bottes à éperons) | **Retiré en v1.6** (voir §6.4) |
| Sauvegarde | **Sauvegarde manuelle uniquement**, aucune sauvegarde automatique |
| Carte | Contenu et fonctionnement à définir ultérieurement |
| Boutiques | Système général à définir ultérieurement, en conservant les tarifs historiques de l'Acte 1 |
| Terminologie | **Tout en français** pour la version actuelle (voir §18 pour les langues) |

Décisions ajoutées en v1.3 :

| Sujet | Décision validée |
|---|---|
| Perspective extérieure | **Vue Metal Slug X** : vue de face légèrement en plongée, façades des bâtiments parallèles à l'écran et face au joueur, toits visibles depuis légèrement au-dessus. |
| Perspective intérieurs et donjons | **Vue pseudo-isométrique**, sur la même grille que l'extérieur. |
| Grille commune | Grilles de déplacement, de collisions et autres systèmes identiques entre extérieurs, intérieurs et donjons. Un seul moteur de grille. |
| Sprites de Paddy | Sprites 8 directions validés comme base du héros (voir §13.3). |

Décisions ajoutées en v1.4 :

| Sujet | Décision validée |
|---|---|
| Matériaux des bâtiments de la ville | **Bois uniquement** (pas de pierre, pas de brique). Exception : le **puits**, qui reste en pierre. |
| Enseignes | **Aucune enseigne sur les bâtiments.** Chaque bâtiment est identifiable par ses détails visuels (par exemple une étoile pour le bureau du shérif). |
| Panneaux indicateurs | Comme dans *Zelda: A Link to the Past* : poteaux de la taille d'un personnage, **illisibles à l'écran**. Le texte s'affiche dans une boîte de dialogue. |
| Santé, fragments de trèfle | **4 fragments de trèfle = +1 trèfle** (+2 PV). **Soin complet** à chaque trèfle gagné. Maximum **20 trèfles**. Une fois à 20, il n'y a plus de fragments à trouver : rien ne se passe. |
| Séquences de lore | Certains événements déclenchent une séquence de rappel : image figée, passage en niveaux de gris sauf Paddy, boîte de dialogue où la pépite parle à Paddy. Certaines séquences peuvent indiquer la prochaine étape. |
| Langues | Un **format unique** pour toutes les langues. Un seul fichier en français pour l'instant (§18). |

Décisions ajoutées en v1.5 :

| Sujet | Décision validée |
|---|---|
| Pépites maudites | **120 au total**. **80 obligatoires** (récupérées automatiquement, dont la pierre de la canne, la 80e) et **40 facultatives** (quêtes annexes ou cachées sur la carte). |
| Pépite mère | La pierre de la canne de Vance est la **pépite mère** ; les 119 autres sont ses **pépites filles**. Voir §3.3. |
| Pépite mère et purification | La pépite mère **n'est pas purifiable** et **ne sert pas** à améliorer l'équipement. |
| Fin du jeu | **Trois paliers** : 80 à 99, 100 à 119, 120. **Pas de variante.** Voir §4, « Fin du jeu ». |
| Déclenchement de la fin | Uniquement après la **défaite de Vance** et **après que la pépite mère a été rapportée au chaman**. Pas d'avertissement, mais une confirmation du joueur à chaque nouvelle purification (voir §4). |
| Vance | Il est **capturé, jugé et emprisonné**, il ne meurt pas. |
| Purification et améliorations | Le **chaman du village** purifie les pépites et en extrait l'essence. Acte 5 (voir §4 et §8.3). |
| Chaske et le chaman | **Chaske** reste chasseur de primes et compagnon de Paddy. Le **chaman** est un autre personnage, du village du peuple de Chaske. |
| Ordre des actes | Le **village** (ancien Acte 6) est placé **après l'Acte 4** et avant le désert. Les actes 5 à 8 sont renumérotés (voir §4). |
| Compteur de pépites | Le total s'affiche. Le total **X/120** ne s'affiche que lorsque le joueur a tout ramassé. |
| Magasin général | **Le Bazar de Pillbury**, tenu par **M. Pillbury**, simple marchand. |

Décisions ajoutées en v1.6 :

| Sujet | Décision validée |
|---|---|
| Dash et bottes à éperons | **Retirés du jeu.** Pas de mécanique de dash, pas d'objet « bottes ». Le principe est celui de *Zelda: A Link to the Past*. |
| Mapping des boutons | **A = interactions** (y compris validation des dialogues). **B = Couteau Bowie** (attaque). **C = outil équipé** (Lasso à partir de Q4). |
| Coup chargé | **Pas enseigné dans le prototype.** Réservé à l'attaque améliorée par l'essence spirituelle (Acte 5 et après). |
| Gédéon | Ancien de la cavalerie, ami d'Olga, maître d'armes de la cour (S04). |
| PNJ nommés | Barbier : **Silas Hobbs**. Femme au puits : **Martha Dunn**. Marchand : **M. Pillbury**. Croque-mort : **Ezekiel**. |

Décisions ajoutées en v1.7 :

| Sujet | Décision validée |
|---|---|
| Périmètre du prototype | **De S00 à la sortie de la forge** (après la validation de Gédéon). Écran de fin : « Bravo ! Tu es maintenant prêt pour le reste de l'aventure ». |
| Vente du couteau | **Immédiate** dès 5 $ payés. Le joueur est ensuite envoyé à l'entraînement. |
| Blocage de la sortie | Tant que Gédéon n'a pas validé l'entraînement, **Olga bloque la porte de la forge**. Le joueur ne peut pas quitter la forge. |
| Validation de Gédéon | Une seule validation, **à la fin de S04**. |
| Ancien facteur | Travaille aux écuries, plus souvent au saloon. Nom à définir. |
| Renseignements en ville | Les PNJ indiquent où trouver Lulu et Ezekiel, avec une anecdote à chaque fois. |

Décisions ajoutées en v1.8 :

| Sujet | Décision validée |
|---|---|
| Moteur | **Phaser 3** (JavaScript/TypeScript). **DoyleJS est abandonné.** |
| Cible | **Navigateur uniquement**, aucune application native (ni PC natif, ni app mobile). PC d'abord, puis mobile via le même build. |
| Affichage PC | Résolution logique **480×270**, affichage **1920×1080** en mise à l'échelle **entière ×4**, rendu pixel art sans flou. |
| Carte de Dusty Fork | **80×28 tuiles de 32 px**, soit **2560×896 px**. Remplace la référence 1280×448 px. |
| Maquette de la ville | Disposition validée : maquette `2a525e3b` (asset Blueprint Studio). Mairie et banque en bois, mannequin présent, cochons de l'enclos reportés. |
| Assets existants | **Pas de redessin** pour le passage à Phaser 3. Les tailles du §13.2 restent valables. |

---

## 1. Vision du jeu

Patrick « Paddy » Doyle, jeune immigrant irlandais, arrive dans l'Amérique de la seconde moitié du XIXe siècle en quête d'une nouvelle vie. Il se retrouve mêlé à la ruée vers l'or et découvre que certaines pépites renferment une énergie ancienne appelée **Sang Minéral**. L'exploitation minière réveille et corrompt des forces qui dormaient sous terre. Paddy explore les régions sauvages, combat bandits et créatures, récupère des outils, traverse des donjons et tente d'empêcher Cornelius Vance de détruire l'équilibre naturel par sa cupidité.

### Identité

- **Franchise :** Doyle's Chronicles
- **Épisode I :** The Cursed Gold
- **Héros :** Patrick « Paddy » Doyle
- **Genre :** Action-aventure / action-RPG / exploration / donjons
- **Perspective :** 2D, vue Metal Slug X en extérieur ; pseudo-isométrique en intérieur et donjons ; grille de jeu commune
- **Plateforme :** navigateur web (Phaser 3), PC d'abord, puis mobile via le même build
- **Cible rétro secondaire :** Mega Drive / Genesis (**SGDK**), sujet ultérieur
- **Mode :** Solo
- **Public, durée totale, classification :** à définir

### Piliers de design

1. Exploration, découverte, secrets et régions distinctes.
2. Combat accessible et satisfaisant : mêlée au couteau, outils, esquive et techniques spirituelles.
3. Progression par outils ouvrant chemins, puzzles et possibilités de combat.
4. Donjons thématiques avec mécanique, outil, boss et récompense.
5. Histoire continue, personnages expressifs, humour, rivalités et moments épiques.
6. Équilibre aventure/comédie, enjeux sérieux et personnages imparfaits.
7. Ressources et choix : dollars réalistes pour l'économie ; pépites maudites pour progression spirituelle, fin du jeu et risque.
8. Identité pixel art 16-bit nette et lisible, fidèle aux classiques 16-bit.
9. Sur navigateur : jouabilité fluide au clavier, à la manette et au tactile sans sacrifier les commandes canoniques.
10. Un seul moteur de grille pour tous les lieux, extérieurs comme intérieurs.
11. Le récit passe aussi par les objets : bâtiments, panneaux et pépites racontent l'histoire sans texte à l'écran.

### Inspirations

| Référence | Ce qui est recherché |
|---|---|
| Metal Slug X | Vue de face légèrement en plongée, façades lisibles, profondeur en rangées, ville vivante et chargée de détails |
| Zelda: A Link to the Past | Exploration, objets, secrets, donjons, panneaux illisibles lus via boîte de dialogue, pas de dash |
| La Légende de Thor / Beyond Oasis | Taille, densité, contours nets, animations sprites 16-bit et combats lisibles |
| Shining Force I (Mega Drive) | Portraits animés 64×64 de dialogues |
| Final Fantasy | Référence RPG générale |
| One Piece | Ton humoristique et expressivité, sans reprise directe |
| Demon Slayer / Attack on Titan | Ambition épique, pouvoirs, mythologie et enjeux |
| Sea of Stars / Eastward | Palette et richesse pixel art 16-bit |

---

## 2. Franchise et épisodes futurs

**Doyle's Chronicles** suit Paddy à travers des régions, cultures et thèmes différents ; le titre de franchise ne se limite pas au western ni à la ruée vers l'or. Des voyages futurs en Afrique ou en Amérique du Sud ont été envisagés. « The Sunken Kingdom » et « The Lost City » sont des exemples de sous-titres évoqués, non validés.

Concept récurrent possible : carnet, journal ou atlas de voyage. À définir.

---

## 3. Monde, lore et ton

### 3.1 Cadre

Amérique de la seconde moitié du XIXe siècle (vers 1850–1880) : frontière, ruée vers l'or, prairie, montagnes, désert, villes, mines, chemins de fer, prisons, communautés isolées, folklore, superstitions et surnaturel.

### 3.2 Ton

Aventure, exploration, mystère, folklore, combats épiques, enjeux écologiques, humour de situation et personnages décalés. Paddy est spontané et optimiste ; Chaske retenu et sarcastique ; Billy comique ; Vance cynique et menaçant. L'humour reste présent dans les dialogues ; la gravité domine les scènes de Vance, des boss et du Sang Minéral.

### 3.3 Sang Minéral et pépites maudites

L'or n'est pas seulement précieux. Certaines pépites contiennent le **Sang Minéral**, énergie vitale liée à un ancien monde ou à une puissance endormie sous la terre.

- Une énergie ancienne circule dans les profondeurs.
- Certains dépôts d'or/minéraux la contiennent ou la manifestent.
- L'exploitation minière brise des sceaux ou des équilibres naturels.
- Des gardiens et créatures peuvent être réveillés, perturbés ou corrompus.
- L'exploitation excessive déclenche des crises dans les régions et les écosystèmes.
- Vance veut exploiter cette énergie pour ses ambitions industrielles et de pouvoir.
- Le Carnet de Cormac, présenté comme un livre de recettes, contient en réalité des indications/codes liés aux valves qui régulent le flux du Sang Minéral.

**Les pépites maudites (VALIDÉ) :** violettes, éclats éveillés, tièdes et chuchotants.

- **Les Doyle entendent les pierres.** Elles leur transmettent une voix, par une forme de télépathie. Les Doyles **ne peuvent pas leur répondre**. La communication est à sens unique.
- **Séquences de lore :** certains événements déclenchent une séquence de rappel : l'image se fige, passe en niveaux de gris sauf Paddy, et une boîte de dialogue s'ouvre avec le texte de la pierre. Exemple : lors de la première pépite maudite, la pierre dit « Je suis le sang. » Ces séquences rappellent le lore et peuvent parfois indiquer la prochaine étape de l'histoire. Liste des déclencheurs et textes : dans le document de scénario.
- **Résonance (VALIDÉ) :** lorsqu'une pépite maudite se trouve près d'une autre, elles entrent en résonance et se mettent à briller d'une lueur violette.
- **La pépite mère (VALIDÉ) :** la pierre du pommeau de la canne de Vance est la **pépite mère**. Les 119 autres sont ses **pépites filles**. Elle résonne avec toutes les pépites filles, et leur résonance dépend de sa présence : sans la mère, l'équilibre ne peut pas être restauré.
- **Vance :** il possède la canne **dès le début du jeu**, donc la pépite mère. Il ne sait pas qu'elle est la mère. Elle est **la dernière pépite obligatoire récupérée**, après sa défaite (voir §4, Acte 8 et « Fin du jeu »).
- **Le chaman (VALIDÉ) :** il explique à Paddy le Sang Minéral et la notion de pépite mère, sans savoir que Vance la possède. Le texte de cette scène est à écrire dans le scénario.
- **Le temple (VALIDÉ) :** le peuple de Chaske vénère les esprits dans un lieu sacré caché dans les montagnes. La pépite mère y a été dérobée par un sbire de Vance, ce que tout le monde ignore. Une fois rapportée, le chaman la remet en place dans le temple.

**À définir :** origine précise, cosmologie, règles, ancien monde, pourquoi l'or sert de réceptacle, nature des gardiens, lien exact avec les Doyle et identité du sbire qui a volé la pépite mère.

### 3.4 Folklore et références culturelles

Le bestiaire peut s'inspirer de folklore et légendes, à documenter avec respect. Pistes aquatiques évoquées : Mishipeshu (traditions Anishinaabe/Ojibwé), Memegwesi, êtres aquatiques, serpents et légendes de lacs. Leur usage direct, noms, traits et représentations doivent être recherchés et validés. Éviter les mélanges pan-culturels et éléments sacrés sans contexte ; préférer des créatures originales inspirées de thèmes larges si nécessaire.

Le peuple de Chaske est nommé ainsi dans le jeu ; sa nation précise, ses symboles et les noms des PNJ autochtones restent à documenter (voir §5.2).

---

## 4. Histoire générale et actes

### Prologue

Paddy, immigrant irlandais de **20 ans**, arrive en Amérique avec peu de moyens, espérant une nouvelle vie et du travail. La ruée vers l'or l'attire. Il est inexpérimenté, curieux, courageux et débrouillard. Il arrive dans le train avec 10 $, la somme réunie par sa famille, mais Billy le braque au bar. L'ouverture de référence à développer : Carnet de Cormac, train, vol de la valise et de la bourse par Billy, débarquement à Dusty Fork, rencontre d'Otis, premières quêtes en ville, achat du couteau Bowie (5 $).

### Acte 1 : Ville-frontière / Prairie (Priorité prototype jouable)

Introduction à Dusty Fork et à la prairie ; tutoriel déplacement, combat, couteau, lasso et interactions ; rencontres avec les personnages et dangers ; départ vers montagnes et ruée vers l'or. Le prototype s'arrête à la sortie de la forge, après la validation de Gédéon (S04). Détail des scènes, quêtes et dialogues : document `scenario_acte1`.

### Acte 2 : Klondike / Ruée vers l'or (À définir)

Montagnes froides, exploitation aurifère, créatures de type Pique-Pépites (concept à préciser). Donjon 1 : **Mine d'Or Maudite**. Outil : **Pioche Spirituelle**. Boss : **Mammon-Golem**. Révélation du lien entre pépites, Sang Minéral et conséquences surnaturelles de l'exploitation.

### Acte 3 : Prairies / Chemins de fer (À définir)

Traversée de prairies, routes et rails. Conflit avec Billy au sujet d'une pépite ancienne, poursuite, capture/procès envisagé. Les opérations de Vance prennent de l'ampleur.

### Acte 4 : Pénitencier de Fer (À définir)

Situation menant à prison/pénitencier ; **Paddy fait la connaissance de Chaske**, qui devient son compagnon. Donjon 2 : **Pénitencier fédéral**. Outil : **Grappin-Chaîne**. Boss : **Directeur Blackwood**. Évasion ; arrestation et structure précise à définir.

### Acte 5 : Village du peuple de Chaske / Grandes Plaines (VALIDÉ, nouvel emplacement)

Après l'Acte 4, Paddy suit Chaske jusqu'à son village. Il y rencontre le **chaman**, qui lui explique le Sang Minéral et la pépite mère. Le chaman accepte de purifier les pépites maudites ; l'essence obtenue sert à **améliorer l'équipement chez Olga**. Il devient donc naturel pour le joueur de revenir au village pour devenir plus fort.

- **Avant cet acte**, l'amélioration des armes n'est pas possible : la progression ne passe que par l'obtention de nouvel équipement.
- **Dès cet acte**, la purification et les améliorations sont disponibles, dont l'attaque spéciale du couteau (coup chargé).
- Conseil du village, compréhension de la crise écologique et de la pollution, premier lien avec le temple caché.

### Acte 6 : Désert du Sud-Ouest (ancien Acte 5)

Désert, vaqueros, mirages et temples. Donjon 3 : **Temple Englouti** (nom de travail). Outil : **Éventail du Sirocco**. Boss : **Colosse Xolotl**. Références culturelles et nom à documenter.

### Acte 7 : Lac des Esprits (À définir)

Lac spirituel, pollution et écosystème perturbé. Donjon 4 : **Sanctuaire du Lac**. Outil : **Harpon des Marées**. Boss : **Mishipeshu**, référence à contextualiser/valider. Objectif : apaiser le gardien aquatique.

### Acte 8 : Monde souterrain / Final (À définir)

Monde souterrain ; Paddy doit stopper le forage de Vance. Donjon final : **Foreuse Léviathan**. Boss final : **Cornelius Vance + Titan de Sang Minéral**. À la défaite de Vance, la pépite mère (la canne) est récupérée. Vance est ensuite **capturé, jugé et emprisonné**. Transitions, quêtes, cinématiques, post-game et durée restent à détailler.

**Fil rouge :** Paddy passe de « je veux de l'or » à « je dois rendre ce sang à la terre ». Fin douce-amère ou apaisée selon les pépites ramassées (voir « Fin du jeu »), avec teaser d'un futur possible.

### Fin du jeu (VALIDÉ)

**Déclenchement :**

1. Vance est vaincu (Acte 8). Paddy récupère la pépite mère, qui est la dernière pépite obligatoire.
2. Paddy se rend au temple du village. Le chaman remet la pépite mère en place : la **première fois, la cinématique de fin se lance automatiquement**. Le palier est alors calculé d'après le total de pépites, la pépite mère comprise.
3. Tant que Vance n'est pas vaincu, **aucune cinématique de fin ne se lance**, même si le joueur purifie des pépites.
4. Après la fin, le joueur peut reprendre sa partie (sauvegarde) pour explorer de nouveau et récupérer ce qui manque (fragments de trèfle, pépites, etc.).

**Relance de la fin :**

- Le joueur peut relancer la fin à chaque fois qu'il apporte de nouvelles pépites au chaman, **à condition que la pépite mère soit dans le temple**.
- Le chaman annonce le nombre de pépites que Paddy peut purifier. Le joueur confirme s'il veut purifier.
- Si oui, le chaman pose la question : « Souhaitez-vous simplement purifier ces pépites ou tenter de calmer définitivement la colère des esprits ? ».
- Si le joueur choisit de calmer les esprits, la cinématique de fin se lance selon le palier atteint.
- Aucun avertissement sur le palier n'est donné avant la fin.

**Compteur :** le total de pépites s'affiche pendant la partie. Le total **X/120** ne s'affiche que lorsque le joueur a tout ramassé, sans indication de palier.

**Paliers (VALIDÉS, pas de variante) :**

| Palier | Pépites | Monstres | Pollution | Environnement | Paddy | Chaman / peuple de Chaske |
|---|---|---|---|---|---|---|
| Douce-amère | 80 à 99 | Quelques monstres subsistent | Sources disparues, environnement encore pollué | Remise en état partielle | Reste en ville pour protéger les habitants et cherche les pépites manquantes avec Chaske | Le chaman dit : « la colère des esprits diminue, mais trop de mes filles sont encore absentes. Certains esprits restent énervés. » |
| Presque parfaite | 100 à 119 | Plus aucun monstre | Toujours présente : elle traduit la colère des esprits | Les dégâts ne se réparent pas encore | Content, il part vers de nouvelles aventures | Chaske finit de chercher les pépites manquantes. Le chaman dit : « presque toutes mes filles sont là. Les esprits sont calmés, mais l'un d'entre eux est toujours énervé. » |
| Parfaite | 120 | Plus aucun monstre | Disparue | L'environnement revient à son état d'origine | Part vers de nouvelles aventures | Chaske fait la fête avec les siens pour honorer les esprits. Le chaman dit : « toutes nos filles sont rentrées. Les esprits sont totalement apaisés et travaillent totalement à l'équilibre de la vie. » |

Les textes ci-dessus sont des **références de contenu**, à réécrire dans le scénario final.

---

## 5. Personnages

### 5.1 Patrick « Paddy » Doyle, 20 ans (VALIDÉ)

Irlandais, immigrant récent ; héros, aventurier improvisé. Optimiste, empathique, courageux, curieux, débrouillard et loyal ; inexpérimenté, imprudent parfois, impatient, facilement manipulable. Intelligence pratique ; apprend et s'adapte.

**Apparence :** jeune, mince/agile ; cheveux roux/cuivrés, taches de rousseur, yeux expressifs naturels (sans aucun effet lumineux ou magique sur les yeux) ; chemise crème à manches retroussées, gilet vert forêt, pantalon brun, bottes, chapeau brun à large bord avec épinglette trèfle ; couteau Bowie au fourreau et lasso, sacoche avec Carnet.

**Passé et arc :** famille modeste en Irlande ; émigre avec peu (10 $ réunis par sa famille) ; quête initiale de travail et réussite ; devient protecteur des personnes et de l'équilibre naturel.

**Expressions :** enthousiasme, détermination, surprise, gêne, suspicion, admiration, frustration, joie. Animations proposées : idle, idle prolongé (ajuste chapeau/se gratte), marche/course, couteau/combo, dégâts/KO, coffre/récompense, lasso, victoire. Gag : saute, lance son chapeau et le reçoit sur la tête.

### 5.2 Chaske, 35 ans (VALIDÉ)

Chasseur de primes autochtone d'Amérique du Nord ; mentor/allié et compagnon de Paddy à partir de l'Acte 4. Il vient du **peuple de Chaske**, dont la nation précise et la communauté restent à documenter. Arc, hachette/tomahawk, pièges (concept).

**Chaske n'est pas le chaman.** Le chaman est un autre personnage du village, qui purifie les pépites maudites et lance la fin du jeu. Son nom reste à définir.

**Apparence :** mature, athlétique/endurance, cheveux noirs longs, regard profond/calme ; vêtements de chasse/travail fonctionnels, cuir/tissus tons terre, sac, arc/carquois/hachette ; détails turquoise uniquement si documentés. Silhouette cheveux longs + arc.

**Personnalité :** calme, pragmatique, observateur, patient, peu bavard, sarcastique ; méfiant mais loyal une fois la confiance acquise. Connaît territoire et communauté ; pisteur ; devient chasseur de primes pour gagner sa vie et protéger des communautés ; enquête sur Vance. Dans la fin presque parfaite, il continue de chercher les pépites manquantes.

**Respect culturel :** nation, communauté, symboles, vêtements, vocabulaire et **noms des PNJ autochtones** (Nuage-Rouge, Aigle-Noir, Plume-Vive, Ois-de-Tonnerre, etc.) à documenter ; ne pas en faire un cliché pan-autochtone. Les noms restent en attente tant que la documentation n'est pas faite.

### 5.3 Black-Hat Billy, 22 ans (VALIDÉ)

Voleur de bas étage, rival comique récurrent. Revolvers, parfois fusil (concept). Petit/légèrement trapu, grand chapeau noir disproportionné, bandana rouge, veste sombre usée, chemise beige/grise, pantalon sombre, bottes abîmées, ceinture revolvers et sac. Sourcils expressifs.

**Personnalité :** stupide mais attachant, prétentieux, maladroit, opportuniste, rêve d'être riche/célèbre. Pas foncièrement mauvais ; bonne volonté maladroite, persévère dans les plans foireux, loyauté parfois sincère. Il veut être craint pour que son père cordonnier arrête d'avoir honte. Il parle parfois de lui à la troisième personne.

### 5.4 Cornelius Vance, 55 ans (VALIDÉ)

Magnat de l'or et de l'industrie minière ; antagoniste principal. Entreprise **Vance Mining & Rail Company** (nom provisoire). Canne, technologie et hommes armés ; préfère ne pas combattre lui-même.

**Apparence :** élégant, posture imposante, cheveux bruns en arrière, barbe/moustache soignées, regard froid, sourire calculé, monocle mécanique bleu, costume violet, chemise/gilet, chaîne montre, canne et chaussures impeccables. Palette violet/noir/or/cyan.

**Canne :** le pommeau est la **pépite mère**. Vance la possède dès le début du jeu. Il ne sait pas qu'elle est la mère de toutes les autres, et elle résonne avec les pépites filles (voir §3.3).

**Fin :** Vance est **capturé, jugé et emprisonné**. Il n'est pas tué.

**Personnalité :** cupide, avide, sans scrupules, intelligent, calculateur, manipulateur, charismatique et organisé ; colère froide plutôt que cris constants. Calme, poli, toujours plus inquiétant quand il sourit.

### 5.5 Personnages de l'Acte 1 (prototype)

- **Otis** : contrôleur de la gare, serviable et bavard (S02).
- **Mme Pickett** : postière, efficace et pressée (Q1).
- **Le shérif** : pragmatique et peu bavard ; bureau fermé après Q1, en patrouille jusqu'à Q4.
- **Ancien facteur** : travaille aux écuries, plus souvent au saloon. Nom à définir.
- **Ezekiel** : croque-mort, calme et morbide, humour noir (Q1, Q5).
- **Lulu** : propriétaire du saloon, directe et maternelle (Q1, Q3).
- **Olga** : forgeronne, bourrue et honnête (S03). Amie de Gédéon.
- **Gédéon** : ancien de la cavalerie, maître d'armes de la cour, ami d'Olga (S04).
- **Silas Hobbs** : barbier, nerveux et tatillon (Q1b).
- **Martha Dunn** : habitante près du puits, fatiguée et polie (Q1b).
- **M. Pillbury** : simple marchand du Bazar de Pillbury, sympathique (Q1b, élixir).

### 5.6 Relations

- Paddy admire Chaske et cherche à le faire sourire ; Chaske juge Paddy imprudent mais reconnaît courage et empathie.
- Paddy/Billy : rivalité quasi fraternelle ; Billy veut le surpasser, Paddy le prend peu au sérieux ; Billy peut aider involontairement.
- Chaske/Billy : Chaske le trouve épuisant ; Billy le craint.
- Vance : Paddy devient nuisance/menace ; Chaske obstacle à discréditer ; Billy outil jetable.
- Paddy et le chaman : le chaman guide Paddy vers le Sang Minéral et la pépite mère, sans savoir qui la possède.

---

## 6. Gameplay

### 6.1 Boucle principale

Explorer une région → combattre et utiliser outils → collecter ressources/objets → parler et accomplir quêtes → trouver outil/pouvoir → ouvrir passages et résoudre puzzles → donjon/boss → récompense et révélation → retourner dans zones avec nouvelles capacités → upgrades/purification → progression.

Boucle courte (Acte 1) : explorer → parler/ramasser/acheter (A) → combattre (couteau, B) → récompense (dollars, pépites, objets, progression) → dépenser/se soigner → ouvrir nouveaux lieux.

### 6.2 Combat

Action temps réel, vue Metal Slug X en extérieur et pseudo-isométrique en intérieur et donjons, système à la frame (60 Hz). Chaque attaque comporte démarrage, phase active et récupération. Les ennemis annoncent leurs attaques par un geste ou signal visible. Un même coup ne touche qu'une fois ; hit-stop à chaque touche ; Paddy dispose de **90 frames d'invincibilité** après avoir reçu un coup. Tous les dégâts sont en **demi-trèfles**.

**Pas de dash** : l'esquive se fait par le déplacement et le placement, comme dans *Zelda: A Link to the Past* (voir §6.4).

**À définir/tester :** combos détaillés, timing exacts, recul, hit/hurtboxes, nombre d'ennemis simultanés et patterns de boss des actes 2–8.

### 6.3 Couteau Bowie (VALIDÉ)

Arme de mêlée principale, achetée à la Forge d'Olga pour **5 $** dans l'Acte 1 ; fixe sur le bouton **B**. Améliorable chez Olga **à partir de l'Acte 5**, grâce à l'essence obtenue par purification. Peut couper les herbes hautes (pépites cachées). Dégainer interdit dans les intérieurs, sauf cour de forge et cave du saloon (zones de combat).

**Attaques :**
- **Coups de base et combo** (trois coups rapides) : enseignés dans le tutoriel de Gédéon (S04), disponibles dès l'Acte 1.
- **Coup chargé** : réservé à l'attaque améliorée par l'essence spirituelle, à partir de l'Acte 5. Non disponible dans le prototype.

**Économie d'acquisition (VALIDÉ) :** Le parcours obligatoire en ville assure **5 $** avant l'achat du couteau grâce à la quête du Courrier (+2 $) et à la quête obligatoire d'aide en ville (+3 $), sans dépendre d'aucune quête facultative ni d'un coffre caché.

### 6.4 Dash : retiré (VALIDÉ en v1.6)

Le dash et les bottes à éperons sont **retirés du jeu**. Les valeurs précédentes (coût 0 esprit, 10 frames invincible, 4 frames de reprise, cooldown 120 frames) ne s'appliquent plus. Le bouton C est réservé à l'outil équipé (§6.5). L'esquive se fait par le déplacement et le placement.

### 6.5 Outils

Les outils sont équipés sur le bouton **C**. Le bouton A est réservé aux interactions.

| Donjon / Acte | Outil (nom canonique FR) | Fonction conceptuelle |
|---|---|---|
| Acte 1 (Rodéo) | Lasso du shérif | Attraper, tirer caisses/bêtes, assommer serpents, arracher chapeau |
| Mine d'Or Maudite (Acte 2) | Pioche Spirituelle | Briser/interagir avec minerai, sceaux et obstacles |
| Pénitencier fédéral (Acte 4) | Grappin-Chaîne | Accrocher, tirer, traverser, manipuler |
| Temple Englouti (Acte 6) | Éventail du Sirocco | Vent, poussière, mécanismes et mirages |
| Sanctuaire du Lac (Acte 7) | Harpon des Marées | Eau, cibles, mécanismes et déplacement aquatique |

Le nombre d'emplacements d'outils dans le HUD (**1 seul slot actif sur le bouton C**) et leur logique ne sont pas modifiables sans validation.

### 6.6 Jauge spirituelle (VALIDÉ)

Jauge bleue affichée dans le HUD, alimentant les outils spirituels et techniques spéciales.

- **Capacité maximale initiale :** **120 points d'esprit**.
- **Recharge normale (en mouvement / exploration) :** **+1 point par seconde**, tant que Paddy ne subit pas de dégâts.
- **Recharge au repos (joueur immobile : aucun déplacement, aucune attaque, aucune interaction ni outil) :** **+2 points par seconde**.
- **Interruption en cas de dégâts :** La recharge passive s'interrompt immédiatement lorsque Paddy subit un coup (pendant les 90 frames d'invincibilité post-choc).
- **Coût de référence du Lasso :** **30 points d'esprit** (soit un quart de la jauge ; remboursé si le tir ne touche rien ou sur poteau d'entraînement).
- **Fiole d'Esprit (2 $) :** Restaure **+60 points d'esprit** (la moitié de la jauge).

### 6.7 Lasso du shérif

Obtenu à la fin de la quête du Rodéo (Q4) dans l'Acte 1. Équipé et utilisé sur le bouton **C**. Portée 96 px ; corde 8 px de large ; démarrage 6 frames, extension 6 frames (16 px/frame), retour 8, récupération 8 : 28 frames sans cible, recharge 30 frames. Coût **30 points d'esprit**, remboursé si aucun objet/cible n'est touché ; 0 sur poteau tutoriel. Dégâts 0.

| Cible | Effet de référence |
|---|---|
| Serpent | Assommé 180 frames (peut être frappé) |
| Cochon, Rigor | Tiré à 3 px/frame jusqu'à 24 px puis attrapé |
| Caisse tirable | Tirée à 4 px/frame, s'arrête à 20 px, libère un passage |
| Chapeau de Billy | Arraché, Billy passe en phase 2 |
| Poteau du tuto, Rufus, autres | Aucun effet utile |

### 6.8 Difficulté

Une seule difficulté dans l'Acte 1. Concept de mode difficile plus tard : les pépites maudites non purifiées transportées attirent davantage d'embuscades de Vance et rendent les créatures plus agressives. Règles exactes à définir.

---

## 7. Santé et progression

### 7.1 Santé (VALIDÉ)

- **Santé initiale :** **4 trèfles verts** (8 PV, à raison de 2 PV par trèfle).
- **Santé maximale :** **20 trèfles verts** (40 PV).
- **Représentation visuelle :** Trèfle à quatre feuilles vert (états : plein, demi-trèfle, contour vide). **Jamais de cœurs.**
- **Fragment de trèfle (VALIDÉ) :** **4 fragments = +1 trèfle** (+2 PV) et **soin complet**.
- **Au maximum (20 trèfles) :** il n'y a plus de fragments à trouver. Rien ne se passe, aucun message.
- Pas de régénération naturelle de santé.
- Les dégâts sont comptés en **demi-trèfles**.
- Game Over de référence : à 0 PV, scène d'Ezekiel le croque-mort ; Continuer revient en ville avec PV pleins, dollars et objets conservés, sans perte de progression.

### 7.2 Progression (VALIDÉ)

Pas de niveaux ni d'arbre de compétences dans l'Acte 1. **Avant l'Acte 5, la progression ne passe que par l'équipement nouveau** (couteau, lasso, insigne, outils de donjon). **À partir de l'Acte 5**, l'équipement peut être amélioré chez Olga grâce à l'essence des pépites purifiées. Santé maximale (fragments de trèfle), connaissances (bestiaire, pépites), techniques et infusions viennent en complément.

---

## 8. Économie, objets et pépites

### 8.1 Monnaies (VALIDÉ, échelle historique XIXe siècle)

Pour coller à la réalité historique de la seconde moitié du XIXe siècle tout en gardant une lecture simple sans centimes, tous les montants sont calibrés en **dollars entiers** :

- **Dollars ($)** : monnaie standard, plafond de bourse **999 $**.
- **Pépites ordinaires** : plafond **99** ; vendues à la banque de Pinch au tarif unitaire de **1 $ par pépite**.
- **Pépites maudites** : collectibles fixes, **violettes**, non vendables, liées au Sang Minéral.

### 8.2 Pépites maudites (VALIDÉ)

**120 pépites maudites au total** dans le jeu, toutes régions/actes confondus, **la pierre de la canne de Vance comprise** (la pépite mère, récupérée après la défaite de Vance). Collectibles fixes persistants (inspirés des Gold Skulltula).

- **80 pépites obligatoires**, récupérées automatiquement dans le parcours (quêtes obligatoires, donjons, etc.). **La pierre de la canne est la 80e.**
- **40 pépites facultatives**, dans des quêtes annexes ou cachées sur la carte.
- Le total compte les pépites brutes **et** purifiées.
- La **pépite mère** n'est pas purifiable et ne sert pas aux améliorations (voir §8.3).
- Répartition exacte par acte et par pépite : à établir dans les documents de scénario.
- **Le prototype ne contient aucune pépite** (VALIDÉ). Le classement des pépites de l'Acte 1 hors prototype est dans `scenario_acte1` §7.2.

### 8.3 Purification et essence (VALIDÉ, Acte 5)

Au village, le **chaman** purifie les pépites maudites et en extrait l'essence. Cette essence sert à **améliorer l'équipement chez Olga** (armes et infusions élémentaires ou spirituelles, à définir).

- Purification disponible **à partir de l'Acte 5**, après la rencontre du chaman. Le joueur est ainsi amené à revenir régulièrement au village pour devenir plus fort.
- **La pépite mère n'est pas purifiable** et n'entre pas dans cette économie. Elle reste au temple.
- Les améliorations et infusions détaillées sont à définir.

### 8.4 Économie et tarifs validés de l'Acte 1

Tarifs et récompenses validés : voir le tableau du document `scenario_acte1` (section Économie), qui reprend les quêtes et les butins de l'Acte 1.

Éléments validés de référence :

| Article | Valeur validée | Notes |
|---|---:|---|
| **Couteau Bowie (Forge d'Olga)** | **5 $** | Achat obligatoire (parcours ville = 5 $) ; vente immédiate, sortie bloquée jusqu'à la validation de Gédéon |
| **Ragoût (Saloon de Lulu)** | **1 $** | Soigne +6 demi-trèfles (3 trèfles) |
| **Élixir de M. Pillbury** | **4 $** | Restaure tous les PV |
| **Fiole d'Esprit** | **2 $** | Restaure +60 points d'esprit |
| **Vente pépite ordinaire (Banque)** | **1 $** | Prix unitaire de rachat |
| **Butin ennemis (rats, serpents, bandits)** | **+1 $** | Par ennemi vaincu |
| **Coffre de la ville** | **4 $** | Bonus exploration |
| **Coffre arrière-cave** | **3 $** + pépite maudite | Accessible au Lasso |

### 8.5 Inventaire et objets

Référence Acte 1 : Couteau Bowie (B), Lasso (C, à partir de Q4), objets-clés (lettres, colis/outils de ville, Insigne, valise, billet), pépites, consommables (ragoût, élixir, fiole d'esprit). Les bottes à éperons ne figurent plus dans l'inventaire (retirées en v1.6). Utilisation depuis le menu START : effet immédiat, jeu suspendu.

---

## 9. Acte 1 : Dusty Fork et Prairie

### 9.1 Parcours narratif de référence

Le parcours détaillé (scènes, quêtes, rewards, ordre) est dans le document `scenario_acte1`. Résumé :

```text
S00 Carnet → S01 Train → S02 Gare / début du contrôle
  ├─ Q1 Courrier de Mme Pickett (obligatoire)
  ├─ Q1b Coup de main en ville (obligatoire)
  ├─ Q2 Ruisseau (optionnelle)
  └─ S03 Forge d'Olga : vente du Couteau Bowie, sortie bloquée
       → S04 Tutoriel Gédéon : validation d'Olga
       → Sortie de la forge : fin du prototype
       → Q3 Rats de Lulu (obligatoire, hors prototype)
       → Q4 Rodéo (obligatoire, obtention du Lasso)
       → Q5 Rigor (optionnelle)
       → Q6 Hold-up (obligatoire, Billy)
       → Q7 Départ (barrière Nord, Vance) → fin Acte 1
```

### 9.2 Scènes et quêtes

Déplacés dans le document `scenario_acte1` (scènes, quêtes, personnages, textes). Ce GDD ne les détaille plus.

### 9.3 Dusty Fork : zones et bâtiments (sans enseigne)

Carte `a1_town`, référence **80×28 tuiles de 32 px (2560×896 px)**. **Aucune enseigne sur les bâtiments** : chaque lieu est identifié par ses détails visuels. Les panneaux indicateurs sont illisibles à l'écran (§13.2).

**Maquette de référence :** `2a525e3b-b476-445d-a5ce-708720d8cdca` (disposition validée). Format 21:9 à recadrer en 80×28 tuiles, puis découpe et redessin par un pixel artist.

| Lieu | Identification visuelle | Fonction |
|---|---|---|
| Saloon (Lulu) | Double largeur, deux étages, portes battantes, balcon | Q3 rats, ragoût, trappe cave (`a1_saloon`, `a1_cave`) |
| Banque de Pinch | Façade en bois, coffre-fort visible | Vente pépites, hold-up Q6 (`a1_banque`) |
| Le Bazar de Pillbury (M. Pillbury) | Auvent rayé, caisses et sacs devant | Soins, Q1b caisse, pas d'arme (`a1_magasin`) |
| Gare et quai | Quai en bois, locomotive, château d'eau | Arrivée S02, départ Q7 (`a1_train`) |
| Grand-rue | Puits central en pierre, chariots, poteaux, tonneaux | Circulation, Q1b, combat de rue Q6 |
| Enclos | Clôture en bois, cochons, chevaux, abreuvoir | Pépite maudite ID 0 ; cochons de Q4 |
| Cour d'entraînement | Mannequin, épouvantail, clôture | Tutoriel Gédéon (`a1_forge_cour`) |
| Bureau du shérif | Étoile sur la façade, cellule à fenêtres barreaudées | Q1, Q4, Lasso, cellule (`a1_sheriff`) |
| Forge d'Olga | Enclume, foyer, fers à cheval | Couteau Bowie ; sortie bloquée jusqu'à validation ; accès cour arrière (`a1_forge`) |
| Poste | Boîte aux lettres rouge, toit bleu | Q1 courrier (`a1_poste`) |
| Mairie | Au-dessus de la grande place centrale, clocher, **sans drapeau**, en bois | Décor et quêtes secondaires |
| Église et cimetière | Clocher, cimetière clôturé | Décor et quêtes secondaires |
| Pompes funèbres | Draperies noires, couronnes sur la porte | Ezekiel, Q1, Q5 |
| Barbier (Silas Hobbs) | Poteau rayé rouge et blanc, sans enseigne | Q1b serviettes |
| Puits (Martha Dunn) | Puits central en pierre sur la Grand-rue | Q1b seau |
| Écuries | Près de la Grand-rue | Ancien facteur |
| Ferme et ranch | En bordure extérieure de la ville | Décor (`a1_ranch`) |
| Habitations | Petites maisons en bois, cheminées | Décor, PNJ |
| Rivière et pont | En bordure, pont en bois | Décor (à confirmer dans la maquette retenue) |

**Note :** `a1_town` doit comporter des rues dégagées, avec un passage libre entre chaque bâtiment, pour que le personnage puisse se déplacer partout.

### 9.4 Autres cartes Acte 1

`a1_train` (5 wagons : classe luxe, bar, classe éco (2), marchandises ; le vol et la poursuite se passent entre le bar, l'éco et le wagon de marchandises), `a1_forge`, `a1_forge_cour`, `a1_poste`, `a1_banque`, `a1_saloon`, `a1_cave`, `a1_sheriff`, `a1_magasin`, `a1_ruisseau`, `a1_ranch` (12 cartes au total). Les intérieurs sont en pseudo-isométrie sur la grille commune (§13.1).

### 9.5 Bestiaire de l'Acte 1

| Ennemi | PV | Dégâts | Récompense | Particularité |
|---|---:|---:|---|---|
| Rat des rails (48×48 HD) | 8 | 1 | **+1 $** | Veille → poursuite → annonce 20 frames → morsure ; combo complet ou coup chargé le tue |
| Serpent (48×48 HD) | 6 | 1 | **+1 $** | Annonce « maracas » 24 frames, détente 32 px ; lasso l'assomme 180 frames |
| Bandit (48×64 HD) | 8 | 2 | **+1 $** | Annonce 24 frames ; maximum 2 en poursuite simultanée ; combo complet le tue |
| Rufus le Gros (mini-boss) | 32 | 2 | Récompense Q3 | Demi-dégâts sauf étoiles après charge dans mur (120 frames) |
| Black-Hat Billy (mini-boss) | 36 | 2 | Voir Q6 (scénario) | Phase 1 : chapeau/parade frontale, dynamite ; Phase 2 : aveugle, charges, vulnérable partout |
| Cochons ×3, Rigor | non | non | non | Non hostiles, attrapés au Lasso ; couteau ne les touche pas |

---

## 10. Donjons, outils et boss (Vue d'ensemble)

| Acte | Région | Donjon / lieu | Outil | Boss / antagoniste |
|---|---|---|---|---|
| 1 | Ville-frontière / Prairie | | Couteau Bowie, Lasso | Rufus (mini-boss), Billy (mini-boss) |
| 2 | Montagnes du Klondike | Mine d'Or Maudite | Pioche Spirituelle | Mammon-Golem |
| 3 | Prairies & Rail | Monde ouvert / énigmes | | Capture/procès Billy envisagés |
| 4 | Pénitencier de Fer | Pénitencier fédéral | Grappin-Chaîne | Directeur Blackwood |
| 5 | Village du peuple de Chaske | Temple caché (pépite mère) | | Chaman (purification, aucun boss) |
| 6 | Désert du Sud-Ouest | Temple Englouti | Éventail du Sirocco | Colosse Xolotl |
| 7 | Lac des Esprits | Sanctuaire du Lac | Harpon des Marées | Mishipeshu (à documenter) |
| 8 | Monde souterrain | Foreuse Léviathan | Tous les outils | Vance + Titan de Sang Minéral |

Les donjons suivent la vue pseudo-isométrique et la grille commune définies en §13.1.

---

## 11. HUD et interface canonique (VALIDÉ)

Le HUD est commun à toutes les plateformes (navigateur PC, navigateur mobile, cible console). Les positions peuvent s'adapter légèrement à l'écran mobile, mais **les éléments, leur apparence et leur nombre sont strictement verrouillés**.

### 11.1 Éléments visuels obligatoires du HUD

1. **Haut gauche : Santé :** **4 trèfles verts** à quatre feuilles au départ (extensible à 20). États : trèfle vert plein, demi-trèfle vert à gauche, emplacement sombre vide. **Interdiction absolue d'utiliser des cœurs.**
2. **Haut gauche (sous les trèfles) : Bourse :** Icône/chiffre doré affichant les dollars entiers (ex. `12 $` ou `245 $`), et compteur de pépites ordinaires si collectées.
3. **Haut centre-gauche : Jauge spirituelle :** Barre horizontale à cadre sombre/doré avec remplissage **bleu lumineux** (valeur 0 à 120).
4. **Haut droite : Emplacement d'outil unique (Bouton C) :** **1 seul carré encadré** affichant l'icône de l'outil équipé (ex. Lasso). Aucun deuxième ou troisième slot d'outil ne doit être affiché.
5. **Boîtes de dialogue (bas d'écran) :** Cadre rectangulaire **fond violet très sombre / bleu nuit** avec **bordure dorée pixelisée**, portrait **64×64** à gauche, nom du personnage en doré et texte blanc en pixel font sur **3 lignes maximum**. Validation avec le bouton A.

### 11.2 Menu START

Ouvre l'écran central : Inventaire, Pépites maudites (total sur 120, X/120 seulement une fois tout trouvé), Bestiaire, Carte (à définir), Carnet / Journal de quêtes, **Sauvegarde manuelle uniquement**, Options.

---

## 12. Contrôles canoniques et ergonomie

### 12.1 Mapping validé (v1.6)

| Bouton | Fonction canonique |
|---|---|
| **A** | **Interaction** : parler, ramasser, soulever, déplacer, ouvrir, acheter ; validation des dialogues |
| **B** | **Couteau Bowie** : attaque (coups de base, combo ; coup chargé à partir de l'Acte 5) |
| **C** | **Outil équipé** : Lasso dans l'Acte 1 (coûte 30 esprit, remboursé si vide) |
| **START** | Menu complet (inventaire, sauvegarde manuelle, carte, carnet, options) |
| Direction | Déplacement 8 directions |

**Clavier (PC) :** Flèches ou ZQSD/WASD ; A : L ou Espace ; B : J ; C : K ; START : Entrée ou Échap.

**Mobile (navigateur, phase ultérieure) :** croix directionnelle tactile et boutons tactiles A, B, C et START. Pas d'autre interface tactile requise pour le prototype.

---

## 13. Direction artistique officielle (VALIDÉE, référence production et IA)

Cette section définit le style graphique officiel. Toute production graphique (pixel artist ou génération d'assets/maquettes par IA) doit s'y conformer strictement.

### 13.1 Perspective, grille et rendu pixel art

- **Extérieurs, vue Metal Slug X (VALIDÉE) :** caméra de face, légèrement en plongée. Les façades des bâtiments sont parallèles à l'écran et face au joueur ; les toits sont visibles depuis légèrement au-dessus. Le sol est une bande horizontale où les rues courent de gauche à droite, avec des rangées de bâtiments en profondeur (fond, milieu, devant). **Pas d'isométrie ni de diagonale dans les extérieurs.**
- **Intérieurs et donjons, vue pseudo-isométrique (VALIDÉE) :** rendu pseudo-isométrique, sans système isométrique réel (pas de tuiles en losange, pas de grille 2:1). Les intérieurs et donjons gardent la **même grille que l'extérieur** : mêmes tuiles de base, mêmes collisions, mêmes déplacements en 8 directions. Un seul moteur de grille pour tous les lieux.
- **Pas de 3D** : les sprites et décors restent des images 2D.
- **Style graphique « 16-bit » :**
  - Pixel art 16-bit riche et contrasté, affiché en **×4 sur PC** (480×270 vers 1920×1080) avec **pixels francs et nets**.
  - **Zéro anti-crénelage, zéro flou, zéro dégradé lissé.**
  - **Contours sombres nets (1 px)** autour des personnages, ennemis, meubles, tonneaux et éléments interactifs pour garantir une lisibilité immédiate.
  - **Éclairage et palette :** Lumière chaude directionnelle (venant d'en haut à gauche ou des lanternes/forges), ombres profondes et riches dans les recoins, environ **3 à 4 tons marqués par matière** (bois brun chaud patiné, terre ocre poussiéreuse, métal sombre). Pas de pierre pour les bâtiments de la ville (voir §13.5).
  - **Grain et textures :** Textures organiques pixelisées sur les planchers en bois, la terre battue, les rails et les murs ; pas d'aplats plastiques lisses.
  - **Effets de combat :** Arcs de lame lumineux blanc-doré dynamiques et pixelisés, détachés sur le décor.
  - **Séquences de lore :** passage en niveaux de gris de la scène, Paddy restant en couleur.
  - **Résonance des pépites :** lueur violette.

### 13.2 Proportions et échelles

- **Tuiles de décor de base :** 32×32 px (grille commune à l'extérieur, aux intérieurs et aux donjons).
- **Carte de ville de référence (Dusty Fork) :** 80×28 tuiles, soit 2560×896 px.
- **Personnages (Paddy, PNJ, bandits) :** ~48×64 px (suffisamment grands par rapport aux tuiles pour lire le chapeau, le gilet vert, le visage et l'arme).
- **Ennemis de base (rats des rails, serpents) :** ~48×48 px.
- **Portraits de dialogue :** **64×64 px** (style *Shining Force*, expressifs, avec clignement des yeux et 2 frames de bouche). Les maquettes de référence sont plus détaillées et doivent être réduites.
- **Panneaux indicateurs :** poteaux en bois de la taille d'un personnage, planche vierge. **Illisibles à l'écran.** Leur texte s'affiche dans une boîte de dialogue, sur le modèle de *Zelda: A Link to the Past*.

### 13.3 Silhouettes et charte des 4 personnages principaux

- **Paddy Doyle (20 ans) :** Cheveux roux/cuivrés ébouriffés, taches de rousseur, visage naturel et expressif (**aucun effet lumineux ou bleu sur les yeux**), chapeau brun à large bord avec petite épinglette trèfle verte, chemise crème à manches retroussées, gilet vert forêt, **pantalon brun** de travail, bottes, couteau Bowie en main ou au fourreau, lasso enroulé à la ceinture. Ses sprites 8 directions (face, trois-quarts, profil, dos) sont la référence de production.
- **Chaske (35 ans) :** Silhouette athlétique et posée, cheveux noirs longs, visage calme et stoïque, tenue de chasse en cuir et tissus tons terre, arc et carquois/hachette (éviter tout cliché pan-autochtone).
- **Black-Hat Billy (22 ans) :** Petit et trapu, grand chapeau noir disproportionné, bandana rouge couvrant le bas du visage, veste sombre usée, regard comique/exagéré.
- **Cornelius Vance (55 ans) :** Posture droite et aristocratique, costume trois-pièces violet sombre, cheveux bruns plaqués en arrière, barbe et moustache taillées, monocle mécanique bleu sur un œil, canne à pommeau de pépite mère.

### 13.4 Règles strictes d'interdiction visuelle (checklist contrôle qualité / IA)

1. **JAMAIS de cœurs** dans le HUD ou les icônes de soin : uniquement des **trèfles à quatre feuilles verts**.
2. **JAMAIS d'effet lumineux/magique sur les yeux** de Paddy.
3. **JAMAIS d'enseigne** sur les bâtiments. Les panneaux indicateurs sont des poteaux vierges.
4. **JAMAIS de multi-slots d'outils** dans le HUD : un seul emplacement carré en haut à droite.
5. **JAMAIS d'isométrie vraie (losanges, grille 2:1) ni de rendu 3D ou vectoriel lisse** : extérieurs en vue Metal Slug X, intérieurs et donjons en pseudo-isométrie sur la grille commune.
6. **JAMAIS de sprite ou de décor qui ne respecte pas la grille commune** (32×32 pour les tuiles, 48×64 pour Paddy).
7. **JAMAIS de bâtiment en pierre ou en brique** dans la ville. Le puits fait exception et reste en pierre.

### 13.5 Points à confirmer (non tranchés)

- Pierre dans les donjons et les intérieurs : pas encore décidé (les bâtiments de la ville sont en bois).
- Cochons de l'enclos : absents de la maquette retenue, à ajouter plus tard (voir §9.3).
- Rivière et pont : absents de la maquette retenue, à confirmer.

---

## 14. Audio

Direction musicale complète à définir plus tard. Pour le prototype navigateur Acte 1 : effets sonores rétro (couteau, coup reçu, pièce ramassée, dialogue, validation) en Web Audio débloqué au premier clic/toucher, bouton couper le son accessible. Le jeu est 100 % jouable sans son.

---

## 15. Sauvegarde et données (VALIDÉ)

**Sauvegarde manuelle uniquement.** Aucune sauvegarde automatique n'est déclenchée au changement de carte ou à la fin d'une quête. Le joueur sauvegarde volontairement via le menu **START → Sauvegarder** (stockage `localStorage` du navigateur, avec validation des données).

---

## 16. Technique (Phaser 3, navigateur)

Ces règles remplacent la version DoyleJS (amendement technique v1.8).

- **Moteur :** Phaser 3, en JavaScript ou TypeScript.
- **Rendu pixel art :** `pixelArt: true` (filtrage au plus proche voisin, pas de lissage), `roundPixels: true`.
- **Résolution logique :** 480×270 px.
- **Affichage :** échelle entière ×4 sur 1920×1080. Sur une fenêtre de taille différente, l'échelle est réduite à un entier pour garder des pixels nets, avec des marges noires si nécessaire.
- **Boucle :** fixe à 60 Hz (logique), rendu synchronisé.
- **Caméra :** extérieurs, suit Paddy en vue de face (Metal Slug X), zone morte 32×24 px, lissage souple, bornée aux limites de la carte. Intérieurs et donjons : même caméra et même grille, rendu pseudo-isométrique.
- **Grille unique :** une seule grille de tuiles et de collisions pour tous les lieux.
- **Cartes :** éditeur Tiled, exportées au format JSON et chargées par Phaser. Tuiles de 32 px, sans marge ni espace.
- **Données :** dialogues, quêtes, flags et textes en JSON (`locales/fr/`, voir §18).
- **Sauvegarde :** `localStorage`, manuelle uniquement.
- **Cible :** navigateur PC (prototype) puis mobile (phase ultérieure). Aucune application native.

---

## 17. État d'avancement et prochaines étapes (Acte 1)

### Verrouillé dans cette v1.8

- Priorité prototype navigateur Acte 1, de S00 à la sortie de la forge, après la validation de Gédéon (S04). Écran de fin : « Bravo ! Tu es maintenant prêt pour le reste de l'aventure ».
- Moteur Phaser 3, navigateur uniquement, affichage ×4 sur PC (amendement v1.8 intégré).
- Vue Metal Slug X en extérieur ; pseudo-isométrie en intérieur et donjons ; grille commune.
- Carte de Dusty Fork : 80×28 tuiles de 32 px (2560×896 px), maquette `2a525e3b` retenue pour la disposition.
- Bâtiments en bois, sans enseigne ; identification par détails visuels ; puits en pierre ; magasin général « Le Bazar de Pillbury », tenu par M. Pillbury.
- Panneaux illisibles, texte en boîte de dialogue.
- Santé : 4 fragments = +1 trèfle, soin complet, maximum 20 trèfles, rien au maximum.
- Commandes : A interaction (et validation des dialogues), B couteau, C outil.
- Pas de dash, pas de bottes à éperons.
- Vente du couteau immédiate à 5 $, sortie de la forge bloquée jusqu'à la validation de Gédéon.
- Coup chargé réservé à l'attaque améliorée par l'essence (Acte 5 et après).
- Pépites maudites : 120, dont 80 obligatoires (la canne est la 80e) et 40 facultatives ; pépite mère = canne de Vance, non purifiable, non nécessaire aux améliorations. Le prototype ne contient aucune pépite.
- Fin : trois paliers (80–99, 100–119, 120), pas de variante, déclenchée après la défaite de Vance et le retour de la pépite mère au temple, relançable avec de nouvelles pépites.
- Vance capturé, jugé et emprisonné, non tué.
- Ordre des actes : village du peuple de Chaske en Acte 5, après l'Acte 4 ; purification et améliorations à partir de l'Acte 5.
- Voix à sens unique ; résonance violette ; séquences de lore.
- Économie historique réaliste (Couteau à 5 $, tarifs en dollars entiers) et parcours obligatoire en ville (Q1 Courrier +2 $ + Q1b Coup de main en ville +3 $ = 5 $).
- Jauge spirituelle à 120 (+1/s en mouvement, +2/s au repos, coupée aux dégâts).

### Prochaines étapes immédiates pour le prototype Acte 1

1. Produire les assets manquants en appliquant strictement la **Section 13** : découpe et redessin de la carte `a1_town` en tuiles de 32 px, portraits réduits à 64×64, sprites de Paddy (couteau, combo, dégâts, KO, lasso), sprites des PNJ.
2. Compléter le document `scenario_acte1` pour les parties hors prototype (Q2 à Q7, S05 à S07, lore).
3. Intégrer les paramètres de tuning verrouillés (`KNIFE_PRICE = 5`, `SPIRIT_MAX = 120`, `SPIRIT_REGEN_MOVE = 1`, `SPIRIT_REGEN_IDLE = 2`) dans le moteur Phaser 3. Le dash n'est plus intégré.
4. Tester la boucle du prototype, de S00 à la sortie de la forge, sur navigateur PC et téléphone.

---

## 18. Langues et textes (VALIDÉ)

- **Format unique** pour toutes les langues : mêmes fichiers, mêmes clés.
- **Structure :** un dossier par langue (`locales/fr/`, puis `locales/en/` plus tard), avec des fichiers par domaine : `ui.json` (menus, HUD, dialogues génériques), `lore.json` (séquences de rappel), `items.json` (objets, pépites, trèfles), `scenario_acte1.json` (quêtes, PNJ, panneaux, dialogues), `ending.json` (textes de fin, à créer).
- **Clés :** en anglais, en `snake_case`. Les valeurs sont dans la langue cible.
- **Variables :** entre accolades, par exemple `{amount}` pour les dollars.
- **Repli :** si une clé manque dans une langue, on affiche le français.
- **Pour l'instant :** seul le français est rédigé. Les textes précis sont dans le document de scénario.
- **Titre :** `Doyle's Chronicles: The Cursed Gold`, inchangé dans toutes les langues.
