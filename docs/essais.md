# Deux essais mesurés

Avant de changer l'équipe, je fais un petit essai avec une règle simple : comparer sur du travail dont je connais déjà les défauts. Ce sont
des indices, pas des preuves. Les noms des projets sont retirés.

## 1. Quel modèle pour le testeur ? (19 décembre 2026)

**Question.** Le QA peut-il passer d'Opus 5.5 à Sonnet 5.5 (effort élevé), plus léger pour l'abonnement ?

**Méthode.** Deux tickets déjà livrés, rejoués avec le code d'avant les corrections : 5 défauts connus, que les testeurs ignoraient. Un passage
par modèle et par ticket, soit 4 passages.

| | Opus 5.5 | Sonnet 5.5, effort élevé |
| --- | --- | --- |
| Défauts connus retrouvés | 3 sur 5 | 3 sur 5 (les mêmes) |
| Durée par ticket | 5 min 20 s et 5 min 46 s | 3 min 52 s et 5 min 49 s |
| Jetons par ticket | 132 227 et 159 464 | 117 952 et 170 468 |

**Décision.** Le QA tourne avec Sonnet. Les deux modèles ont raté les mêmes 2 défauts, et tous deux ont classé « non bloquant » un défaut que
le testeur d'origine jugeait bloquant. C'est aussi pour ça que la mise en ligne reste une décision humaine.

**Limites.** 2 tickets, 1 passage par réglage. L'essai prévu était plus long ; je l'ai arrêté après ces 4 passages. L'effort n'était forcé que
pour Sonnet. Les deux testeurs du premier ticket partageaient la même session de navigateur et se sont déconnectés l'un l'autre. Enfin,
`model: sonnet` désigne le Sonnet du moment, pas forcément la version essayée.

## 2. Une grille de questions pour le designer ? (21 décembre 2026)

**Question.** Une grille de 7 questions (compréhension, hiérarchie, attente, écran vide, erreur, retour, clavier) aide-t-elle l'agent UX ?

**Méthode.** Le même écran revu deux fois, sans puis avec la grille, avec le même modèle (Opus 5.6). 10 problèmes connus d'avance.

**Règle fixée avant l'essai.** On garde la grille seulement si les trois conditions sont remplies.

| Condition | Résultat | Remplie ? |
| --- | --- | --- |
| Au moins 2 problèmes réels de plus, liés à la grille | 3 | oui |
| Au moins autant de problèmes connus retrouvés | 2 avec, 3 sans | **non** |
| Pas plus de fausses remarques | 0 et 0 | oui |

**Décision.** Grille abandonnée. Elle déplaçait l'attention plus qu'elle ne l'élargissait : 3 problèmes gagnés, 4 perdus.

**Limites.** 1 écran, 1 passage par réglage. L'écart sur la deuxième condition tient à un seul problème. Le second passage a
vu les noms des scripts laissés par le premier, sans les ouvrir.
