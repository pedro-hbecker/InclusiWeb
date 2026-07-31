import { useState } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldFocusIds = {
  name: 'name',
  email: 'email',
  phone: 'phone',
  subject: 'subject',
  contactMethod: 'contact-email',
  agree: 'agree',
  message: 'message',
}

const fieldLabels = {
  name: 'Nome',
  email: 'E-mail',
  phone: 'Telefone',
  subject: 'Assunto',
  contactMethod: 'Prefiro ser contatado por',
  agree: 'Concordância de uso de dados',
  message: 'Mensagem',
}

const fieldOrder = ['name', 'email', 'phone', 'subject', 'contactMethod', 'agree', 'message']

export default function AccessibleContactForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    contactMethod: '',
    agree: false,
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const fieldValue = type === 'checkbox' ? checked : value
    setValues((current) => ({ ...current, [name]: fieldValue }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSuccess('')
  }

  const validate = () => {
    const nextErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = 'Por favor, insira seu nome.'
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Por favor, insira seu e-mail.'
    } else if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Por favor, insira um e-mail válido.'
    }

    if (!values.subject) {
      nextErrors.subject = 'Por favor, selecione um assunto.'
    }

    if (!values.contactMethod) {
      nextErrors.contactMethod = 'Por favor, escolha como prefere ser contatado.'
    }

    if (!values.agree) {
      nextErrors.agree = 'Você deve concordar com o uso de dados para teste.'
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Por favor, insira sua mensagem.'
    }

    setErrors(nextErrors)
    return nextErrors
  }

  const focusFirstError = (nextErrors) => {
    const firstKey = fieldOrder.find((key) => nextErrors[key])
    if (!firstKey) return
    const el = document.getElementById(fieldFocusIds[firstKey])
    if (el) el.focus()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()

    if (Object.keys(nextErrors).length === 0) {
      setSuccess(
        'Mensagem enviada com sucesso. Nenhum dado foi transmitido — este é um formulário de demonstração.',
      )
      setValues({
        name: '',
        email: '',
        phone: '',
        subject: '',
        contactMethod: '',
        agree: false,
        message: '',
      })
    } else {
      setSuccess('')
      requestAnimationFrame(() => {
        const summary = document.getElementById('form-error-summary')
        if (summary) {
          summary.focus()
        } else {
          focusFirstError(nextErrors)
        }
      })
    }
  }

  const errorEntries = fieldOrder.filter((key) => errors[key])

  return (
    <form className="accessible-form" onSubmit={handleSubmit} noValidate>
      <p className="form-hint" id="form-required-hint">
        Campos marcados com <span className="req" aria-hidden="true">
          *
        </span>{' '}
        <span className="sr-only">asterisco</span> são obrigatórios.
      </p>

      {errorEntries.length > 0 ? (
        <div
          id="form-error-summary"
          className="form-error-summary"
          role="alert"
          tabIndex={-1}
          aria-labelledby="form-error-summary-title"
        >
          <h2 id="form-error-summary-title" className="form-error-summary__title">
            Há {errorEntries.length}{' '}
            {errorEntries.length === 1 ? 'erro' : 'erros'} no formulário
          </h2>
          <ul>
            {errorEntries.map((key) => (
              <li key={key}>
                <a
                  href={`#${fieldFocusIds[key]}`}
                  onClick={(event) => {
                    event.preventDefault()
                    document.getElementById(fieldFocusIds[key])?.focus()
                  }}
                >
                  {fieldLabels[key]}: {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="form-field">
        <label htmlFor="name">
          Nome <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          value={values.name}
          onChange={handleChange}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : 'form-required-hint'}
        />
        {errors.name ? (
          <p id="name-error" className="error-message">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="email">
          E-mail <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-required="true"
          value={values.email}
          onChange={handleChange}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email ? (
          <p id="email-error" className="error-message">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="phone">
          Telefone <span className="optional-hint">(opcional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={errors.phone ? 'true' : 'false'}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone ? (
          <p id="phone-error" className="error-message">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="subject">
          Assunto <span className="req" aria-hidden="true">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          aria-required="true"
          value={values.subject}
          onChange={handleChange}
          aria-invalid={errors.subject ? 'true' : 'false'}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
        >
          <option value="">Selecione um assunto</option>
          <option value="Dúvida sobre o projeto">Dúvida sobre o projeto</option>
          <option value="Sugestão de melhoria">Sugestão de melhoria</option>
          <option value="Relato de problema de acessibilidade">
            Relato de problema de acessibilidade
          </option>
          <option value="Outro">Outro</option>
        </select>
        {errors.subject ? (
          <p id="subject-error" className="error-message">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <fieldset
        className="form-field"
        aria-required="true"
        aria-invalid={errors.contactMethod ? 'true' : 'false'}
        aria-describedby={errors.contactMethod ? 'contactMethod-error' : undefined}
      >
        <legend>
          Prefiro ser contatado por <span className="req" aria-hidden="true">*</span>
        </legend>
        <div className="choice-list">
          <label htmlFor="contact-email" className="choice-label">
            <input
              id="contact-email"
              name="contactMethod"
              type="radio"
              value="E-mail"
              checked={values.contactMethod === 'E-mail'}
              onChange={handleChange}
              required
            />
            E-mail
          </label>
          <label htmlFor="contact-phone" className="choice-label">
            <input
              id="contact-phone"
              name="contactMethod"
              type="radio"
              value="Telefone"
              checked={values.contactMethod === 'Telefone'}
              onChange={handleChange}
            />
            Telefone
          </label>
        </div>
        {errors.contactMethod ? (
          <p id="contactMethod-error" className="error-message">
            {errors.contactMethod}
          </p>
        ) : null}
      </fieldset>

      <div className="form-field">
        <label htmlFor="agree" className="choice-label">
          <input
            id="agree"
            name="agree"
            type="checkbox"
            required
            aria-required="true"
            checked={values.agree}
            onChange={handleChange}
            aria-invalid={errors.agree ? 'true' : 'false'}
            aria-describedby={errors.agree ? 'agree-error' : undefined}
          />
          <span>
            Li e concordo que os dados enviados aqui são usados apenas para fins de teste deste
            projeto (nenhuma mensagem é enviada de verdade).{' '}
            <span className="req" aria-hidden="true">
              *
            </span>
          </span>
        </label>
        {errors.agree ? (
          <p id="agree-error" className="error-message">
            {errors.agree}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="message">
          Mensagem <span className="req" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          aria-required="true"
          value={values.message}
          onChange={handleChange}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="error-message">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button type="submit" className="form-submit">
        Enviar mensagem
      </button>

      <output aria-live="polite" className="form-status">
        {success ? <span className="form-status__success">{success}</span> : null}
      </output>
    </form>
  )
}
