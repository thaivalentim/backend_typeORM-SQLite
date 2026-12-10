import { dossierName, heroDossiers } from '../heroes/heroDossiers.js';

export const catalogPath = '/equipe?aba=catalogo';

export function createHeroPath(nome) {
  return `/equipe?cadastro=1&heroi=${heroDossiers[nome].id}`;
}

export function readRoute() {
  const { pathname, search } = window.location;
  const query = new URLSearchParams(search);
  const dossier = /^\/herois\/([^/]+)\/?$/.exec(pathname);
  if (dossier) return { page: 'dossier', id: dossier[1], nome: dossierName(dossier[1]) };
  if (!/^\/equipe\/?$/.test(pathname)) return { page: 'home' };

  const create = query.get('cadastro') === '1';
  return {
    page: 'team',
    view: !create && query.get('aba') === 'catalogo' ? 'catalogo' : 'equipe',
    create,
    nome: create ? dossierName(query.get('heroi')) : undefined,
  };
}
