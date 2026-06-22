import { create } from 'zustand'

export interface Contact {
  id: string
  name: string
  email: string
  phone?: string
}

export type NewContact = Omit<Contact, 'id'>

interface ContactState {
  contacts: Contact[]
  addContact: (newContact: NewContact) => void
  deleteContact: (id: string) => void
}

export const useContactStore = create<ContactState>((set) => ({
  contacts: [],
  
  addContact: (newContact) =>
    set((state) => ({
      contacts: [
        {
          id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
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
