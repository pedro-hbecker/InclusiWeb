import ChapterBand from '../components/layout/ChapterBand.jsx'

import AccessibleContactForm from '../components/forms/AccessibleContactForm.jsx'



export default function Formulario() {

  return (

    <article className="page form-page">

      <ChapterBand

        kicker="Capítulo 03"

        title="Um formulário que funciona pra todo mundo"

        lead="Rótulos, obrigatórios visíveis, resumo de erros e foco guiado — envie em branco para testar."

        mark="03"

        asideLabel="Prática"

      />



      <div className="page-body page-body--form">

        <div className="form-shell">

          <AccessibleContactForm />

        </div>

        <aside className="form-rail" aria-label="O que este formulário demonstra">

          <p className="form-rail__kicker">Checklist</p>

          <h2 className="form-rail__title">O que observar</h2>

          <ul className="form-rail__list">

            <li>

              <span className="form-rail__n">01</span>

              Labels associados a cada campo

            </li>

            <li>

              <span className="form-rail__n">02</span>

              Obrigatórios marcados com asterisco

            </li>

            <li>

              <span className="form-rail__n">03</span>

              Resumo de erros no topo ao enviar vazio

            </li>

            <li>

              <span className="form-rail__n">04</span>

              Foco movido para o primeiro erro

            </li>

          </ul>

          <p className="form-rail__hint">

            Envie em branco de propósito — o feedback é parte da demo.

          </p>

        </aside>

      </div>

    </article>

  )

}


