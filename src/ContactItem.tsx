import type { Contact } from './contactStore'
import { useContactStore } from './contactStore'

interface Props {
  contact: Contact
}

export const ContactItem = ({ contact }: Props) => {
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
