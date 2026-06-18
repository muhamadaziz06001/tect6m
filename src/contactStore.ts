import { create } from 'zustand'

export interface Contact {
  id: string
  name: string
  phone: string
  email: string
}

interface ContactState {
  contacts: Contact[]
  addContact: (contact: Omit<Contact, 'id'>) => void
  deleteContact: (id: string) => void
}

export const useContactStore = create<ContactState>((set) => ({
  contacts: [],

  addContact: (newContact) =>
    set((state) => ({
      contacts: [
        {
          id: Date.now().toString(),
          ...newContact,
        },
        ...state.contacts,
      ],
    })),

  deleteContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((contact) => contact.id !== id),
    })),
}))
