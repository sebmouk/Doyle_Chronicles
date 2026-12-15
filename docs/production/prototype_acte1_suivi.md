# DOYLE'S CHRONICLES: THE CURSED GOLD
## Suivi de production : prototype Acte 1 (S00 à la sortie de la forge)

**Version :** 0.3. Mise à jour : maquette `a1_town` retenue (asset Blueprint Studio `2a525e3b-b476-445d-a5ce-708720d8cdca`), moteur Phaser 3 à la place de DoyleJS. Portrait d'Otis confirmé (« Le Contrôleur ») en v0.2.
**Statuts :** **FAIT**, **EN COURS**, **À FAIRE**, **À VÉRIFIER** (état réel non confirmé).
**Référence :** GDD v1.7 (amendement v1.8), scénario `scenario_acte1` v0.6, fiches `personnages/fiches_personnages.md` v0.1, brief `production/brief_art_prototype.md` v0.2.

---

## 1. Scénario et textes

| Élément | Détail | Statut | Notes |
|---|---|---|---|
| Dialogues S00 à la sortie de la forge | Carnet, train, gare, Q1, Q1b, forge, tutoriel Gédéon, sortie | FAIT | Validés, à reporter dans `locales/fr/` |
| Fiches personnages (Acte 1 et principaux) | Otis, Ezekiel, shérif, Pickett, Lulu, Olga, Gédéon, Hobbs, Dunn, Pillbury, Billy, Vance, Chaske | FAIT | Présence et rumeurs à compléter |
| Noms des PNJ autochtones | Désignés par rôle pour le prototype | FAIT | Noms définitifs après documentation de la nation |
| Nom de l'ancien facteur | Écuries et saloon | À FAIRE | Pas de nom validé |
| Rumeurs en ville (Acte 1) | Une ou deux par personnage clé | À FAIRE | |

## 2. Art : portraits (64×64 px)

| Personnage | Statut | Notes |
|---|---|---|
| Le Shérif | FAIT (maquette) | À réduire à 64×64 |
| Otis (« Le Contrôleur ») | FAIT (maquette) | Confirmé : c'est Otis. À réduire |
| Olga | FAIT (maquette) | À réduire |
| Mme Pickett | FAIT (maquette) | À réduire |
| Lulu | FAIT (maquette) | À réduire |
| Ezekiel | FAIT (maquette) | À réduire |
| M. Pillbury | FAIT (maquette) | À réduire |
| Silas Hobbs (« Le Barbier ») | FAIT (maquette) | À réduire |
| Gédéon | À FAIRE | Pas de maquette |
| Martha Dunn | À FAIRE | Pas de maquette |
| Billy | À FAIRE | Pas de portrait pour le dialogue du train |
| Ancien facteur | À FAIRE | Dépend du nom et de l'apparence |
| Paddy (portrait de dialogue) | À FAIRE | |

## 3. Art : sprites et animations

| Élément | Statut | Notes |
|---|---|---|
| Paddy : 8 directions (marche) | FAIT | Sprites de référence validés (grille 48×64) |
| Paddy : couteau et combo | À FAIRE | Nécessaire pour S04 |
| Paddy : dégâts, KO | À FAIRE | |
| Paddy : lasso | À FAIRE | Hors prototype, utile pour les tests |
| Paddy : dash | RETIRÉ | v1.6 |
| Billy : fuite, saut du train | À FAIRE | Scène scriptée S01 |
| Otis, Olga, Gédéon | À FAIRE | Sprites 48×64 |
| Pickett, Lulu, Ezekiel, Hobbs, Dunn, Pillbury, shérif, ancien facteur | À FAIRE | Sprites 48×64, habitants inclus |
| Mannequin et épouvantail (cour) | À FAIRE | Décor d'entraînement. Mannequin validé sur la maquette de ville |
| Lettres, caisse, seau, serviettes | À FAIRE | Objets de S02 et Q1b |

## 4. Art : cartes et décor

| Carte | Contenu nécessaire au prototype | Statut | Notes |
|---|---|---|---|
| `a1_town` (extérieur) | Grand-rue, poste, pompes funèbres, barbier, puits, saloon, bureau du shérif, forge, cour, magasin, gare, banque, écuries | MAQUETTE RETENUE | Maquette `2a525e3b-b476-445d-a5ce-708720d8cdca`, validée pour la disposition, la mairie, la banque et le mannequin. Format 21:9 à recadrer en 80×28 tuiles de 32 px (2560×896 px). Cochons de l'enclos reportés. Découpe en tuiles et redessin à faire par un pixel artist. |
| `a1_train` | 5 wagons, 3 écrans de poursuite | À VÉRIFIER | |
| `a1_gare` | Quai, intérieur pour S02 | À VÉRIFIER | |
| `a1_poste` | Intérieur, Q1 | À FAIRE | |
| `a1_sheriff` | Intérieur, Q1 (livraison) | À FAIRE | |
| `a1_forge` | Intérieur, achat et blocage de sortie | À FAIRE | |
| `a1_forge_cour` | Cour d'entraînement, mannequin, épouvantail | À FAIRE | |
| `a1_saloon` | Salle, Lulu, comptoir | À FAIRE | |
| `a1_magasin` | Intérieur, Q1b | À FAIRE | |
| `a1_pompes` | Intérieur, Ezekiel | À FAIRE | |
| `a1_barbier` | Intérieur, Q1b | À FAIRE | |

## 5. Logique de jeu (à coder)

| Système | Détail | Statut | Notes |
|---|---|---|---|
| Argent | Départ 0 $, +2 $ (Q1), +3 $ (Q1b), couteau à 5 $ | À FAIRE | |
| Vol du train | Scène scriptée, 3 écrans, saut de Billy | À FAIRE | Aucune action possible |
| Blocage de la forge | Porte fermée tant que « Gédéon a validé » est faux | À FAIRE | Clé de la fin du prototype |
| Q1 Courrier | Trois lettres, trois destinataires, retour à la poste | À FAIRE | Ordre libre |
| Q1b Coup de main | Trois demandes, 1 $ chacune, après remise | À FAIRE | Ordre libre |
| Shérif | Patrouille, porte verrouillée après Q1, réouverture en Q4 | À FAIRE | |
| Tutoriel Gédéon | Trois coups sur le mannequin, combo sur l'épouvantail | À FAIRE | |
| Écran de fin du prototype | « Bravo ! Tu es maintenant prêt pour le reste de l'aventure. » | À FAIRE | |
| Ennemis | Aucun ennemi dans le prototype | FAIT | Mannequin seulement |
| Paramètres | `KNIFE_PRICE = 5`, `SPIRIT_MAX = 120`, `SPIRIT_REGEN_MOVE = 1`, `SPIRIT_REGEN_IDLE = 2` | À FAIRE | |

## 6. Interface

| Élément | Statut | Notes |
|---|---|---|
| HUD : trèfles, bourse, jauge d'esprit | À FAIRE | Emplacement d'outil C vide jusqu'à Q4 |
| Boîte de dialogue (portrait 64×64, 3 lignes, validation A) | À FAIRE | Gabarit commun |
| Menu START (sauvegarde manuelle, carnet) | À FAIRE | |
| Écran de titre et écran de fin | À FAIRE | |

## 7. Audio

| Élément | Statut | Notes |
|---|---|---|
| Effets : coup de couteau, pièce, dialogue, validation | À FAIRE | Web Audio |
| Coupure du son accessible | À FAIRE | Obligatoire |

## 8. Technique et tests

| Élément | Statut | Notes |
|---|---|---|
| Moteur Phaser 3 (navigateur, PC puis mobile via le même build) : grille commune, caméra, collisions | À VÉRIFIER | Remplace DoyleJS (amendement v1.8) |
| Sauvegarde manuelle (`localStorage`) | À FAIRE | |
| Test de la boucle complète S00 à la sortie | À FAIRE | PC et téléphone |
| Localisation : `locales/fr/` | À FAIRE | Format unique, GDD §18 |

---

## Priorités proposées

1. **Bloquants du prototype :** blocage de la forge, Q1 et Q1b, tutoriel Gédéon, écran de fin.
2. **Art minimal pour jouer :** sprites de Paddy (couteau, combo), PNJ de la gare et de Q1, cartes `a1_town` (découpe depuis la maquette retenue), `a1_forge`, `a1_forge_cour`.
3. **Confort :** portraits manquants, rumeurs, audio, intérieurs secondaires, cochons de l'enclos.
