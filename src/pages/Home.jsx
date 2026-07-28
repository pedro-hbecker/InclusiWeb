export default function Home() {
  return (
    <section className="home-page">
      <h1 tabIndex="-1">Acessibilidade digital não é opcional</h1>
      <p>
        Mais de 1 bilhão de pessoas no mundo vivem com algum tipo de deficiência. Este site é o projeto prático de um Trabalho de Conclusão de Curso sobre acessibilidade digital — cada página aplica, na prática, um conceito estudado na pesquisa: das barreiras mais comuns às tecnologias assistivas que ajudam a superá-las.
      </p>
      <img
        className="hero-image"
        src="https://picsum.photos/seed/acessibilidade-hero/1200/700"
        alt=""
        aria-hidden="true"
      />
      <section aria-label="Estatísticas sobre acessibilidade digital" className="stats-section">
        <h2 className="sr-only">Estatísticas</h2>
        <div className="stat-card">
          <p className="stat-number">1,3 bilhão</p>
          <p>de pessoas no mundo vivem com algum tipo de deficiência (OMS, 2025)</p>
        </div>
        <div className="stat-card">
          <p className="stat-number">71%</p>
          <p>dos usuários com deficiência abandonam sites que não conseguem usar (Click-Away Pound, 2016)</p>
        </div>
        <div className="stat-card">
          <p className="stat-number">10%</p>
          <p>é a fatia de sites no mundo considerada acessível (Movimento Web Para Todos; BigDataCorp, 2024)</p>
        </div>
      </section>
      <a className="hero-cta" href="/barreiras">
        Ver as barreiras de acessibilidade →
      </a>
    </section>
  )
}
