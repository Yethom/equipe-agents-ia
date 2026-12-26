# Leçons de l'équipe

À lire par le PO, le QA et l'UX avant de travailler. Le dev ajoute une leçon à chaque défaut que le décideur voit avant l'équipe. La plus récente
en haut. Pas de nom de client ni d'utilisateur.

> L'exemple ci-dessous est fictif : remplace-le par tes propres leçons.

## 18 décembre 2026 : un bouton mal aligné sur téléphone

- **Vu :** sous la liste des paniers, « Réserver » est collé à droite et les autres boutons à gauche. Vu par le décideur sur son téléphone.
- **Pourquoi l'équipe l'a raté :** le QA et l'UX mesuraient le défilement horizontal, la taille des boutons et les contrastes, pas l'alignement ;
  et personne ne relisait les écrans qu'aucun ticket ne touchait.
- **Contrôle ajouté :** le script de revue mobile signale une rangée passée à la ligne qui ne commence pas au bord gauche. Essayé sur la version
  d'avant : il trouve le défaut.
