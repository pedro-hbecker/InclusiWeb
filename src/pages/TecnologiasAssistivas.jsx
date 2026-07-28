import ScreenReaderSimulator from '../components/demos/ScreenReaderSimulator.jsx'

export default function TecnologiasAssistivas() {
  return (
    <section className="tecnologias-page">
      <h1 tabIndex="-1">As ferramentas que dão autonomia</h1>
      <p>
        Tecnologias assistivas são o elo entre uma pessoa com deficiência e o mundo digital. Conheça as três mais usadas — e ouça uma delas funcionando.
      </p>

      <section className="reader-section">
        <div className="reader-copy">
          <h2>Leitores de tela</h2>
          <p>
            Leitores de tela como NVDA, JAWS e VoiceOver convertem o conteúdo da tela em áudio, permitindo que pessoas cegas ou com baixa visão naveguem de forma independente. Clique no botão abaixo e ouça este texto sendo lido — é basicamente o que esses softwares fazem.
          </p>
          <ScreenReaderSimulator text="Leitores de tela convertem texto em fala usando síntese de voz, permitindo navegação independente por pessoas cegas ou com baixa visão." />
        </div>
        <img
          className="reader-illustration"
          src="https://picsum.photos/seed/acessibilidade-tech/700/500"
          alt=""
          aria-hidden="true"
        />
      </section>

      <section>
        <h2>Navegação por teclado</h2>
        <p>
          Tab, Enter e as setas direcionais substituem o mouse para quem tem dificuldades motoras. Todo elemento interativo de um site acessível precisa funcionar sem um único clique de mouse — inclusive este próprio site: tente navegar por ele inteiro só com o teclado.
        </p>
      </section>

      <section>
        <h2>Ampliação de tela e responsividade</h2>
        <p>
          Softwares de ampliação aumentam textos e imagens para quem tem baixa visão — mas só funcionam bem se o site continuar utilizável quando ampliado, sem cortar conteúdo ou quebrar o layout. A barra de acessibilidade no topo desta página já aplica esse princípio: use o botão 'A+' e veja o texto crescer sem quebrar nada.
        </p>
      </section>
    </section>
  )
}
