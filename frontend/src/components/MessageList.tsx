import type {Message} from '../types';

interface MessageListProps {
    messages: Message[];
}

export function MessageList({ messages }: MessageListProps) {
    if (messages.length === 0) {
        return <p style={{ color: '#666' }}>Nessun messaggio trovato. Inizia a scrivere!</p>;
    }

    return (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
            {messages.map((msg) => (
                <li key={msg.id} style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '10px', borderRadius: '6px', backgroundColor: '#f9f9f9' }}>
                    <strong style={{ color: '#0056b3' }}>#{msg.id}</strong> - {msg.content}
                </li>
            ))}
        </ul>
    );
}