import { Brand } from '../shared/Brand.jsx';

const views = ['equipe', 'catalogo'];

export function TeamFrame({ headingRef, session, onLink, onSignOut, children }) {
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

export function TeamTabs({ view, onChange }) {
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
