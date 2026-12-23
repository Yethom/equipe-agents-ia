# Annuler sa réservation soi-même (10 décembre 2026, statut : acceptée)

> Exemple fictif : « Les Paniers du mardi » n'existe pas. Cette spec montre le format attendu du PO.

Ticket PM-2.

## Problème : du point de vue de l'utilisateur

J'ai réservé un panier et je ne peux plus venir. Je dois envoyer un message et espérer qu'il soit lu à temps. Souvent, le panier est préparé pour rien.

## Pour qui

Les clients qui ont déjà réservé, surtout sur téléphone.

## Ce qu'on fait : le plus petit changement qui règle le problème

Un lien « Annuler ma réservation » dans la confirmation. Il ouvre une page qui rappelle le panier et demande de confirmer.

## Critères d'acceptation

- [ ] Le lien ouvre la bonne réservation, et seulement celle-là.
- [ ] Rien n'est annulé avant le clic sur « Confirmer l'annulation ».
- [ ] Après confirmation, le panier redevient disponible.
- [ ] Un deuxième clic sur le lien dit que la réservation est déjà annulée.
- [ ] Après lundi midi, la page explique que c'est trop tard et donne le numéro à appeler.
- [ ] À 375 px : pas de défilement horizontal, bouton d'au moins 44 px de haut.

## Métrique

Paniers préparés mais jamais retirés, par semaine. Notés à la main le mardi soir.

## Hors périmètre

- Modifier une réservation : annuler puis réserver à nouveau suffit pour commencer.
- Rappel automatique la veille (PM-4).

## Fichiers probablement touchés

La page de confirmation, une nouvelle page d'annulation, l'enregistrement des réservations.

## Questions pour le décideur

1. L'heure limite du lundi midi te convient-elle ? Elle sera écrite sur la page.
