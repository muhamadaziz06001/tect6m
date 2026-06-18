import { useState } from 'react'
import { useContactStore } from './contactStore'
import './ContactForm.css'

function ContactForm() {
  const addContact = useContactStore((state) => state.addContact)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Введите имя'
    if (!phone.trim()) e.phone = 'Введите телефон'
    else {
      const digits = phone.replace(/\D/g, '')
      if (digits.length < 6) e.phone = 'Неверный телефон'
    }
    if (email.trim()) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!re.test(email)) e.email = 'Неверный email'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    addContact({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    })

    setName('')
    setPhone('')
    setEmail('')
    setErrors({})
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span className="label-text">Имя</span>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <span id="name-error" className="error">
            {errors.name}
          </span>
        )}
      </label>

      <label className="field">
        <span className="label-text">Телефон</span>
        <input
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && (
          <span id="phone-error" className="error">
            {errors.phone}
          </span>
        )}
      </label>

      <label className="field">
        <span className="label-text">Email (необязательно)</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span id="email-error" className="error">
            {errors.email}
          </span>
        )}
      </label>

      <button className="btn" type="submit">
        Добавить
      </button>
    </form>
  )
}

export default ContactForm
