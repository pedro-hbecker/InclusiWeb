import ChapterBand from '../components/layout/ChapterBand.jsx'

import KeyboardNavDemo from '../components/demos/KeyboardNavDemo.jsx'

import ContrastChecker from '../components/demos/ContrastChecker.jsx'

import AltTextDemo from '../components/demos/AltTextDemo.jsx'

import LinkTextDemo from '../components/demos/LinkTextDemo.jsx'



export default function Barreiras() {

  return (

    <article className="page barreiras-page">

      <ChapterBand

        kicker="Capítulo 01"

        title="As barreiras que afastam pessoas da web"

        lead="Quatro falhas comuns — e demos para sentir o impacto na pele."

        mark="01"

        asideLabel="Barreiras"

      >

        <ol className="chapter-flow" aria-label="Temas deste capítulo">

          <li>

            <span className="chapter-flow__n">01</span>

            <span>Navegação</span>

          </li>

          <li>

            <span className="chapter-flow__n">02</span>

            <span>Contraste</span>

          </li>

          <li>

            <span className="chapter-flow__n">03</span>

            <span>Texto alt</span>

          </li>

        </ol>

      </ChapterBand>



      <div className="page-body page-body--editorial">

        <section className="content-block content-block--step" aria-labelledby="nav-barrier">

          <p className="step-index" aria-hidden="true">

            01

          </p>

          <div className="content-block__body">

            <div className="content-block__body--split content-block__intro-split">

              <div>

                <h2 id="nav-barrier">Navegação</h2>

                <p>

                  Sem teclado e com links vagos, quem não usa mouse ou usa leitor de tela se perde.

                  Teste Tab no menu e compare textos de link.

                </p>

              </div>

              <aside className="editorial-note" aria-label="O que testar nesta seção">

                <p className="editorial-note__label">Nesta seção</p>

                <ul className="editorial-note__keys">

                  <li>Menu só com teclado</li>

                  <li>Texto de link descritivo</li>

                  <li>Foco visível em cada item</li>

                </ul>

              </aside>

            </div>

            <KeyboardNavDemo />

            <LinkTextDemo />

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="contrast-barrier">

          <p className="step-index" aria-hidden="true">

            02

          </p>

          <div className="content-block__body">

            <div className="content-block__body--split content-block__intro-split">

              <div>

                <h2 id="contrast-barrier">Contraste e legibilidade</h2>

                <p>

                  Texto claro em fundo claro falha na WCAG. Ajuste as cores e veja AA ou AAA em tempo

                  real.

                </p>

              </div>

              <aside className="editorial-note" aria-label="Metas de contraste">

                <p className="editorial-note__label">Metas WCAG</p>

                <ul className="editorial-note__keys">

                  <li>

                    AA texto ≥ <strong>4.5:1</strong>

                  </li>

                  <li>

                    AAA texto ≥ <strong>7:1</strong>

                  </li>

                </ul>

              </aside>

            </div>

            <ContrastChecker />

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="assistive-barrier">

          <p className="step-index" aria-hidden="true">

            03

          </p>

          <div className="content-block__body">

            <div className="content-block__body--split content-block__intro-split">

              <div>

                <h2 id="assistive-barrier">Texto alternativo</h2>

                <p>

                  Imagem informativa sem <code>alt</code> vira só “[imagem]” no leitor de tela.

                  Compare os dois lados.

                </p>

              </div>

              <aside className="editorial-note" aria-label="Regra rápida de alt">

                <p className="editorial-note__label">Regra rápida</p>

                <p className="editorial-note__text">

                  Descreva o que a imagem <strong>comunica</strong>, não só o que ela “é”.

                </p>

              </aside>

            </div>

            <AltTextDemo />

          </div>

        </section>

      </div>

    </article>

  )

}


