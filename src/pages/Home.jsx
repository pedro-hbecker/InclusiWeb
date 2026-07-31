import { Link } from 'react-router-dom'
import BrandMark from '../components/brand/BrandMark.jsx'

const highlights = [
  {
    to: '/barreiras',
    index: '01',
    title: 'Barreiras',
    text: 'Teclado, contraste, links e texto alternativo.',
  },
  {
    to: '/tecnologias-assistivas',
    index: '02',
    title: 'Tecnologias',
    text: 'Leitores de tela, ampliação e Libras.',
  },
  {
    to: '/formulario',
    index: '03',
    title: 'Formulário',
    text: 'Erros claros e navegação só com teclado.',
  },
]

export default function Home() {
  return (
    <article className="page home-page">
      <section className="home-hero" aria-labelledby="home-brand">
        <div className="home-hero__plane">
          <div className="home-hero__glow" aria-hidden="true" />
          <div className="home-hero__inner">
            <div className="home-hero__copy">
              <p className="home-hero__eyebrow">TCC · Acessibilidade digital</p>
              <p id="home-brand" className="home-hero__brand" aria-label="InclusiWeb">
                <span aria-hidden="true">
                  Inclus
                  <span className="brand-i brand-i--on-dark">
                    i
                    <span className="brand-i__dot" />
                  </span>
                  Web
                </span>
              </p>
              <h1 tabIndex="-1" className="home-hero__title">
                Incluir é <em>projetar</em> para todas as pessoas
              </h1>
              <p className="home-hero__lead">
                Site prático sobre barreiras reais, tecnologias assistivas e um formulário feito
                certo.
              </p>
              <p className="page-actions">
                <Link className="hero-cta hero-cta--on-dark" to="/barreiras">
                  Começar pelas barreiras
                </Link>
                <Link className="hero-cta hero-cta--ghost-on-dark" to="/sobre">
                  Sobre o projeto
                </Link>
              </p>
            </div>

            <div className="home-hero__visual" aria-hidden="true">
              <BrandMark className="home-hero__brand-mark" title="InclusiWeb" />
              <p className="home-hero__caption">cuidado · apoio · inclusão</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="stats-heading" className="stats-section">
        <div className="section-head section-head--row">
          <h2 id="stats-heading">Por que isso importa</h2>
        </div>
        <div className="stats-row">
          <div className="stat-card">
            <p className="stat-number">1,3 bi</p>
            <p>pessoas com deficiência no mundo</p>
          </div>
          <div className="stat-card">
            <p className="stat-number">71%</p>
            <p>desistência em sites inacessíveis</p>
          </div>
          <div className="stat-card">
            <p className="stat-number">10%</p>
            <p>sites considerados acessíveis</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="explore-heading" className="explore-section">
        <div className="section-head">
          <p className="eyebrow">Percurso</p>
          <h2 id="explore-heading">Três passos no site</h2>
        </div>
        <ol className="explore-grid">
          {highlights.map((item) => (
            <li key={item.to}>
              <Link className="explore-link" to={item.to}>
                <span className="explore-link__index" aria-hidden="true">
                  {item.index}
                </span>
                <span className="explore-link__body">
                  <span className="explore-link__title">{item.title}</span>
                  <span className="explore-link__text">{item.text}</span>
                </span>
                <span className="explore-link__go" aria-hidden="true">
                  Abrir
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <aside className="callout callout--split" aria-label="Recursos de acessibilidade neste site">
        <div>
          <p className="eyebrow">Neste site</p>
          <h2 className="callout__title">Ferramentas ao seu alcance</h2>
        </div>
        <ul className="callout__list">
          <li>Painel Aa — fonte, contraste, espaçamento, movimento</li>
          <li>VLibras — ícone lateral para Libras</li>
          <li>Atalhos — pular para conteúdo e navegação</li>
        </ul>
      </aside>
    </article>
  )
}
