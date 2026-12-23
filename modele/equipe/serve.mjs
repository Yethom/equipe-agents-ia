// Serveur local du tableau des tickets. Port : « port » de tickets.json. Ne sert que le tableau, tickets.json, les specs
// (docs/specs/*.md) et les captures (captures/**.png|jpg). Écoute seulement sur 127.0.0.1.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
import {dirname, extname, join, normalize, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url)), RACINE = join(ICI, '..');
// tickets.json illisible : on démarre quand même, la page dira de lancer check.mjs.
function portChoisi() { try { return JSON.parse(readFileSync(join(ICI, 'tickets.json'), 'utf8').replace(/^\uFEFF/, '')).port; } catch { return 0; } }
const PORT = Number(process.env.PORT || portChoisi() || 4175);
const TYPES = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg'};
const PAGE = {'/': 'index.html', '/index.html': 'index.html', '/tableau.css': 'tableau.css', '/tableau.js': 'tableau.js', '/tickets.json': 'tickets.json'};

function fichier(chemin) {
  if (PAGE[chemin]) return join(ICI, PAGE[chemin]);
  const rel = normalize(decodeURIComponent(chemin).replace(/^\/+/, ''));
  if (rel.includes('..')) return null;
  const ok = (rel.startsWith(`docs${sep}specs${sep}`) && extname(rel) === '.md') || (rel.startsWith(`captures${sep}`) && ['.png', '.jpg'].includes(extname(rel)));
  return ok ? join(RACINE, rel) : null;
}

createServer(async (req, res) => {
  try {
    // Dans le try : une adresse mal formée (« /% ») ne doit pas arrêter le serveur.
    const f = req.method === 'GET' ? fichier(new URL(req.url, 'http://x').pathname) : null;
    if (!f) throw new Error('refusé');
    const corps = await readFile(f);
    res.writeHead(200, {'Content-Type': TYPES[extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'});
    res.end(corps);
  } catch { res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'}); res.end('Introuvable'); }
}).on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? `Le port ${PORT} est déjà pris : arrête l’autre tableau, ou change « port » dans tickets.json.` : e.message);
  process.exit(1);
}).listen(PORT, '127.0.0.1', () => console.log(`Tableau des tickets : http://127.0.0.1:${PORT}`));
