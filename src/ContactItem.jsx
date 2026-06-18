import { useContactStore } from './contactStore'

function ContactItem({ contact }) {
  const deleteContact = useContactStore((state) => state.deleteContact)

  return (
    <li className="contact-item">
      <div>
        <h3>{contact.name}</h3>
        <p>{contact.phone}</p>
        {contact.email && <p>{contact.email}</p>}
      </div>

      <button type="button" onClick={() => deleteContact(contact.id)}>
        Удалить
      </button>
    </li>
  )
}

export default ContactItem
