import { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import { useLocalStorage } from '@/hooks/useLocalStorage';

type Message = {
  id: string;
  from: string;
  text: string;
  time: string;
  mine: boolean;
};

type Conversation = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/100?img=47',
    lastMessage: 'Looking forward to the event!',
    messages: [
      { id: 'm1', from: 'Sarah Chen', text: 'Hey! Are you going to the wine tasting event?', time: '2:30 PM', mine: false },
      { id: 'm2', from: 'Me', text: 'Yes! So excited for it.', time: '2:35 PM', mine: true },
      { id: 'm3', from: 'Sarah Chen', text: 'Looking forward to the event!', time: '2:36 PM', mine: false },
    ],
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    avatar: 'https://i.pravatar.cc/100?img=12',
    lastMessage: 'See you Saturday!',
    messages: [
      { id: 'm4', from: 'Marcus Rivera', text: 'Great meeting you at the hiking trip!', time: 'Yesterday', mine: false },
      { id: 'm5', from: 'Me', text: 'Same! Want to grab coffee sometime?', time: 'Yesterday', mine: true },
      { id: 'm6', from: 'Marcus Rivera', text: 'See you Saturday!', time: 'Yesterday', mine: false },
    ],
  },
  {
    id: '3',
    name: 'Priya Patel',
    avatar: 'https://i.pravatar.cc/100?img=29',
    lastMessage: 'The cooking class was amazing!',
    messages: [
      { id: 'm7', from: 'Priya Patel', text: 'The cooking class was amazing!', time: 'Mon', mine: false },
    ],
  },
];

export default function MessagesPage() {
  const [conversations, setConversations] = useLocalStorage<Conversation[]>('peared_messages', initialConversations);
  const [activeId, setActiveId] = useState<string>(initialConversations[0].id);
  const [input, setInput] = useState('');

  const active = conversations.find((c) => c.id === activeId);

  const handleSend = () => {
    if (!input.trim() || !active) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      from: 'Me',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mine: true,
    };
    const updated = conversations.map((c) =>
      c.id === activeId
        ? { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.text }
        : c
    );
    setConversations(updated);
    setInput('');
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: '1.5rem' }}>Messages</h1>
      <div style={{ display: 'flex', gap: '1.5rem', height: '540px' }}>
        {/* Sidebar */}
        <div style={{ width: '260px', flexShrink: 0, background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveId(conv.id)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', border: 'none', background: activeId === conv.id ? 'var(--color-surface-alt)' : 'transparent', cursor: 'pointer', textAlign: 'left', borderBottom: '1px solid var(--color-border-light)', transition: 'background 0.15s' }}
            >
              <Avatar src={conv.avatar} alt={conv.name} size="md" />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{conv.name}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{conv.lastMessage}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Chat area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
          {active ? (
            <>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--color-border-light)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Avatar src={active.avatar} alt={active.name} size="sm" />
                <span style={{ fontWeight: 600 }}>{active.name}</span>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {active.messages.map((msg) => (
                  <div key={msg.id} style={{ display: 'flex', justifyContent: msg.mine ? 'flex-end' : 'flex-start' }}>
                    <div style={{ maxWidth: '70%', padding: '0.625rem 1rem', borderRadius: 'var(--radius-lg)', background: msg.mine ? 'var(--color-primary)' : 'var(--color-surface-alt)', color: msg.mine ? 'white' : 'var(--color-text)', fontSize: 'var(--text-sm)' }}>
                      <div>{msg.text}</div>
                      <div style={{ fontSize: '0.65rem', opacity: 0.7, marginTop: '0.25rem', textAlign: 'right' }}>{msg.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid var(--color-border-light)', display: 'flex', gap: '0.75rem' }}>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  style={{ flex: 1, padding: '0.5rem 0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }}
                />
                <Button size="sm" onClick={handleSend}><Send size={14} /></Button>
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              <MessageCircle size={40} />
              <p style={{ marginTop: '1rem' }}>Select a conversation</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
