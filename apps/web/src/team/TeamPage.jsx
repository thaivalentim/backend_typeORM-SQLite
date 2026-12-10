import { HeroDossier } from '../heroes/HeroDossier.jsx';
import { TeamCatalog } from './TeamCatalog.jsx';
import { TeamFrame, TeamTabs } from './TeamLayout.jsx';
import { TeamWorkspace } from './TeamWorkspace.jsx';

export function TeamPage(props) {
  if (props.session) return <TeamWorkspace {...props} />;
  if (props.route.page === 'dossier') return <HeroDossier {...props} nome={props.route.nome} />;

  const { view } = props.route;

  return (
    <TeamFrame {...props}>
      <TeamTabs view={view} onChange={props.onChangeView} />
      <section id="painel-equipe" role="tabpanel" tabIndex={0} aria-labelledby="tab-equipe" hidden={view !== 'equipe'}>
        <div className="quartel-state quartel-state--entry">
          <h2>Entre para acessar sua equipe.</h2>
          <p>{props.expired ? 'Sua sessão terminou. Entre novamente para continuar.' : 'Acesse sua conta para consultar e editar suas fichas.'}</p>
          <button id="quartel-enter" className="button button--red" type="button" onClick={props.onLogin}>Entrar</button>
        </div>
      </section>
      <section id="painel-catalogo" role="tabpanel" tabIndex={0} aria-labelledby="tab-catalogo" hidden={view !== 'catalogo'}>
        {view === 'catalogo' && <TeamCatalog {...props.catalogFilters} onLink={props.onLink} />}
      </section>
    </TeamFrame>
  );
}
