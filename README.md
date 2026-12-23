# Une équipe d'agents IA qui tient le backlog

> **In short (English).** How I, a Product Owner, run my side projects with a small team of AI agents in Claude Code: a PO, a QA tester and a
> UX designer, while the main session plays the developer. The agents propose, a human decides twice per ticket: before any code, and before
> release. The instructions are in French, the only language I have tested them in.

Je suis Thomas Lizin, Product Owner. Sur mes projets perso, un agent IA tient le backlog. Voici les consignes que j'utilise, nettoyées de tout
ce qui est propre à mes projets, avec un exemple fictif. Version du 23 décembre 2026.

![Tableau des tickets d'un projet fictif, Les Paniers du mardi, avec sept colonnes de Idées à En ligne](captures/tableau.png)

*« Les Paniers du mardi » est un projet inventé pour l'exemple.*

## Le problème

Un agent qui code va vite, y compris dans la mauvaise direction. Et quand on travaille seul, chaque nouvelle idée passe devant les autres.
Cette méthode remet un cadre : un backlog, des critères d'acceptation, un testeur qui n'a pas écrit le code, et une personne qui décide.

## Les 4 rôles

| Rôle | Ce qu'il fait | Ce qu'il ne fait pas |
| --- | --- | --- |
| **PO** ([consignes](modele/agents/po.md)) | juge les idées, écrit les specs, priorise, propose une seule chose à la fois | coder |
| **Dev** (la session principale) | code et teste ce qui est accepté | choisir le sujet |
| **QA** ([consignes](modele/agents/qa.md)) | essaie de casser, vérifie chaque critère | corriger le code |
| **UX** ([consignes](modele/agents/ux.md)) | mesure contrastes, tailles et lisibilité, propose | changer l'écran |

## Les 2 validations

```text
Idée → le PO propose → VALIDATION 1 → code → QA et UX → VALIDATION 2 → en ligne
                       Accepter /                        Mettre en ligne /
                       Refuser                           Pas maintenant
```

Entre les deux, l'équipe avance sans poser de question. Les prix, les promesses écrites, les envois à de vraies personnes et l'argent réel
reviennent toujours à l'humain, même dans un ticket accepté. Le détail est dans [la boucle « au travail »](modele/au-travail/SKILL.md).

## Le PO peut dire non

Mes idées passent par le PO comme les autres. Il peut les retenir, les réduire, les mettre de côté ou les déconseiller, avec ses raisons. Je
garde le dernier mot, mais je dois d'abord lire l'objection. Dans l'exemple, le ticket PM-5 montre une idée du décideur qui n'est pas passée.

## Mesurer avant de changer

Je change l'équipe après un petit essai. Un essai a changé le modèle du testeur, un autre a fait abandonner une idée qui semblait bonne.
[Les deux essais, avec leurs limites](docs/essais.md).

## Essayer

Il faut [Claude Code](https://code.claude.com/docs), [Node.js](https://nodejs.org) (essayé avec la version 26) et Git.

**1. Voir l'exemple**, depuis ce dossier :

```
node modele/equipe/serve.mjs
```

Ouvre l'adresse affichée. `Ctrl + C` pour arrêter.

**2. Copier le modèle dans ton projet** (un dépôt Git, qui n'a pas déjà ces fichiers) :

| Depuis `modele/` | Vers ton projet |
| --- | --- |
| `agents/` (3 fichiers) | `.claude/agents/` |
| `au-travail/SKILL.md` | `.claude/skills/au-travail/SKILL.md` |
| `equipe/` (tout le dossier) | `equipe/` |

Dans ton projet, remplace ensuite `equipe/tickets.json` (l'exemple) par `equipe/tickets-vide.json`, en le renommant `tickets.json`.
La spec d'exemple dans `modele/docs/specs/` est là pour montrer le format : inutile de la copier.

**3. Remplir les `{{…}}`**, à la main ou en demandant à Claude Code : « Lis mon projet et remplace les `{{…}}` dans `.claude/` et `equipe/`.
Pose-moi les questions nécessaires. »

| À remplir | Exemple |
| --- | --- |
| `{{PROJET}}` | Les Paniers du mardi |
| `{{DESCRIPTION}}` | réserver un panier de légumes en ligne |
| `{{UTILISATEURS}}` | les clients de la ferme, surtout sur téléphone |
| `{{OBJECTIF}}` | qu'un client réserve, puis revienne la semaine suivante |
| `{{GARDE_FOUS}}` | l'heure limite d'annulation |
| `{{PREFIXE}}` | PM (2 à 5 majuscules, pour numéroter les tickets) |
| `{{TESTS}}` | `npm test` |
| `{{APERCU}}` | `npm run dev`, puis http://localhost:3000 |

**4. Contrôler** : `node equipe/check.mjs` doit répondre « rien à signaler ».

**5. Démarrer** : ouvre une nouvelle session Claude Code dans ton projet, donne une idée, puis écris « au travail ».

Pour commencer plus petit, prends seulement le PO et le tableau.

Dans ton entreprise, vérifie d'abord quels outils IA et quelles données tu as le droit d'utiliser.

## Limites

- **Essayé avec Claude Code sous Windows seulement**, sur mes projets perso. Les passages d'agents consomment ton abonnement ou tes crédits.
- **Les interdits sont des consignes, pas des verrous.** « Ne jamais pousser » est écrit dans les fichiers ; rien ne l'empêche techniquement.
  Pour un vrai blocage, utilise les [permissions de Claude Code](https://code.claude.com/docs/en/permissions).
- **Pas de relecture de sécurité.** Pour des comptes, des paiements ou des données personnelles, il en faut une à part.
- **Le QA rate des défauts** : 2 sur 5 dans mon essai. Un humain décide toujours.
- La revue d'écran demande un outil de navigateur ; sans lui, une partie des contrôles reste à faire à la main.

Je partage ma façon de travailler telle quelle, à la date indiquée. Je ne promets ni support ni mises à jour.

## Licence

[MIT](LICENSE).
