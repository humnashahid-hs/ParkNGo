import React, { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import Layout from '../components/Layout';

const responses = {
  "booking": "To book a slot, go to the 'Parking Slots' page, select an available spot, and follow the checkout process. It only takes a minute!",
  "slot": "We have 100 slots total at Mall of Sialkot. You can see real-time availability on the 'Parking Slots' grid. Most slots are available on the Ground Floor.",
  "payment": "We support EasyPaisa and JazzCash for secure mobile payments. You'll be redirected to the payment portal after confirming your booking.",
  "admin": "For urgent issues, please contact our support team at admin@parkngo.com or call our helpline at +92-300-1234567.",
  "hello": "Hi there! How can I assist you with your parking today?",
  "price": "Our rates are Rs. 100/hr for Cars and Rs. 50/hr for Bikes. There is also a small Rs. 20 service fee per booking.",
  "default": "I'm sorry, I didn't quite get that. Could you please rephrase your question or use one of the suggested topics below?"
};

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am your ParkNGo virtual assistant. I can help you with bookings, slot availability, or payments at Mall of Sialkot. What's on your mind?", sender: "bot" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getBotResponse = (text) => {
    const input = text.toLowerCase();
    if (input.includes('book')) return responses.booking;
    if (input.includes('slot') || input.includes('available')) return responses.slot;
    if (input.includes('pay') || input.includes('easypaisa') || input.includes('jazzcash')) return responses.payment;
    if (input.includes('admin') || input.includes('contact') || input.includes('help')) return responses.admin;
    if (input.includes('price') || input.includes('charge') || input.includes('rate')) return responses.price;
    if (input.includes('hi') || input.includes('hello')) return responses.hello;
    return responses.default;
  };

  const handleSend = (text) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), text, sender: 'user' }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: getBotResponse(text), sender: 'bot' }]);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend(inputValue);
    }
  };

  return (
    <Layout>
      <div className="chatbot-container glass-panel" style={{ 
        height: 'calc(100vh - 180px)', display: 'flex', flexDirection: 'column', gap: '1.5rem', 
        maxWidth: '1000px', margin: '0 auto', position: 'relative', 
        background: 'url(/assets/parkngo_chatbot_bg_1777045938106_1777053636371.png) center/cover', 
        borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' 
      }}>
        <div className="chat-overlay" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 15, 30, 0.8)', backdropFilter: 'blur(8px)', zIndex: 1 }}></div>
        
        <div className="chat-header" style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 2 }}>
          <div className="online-indicator" style={{ width: '10px', height: '10px', background: 'var(--success)', borderRadius: '50%', boxShadow: '0 0 10px var(--success)' }}></div>
          <div>
            <h4 style={{ margin: 0 }}>ParkNGo AI</h4>
            <p className="text-muted" style={{ fontSize: '0.75rem', margin: 0 }}>Online | Support Specialist</p>
          </div>
        </div>

        <div className="chat-messages" style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.sender}`} style={{
              maxWidth: '75%', padding: '1rem 1.25rem', borderRadius: 'var(--border-radius-md)', fontSize: '0.95rem', lineHeight: 1.5, position: 'relative', animation: 'messageIn 0.3s ease-out',
              ...(msg.sender === 'bot' 
                ? { alignSelf: 'flex-start', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', borderBottomLeftRadius: 0 } 
                : { alignSelf: 'flex-end', background: 'var(--accent-primary)', color: 'white', borderBottomRightRadius: 0, boxShadow: '0 4px 15px var(--accent-glow)' })
            }}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator" style={{ padding: '0 2rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', alignSelf: 'flex-start', position: 'relative', zIndex: 2 }}>
              AI is typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="suggestions" style={{ display: 'flex', gap: '0.5rem', padding: '0 2rem 1rem 2rem', overflowX: 'auto', position: 'relative', zIndex: 2 }}>
          {["How do I book a slot?", "Are there slots available?", "Payment methods?", "Contact Admin"].map((suggestion, i) => (
            <div key={i} className="suggestion-pill" onClick={() => handleSend(suggestion)} style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.5rem 1rem', borderRadius: 'var(--border-radius-pill)', fontSize: '0.8rem', whiteSpace: 'nowrap', cursor: 'pointer', transition: 'all 0.3s' }}>
              {suggestion}
            </div>
          ))}
        </div>

        <div className="chat-input-area" style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '1rem', position: 'relative', zIndex: 2 }}>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Type your message here..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ flex: 1, background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.75rem 1.25rem', borderRadius: 'var(--border-radius-pill)', color: 'white', outline: 'none', transition: 'all 0.3s' }}
          />
          <button onClick={() => handleSend(inputValue)} className="btn btn-primary btn-icon">
            <Send size={20} />
          </button>
        </div>
      </div>
    </Layout>
  );
}
