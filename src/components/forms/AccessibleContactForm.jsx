import { useState } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()

    if (Object.keys(nextErrors).length === 0) {
      setSuccess('Mensagem enviada com sucesso.')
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
    }
  }

  return (
    <form className="accessible-form" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="name">Nome</label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="error-message" role="alert">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="error-message" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone">Telefone <span>(opcional)</span></label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={errors.phone ? 'true' : 'false'}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && (
          <p id="phone-error" className="error-message" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="subject">Assunto</label>
        <select
          id="subject"
          name="subject"
          value={values.subject}
          onChange={handleChange}
          aria-invalid={errors.subject ? 'true' : 'false'}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
        >
          <option value="">Selecione um assunto</option>
          <option value="Dúvida sobre o projeto">Dúvida sobre o projeto</option>
          <option value="Sugestão de melhoria">Sugestão de melhoria</option>
          <option value="Relato de problema de acessibilidade">Relato de problema de acessibilidade</option>
          <option value="Outro">Outro</option>
        </select>
        {errors.subject && (
          <p id="subject-error" className="error-message" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <fieldset>
        <legend>Prefiro ser contatado por</legend>
        <div>
          <label htmlFor="contact-email">
            <input
              id="contact-email"
              name="contactMethod"
              type="radio"
              value="E-mail"
              checked={values.contactMethod === 'E-mail'}
              onChange={handleChange}
              aria-invalid={errors.contactMethod ? 'true' : 'false'}
              aria-describedby={errors.contactMethod ? 'contactMethod-error' : undefined}
            />
            E-mail
          </label>
        </div>
        <div>
          <label htmlFor="contact-phone">
            <input
              id="contact-phone"
              name="contactMethod"
              type="radio"
              value="Telefone"
              checked={values.contactMethod === 'Telefone'}
              onChange={handleChange}
              aria-invalid={errors.contactMethod ? 'true' : 'false'}
              aria-describedby={errors.contactMethod ? 'contactMethod-error' : undefined}
            />
            Telefone
          </label>
        </div>
        {errors.contactMethod && (
          <p id="contactMethod-error" className="error-message" role="alert">
            {errors.contactMethod}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="agree">
          <input
            id="agree"
            name="agree"
            type="checkbox"
            checked={values.agree}
            onChange={handleChange}
            aria-invalid={errors.agree ? 'true' : 'false'}
            aria-describedby={errors.agree ? 'agree-error' : undefined}
          />
          Li e concordo que os dados enviados aqui são usados apenas para fins de teste deste projeto (nenhuma mensagem é enviada de verdade).
        </label>
        {errors.agree && (
          <p id="agree-error" className="error-message" role="alert">
            {errors.agree}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message">Mensagem</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={values.message}
          onChange={handleChange}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="error-message" role="alert">
            {errors.message}
          </p>
        )}
      </div>
      <button type="submit">Enviar mensagem</button>
      <div aria-live="polite" className="form-status">
        {success}
      </div>
    </form>
  )
}
