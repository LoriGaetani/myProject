import { useState, type FormEvent } from 'react';

interface MessageFormProps {
    onSendMessage: (content: string) => Promise<void>;
}

export function MessageForm({ onSendMessage }: MessageFormProps) {
    const [newContent, setNewContent] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!newContent.trim()) return;

        await onSendMessage(newContent);
        setNewContent('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input
                type="text"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Scrivi un nuovo messaggio..."
                style={{ padding: '8px', width: '70%', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <button type="submit" style={{ padding: '8px 16px', marginLeft: '10px', cursor: 'pointer' }}>
                Invia
            </button>
        </form>
    );
}