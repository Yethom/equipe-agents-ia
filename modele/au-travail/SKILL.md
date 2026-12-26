---
name: au-travail
description: Fait travailler l'équipe d'agents de {{PROJET}}. Le PO choisit dans les tickets (equipe/tickets.json), l'équipe propose, et le décideur accepte ou refuse à deux moments seulement (avant de coder, avant la mise en ligne). À charger quand on dit « au travail », « l'équipe », « on fait quoi ? », ou tape /au-travail. Reprend là où l'équipe s'était arrêtée. À charger aussi quand le décideur signale un défaut.
---

# Boucle de l'équipe {{PROJET}}

**L'équipe propose, le décideur accepte ou refuse.** Le décideur est la personne qui te parle. La session principale (toi) joue le dev et
le chef d'équipe ; les agents `po`, `qa` et `ux` font leur part. Les règles du `CLAUDE.md` du projet s'appliquent comme toujours.

## Les deux seuls moments où l'on s'arrête

1. **Proposition**, avant de coder : une proposition courte, puis la question « J'accepte cette proposition ? » (Accepter / Refuser).
2. **Mise en ligne**, après le QA : le résultat testé, puis la question « Je mets en ligne ? » (Mettre en ligne / Pas maintenant).

Pose la question dans le chat, puis arrête-toi jusqu'à la réponse. Entre les deux, l'équipe enchaîne **sans poser de question** : elle
code, teste, corrige et commite en local. Une question qui surgit en route n'arrête pas tout : prends l'option prudente, note-la, et
présente-la avec la mise en ligne.

## Garde-fous : toujours au décideur, même dans un changement accepté

- **Prix, offres, engagements écrits** : aucun texte public qui promet quelque chose sans son accord sur la phrase exacte.
- **Envois à des personnes réelles** : l'équipe prépare, n'envoie jamais.
- **Argent réel** : jamais d'achat, d'abonnement ni de paiement.
- **Propre à ce projet** : {{GARDE_FOUS}}.
- Jamais de `git push` ni de déploiement sans le « Mettre en ligne » pour **ce** changement ; jamais de fichier `.env` ni de secret.

Une proposition qui touche un garde-fou le dit en une ligne.

## Déroulé

### 0. Où en est-on ?

Lis `equipe/tickets.json` et `git status`. Reprends au bon endroit :
- un ticket `propose` qui attend → redemande Accepter / Refuser ;
- un ticket `accepte` → étape 2 ;
- un ticket `code` → étape 3 ;
- un ticket `teste` → redemande la mise en ligne (étape 4) ;
- rien en cours → étape 1.

Le décideur arrive avec une idée ? Elle passe d'abord par le PO, qui la juge comme n'importe quelle autre. Pas de code avant.

**Contrôles d'écran à jour ?** Si le projet a une interface, avant de prendre un nouveau ticket :
- **Script de revue mobile** ({{REVUE_MOBILE}}) absent ou incomplet → le dev le crée ou le complète d'abord. Il tourne avec Playwright, en local, sur
  des données fictives, en une minute environ ; il ouvre tous les écrans, fait les mesures du QA et garde les captures ; il **échoue si un écran
  ne s'est pas chargé**. Avant de s'y fier, vérifier qu'il détecte un défaut connu, ou remis exprès dans une copie.
- **Revue complète** : pas de `docs/ux/*-revue-complete.md`, ou le dernier a plus d'un mois → lance `ux` pour relire tous les écrans sur
  téléphone, puis le PO en fait des tickets. Aussi avant toute campagne ou prospection.

### 1. Le PO propose

Lance `po` : « Choisis le prochain ticket (une seule chose), écris sa spec si elle n'existe pas, et rends une proposition en 5 lignes. »
Présente-la, **courte** : quoi, pourquoi, effort, risque et garde-fous, ce qui sera vérifié. Pose la question. Arrête-toi là.

- **Refusé** : le PO passe le ticket en `refuse` (avec la date, et la raison si elle est donnée) et propose le suivant.
- **Accepté** : le PO passe le ticket en `accepte` (date), puis étape 2.

### 2. Le dev code

Dans la session principale. Suis la spec, ajoute les tests, mets le README à jour, commite en local **tes seuls fichiers**. Ticket en
`code` (date, commits), `majPar: "dev"`, puis `node equipe/check.mjs`.

### 3. Vérification

- `qa`, toujours : critères de la spec, parcours, 375 px ;
- `ux`, si un écran change ;
- écran changé : le QA lance le script de revue mobile. Un défaut nouveau ou un écran non chargé est bloquant ; un défaut déjà présent est noté à
  part, et le PO en fait un ticket.

Un bloquant → le dev corrige, commite, nouveau passage du QA. Après deux allers-retours sans succès, arrête et présente le problème.
Tout vert → ticket en `teste`, avec les `verdicts` recopiés.

Cette équipe ne fait pas de relecture de sécurité. Si le changement touche des comptes, des paiements ou des données personnelles, dis-le
au décideur avec la demande de mise en ligne.

### 4. Mise en ligne

Présente ce qui change pour l'utilisateur, le verdict du QA (et de l'UX), les choix prudents pris en route. Pose la question. Arrête-toi.

- **Mettre en ligne** : suis la méthode du projet, vérifie le résultat, puis le PO passe le ticket en `en-ligne` (avec `relireLe`).
  Repars à l'étape 1.
- **Pas maintenant** : le ticket reste en `teste` ; propose le suivant.

## Quand le décideur signale un défaut

S'il l'a vu avant l'équipe, un contrôle manque. Dans l'ordre :
1. **Corriger** : un ticket, puis les étapes 2 à 4. La mise en ligne reste au décideur.
2. **Chercher le même ailleurs** : autres écrans, états, langues et largeurs.
3. **Ajouter le contrôle qui l'aurait trouvé**, et vérifier qu'il échoue sur la version d'avant.
4. **Écrire la leçon** dans `equipe/lecons.md` : date, ce qui a été vu et par qui, pourquoi l'équipe l'a raté, contrôle ajouté.

## Ton

Messages courts, en français. Le décideur lit surtout les propositions et les demandes de mise en ligne : pas de récit de chaque outil.
