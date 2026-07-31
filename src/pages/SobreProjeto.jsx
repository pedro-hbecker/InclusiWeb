import ChapterBand from '../components/layout/ChapterBand.jsx'



export default function SobreProjeto() {

  return (

    <article className="page sobre-page">

      <ChapterBand

        kicker="O projeto"

        title="Sobre este trabalho"

        lead="Produto prático do TCC “Implementação de Boas Práticas no Desenvolvimento Web para Inclusão de Pessoas com Deficiência”, de Pedro Henrique Becker — Técnico em Informática."

        mark="IW"

        asideLabel="TCC"

      />



      <div className="page-body page-body--editorial">

        <section className="content-block content-block--step" aria-labelledby="context-heading">

          <p className="step-index" aria-hidden="true">

            01

          </p>

          <div className="content-block__body content-block__body--split">

            <div>

              <h2 id="context-heading">Contexto</h2>

              <p>

                A pesquisa investiga barreiras de acessibilidade na web, a relação entre experiência do

                usuário e inclusão, e as tecnologias assistivas que reduzem essas barreiras — com base

                nas WCAG do W3C, documentos do Governo Digital e literatura especializada.

              </p>

            </div>

            <aside className="editorial-note" aria-label="Autor">

              <p className="editorial-note__label">Autor</p>

              <p className="editorial-note__text">

                <strong>Pedro Henrique Becker</strong>

                <br />

                Técnico em Informática

              </p>

            </aside>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="resources-heading">

          <p className="step-index" aria-hidden="true">

            02

          </p>

          <div className="content-block__body">

            <h2 id="resources-heading">Recursos neste site</h2>

            <ul className="ref-list ref-list--grid">

              <li>Painel flutuante Aa — fonte, alto contraste, espaçamento, reduzir movimento</li>

              <li>Widget VLibras para tradução automática em Libras</li>

              <li>Menu responsivo acessível (Esc para fechar, aria-expanded)</li>

              <li>Demos de teclado, contraste, texto alternativo e texto de links</li>

              <li>Formulário com resumo de erros, campos obrigatórios e foco guiado</li>

              <li>Atalhos “pular para conteúdo” e “pular para navegação”</li>

            </ul>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="statement-heading">

          <p className="step-index" aria-hidden="true">

            03

          </p>

          <div className="content-block__body">

            <h2 id="statement-heading">Declaração de acessibilidade</h2>

            <p>

              Este site busca conformidade com as WCAG 2.2 nível AA: contraste adequado, navegação por

              teclado, rótulos em formulários, textos alternativos em conteúdos informativos e suporte

              a preferências do sistema (reduzir movimento / mais contraste). Encontrou uma barreira?

              Use o formulário de contato para relatar.

            </p>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="method-heading">

          <p className="step-index" aria-hidden="true">

            04

          </p>

          <div className="content-block__body content-block__body--split">

            <div>

              <h2 id="method-heading">Metodologia</h2>

              <p>Pesquisa bibliográfica, qualitativa, exploratória e aplicada.</p>

            </div>

            <aside className="editorial-note editorial-note--inline" aria-hidden="true">

              <p className="editorial-note__chips">

                <span>Bibliográfica</span>

                <span>Qualitativa</span>

                <span>Exploratória</span>

                <span>Aplicada</span>

              </p>

            </aside>

          </div>

        </section>



        <section className="content-block content-block--step" aria-labelledby="refs-heading">

          <p className="step-index" aria-hidden="true">

            05

          </p>

          <div className="content-block__body">

            <h2 id="refs-heading">Referências</h2>

            <ul className="ref-list">

              <li>W3C — Web Content Accessibility Guidelines (WCAG) 2.2</li>

              <li>Governo Digital — documentação de acessibilidade e VLibras</li>

              <li>Organização Mundial da Saúde (OMS) — dados sobre deficiência no mundo</li>

              <li>EqualWeb — recursos sobre acessibilidade digital</li>

              <li>Salton, D&apos;Agnol e Turcatti — literatura especializada em UX e acessibilidade</li>

            </ul>

          </div>

        </section>

      </div>

    </article>

  )

}


