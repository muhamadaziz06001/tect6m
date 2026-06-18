import { useContactStore } from './contactStore'
import ContactItem from './ContactItem'

function ContactList() {
  const contacts = useContactStore((state) => state.contacts)

  if (contacts.length === 0) {
    return <p className="empty">Контактов пока нет</p>
  }

  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </ul>
  )
}

export default ContactList
