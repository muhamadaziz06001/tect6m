import { useState, type FormEvent } from 'react'
import { useContactStore } from './contactStore'

export const ContactForm = () => {
  const addContact = useContactStore((state) => state.addContact)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    if (name.trim() === '' || phone.trim() === '') {
      alert('Введите имя и телефон')
      return
    }

    addContact({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    })

    setName('')
    setPhone('')
    setEmail('')
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Имя"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <input
        type="tel"
        placeholder="Телефон"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <button type="submit">Добавить</button>
    </form>
  )
}
