import { useState, useEffect } from 'react';
import type {User, Message} from './types';
import { fetchAuthStatus, fetchMessagesAPI, createMessageAPI } from './services/api';
import { Header } from './components/Header';
import { LoginScreen } from './components/LoginScreen';
import { MessageForm } from './components/MessageForm';
import { MessageList } from './components/MessageList';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        const userData = await fetchAuthStatus();
        setUser(userData);

        // Scarica i messaggi solo se il Gateway ci conferma che siamo loggati
        if (userData.authenticated) {
          const msgs = await fetchMessagesAPI();
          setMessages(msgs);
        }
      } catch (error) {
        console.error("Errore di inizializzazione", error);
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  const handleSendMessage = async (content: string) => {
    try {
      const newlyCreatedMessage = await createMessageAPI(content);
      setMessages(prev => [...prev, newlyCreatedMessage]); // Aggiornamento UI immediato
    } catch (error) {
      console.error("Errore nell'invio del messaggio", error);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Caricamento in corso...</div>;

  if (!user?.authenticated) {
    return <LoginScreen />;
  }

  return (
      <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
        <Header user={user} />
        <MessageForm onSendMessage={handleSendMessage} />
        <MessageList messages={messages} />
      </div>
  );
}

export default App;