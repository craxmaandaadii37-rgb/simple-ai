import React, { useState } from 'react';

const SimpleAI = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, `You: ${input}`]);
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      const data = await res.json();
      setMessages(msgs => [...msgs, `AI: ${data.reply}`]);
    } catch (err) {
      setMessages(msgs => [...msgs, 'AI: Sorry, there was an error.']);
    }
    setInput('');
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'Arial' }}>
      <h2>Simple AI Chat</h2>
      <div style={{ border: '1px solid #ccc', padding: 16, minHeight: 200, background: '#f0f0f0' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: '8px 0' }}>{msg}</div>
        ))}
        {loading && <div>AI is typing...</div>}
      </div>
      <div style={{ display: 'flex', marginTop: 16 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ flex: 1, padding: 8 }}
          placeholder="Type your message..."
          disabled={loading}
        />
        <button onClick={sendMessage} disabled={loading || !input.trim()} style={{ marginLeft: 8 }}>
          Send
        </button>
      </div>
    </div>
  );
};

export default SimpleAI;
