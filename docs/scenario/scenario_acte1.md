# DOYLE'S CHRONICLES: THE CURSED GOLD
## Document de scénario : Acte 1, Dusty Fork et Prairie

**Version :** 0.6. Ajout : le prototype ne contient aucune pépite. L'enclos reste dans la documentation de l'Acte 1 hors prototype.
**Référence :** GDD consolidé v1.6 (§6.4, §11, §12, §9.3).
**Périmètre du prototype :** S00 à la sortie de la forge (écran « Bravo ! Tu es maintenant prêt pour le reste de l'aventure »).
**Statut :** Dialogues validés pour le prototype. Les panneaux, les séquences de lore hors prototype et les points marqués **À DÉFINIR** seront complétés plus tard. Les noms des PNJ autochtones sont en attente de documentation (GDD §5.2).

---

## 1. Principes

- Langue : français (format multilingue, voir GDD §18). Les textes sont stockés dans `locales/fr/scenario_acte1.json`.
- Les boîtes de dialogue font 3 lignes maximum, portrait 64×64 à gauche (GDD §11.1). La validation se fait avec **A**.
- Les panneaux indicateurs sont illisibles à l'écran. Leur texte s'affiche dans une boîte de dialogue.
- Les séquences de lore : image figée, niveaux de gris sauf Paddy, boîte de dialogue avec le texte de la pierre.
- Aucune enseigne sur les bâtiments. Les lieux se reconnaissent à leurs détails visuels (voir GDD §9.3).
- Paddy commence à **0 $** : Billy l'a braqué dans le train. Il avait 10 $, toute la somme réunie par sa famille.
- **Commandes de l'Acte 1 :** A = interactions (et validation des dialogues), B = Couteau Bowie, C = outil (Lasso à partir de Q4). Pas de dash.

---

## 2. Parcours narratif

```text
S00 Carnet → S01 Train → S02 Gare (Otis, tutoriel wagon de marchandises, lettre)
  └─ Q1 Courrier (obligatoire, lettres du shérif, d'Ezekiel et de Lulu)
  └─ Q1b Coup de main en ville (obligatoire, 3 × 1 $)
       └─ S03 Forge d'Olga : vente du Couteau Bowie (5 $), blocage de la sortie
            └─ S04 Tutoriel Gédéon : validation d'Olga
                 └─ Retour à la forge → fin du prototype
  (hors prototype) Q3 Rats de Lulu, Q2, Q4, Q5, Q6, Q7
```

---

## 3. Scènes validées

### S00 Carnet

> **Narration :** Dans le train, Paddy ouvre le carnet que son grand-père Cormac lui a laissé.
>
> **Carnet :** « L'or est le sang d'un monde qui dort. »
>
> **Paddy :** Grand-père, tu n'as jamais écrit de poème de ta vie.
>
> **Paddy :** Bon. Tournons la page. Peut-être des indications de voyage.
>
> **Carnet :** Ragoût de lapin : deux carottes, un oignon, sel à volonté.
>
> **Paddy :** Il m'a donné un livre de recettes. Pour la route, c'est déjà ça.

### S01 Train

**Déroulé.** Paddy est dans le wagon passager (classe éco) voisin du bar. Billy lui vole la valise et la bourse (10 $), puis s'enfuit vers l'arrière. Paddy traverse 2 wagons passagers (2 changements de wagon, 3 écrans). Dans chaque wagon, Billy vole un voyageur. Billy saute du train au wagon de marchandises. Paddy attend en gare.

Le train compte 5 wagons, d'avant en arrière : classe luxe, bar, classe éco (1), classe éco (2), marchandises. Paddy et Billy n'ont pas de billet pour la classe luxe, un contrôleur la surveille.

> **Narration :** Billy se faufile entre Paddy et le bar, puis lui arrache la sacoche.
>
> **Billy :** Billy le Malin ne laisse jamais passer une bonne occasion !
>
> **Paddy :** Rends-moi ma valise, espèce de voleur !
>
> **Billy :** Billy ne rend rien. Billy part. Au revoir, l'Irlandais !
>
> *(Wagon passager 1 : Billy vole une dame.)*
>
> **Billy :** Madame, vos bijoux brillent presque autant que Billy. Merci !
>
> **Paddy :** Il ne va pas s'arrêter !
>
> *(Wagon passager 2 : Billy vole un monsieur à son chapeau.)*
>
> **Billy :** Un chapeau pareil, c'est un crime de le laisser sur la tête d'un autre !
>
> **Paddy :** Pour l'amour du ciel, Billy, reviens ici !
>
> *(Wagon de marchandises : Billy saute du train.)*
>
> **Billy :** Billy voit déjà la sortie. Vous reverrez Billy, l'Irlandais !
>
> **Paddy :** Il est parti…
>
> **Narration :** Le train ralentit. Paddy attend en gare, la main sur le carnet, le souffle court.

### S02 Gare

**Déroulé.** Otis confirme le vol, Paddy vide le wagon de marchandises (apprentissage de A pour soulever et déplacer), et trouve la lettre du shérif.

> **Otis :** Billet, s'il vous plaît.
>
> **Paddy :** Je n'en ai plus. Un voleur m'a tout pris dans le train, même ma valise.
>
> **Otis :** Un voleur ? Un petit gars avec un chapeau noir trop grand ?
>
> **Paddy :** C'est lui ! Il s'appelle Billy.
>
> **Otis :** Je l'ai vu sauter du train au wagon de marchandises. Il a dû tomber dans le ruisseau, en tout cas il n'est pas revenu au quai. Je vous crois, jeune homme.
>
> **Otis :** Vous ne pouvez pas partir sans billet, mais je peux vous donner un coup de main. Il faut vider le wagon de marchandises. Les caisses sont lourdes, mais elles ne vous mordront pas.

*(Paddy vide le wagon. En soulevant une caisse, il trouve une lettre.)*

> **Paddy :** Une lettre tombée sous une caisse. Pour le shérif. Elle est urgente, ça se voit.
>
> **Otis :** La poste est au bout de la Grand-rue, Mme Pickett saura quoi en faire.

Otis ne donne pas d'argent.

### S03 Forge d'Olga

**Cas 1 : moins de 5 $**

> **Olga :** Le couteau coûte cinq dollars. Vous en avez combien ?
>
> **Paddy :** Trois.
>
> **Olga :** Il vous en manque deux. Revenez quand vous les aurez.

**Cas 2 : 5 $ ou plus (vente immédiate)**

> **Paddy :** Voilà cinq dollars. Je prends le Bowie.
>
> *(Olga prend les pièces et tend la lame. Paddy l'équipe sur le bouton B.)*
>
> **Olga :** Voilà. Maintenant, va à la cour derrière la forge, Gédéon t'attend. Tu ne sais pas tenir une lame, et je ne veux pas te voir la planter dans mon comptoir.

**Blocage de la sortie (tant que Gédéon n'a pas validé)**

> **Paddy :** *(vers la porte)* Je vais voir Gédéon.
>
> **Olga :** *(se place devant la porte)* Pas si vite. Tu ressors quand il m'aura dit que tu sais tenir ce couteau.

*(La porte reste bloquée tant que la validation de Gédéon n'est pas donnée.)*

### S04 Tutoriel Gédéon

**Déroulé.** Trois coups sur le mannequin (B), puis le combo sur l'épouvantail (B). Pas de tonneaux, pas de dash, pas de coup chargé. Le coup chargé est réservé à l'attaque améliorée par l'essence spirituelle (Acte 5 et après).

> **Gédéon :** Olga m'a dit que tu voulais un couteau. Moi, j'ai servi dans la cavalerie, et je sais qu'une lame bien tenue vaut mieux qu'un cheval qui s'emballe. Commence.
>
> **Gédéon :** Trois coups sur le mannequin. Pas de geste inutile, une lame, c'est précis.
>
> *(Paddy frappe trois fois.)*
>
> **Gédéon :** Pas mal. Tu tiens le poignet trop raide, mais tu apprendras. Maintenant, le combo : trois coups rapides sur l'épouvantail, sans t'arrêter.
>
> *(Paddy enchaîne le combo.)*
>
> **Gédéon :** Voilà. Tu n'es pas un tueur de légende, mais tu sais faire un combat. Retourne voir Olga, elle a besoin de savoir que tu tiens ta lame.
>
> **Narration :** Gédéon valide l'entraînement. Olga peut maintenant laisser Paddy sortir de la forge.

### Retour à la forge : fin du prototype

> **Olga :** Gédéon m'a dit que tu tiens la lame. Bien. Va-t'en, et ne joue pas au héros dans la Grand-rue.
>
> *(La porte s'ouvre. Paddy sort dans la Grand-rue.)*
>
> **Écran de fin du prototype :** « Bravo ! Tu es maintenant prêt pour le reste de l'aventure. »

---

## 4. Quêtes validées

### Q1 Courrier (obligatoire, +2 $)

1. **Première lettre.** Paddy trouve la lettre dans la caisse (S02). Il la rapporte au bureau de poste, où il rencontre Mme Pickett. Le facteur est déjà parti, et la lettre est urgente.

> **Mme Pickett :** Vous avez une lettre pour le shérif ? Le facteur vient de partir, il est en retard d'une heure, c'est bien sa manière.
>
> **Paddy :** Elle était sous une caisse à la gare.
>
> **Mme Pickett :** Sous une caisse ! Et elle est urgente. Dans ce cas, vous m'aidez. J'ai deux autres lettres, une pour Ezekiel et une pour Lulu. Vous les apportez, je vous paie deux dollars à votre retour.

2. **Sortie de la poste.** Paddy ne connaît pas Lulu ni Ezekiel.

> **Narration :** Paddy sort du bureau de poste, les deux lettres sous le bras.
>
> **Paddy :** Lulu et Ezekiel ? Qui sont-ils, et où je les trouve ? Me voilà bien avancé.

3. **Renseignements.** Les PNJ présents dans la ville répondent à Paddy : qui est Lulu ou Ezekiel, et où les trouver. Chaque PNJ ajoute une anecdote. Exemples :

> **Habitant (près du puits) :** Lulu ? Elle tient le saloon, au bout de la Grand-rue. Elle a déjà mis à la porte un cheval qui voulait boire son whisky. *(Il rit.)*
>
> **Habitant (près du puits) :** Ezekiel ? Le croque-mort, près de l'église. Il prend les mesures des gens avant de les enterrer, il dit que ça évite les mauvaises surprises.

4. **Shérif (bureau).** Paddy livre la lettre dans le bureau. Le shérif le prend pour le nouveau facteur.

> **Le Shérif :** *(lit la lettre)* Billy est dans les parages. Bien. Vous êtes le nouveau facteur ?
>
> **Paddy :** Non, je ne suis pas facteur. C'est Mme Pickett qui m'a demandé de livrer la lettre.
>
> **Le Shérif :** Ça ne m'étonne pas. L'ancien facteur était trop étourdi. Il perdait les lettres entre deux tournées au saloon.
>
> *(Paddy sort. Le shérif attend qu'il soit dehors, puis sort à son tour et ferme le bureau à clé.)*
>
> **Narration :** La porte du bureau reste verrouillée jusqu'à Q4.

5. **Ezekiel (pompes funèbres).**

> **Ezekiel :** *(lit la lettre sans s'émouvoir)* Une commande urgente. Encore un cercueil pour quelqu'un qui n'a pas attendu. Merci, jeune homme.
>
> **Paddy :** Il est désolé ?
>
> **Ezekiel :** Non. Je suis désolé pour les morts, pas pour les commandes. Au fait, mon chien Rigor a disparu depuis hier soir. Si vous le croisez, dites-le-moi. Il est petit, son poil gris est tout hirsute, et il ne rentre jamais quand on l'appelle.

*(Le joueur peut accepter Q5 ou la laisser de côté. Q5 reste optionnelle.)*

6. **Lulu (saloon).**

> **Lulu :** *(lit la lettre à voix haute)* Des rats dans ma cave ! Je le savais, mais je n'ai pas le courage d'y descendre.
>
> **Paddy :** Je peux peut-être vous aider.
>
> **Lulu :** Avec quoi ? Vous avez un couteau ? Non ? Alors revenez avec un couteau, et je vous confie les rats. Pour l'instant, je n'ai rien à vous donner.
>
> *(Lulu rentre dans le saloon. Paddy voit le ragoût sur le comptoir, à 1 $.)*

Q3 Rats de Lulu est donc donnée **après** l'achat du Couteau Bowie (hors prototype).

7. **Retour.** Une fois les trois lettres livrées, Paddy revient au bureau de poste.

> **Paddy :** Voilà, les trois lettres sont livrées.
>
> **Mme Pickett :** Le shérif, Ezekiel, Lulu… C'est parfait. Voici vos deux dollars. Vous avez bien travaillé pour un nouveau.
>
> **Paddy :** Vous connaissez le facteur d'avant ?
>
> **Mme Pickett :** Bien sûr, il est toujours en ville ! Il s'occupe des écuries maintenant, on lui a retiré le courrier. Il est plus souvent au saloon qu'à l'écurie, mais c'est un brave homme.
>
> **Paddy :** Il faudra que je lui dise bonjour.
>
> **Mme Pickett :** Surtout pas en lui parlant de lettres ! *(Elle rit.)*

### Q1b Coup de main en ville (obligatoire, 3 × 1 $)

Trois petites demandes, données par des habitants. Elles peuvent être faites dans l'ordre que le joueur veut. Chaque habitant paie 1 $ **après** la remise de sa demande.

1. **Le Bazar de Pillbury (caisse).**

> **M. Pillbury :** Vous tombez bien ! Cette caisse doit aller dans la réserve, mais mon dos ne suit plus. Déposez-la là-bas, et je vous donne un dollar.
>
> **Paddy :** Un dollar pour une caisse ? Vous êtes généreux.
>
> **M. Pillbury :** Je suis marchand, pas philanthrope. Mais vous avez le sourire qui vend.

2. **Barbier (Silas Hobbs, serviettes).**

> **Silas Hobbs :** Mes serviettes sont tombées dans la rue avec le vent ! Ramassez-les, je ne peux pas quitter mon fauteuil, j'ai un client à moitié rasé.
>
> **Paddy :** Il est à moitié rasé ?
>
> **Silas Hobbs :** Ne le dites à personne. *(Paddy rapporte les serviettes.)* Parfait. Voilà votre dollar. Quand j'aurai le temps, j'attacherai les serviettes quand elles sècheront, pour qu'elles ne s'envolent plus.

3. **Puits (Martha Dunn, seau).**

> **Martha Dunn :** Vous pourriez remplir ce seau au puits et me le rapporter ? Mes mains sont trop froides pour tirer l'eau aujourd'hui.
>
> **Paddy :** Avec plaisir. Voilà l'eau.
>
> **Martha Dunn :** Merci, jeune homme. Voici votre dollar. Mon mari disait que l'eau du puits donnait du courage, je crois qu'il exagérait.

Avec Q1 (2 $), cela fait les 5 $ nécessaires au couteau, sans dépendre d'aucune quête facultative.

---

## 5. Économie de l'Acte 1 (VALIDÉE)

| Article / Quête / Butin | Valeur | Notes |
|---|---:|---|
| Couteau Bowie (Forge d'Olga) | 5 $ | Vente immédiate ; blocage de sortie jusqu'à la validation de Gédéon |
| Ragoût (Saloon de Lulu) | 1 $ | Soigne +6 demi-trèfles (3 trèfles) |
| Élixir de M. Pillbury | 4 $ | Restaure tous les PV (Le Bazar de Pillbury) |
| Fiole d'Esprit | 2 $ | Restaure +60 points d'esprit |
| Vente pépite ordinaire (Banque) | 1 $ | Prix unitaire de rachat |
| Q1 Courrier | +2 $ | Obligatoire |
| Q1b Coup de main en ville | +3 $ | Obligatoire (3 × 1 $) |
| Q3 Rats de Lulu | +4 $ et 1 ragoût | Obligatoire, hors prototype |
| Q4 Rodéo | +4 $, Lasso, Insigne | Obligatoire |
| Q5 Rigor | +1 fragment de trèfle | Optionnelle |
| Q6 Hold-up | +5 $, valise et billet | Obligatoire |
| Butin ennemis (rats, serpents, bandits) | +1 $ | Par ennemi vaincu |
| Coffre de la ville | 4 $ | Bonus exploration |
| Coffre arrière-cave | 3 $ + pépite maudite | Accessible au Lasso |

---

## 6. Trèfles et santé dans l'Acte 1

- 4 fragments de trèfle = +1 trèfle (+2 PV) et soin complet.
- Maximum 20 trèfles. Une fois au maximum, il n'y a plus de fragments à trouver : rien ne se passe.
- Fragments disponibles dans l'Acte 1 : Q5 Rigor (1 fragment). Les autres sources sont à définir.

---

## 7. Pépites maudites et séquences de lore

### 7.1 Règles générales (VALIDÉES, GDD §8.2)

- 120 pépites maudites au total, dont **80 obligatoires** (la pierre de la canne est la 80e) et **40 facultatives**.
- Les pépites comptent, brutes ou purifiées, pour le total de fin.
- La **pépite mère** (canne de Vance) n'est pas dans l'Acte 1 : elle est récupérée après la défaite de Vance (Acte 8).
- **Le prototype ne contient aucune pépite** (VALIDÉ).

### 7.2 Classement provisoire des pépites de l'Acte 1 (hors prototype, À CONFIRMER)

| Emplacement | Statut proposé | Remarque |
|---|---|---|
| Q2 Ruisseau : pépite maudite | Facultative | Quête annexe |
| Q2 Ruisseau : 2 pépites cachées | Facultatives | Quête annexe |
| Coffre arrière-cave | Facultative | Caché, accessible au Lasso |
| Enclos (ID 0) | À CONFIRMER | Pépite maudite ID 0 dans le GDD §9.3. Conservée dans la documentation, hors prototype. |

### 7.3 Séquences de lore (format : image figée, niveaux de gris sauf Paddy, boîte de dialogue)

| Déclencheur | Texte de la pierre | Rôle | Statut |
|---|---|---|---|
| Première pépite maudite (Q2) | « Je suis le sang. » | Rappel du lore | Validé |
| Autres séquences | À DÉFINIR | Rappel du lore / indication de la prochaine étape | À définir |

- **Vance** : sa canne a un pommeau fait de la **pépite mère**, qu'il possède **dès le début du jeu**. Il ignore qu'elle est la mère des autres. Elle est la dernière pépite obligatoire, récupérée après sa défaite (Acte 8). Elle est ensuite replacée par le chaman dans le temple du peuple de Chaske.
- **Q7** : Vance « ressent » la pépite violette de Paddy. Texte et mise en scène à définir. Ce moment peut préparer discrètement le lien avec la pépite mère.
- **Résonance** : une pépite maudite proche d'une autre entre en résonance et brille de lueur violette.

---

## 8. Panneaux indicateurs (Acte 1)

Les panneaux sont des poteaux vierges de la taille d'un personnage, illisibles à l'écran. Chaque panneau ouvre une boîte de dialogue avec son texte.

| Emplacement | Texte affiché | Statut |
|---|---|---|
| Entrée de Dusty Fork | À DÉFINIR | À définir |
| Carrefour de la Grand-rue | À DÉFINIR | À définir |
| Accès à la forge | À DÉFINIR | À définir |
| Barrière Nord | À DÉFINIR | À définir |

---

## 9. Personnages et lieux (rappel)

- **Paddy** (20 ans) : héros.
- **Chaske** (35 ans) : chasseur de primes, mentor. Il n'apparaît pas dans l'Acte 1 et rejoint Paddy à l'Acte 4 (GDD §4).
- **Billy** (22 ans) : voleur et rival comique. Mini-boss Acte 1 (Q6).
- **Vance** (55 ans) : antagoniste principal. Capturé, jugé et emprisonné à la fin.
- **Otis** : contrôleur de la gare (S02). Fiche à compléter.
- **Ezekiel** : croque-mort (Q1, Q5, Game Over). Fiche à compléter.
- **Mme Pickett** : postière (Q1, Q1b).
- **Ancien facteur** : travaille aux écuries, plus souvent au saloon. Nom à définir.
- **Lulu** : saloon (Q1, Q3).
- **Olga** : forgeronne (S03). Bourrue et honnête. Amie de Gédéon.
- **Gédéon** : ancien de la cavalerie, maître d'armes de la cour (S04), ami d'Olga.
- **Silas Hobbs** : barbier (Q1b).
- **Martha Dunn** : habitante près du puits (Q1b).
- **M. Pillbury** : simple marchand du Bazar de Pillbury (Q1b, élixir).
- **Shérif** : bureau fermé après Q1, réapparaît en patrouille et revient au bureau en Q4.
- **Pinch** : banque (S07, Q6).
- **Rufus** : mini-boss Q3.
- **Rigor** : chien d'Ezekiel, petit, poil gris hirsute (Q5).
- **PNJ autochtones** (Nuage-Rouge, Aigle-Noir, Plume-Vive, Ois-de-Tonnerre) : noms en attente de documentation de la nation (GDD §5.2).

---

## 10. Points à définir (récapitulatif)

1. Dialogues hors prototype (Q2 à Q7, S05 à S07).
2. S05 et S06 : supprimer ou créer.
3. Fiches : Otis, Ezekiel, Insigne, ancien facteur.
4. Q2 : emplacement et récompense des 2 pépites cachées.
5. Séquences de lore : déclencheurs et textes au-delà de « Je suis le sang. ».
6. Q7 : mise en scène de Vance et de la pépite violette.
7. Panneaux : textes et positions.
8. Sources de fragments de trèfle dans l'Acte 1, au-delà de Q5.
9. Classement obligatoire ou facultatif de chaque pépite de l'Acte 1 hors prototype (voir §7.2), enclos inclus.
10. Noms des PNJ autochtones, après documentation de la nation.
