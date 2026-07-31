import ChapterBand from '../components/layout/ChapterBand.jsx'

import ScreenReaderSimulator from '../components/demos/ScreenReaderSimulator.jsx'



export default function TecnologiasAssistivas() {

  return (

    <article className="page tecnologias-page">

      <ChapterBand

        kicker="Capítulo 02"

        title="As ferramentas que dão autonomia"

        lead="Tecnologias assistivas ligam pessoas com deficiência ao mundo digital. Conheça as mais usadas — e experimente síntese de voz e Libras neste site."

        mark="02"

        asideLabel="Autonomia"

      >

        <ol className="chapter-flow" aria-label="Temas deste capítulo">

          <li>

            <span className="chapter-flow__n">01</span>

            <span>Leitores</span>

          </li>

          <li>

            <span className="chapter-flow__n">02</span>

            <span>Teclado</span>

          </li>

          <li>

            <span className="chapter-flow__n">03</span>

            <span>Zoom</span>

          </li>

          <li>

            <span className="chapter-flow__n">04</span>

            <span>Libras</span>

          </li>

        </ol>

      </ChapterBand>



      <div className="page-body page-body--editorial">

        <section className="content-block content-block--step" aria-labelledby="screen-readers">

          <p className="step-index" aria-hidden="true">

            01

          </p>

          <div className="content-block__body reader-section">

            <div className="reader-copy">

              <h2 id="screen-readers">Leitores de tela</h2>

              <p>

                NVDA, JAWS e VoiceOver convertem a tela em áudio para quem é cego ou tem baixa visão.

                Clique abaixo e ouça o texto — é o princípio da síntese de voz.

              </p>

              <ScreenReaderSimulator text="Leitores de tela convertem texto em fala usando síntese de voz, permitindo navegação independente por pessoas cegas ou com baixa visão." />

            </div>

            <aside className="tech-aside" aria-label="Dica sobre leitores de tela">

              <h3 className="tech-aside__title">Boas práticas</h3>

              <ul className="tech-aside__list">

                <li>Use headings em ordem (h1 → h2 → h3)</li>

                <li>Associe <code>label</code> a cada campo</li>

                <li>Descreva imagens informativas com <code>alt</code></li>

                <li>Não dependa só de cor para transmitir informação</li>

              </ul>

            </aside>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="keyboard-tech">

          <p className="step-index" aria-hidden="true">

            02

          </p>

          <div className="content-block__body content-block__body--split">

            <div>

              <h2 id="keyboard-tech">Navegação por teclado</h2>

              <p>

                Tab, Enter e setas substituem o mouse para quem tem dificuldades motoras. Todo elemento

                interativo precisa funcionar sem clique — experimente este site só com o teclado e o

                atalho “Pular para o conteúdo”.

              </p>

            </div>

            <aside className="editorial-note" aria-label="Atalhos essenciais">

              <p className="editorial-note__label">Atalhos</p>

              <ul className="editorial-note__keys">

                <li>

                  <kbd>Tab</kbd> avançar

                </li>

                <li>

                  <kbd>Shift</kbd>+<kbd>Tab</kbd> voltar

                </li>

                <li>

                  <kbd>Enter</kbd> ativar

                </li>

                <li>

                  <kbd>Esc</kbd> fechar menu

                </li>

              </ul>

            </aside>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="zoom-tech">

          <p className="step-index" aria-hidden="true">

            03

          </p>

          <div className="content-block__body content-block__body--split">

            <div>

              <h2 id="zoom-tech">Ampliação e responsividade</h2>

              <p>

                Softwares de ampliação aumentam textos e imagens — mas só funcionam bem se o layout não

                quebrar. Use A+ no painel de acessibilidade (canto inferior) e veja o texto crescer sem

                cortar conteúdo.

              </p>

            </div>

            <aside className="editorial-note" aria-label="Dica de ampliação">

              <p className="editorial-note__label">No site</p>

              <p className="editorial-note__text">

                Abra o painel <strong>Aa</strong> e use A+ / A−. O layout acompanha a escala sem

                clipping.

              </p>

            </aside>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="vlibras-tech">

          <p className="step-index" aria-hidden="true">

            04

          </p>

          <div className="content-block__body content-block__body--split">

            <div>

              <h2 id="vlibras-tech">Libras com VLibras</h2>

              <p>

                O widget <strong>VLibras</strong> (ícone lateral) traduz o texto para Língua Brasileira

                de Sinais. É um recurso oficial do Governo Federal e complementa leitores de tela para

                pessoas surdas ou com deficiência auditiva.

              </p>

            </div>

            <aside className="editorial-note" aria-label="Onde encontrar VLibras">

              <p className="editorial-note__label">Onde</p>

              <p className="editorial-note__text">

                Botão flutuante à <strong>direita</strong> da tela — complementa o dock Aa à esquerda.

              </p>

            </aside>

          </div>

        </section>

      </div>

    </article>

  )

}


