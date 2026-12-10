import { HeroArt } from '../heroes/HeroArt.jsx';
import { displayName, dossierPath, heroDossiers } from '../heroes/heroDossiers.js';
import { createHeroPath } from '../app/navigation.js';
import { TeamLoadState } from './TeamLoadState.jsx';

function searchName(value) {
  return value.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '');
}

export function TeamCatalog({ session, result, search, available, onSearch, onAvailable, onRetry, onLink, onAdd, onView }) {
  const team = result?.team;
  const teamByName = new Map(team?.map((hero) => [hero.nome, hero]));
  const query = searchName(search);
  const matches = __HERO_OPTIONS__.nome.filter((nome) => {
    const names = [nome, displayName(nome), ...(heroDossiers[nome]?.aliases ?? [])];
    const matchesName = names.some((name) => searchName(name).includes(query));
    return matchesName && (!available || !team || !teamByName.has(nome));
  });

  return (
    <>
      <div className="quartel-search">
        <label className="field quartel-search__field">
          <span>Buscar por nome</span>
          <input id="catalog-search" type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Ex. Homem-Aranha" />
        </label>
        {session && <label className="quartel-search__filter">
          <input type="checkbox" checked={available && Boolean(team)} disabled={!team} onChange={(event) => onAvailable(event.target.checked)} />
          Disponíveis para adicionar
        </label>}
      </div>

      {session && !team && (
        <div className="quartel-catalog-sync">
          <TeamLoadState result={result} onRetry={onRetry} />
          <p>Aguarde a equipe carregar para adicionar heróis pelo catálogo.</p>
        </div>
      )}

      {matches.length === 0 ? (
        <div className="quartel-state" role="status">
          <h2>Nenhum herói encontrado</h2>
          <p>{session ? 'Tente outro nome ou ajuste o filtro de disponibilidade.' : 'Tente outro nome.'}</p>
        </div>
      ) : (
        <ul className="quartel-catalog" aria-label="Heróis encontrados">
          {matches.map((nome) => {
            const hero = teamByName.get(nome);
            const label = displayName(nome);

            return (
              <li className="quartel-catalog__entry" key={nome}>
                <HeroArt nome={nome} />
                <div className="quartel-catalog__body">
                  <h2>{label}</h2>
                  {label !== nome && <p className="quartel-catalog__canonical">{nome}</p>}
                  <div className="quartel-catalog__actions">
                    <a
                      id={`catalogo-${heroDossiers[nome].id}`}
                      className="text-button"
                      href={dossierPath(nome)}
                      aria-label={`Ver ficha de ${label}`}
                      onClick={onLink}
                    >
                      Ver ficha <span aria-hidden="true">↗</span>
                    </a>
                    {hero ? (
                      <>
                        <p className="quartel-membership"><span aria-hidden="true">✓</span> Na sua equipe</p>
                        <button className="text-button" type="button" onClick={() => onView(hero)}>
                          Ver na Minha equipe <span aria-hidden="true">↗</span>
                        </button>
                      </>
                    ) : team ? (
                      <button className="button" type="button" aria-label={`Adicionar à equipe (${label})`} onClick={(event) => onAdd(nome, event.currentTarget)}>
                        Adicionar à equipe <span aria-hidden="true">+</span>
                      </button>
                    ) : !session && (
                      <a className="button" href={createHeroPath(nome)} aria-label={`Adicionar à equipe (${label})`} onClick={onLink}>
                        Adicionar à equipe <span aria-hidden="true">+</span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
