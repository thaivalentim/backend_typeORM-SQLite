import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Brand } from './Brand.jsx';
import { HeroDialog } from './HeroDialog.jsx';
import { HeroDossier } from './HeroDossier.jsx';
import { Modal } from './Modal.jsx';
import { TeamCatalog } from './TeamCatalog.jsx';
import { HeroFields, TeamRoster } from './TeamRoster.jsx';
import { request } from './api.js';
import { displayName, heroDossiers } from './heroDossiers.js';
import { heroEasterEggs } from './heroEasterEggs.js';
import { useTeam } from './useTeam.js';

const views = ['equipe', 'catalogo'];
const heroFields = ['nome', 'habilidade', 'nivel', 'categoria', 'origem', 'updatedAt'];

function TeamFrame({ headingRef, session, onLink, onSignOut, children }) {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header quartel-header">
        <div className="page-width quartel-header__layout">
          <Brand href="/" onClick={onLink} />
          {session && (
            <div className="site-header__actions">
              <button className="text-button quartel-header__exit" type="button" onClick={onSignOut}>Sair</button>
            </div>
          )}
        </div>
      </header>

      <main className="quartel" id="conteudo" tabIndex={-1}>
        <div className="quartel-banner">
          <div className="quartel-banner__photo" aria-hidden="true">
            <img src="/images/quartel-times-square.webp" alt="" fetchPriority="high" width="1400" height="933" />
          </div>
          <div className="page-width quartel-banner__title">
            <h1 ref={headingRef} tabIndex={-1}>Quartel do<br />Entrequadros<span aria-hidden="true">.</span></h1>
          </div>
        </div>
        <div className="quartel-workspace">{children}</div>
      </main>
    </>
  );
}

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

function TeamTabs({ view, onChange }) {
  function navigateTabs(event) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? views[0] : event.key === 'End' ? views[1] : views.find((item) => item !== view);
    onChange(next);
    document.getElementById(`tab-${next}`)?.focus();
  }

  return (
    <div className="quartel-tabs" role="tablist" aria-label="Vistas do Quartel" onKeyDown={navigateTabs}>
      {views.map((id) => (
        <button
          key={id}
          id={`tab-${id}`}
          role="tab"
          type="button"
          aria-selected={view === id}
          aria-controls={`painel-${id}`}
          tabIndex={view === id ? 0 : -1}
          onClick={() => onChange(id)}
        >
          {id === 'equipe' ? 'Minha equipe' : 'Catálogo de heróis'}
        </button>
      ))}
    </div>
  );
}

function RemoveDialog({ hero, pending, problem, onClose, onSubmit }) {
  return (
    <Modal title={`Remover ${hero.nome} da sua equipe?`} pending={pending} onClose={onClose}>
      <p className="form-dialog__message">A ficha salva será excluída.</p>
      {problem && <p className="form-dialog__message field__error" role="alert">{problem.message}</p>}
      {problem?.currentHero && <HeroFields hero={problem.currentHero} />}
      <div className="form-dialog__actions quartel-confirm">
        <button className="button" type="button" data-dialog-focus onClick={onClose} disabled={pending}>Cancelar</button>
        <button className="button button--red" type="button" onClick={() => onSubmit({})} disabled={pending || problem?.status === 404}>
          {pending ? 'Removendo…' : 'Remover da equipe'}
        </button>
      </div>
      <div className="sr-only" role="status">{pending ? 'Removendo ficha.' : ''}</div>
    </Modal>
  );
}

function RecruitmentClipping({ newspaper, headline, message }) {
  return (
    <div id="recruitment-confirmation" className="quartel-clipping" role="group" aria-labelledby="recruitment-masthead" tabIndex={-1}>
      <div className="quartel-clipping__nameplate">
        <p className="quartel-clipping__masthead" id="recruitment-masthead">{newspaper}</p>
        <p className="quartel-clipping__edition">
          <strong>Edição extra</strong>
          <span>Nova York</span>
        </p>
      </div>
      <h2 className="quartel-clipping__headline">{headline}</h2>
      <p className="quartel-clipping__deck">{message}</p>
    </div>
  );
}

function TeamWorkspace({ session, route, recoveredAction, catalogFilters, onChangeView, onExpire, onFormClosed, ...frame }) {
  const { token } = session;
  const { result, refresh } = useTeam(token, onExpire);
  const [selectedId, setSelectedId] = useState(recoveredAction?.hero?.id);
  const [localAction, setAction] = useState(recoveredAction ?? null);
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState(null);
  const [notice, setNotice] = useState(null);
  const writing = useRef(null);
  const trigger = useRef(null);
  const focusNext = useRef(null);

  const team = result?.team;
  const { view } = route;
  const readingDossier = route.page === 'dossier';
  const dossierMember = readingDossier && team?.find((hero) => hero.nome === route.nome);
  const selected = team?.find((hero) => hero.id === selectedId) ?? team?.[0];
  const action = localAction ?? (route.create ? { type: 'create', nome: route.nome } : null);
  const duplicateName = problem?.status === 409 ? problem.nome : action?.nome;
  const duplicate = duplicateName && team?.find((hero) => hero.nome === duplicateName);

  useEffect(() => () => writing.current?.abort(), []);

  useLayoutEffect(() => {
    if (action || !focusNext.current) return;
    const { element, id } = focusNext.current;
    const target = element?.isConnected ? element : document.getElementById(id);
    if (target) {
      focusNext.current = null;
      target.focus();
    }
  });

  function openAction(nextAction, element) {
    trigger.current = element;
    setProblem(null);
    setNotice(null);
    setAction(nextAction);
  }

  function closeAction(nextFocus) {
    focusNext.current = nextFocus ?? {
      element: trigger.current,
      id: view === 'catalogo' ? 'catalog-search' : selected ? `integrante-${selected.id}` : 'painel-equipe',
    };
    trigger.current = null;
    setProblem(null);
    setAction(null);
    onFormClosed();
  }

  function viewHero(hero) {
    onChangeView('equipe', true);
    setSelectedId(hero.id);
    const target = { id: `ficha-titulo-${hero.id}` };
    if (action) closeAction(target);
    else focusNext.current = target;
  }

  async function submitAction(values) {
    if (writing.current || !action) return;
    const { type, hero, originalHero = hero } = action;
    const nome = hero?.nome ?? action.nome ?? values.nome;
    const draft = type === 'remove' ? undefined : { ...action, draft: { ...values, nome } };
    const controller = new AbortController();
    const options = { token, signal: controller.signal };
    writing.current = controller;
    setPending(true);
    setProblem(null);

    try {
      if (hero) {
        const { hero: currentHero } = await request(`/heroes/${hero.id}`, options);
        if (heroFields.some((field) => currentHero[field] !== hero[field])) {
          throw Object.assign(new Error('A ficha mudou em outra aba. Confira os dados atuais abaixo antes de confirmar novamente.'), { currentHero });
        }
      }

      if (type === 'remove') {
        const index = team?.findIndex((item) => item.id === hero.id) ?? 0;
        await request(`/heroes/${hero.id}`, { ...options, method: 'DELETE' });
        if (controller.signal.aborted) return;
        const updated = await refresh();
        if (controller.signal.aborted) return;
        const neighbor = updated?.[Math.max(0, Math.min(index, updated.length - 1))];
        setSelectedId(neighbor?.id);
        setNotice({ message: `${nome} foi removido da equipe.` });
        closeAction({ id: neighbor ? `integrante-${neighbor.id}` : 'painel-equipe' });
      } else {
        const { habilidade, nivel, categoria, origem } = values;
        const edit = type === 'edit';
        const body = {
          ...(edit ? {} : { nome }),
          habilidade,
          ...(nivel && { nivel: Number(nivel) }),
          ...(categoria && { categoria }),
          ...(origem || edit ? { origem: origem || null } : {}),
        };
        const changes = edit ? Object.fromEntries(Object.entries(body).filter(([field, value]) => {
          const originalValue = field === 'origem' ? originalHero.origem || null : originalHero[field];
          return value !== originalValue && value !== hero[field];
        })) : body;
        const { hero: saved } = await request(edit ? `/heroes/${hero.id}` : '/heroes/create', {
          ...options, method: edit ? 'PUT' : 'POST', body: changes,
        });
        if (controller.signal.aborted) return;
        const updated = await refresh();
        if (controller.signal.aborted) return;
        const clipping = !edit && heroEasterEggs[heroDossiers[nome]?.id]?.recruitment;
        const message = edit ? 'Ficha atualizada.' : `${clipping ? displayName(nome) : nome} foi adicionado à equipe.`;
        setNotice({ message, clipping });
        onChangeView('equipe', true);
        setSelectedId(saved?.id);
        const target = updated?.find((item) => item.id === saved?.id);
        closeAction({ id: clipping ? 'recruitment-confirmation' : target ? `ficha-titulo-${target.id}` : 'painel-equipe' });
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error.sessionExpired) {
        onExpire(token, draft);
        return;
      }

      setProblem({ message: error.message, status: error.status, currentHero: error.currentHero, nome });
      if (error.currentHero) setAction({ ...action, hero: error.currentHero, originalHero });
      if (error.currentHero || error.status !== 400) await refresh(draft);
    } finally {
      if (!controller.signal.aborted) {
        writing.current = null;
        setPending(false);
      }
    }
  }

  function retry() {
    if (!action) focusNext.current = { id: view === 'catalogo' ? 'catalog-search' : 'painel-equipe' };
    void refresh();
  }

  return (
    <>
      {readingDossier ? (
        <HeroDossier
          {...frame}
          nome={route.nome}
          session={session}
          member={dossierMember}
          onAdd={(nome, element) => openAction({ type: 'create', nome }, element)}
          onMember={viewHero}
        />
      ) : (
        <TeamFrame {...frame} session={session}>
          <TeamTabs view={view} onChange={onChangeView} />
          {notice?.clipping ? (
            <RecruitmentClipping {...notice.clipping} message={notice.message} />
          ) : (
            <div className="quartel-feedback" aria-hidden="true">{notice?.message}</div>
          )}
          <section id="painel-equipe" role="tabpanel" tabIndex={0} aria-labelledby="tab-equipe" hidden={view !== 'equipe'}>
            {view === 'equipe' && (
              <TeamRoster
                result={result}
                selected={selected}
                onSelect={setSelectedId}
                onAdd={(nome, element) => openAction({ type: 'create', nome }, element)}
                onEdit={(hero, element) => openAction({ type: 'edit', hero }, element)}
                onRemove={(hero, element) => openAction({ type: 'remove', hero }, element)}
                onRetry={retry}
              />
            )}
          </section>
          <section id="painel-catalogo" role="tabpanel" tabIndex={0} aria-labelledby="tab-catalogo" hidden={view !== 'catalogo'}>
            {view === 'catalogo' && (
              <TeamCatalog
                {...catalogFilters}
                result={result}
                session={session}
                onLink={frame.onLink}
                onRetry={retry}
                onAdd={(nome, element) => openAction({ type: 'create', nome }, element)}
                onView={viewHero}
              />
            )}
          </section>
        </TeamFrame>
      )}

      <div className="sr-only" role="status">{!action && notice?.message}</div>
      {action?.type === 'remove' ? (
        <RemoveDialog hero={action.hero} pending={pending} problem={problem} onClose={() => closeAction()} onSubmit={submitAction} />
      ) : action && (
        <HeroDialog
          action={action}
          pending={pending}
          problem={problem}
          blocked={problem?.status === 404 || Boolean(duplicate && action.nome) || (problem?.status === 409 && !team)}
          onClose={() => closeAction()}
          onSubmit={submitAction}
        >
          {problem?.currentHero && <HeroFields hero={problem.currentHero} />}
          {duplicate && !problem && <p>Este herói já está na sua equipe.</p>}
          {duplicate && (
            <button className="text-button" type="button" onClick={() => viewHero(duplicate)}>Ver ficha existente <span aria-hidden="true">↗</span></button>
          )}
          {problem?.status === 409 && result?.error && (
            <button className="text-button" type="button" onClick={retry}>Atualizar equipe</button>
          )}
          {problem?.status === 409 && team && !duplicate && <p>Você pode tentar adicionar este herói novamente.</p>}
          {problem?.status === 409 && !result && !pending && <p role="status">Atualizando a equipe…</p>}
        </HeroDialog>
      )}
    </>
  );
}
