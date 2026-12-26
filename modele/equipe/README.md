# Tableau des tickets de l'équipe

Une page web locale. **`tickets.json` est la source de vérité.**

- Ouvrir : `node equipe/serve.mjs`, puis l'adresse affichée (port réglé dans `tickets.json`). La page relit les tickets toutes les 10 secondes.
- Lecture seule : les décisions se prennent dans le chat (Accepter / Refuser, Mettre en ligne / Pas maintenant).
- Contrôle : `node equipe/check.mjs`.

## Qui écrit quoi

| Qui | Écrit dans `tickets.json` |
| --- | --- |
| PO | crée les tickets, les classe (`a-faire` avec `priorite`, `idee`), propose (`propose`, `attenteDecision`, `question`), note « accepté » ou « refusé », passe en `en-ligne` avec la date de relecture des chiffres |
| dev (session principale) | `accepte` → `code` → `teste`, ajoute `commits`, `captures` et les `verdicts` du QA et de l'UX |
| QA, UX | rien : ils rapportent, le dev recopie leur verdict |

À chaque écriture : mettre à jour `majLe` (date et heure ISO) et `majPar`, puis lancer le contrôle.

## Un ticket

En tête du fichier : `projet` (titre du tableau), `depot` (`compte/dépôt` GitHub, pour les liens des commits, facultatif), `port`, `majLe`,
`majPar`, `contexte` (texte : faits et chiffres utiles au PO, non affiché), `nePasFaire` (liste de phrases, tenue par le PO), puis `tickets`. Les commentaires ci-dessous sont là pour expliquer : le vrai fichier n'en accepte pas.

```jsonc
{
  "id": "PM-7",                        // préfixe du projet, numéro jamais réutilisé
  "titre": "Phrase courte, côté utilisateur",
  "statut": "propose",                 // idee, a-faire, propose, accepte, code, teste, en-ligne, refuse, pause
  "type": "equipe",                    // decideur = tâche que seul le décideur peut faire ; lecture = pas de code
  "qui": "PO",                         // PO, dev, QA, UX, décideur
  "priorite": 1,                       // pour « a-faire » seulement, 1 = le prochain
  "attenteDecision": true,
  "question": "J'accepte cette proposition ?",
  "condition": "…",                    // obligatoire pour « pause » : quand y revenir
  "resume": "…", "metrique": "…", "risque": "…",
  "effort": "1 demi-journée",          // 30 caractères au plus
  "gardeFous": ["…"],
  "spec": "docs/specs/AAAA-MM-JJ-nom.md",
  "commits": ["abc1234"], "captures": ["captures/….png"],
  "verdicts": {"qa": "…", "ux": "…"},
  "dates": {"cree": "AAAA-MM-JJ"},     // puis propose, accepte, code, teste, enLigne, relireLe, refuse, pause
  "notes": "…"
}
```

## Leçons (`equipe/lecons.md`)

Une leçon = la date, ce qui a été vu et par qui, pourquoi l'équipe l'a raté, le contrôle ajouté. Le PO, le QA et l'UX la lisent avant de
travailler ; le dev l'écrit, le QA et l'UX proposent le texte.
