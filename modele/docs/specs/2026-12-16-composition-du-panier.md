# Voir la composition du panier avant de réserver (16 décembre 2026, statut : proposée)

> Exemple fictif : « Les Paniers du mardi » n'existe pas. Cette spec montre le format attendu du PO.

Ticket PM-3.

## Problème : du point de vue de l'utilisateur

Je ne sais pas ce qu'il y a dans le panier. J'hésite, et parfois je ferme la page.

## Pour qui

Les visiteurs qui n'ont encore jamais réservé.

## Ce qu'on fait : le plus petit changement qui règle le problème

La liste des légumes de la semaine, en texte, au-dessus du bouton de réservation.

## Critères d'acceptation

- [ ] La liste s'affiche au-dessus du bouton, avec la date du prochain mardi.
- [ ] Sans liste pour la semaine, la page dit « Composition annoncée vendredi » et la réservation reste possible.
- [ ] À 375 px : pas de défilement horizontal, texte à 16 px.

## Métrique

Visiteurs qui réservent, sur 100 visiteurs. Comparer les deux semaines avant et après.

## Hors périmètre

- Photos, recettes, choix des légumes un par un.

## Fichiers probablement touchés

La page de réservation et un fichier contenant la liste.

## Questions pour le décideur

1. Peux-tu mettre la liste à jour chaque vendredi ? Sans ça, mieux vaut ne pas la montrer.
