import KeyboardNavDemo from '../components/demos/KeyboardNavDemo.jsx'
import ContrastChecker from '../components/demos/ContrastChecker.jsx'
import AltTextDemo from '../components/demos/AltTextDemo.jsx'

export default function Barreiras() {
  return (
    <section className="barreiras-page">
      <h1 tabIndex="-1">As barreiras que afastam pessoas da web</h1>
      <p>
        Três tipos de barreira aparecem com mais frequência em sites comuns. Veja cada uma — e teste você mesmo o impacto delas.
      </p>

      <section>
        <h2>Navegação</h2>
        <p>
          Menus complexos, links como 'clique aqui' e ausência de suporte ao teclado impedem que pessoas com deficiência motora ou visual encontrem o que precisam. Teste o menu abaixo usando apenas a tecla Tab.
        </p>
        <KeyboardNavDemo />
      </section>

      <section>
        <h2>Contraste e legibilidade</h2>
        <p>
          Texto claro sobre fundo claro, fontes pequenas ou espaçamento apertado dificultam a leitura, especialmente pra quem tem baixa visão ou daltonismo. Escolha duas cores abaixo e veja se a combinação passa no critério da WCAG.
        </p>
        <ContrastChecker />
      </section>

      <section>
        <h2>Compatibilidade com tecnologias assistivas</h2>
        <p>
          Sem HTML semântico e texto alternativo, leitores de tela não conseguem interpretar a página corretamente. Veja a diferença entre uma imagem com e sem descrição alternativa.
        </p>
        <AltTextDemo />
      </section>
    </section>
  )
}
