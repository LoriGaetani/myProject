import type {User, Message} from '../types';

export const fetchAuthStatus = async (): Promise<User> => {
    const response = await fetch('/me', {
        credentials: 'include',
    });

    if (!response.ok) {
        throw new Error('Errore nel recupero dello stato utente');
    }

    return response.json();
};


export const fetchMessagesAPI = async (): Promise<Message[]> => {
    const response = await fetch('/api/v1/messages');
    if (!response.ok) throw new Error("Errore API messaggi");
    return response.json();
};

export const createMessageAPI = async (content: string): Promise<Message> => {
    const response = await fetch('/api/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
    });
    if (!response.ok) throw new Error("Errore nel salvataggio");
    return response.json();
};