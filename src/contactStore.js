import { create } from 'zustand'

export const useContactStore = create((set) => ({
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
