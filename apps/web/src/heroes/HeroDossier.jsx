import { Brand } from '../shared/Brand.jsx';
import { HeroArt } from './HeroArt.jsx';
import { heroDossiers } from './heroDossiers.js';
import { heroEasterEggs } from './heroEasterEggs.js';
import { catalogPath, createHeroPath } from '../app/navigation.js';
import './heroDossier.css';

function StoryPanel({ as: Panel = 'li', title, narration, edition, source }) {
  return (
    <Panel className="dossier-panel">
      <h3>{title}</h3>
      <p className="dossier-narration">{narration}</p>
      {edition && <a className="dossier-panel__edition" href={source}>{edition}</a>}
    </Panel>
  );
}

function DossierFootnote({ note }) {
  return (
    <details className="dossier-footnote">
      <summary>
        <span className={note.sound ? 'dossier-footnote__latch' : 'dossier-footnote__fold'} aria-hidden="true" />
        {note.label}
        {note.sound && <span className="comic-sound dossier-footnote__sound" aria-hidden="true">{note.sound}</span>}
      </summary>
      <StoryPanel as="section" title={note.title} narration={note.narration} edition={note.edition} source={note.source} />
    </details>
  );
}

function QuickFacts({ hero, action }) {
  return (
    <section className="dossier-facts" aria-labelledby="dossier-facts">
      <h2 id="dossier-facts">Dados rápidos</h2>
      <dl>
        <div><dt>Universo</dt><dd>{hero.universe}</dd></div>
        <div><dt>Origem nas HQs</dt><dd>{hero.origin}</dd></div>
        <div><dt>Habilidades</dt><dd>{hero.abilities}</dd></div>
        <div><dt>Curiosidade</dt><dd>{hero.trivia}</dd></div>
      </dl>
      {action}
    </section>
  );
}

export function HeroDossier({ nome, session, member, headingRef, onLink, onCatalog, onAdd, onMember }) {
  const hero = heroDossiers[nome];
  const footnote = heroEasterEggs[hero?.id]?.footnote;
  const motif = hero?.theme?.motif ?? 'rays';
  const theme = { '--dossier-ink': hero?.theme?.ink, '--dossier-accent': hero?.theme?.accent };
  const action = hero && (member ? (
    <button className="button" type="button" onClick={() => onMember(member)}>
      Ver na Minha equipe <span aria-hidden="true">↗</span>
    </button>
  ) : session ? (
    <button className="button button--red" type="button" onClick={(event) => onAdd(nome, event.currentTarget)}>
      Adicionar à equipe <span aria-hidden="true">+</span>
    </button>
  ) : (
    <a className="button button--red" href={createHeroPath(nome)} onClick={onLink}>
      Adicionar à equipe <span aria-hidden="true">+</span>
    </a>
  ));

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header dossier-header">
        <div className="page-width dossier-header__layout">
          <Brand href="/" onClick={onLink} />
          {session && <a className="text-button" href="/equipe" onClick={onLink}>Minha equipe <span aria-hidden="true">↗</span></a>}
        </div>
      </header>
      <main className="dossier" id="conteudo" tabIndex={-1} data-motif={motif} style={theme}>
        <div className="dossier__sheet page-width">
          <a className="text-button dossier__back" href={catalogPath} onClick={onCatalog}>
            <span aria-hidden="true">←</span> Voltar ao catálogo
          </a>
          {hero ? (
            <article aria-labelledby="dossier-title">
              <header className="dossier-cover">
                <div className="dossier-cover__copy">
                  <p className="dossier-cover__archive">Arquivo de heróis <span aria-hidden="true">/</span> {hero.universe}</p>
                  <h1 id="dossier-title" ref={headingRef} tabIndex={-1}>{hero.name}</h1>
                  <p className="dossier-cover__identity">{hero.identity}</p>
                  <p className="dossier-cover__intro">{hero.intro}</p>
                  <div className="dossier-cover__actions">
                    {action}
                    {member && <p className="quartel-membership"><span aria-hidden="true">✓</span> Na sua equipe</p>}
                  </div>
                </div>
                <div className="dossier-cover__art">
                  <HeroArt nome={nome} eager />
                </div>
              </header>
              <section className="dossier-story" aria-labelledby="dossier-story">
                <h2 id="dossier-story">História em quadrinhos</h2>
                <ol role="list">
                  {hero.panels.map(({ title, narration }) => <StoryPanel key={title} title={title} narration={narration} />)}
                </ol>
              </section>
              <QuickFacts hero={hero} action={action} />
              {footnote && <DossierFootnote key={hero.id} note={footnote} />}
            </article>
          ) : (
            <section className="dossier-empty">
              <h1 ref={headingRef} tabIndex={-1}>Ficha não encontrada</h1>
              <p>Abra o catálogo para escolher um herói.</p>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
