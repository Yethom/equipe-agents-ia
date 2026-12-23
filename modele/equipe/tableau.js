// Tableau des tickets de l’équipe. Lit tickets.json (source de vérité, tenue par l’équipe) et le relit toutes les 10 secondes :
// un ticket que l’équipe déplace bouge ici sans recharger. Lecture seule : les décisions se prennent dans le chat.
'use strict';
const COLONNES = [
  ['idee', 'Idées', 'Plus tard, rien de décidé'],
  ['a-faire', 'À faire', 'Choisi par le PO, par priorité'],
  ['propose', 'Proposé', 'Attend Accepter / Refuser'],
  ['accepte', 'Accepté', 'Le dev code'],
  ['code', 'Codé', 'Le QA vérifie, l’UX si un écran change'],
  ['teste', 'Testé', 'Attend Mettre en ligne'],
  ['en-ligne', 'En ligne', 'Livré, vérifié en production'],
];
const ETAPES = [['propose', 'Proposé'], ['accepte', 'Accepté'], ['code', 'Codé'], ['teste', 'Testé'], ['enLigne', 'En ligne']];
const STATUT_ETAPE = {propose: 'propose', accepte: 'accepte', code: 'code', teste: 'teste', 'en-ligne': 'enLigne'};
const LIBELLE = {idee: 'Idée', 'a-faire': 'À faire', propose: 'Proposé', accepte: 'Accepté', code: 'Codé', teste: 'Testé', 'en-ligne': 'En ligne', refuse: 'Refusé', pause: 'Mis de côté'};
const EN_LIGNE_VISIBLES = 6;
let donnees = null, signature = '', ouvert = null, toutEnLigne = false;
const $ = id => document.getElementById(id);

function el(tag, attrs = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
  }
  for (const e of enfants.flat()) if (e !== null && e !== undefined && e !== false) n.append(e.nodeType ? e : String(e));
  return n;
}
const date = d => d ? new Date(d.length === 10 ? d + 'T12:00:00' : d).toLocaleDateString('fr-BE', {day: 'numeric', month: 'long', year: 'numeric'}) : '';
const derniereDate = t => Object.values(t.dates || {}).filter(Boolean).sort().at(-1) || '';

function correspond(t) {
  const q = $('cherche').value.trim().toLowerCase(), qui = $('qui').value;
  if (qui && t.qui !== qui) return false;
  if (!q) return true;
  return [t.id, t.titre, t.resume, t.metrique, t.notes, ...(t.commits || [])].filter(Boolean).join(' ').toLowerCase().includes(q);
}

function carte(t) {
  const badges = [
    t.attenteDecision ? el('span', {class: 'badge decision'}, 'En attente de décision') : null,
    el('span', {class: 'badge'}, t.qui),
    t.effort && t.type !== 'lecture' ? el('span', {class: 'badge'}, t.effort) : null,
    t.type === 'lecture' ? el('span', {class: 'badge'}, 'Lecture, pas de code') : null,
    ...(t.gardeFous || []).slice(0, 1).map(g => el('span', {class: 'badge gf', title: g}, 'Garde-fou')),
    t.statut === 'en-ligne' && t.dates?.relireLe ? el('span', {class: 'badge ok'}, `À relire le ${date(t.dates.relireLe)}`) : null,
  ];
  return el('button', {class: 'carte' + (t.attenteDecision ? ' attend' : ''), type: 'button', onclick: () => detail(t.id)},
    el('span', {class: 'id'}, t.id), el('span', {class: 'titre'}, t.titre),
    t.statut === 'pause' && t.condition ? el('span', {class: 'condition'}, 'Reprendre si : ' + t.condition) : null,
    el('span', {class: 'badges'}, badges));
}

function rendre() {
  const tickets = donnees.tickets;
  document.title = `${donnees.projet} – tickets de l’équipe`;
  $('titre').textContent = `Tickets de l’équipe ${donnees.projet}`;
  $('maj').textContent = `Mis à jour le ${new Date(donnees.majLe).toLocaleString('fr-BE', {dateStyle: 'long', timeStyle: 'short'})} par ${donnees.majPar || 'l’équipe'} · relu toutes les 10 secondes`;
  const actifs = tickets.filter(t => ['propose', 'accepte', 'code', 'teste'].includes(t.statut)).length;
  const attente = tickets.filter(t => t.attenteDecision && !['en-ligne', 'refuse'].includes(t.statut));
  const mois = new Date().toISOString().slice(0, 7);
  const enLigneMois = tickets.filter(t => t.statut === 'en-ligne' && (t.dates?.enLigne || '').startsWith(mois)).length;
  $('compteurs').replaceChildren(
    el('span', {class: 'compteur'}, el('b', {}, actifs), 'en cours'),
    el('span', {class: 'compteur'}, el('b', {}, attente.length), 't’attendent'),
    el('span', {class: 'compteur'}, el('b', {}, enLigneMois), 'en ligne ce mois'));

  $('attente').hidden = !attente.length; // replié par défaut
  $('attente-titre').textContent = `Ce qui t’attend (${attente.length})`;
  $('attente-liste').replaceChildren(...attente.map(t => el('li', {}, el('button', {type: 'button', onclick: () => detail(t.id)},
    el('span', {class: 't'}, `${t.id} · ${t.titre}`), t.question ? el('span', {class: 'q'}, t.question) : null))));

  const qui = $('qui'), choix = qui.value, personnes = [...new Set(tickets.map(t => t.qui))].sort();
  qui.replaceChildren(el('option', {value: ''}, 'Tout le monde'), ...personnes.map(p => el('option', {value: p}, p)));
  qui.value = personnes.includes(choix) ? choix : '';

  const visibles = tickets.filter(correspond);
  $('tableau').replaceChildren(...COLONNES.map(([statut, nom, aide]) => {
    let liste = visibles.filter(t => t.statut === statut && t.type !== 'decideur');
    if (statut === 'a-faire') liste.sort((a, b) => (a.priorite || 99) - (b.priorite || 99));
    if (statut === 'en-ligne') liste.sort((a, b) => derniereDate(b).localeCompare(derniereDate(a)));
    const total = liste.length, coupe = statut === 'en-ligne' && !toutEnLigne && total > EN_LIGNE_VISIBLES;
    if (coupe) liste = liste.slice(0, EN_LIGNE_VISIBLES);
    return el('section', {class: 'colonne', 'aria-label': nom},
      el('h2', {}, nom, el('span', {}, total)), el('p', {class: 'aide'}, aide),
      el('div', {class: 'cartes'}, liste.length ? liste.map(carte) : el('p', {class: 'vide'}, 'Rien ici.')),
      coupe ? el('button', {class: 'plus', type: 'button', onclick: () => { toutEnLigne = true; rendre(); }}, `Voir les ${total}`) : null);
  }));

  // Mis de côté et refusés : sous le tableau, repliés par défaut.
  for (const [statut, bloc, nom] of [['pause', 'cote', 'Mis de côté'], ['refuse', 'refuses', 'Refusés']]) {
    const liste = visibles.filter(t => t.statut === statut);
    $(bloc).hidden = !liste.length;
    $(bloc + '-titre').textContent = `${nom} (${liste.length})`;
    $(bloc + '-liste').replaceChildren(...liste.map(carte));
  }
  $('ne-pas-faire-liste').replaceChildren(...(donnees.nePasFaire || []).map(x => el('li', {}, x)));
  if (ouvert && $('detail').open) detail(ouvert, false);
}

function lien(chemin) { return el('a', {href: '/' + chemin, target: '_blank', rel: 'noopener'}, chemin.split('/').at(-1)); }

function detail(id, ouvrir = true) {
  const t = donnees.tickets.find(x => x.id === id);
  if (!t) return;
  ouvert = id;
  const ici = STATUT_ETAPE[t.statut];
  const lignes = [
    ['Statut', LIBELLE[t.statut] + (t.type === 'decideur' ? ' (tâche du décideur)' : '')],
    ['Qui', t.qui],
    ['Reprendre si', t.condition],
    ['Métrique', t.metrique], ['Effort', t.effort], ['Risque', t.risque],
    ['Garde-fous', t.gardeFous?.length ? t.gardeFous.join(' ; ') : null],
    ['Spec', t.spec ? lien(t.spec) : null],
    ['Commits', t.commits?.length ? t.commits.flatMap((c, i) => [i ? ', ' : '', donnees.depot ? el('a', {href: `https://github.com/${donnees.depot}/commit/${c}`, target: '_blank', rel: 'noopener'}, c) : c]) : null],
    ['Captures', t.captures?.length ? t.captures.flatMap((c, i) => [i ? ', ' : '', lien(c)]) : null],
    ['QA', t.verdicts?.qa], ['UX', t.verdicts?.ux],
    ['À relire le', t.dates?.relireLe ? date(t.dates.relireLe) : null],
    ['Créé le', date(t.dates?.cree)],
    ['Notes', t.notes],
  ].filter(([, v]) => v !== null && v !== undefined && v !== '');
  $('detail-corps').replaceChildren(...[
    el('p', {class: 'doux'}, t.id),
    el('h2', {id: 'detail-titre'}, t.titre),
    t.attenteDecision && t.question ? el('p', {class: 'question'}, el('b', {}, 'Ce qui t’attend : '), t.question) : null,
    t.type === 'equipe' ? el('ol', {class: 'etapes', 'aria-label': 'Étapes'}, ETAPES.map(([k, nom]) => {
      const d = t.dates?.[k], cls = k === ici ? 'ici' : d ? 'fait' : '';
      return el('li', {class: cls, 'aria-current': k === ici ? 'step' : null}, nom + (d ? ` · ${date(d)}` : ''));
    })) : null,
    t.resume ? el('p', {}, t.resume) : null,
    el('dl', {}, lignes.flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]))].filter(Boolean));
  if (ouvrir) $('detail').showModal();
}

async function charger() {
  try {
    const r = await fetch('tickets.json', {cache: 'no-store'});
    if (!r.ok) throw new Error(r.status);
    const texte = await r.text();
    if (texte === signature) return;
    signature = texte; donnees = JSON.parse(texte); rendre();
  } catch (e) {
    $('maj').textContent = 'Impossible d’afficher les tickets : vérifie que « node equipe/serve.mjs » tourne, puis lance « node equipe/check.mjs ».';
  }
}
$('cherche').addEventListener('input', () => donnees && rendre());
$('qui').addEventListener('change', () => donnees && rendre());
$('detail').addEventListener('close', () => { ouvert = null; });
charger();
setInterval(charger, 10000);
