import { useRef } from 'react';
import { Brand } from '../shared/Brand.jsx';
import { HeroPreview } from './HeroPreview.jsx';
import { SpiderScene } from './SpiderScene.jsx';

export function Landing({ session, headingRef, onLogin, onLink, onCreate }) {
  const openingRef = useRef(null);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="page-width site-header__layout">
          <Brand />
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#herois">Heróis</a>
            <a href="#sobre">Sobre</a>
          </nav>
          <div className="site-header__actions">
            {session ? (
              <a className="button button--red" href="/equipe" onClick={onLink}>
                Minha equipe <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button className="button button--red" type="button" onClick={onLogin}>
                Entrar <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <div className="opening-area" id="inicio">
          <div className="page-width opening" ref={openingRef}>
            <section className="cover" aria-labelledby="cover-title">
              <div className="cover__content">
                <h1 id="cover-title" tabIndex={-1} ref={headingRef}>
                  <span>Com grandes poderes</span>{' '}
                  <span>vêm grandes</span>{' '}
                  <span className="cover__emphasis">responsabilidades.</span>
                </h1>
                <p className="cover__description">
                  Explore o catálogo, conheça as histórias dos heróis em quadrinhos e monte sua equipe no Quartel.
                </p>
                <a className="button button--night cover__link" href="#herois">Ver heróis <span aria-hidden="true">↓</span></a>
              </div>
            </section>

            <SpiderScene openingRef={openingRef} />

            <section className="guide" id="historia" aria-labelledby="guide-title">
              <h2 id="guide-title">Como cadastrar</h2>
              <ol>
                <li><strong>Defina a identidade.</strong> Selecione o nome do herói.</li>
                <li><strong>Registre a habilidade.</strong> Preencha os demais dados se quiser.</li>
                <li><strong>Consulte a ficha.</strong> Encontre seu registro no Quartel.</li>
              </ol>
            </section>
          </div>
        </div>

        <section className="archive" id="herois" aria-labelledby="archive-title">
          <div className="page-width archive__layout">
            <div className="archive__intro">
              <h2 id="archive-title">Arquivo de<br />heróis<span>.</span></h2>
              <p>Escolha uma ficha para conhecer quem está por trás do uniforme e qual habilidade define cada herói.</p>
            </div>
            <div className="archive__file">
              <HeroPreview onCreate={onCreate} onLink={onLink} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="sobre" aria-labelledby="about-title">
        <div className="page-width">
          <div className="site-footer__panels">
            <div className="site-footer__profile">
              <h2 id="about-title">Desenvolvido por Thaíza Valentim</h2>
              <p>Estudante de Engenharia de Computação no Inatel.</p>
            </div>
            <nav className="site-footer__links" aria-label="Perfis profissionais">
              <a href="https://linkedin.com/in/thaíza-valentim-aa635435a">LinkedIn</a>
              <a href="https://github.com/thaivalentim">GitHub</a>
            </nav>
          </div>
          <div className="site-footer__base">
            <Brand />
            <a className="site-footer__return" href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
