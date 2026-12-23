// Contrôle de tickets.json : un ticket mal formé casserait le tableau sans bruit. Lancer : node equipe/check.mjs
import {readFileSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url)), RACINE = join(ICI, '..');
export const STATUTS = ['idee', 'a-faire', 'propose', 'accepte', 'code', 'teste', 'en-ligne', 'refuse', 'pause'];
export const TYPES = ['equipe', 'decideur', 'lecture'];
export const QUI = ['PO', 'dev', 'QA', 'UX', 'décideur'];
const ETAPES = ['cree', 'propose', 'accepte', 'code', 'teste', 'enLigne', 'relireLe', 'refuse', 'pause'];
const JOUR = /^\d{4}-\d{2}-\d{2}$/;

export function verifier(doc, existe = p => existsSync(join(RACINE, p))) {
  const err = [], ids = new Set();
  if (!Array.isArray(doc?.tickets)) return ['tickets manquant'];
  if (Number.isNaN(Date.parse(doc.majLe))) err.push('majLe : date invalide');
  if (!doc.projet) err.push('projet manquant');
  if (doc.depot && !/^[\w.-]+\/[\w.-]+$/.test(doc.depot)) err.push('depot attendu <compte>/<dépôt>');
  if (doc.port && !(Number.isInteger(doc.port) && doc.port > 1024 && doc.port < 65536)) err.push('port invalide');
  if (doc.nePasFaire && !Array.isArray(doc.nePasFaire)) err.push('nePasFaire : liste attendue');
  for (const t of doc.tickets) {
    if (!t || typeof t !== 'object') { err.push('? : un ticket doit être un objet'); continue; }
    const malFormes = ['gardeFous', 'commits', 'captures'].filter(k => t[k] !== undefined && !Array.isArray(t[k]));
    if (malFormes.length) { err.push(...malFormes.map(k => `${t.id || '?'} : ${k}, liste attendue`)); continue; }
    const o = `${t.id || '?'}`;
    if (!/^[A-Z]{2,5}-\d+$/.test(t.id || '')) err.push(`${o} : id attendu PREFIXE-<nombre> (ex. PM-12)`);
    if (ids.has(t.id)) err.push(`${o} : id en double`); ids.add(t.id);
    if (!t.titre || typeof t.titre !== 'string') err.push(`${o} : titre manquant`);
    if (!STATUTS.includes(t.statut)) err.push(`${o} : statut inconnu « ${t.statut} »`);
    if (!TYPES.includes(t.type)) err.push(`${o} : type inconnu « ${t.type} »`);
    if (!QUI.includes(t.qui)) err.push(`${o} : qui inconnu « ${t.qui} »`);
    if (!t.dates?.cree) err.push(`${o} : dates.cree manquant`);
    for (const [k, v] of Object.entries(t.dates || {})) {
      if (!ETAPES.includes(k)) err.push(`${o} : date inconnue « ${k} »`);
      else if (!JOUR.test(v)) err.push(`${o} : dates.${k} attendu AAAA-MM-JJ`);
    }
    if (t.statut === 'en-ligne' && !t.dates?.enLigne) err.push(`${o} : en ligne sans dates.enLigne`);
    if (t.effort && t.effort.length > 30) err.push(`${o} : effort trop long pour une étiquette (30 caractères au plus, le détail va dans notes)`);
    if (t.statut === 'pause' && !t.condition) err.push(`${o} : mis de côté sans condition de reprise`);
    if (t.statut === 'propose' && !t.attenteDecision) err.push(`${o} : proposé sans attenteDecision`);
    if (t.attenteDecision && t.type === 'equipe' && !t.question) err.push(`${o} : attend une décision sans question`);
    if (t.spec && !existe(t.spec)) err.push(`${o} : spec introuvable ${t.spec}`);
    for (const c of t.captures || []) if (!existe(c)) err.push(`${o} : capture introuvable ${c}`);
    for (const c of t.commits || []) if (!/^[0-9a-f]{7,40}$/.test(c)) err.push(`${o} : commit invalide ${c}`);
  }
  return err;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let doc, err;
  try { doc = JSON.parse(readFileSync(join(ICI, 'tickets.json'), 'utf8').replace(/^\uFEFF/, '')); err = verifier(doc); } catch (e) { err = ['fichier illisible : ' + e.message]; }
  if (err.length) { console.error('equipe/tickets.json :\n- ' + err.join('\n- ')); process.exit(1); }
  console.log(`equipe/tickets.json : ${doc.tickets.length} ticket(s), rien à signaler.`);
}
