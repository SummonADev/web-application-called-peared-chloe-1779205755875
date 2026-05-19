import { useState } from 'react';

const CONVOS = [
  { id: '1', name: 'Maya', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', last: 'That hike sounds amazing!', unread: 2 },
  { id: '2', name: 'Daniel', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200', last: 'Coffee Saturday?', unread: 0 },
  { id: '3', name: 'Priya', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200', last: 'Loved meeting you :)', unread: 1 },
];

export default function MessagesPage() {
  const [active, setActive] = useState(CONVOS[0].id);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<{ id: number; from: 'me' | 'them'; text: string }[]>([
    { id: 1, from: 'them', text: 'Hey! It was so nice meeting you at the Wine & Canvas night.' },
    { id: 2, from: 'me', text: 'Same! Your painting was incredible.' },
  ]);

  const activeConvo = CONVOS.find(c => c.id === active)!;

  const send = () => {
    if (!draft.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), from: 'me', text: draft.trim() }]);
    setDraft('');
  };

  return (
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'var(--space-8) var(--space-6)' }}>
      <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-6)' }}>Messages</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 'var(--space-5)', minHeight: 500 }}>
        <aside style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-light)', overflow: 'hidden' }}>
          {CONVOS.map(c => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-4)',
                background: active === c.id ? 'var(--color-surface-alt)' : 'transparent',
                textAlign: 'left',
                borderBottom: '1px solid var(--color-border-light)',
              }}
            >
              <img src={c.avatar} alt={c.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{c.name}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {c.last}
                </div>
              </div>
              {c.unread > 0 && (
                <span style={{ background: 'var(--color-primary)', color: 'white', fontSize: 'var(--text-xs)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                  {c.unread}
                </span>
              )}
            </button>
          ))}
        </aside>

        <section style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-light)', display: 'flex', flexDirection: 'column' }}>
          <header style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-light)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <img src={activeConvo.avatar} alt={activeConvo.name} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
            <strong>{activeConvo.name}</strong>
          </header>
          <div style={{ flex: 1, padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', overflowY: 'auto' }}>
            {messages.map(m => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                  background: m.from === 'me' ? 'var(--color-primary)' : 'var(--color-surface-alt)',
                  color: m.from === 'me' ? 'white' : 'var(--color-text)',
                  padding: 'var(--space-2) var(--space-4)',
                  borderRadius: 'var(--radius-lg)',
                  maxWidth: '70%',
                  fontSize: 'var(--text-sm)',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div style={{ padding: 'var(--space-3)', borderTop: '1px solid var(--color-border-light)', display: 'flex', gap: 'var(--space-2)' }}>
            <input
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message..."
              style={{
                flex: 1,
                padding: 'var(--space-2) var(--space-4)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-full)',
                outline: 'none',
              }}
            />
            <button
              onClick={send}
              style={{
                background: 'var(--color-primary)',
                color: 'white',
                padding: 'var(--space-2) var(--space-5)',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
              }}
            >
              Send
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
