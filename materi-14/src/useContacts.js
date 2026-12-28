import { useEffect, useReducer, useState } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'loading': return { ...state, status: 'loading' };
    case 'success': return { status: 'success', contacts: action.contacts };
    case 'error': return { ...state, status: 'error' };
    case 'add': return { ...state, contacts: [...state.contacts, action.contact] };
    case 'edit': return { ...state, contacts: state.contacts.map(item => item.id === action.contact.id ? action.contact : item) };
    case 'remove': return { ...state, contacts: state.contacts.filter(item => item.id !== action.id) };
    default: return state;
  }
}

export default function useContacts() {
  const [state, dispatch] = useReducer(reducer, { status: 'loading', contacts: [] });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    dispatch({ type: 'loading' });
    async function load() {
      try {
        const response = await fetch('/contacts.json', { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Respons gagal');
        const contacts = await response.json();
        if (!Array.isArray(contacts)) throw new Error('Format kontak salah');
        if (!controller.signal.aborted) dispatch({ type: 'success', contacts });
      } catch {
        if (!controller.signal.aborted) dispatch({ type: 'error' });
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);
  return { ...state, dispatch, retry: () => setAttempt(count => count + 1) };
}
