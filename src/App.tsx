import './App.css'
import { ContactForm } from './ContactForm'
import { ContactList } from './ContactList'
import { useContactStore } from './contactStore'

function App() {
  const contacts = useContactStore((state) => state.contacts)

  return (
    <div className="app">
      <h1>Список контактов</h1>
      <p>Всего контактов: {contacts.length}</p>

      <ContactForm />
      <ContactList />
    </div>
  )
}

export default App
