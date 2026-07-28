import AccessibleContactForm from '../components/forms/AccessibleContactForm.jsx'

export default function Formulario() {
  return (
    <section className="form-page">
      <h1 tabIndex="-1">Um formulário que funciona pra todo mundo</h1>
      <p>
        Cada campo abaixo segue as diretrizes da WCAG: rótulo associado, instrução de erro anunciada e navegação completa por teclado.
      </p>
      <AccessibleContactForm />
    </section>
  )
}
