import React, { useState } from 'react';
import { Send, X } from 'lucide-react';
import { Language } from '../types';

interface ChatbotProps {
  lang: Language;
  t: (key: string) => string;
}

export const Chatbot: React.FC<ChatbotProps> = ({ lang, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: 'Hi! Ask me about our courses, trainers, membership or hours.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      let reply = '';
      const q = userMsg.toLowerCase();

      if (q.includes('timing') || q.includes('hour') || q.includes('time') || q.includes('khulta') || q.includes('وقت')) {
        reply =
          lang === 'ur'
            ? 'ہمارا جم پیر تا ہفتہ صبح 5:30 سے رات 11:30 تک کھلا رہتا ہے۔ وی آئی پی ممبرز کے لیے 24 گھنٹے اوپن ہے۔'
            : lang === 'roman'
            ? 'Studio Mon–Sat subah 5:30 AM se raat 11:30 PM tak open hota hai. VIP members k liye 24/7 keycard access hai!'
            : 'We are open Mon–Sat from 5:30 AM to 11:30 PM, and Sundays 7 AM – 9 PM. VIP members enjoy 24/7 access!';
      } else if (q.includes('fee') || q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('فیس')) {
        reply =
          lang === 'ur'
            ? 'ہمارے ۳ پیکجز ہیں: ایسینشل ($29)، پرو اسٹوڈیو ($59 کلاسز اور سونا کے ساتھ)، اور وی آئی پی ($99)۔'
            : lang === 'roman'
            ? 'Hamare 3 plans hain: Essential ($29/mo), Pro Studio ($59/mo classes & sauna k sath), aur VIP ($99/mo with personal trainer)!'
            : 'We offer Essential ($29/mo), Pro Studio ($59/mo with unlimited classes & sauna), and VIP Elite ($99/mo with 1-on-1 coaching)!';
      } else if (q.includes('unisex') || q.includes('women') || q.includes('both') || q.includes('larkiyan') || q.includes('خواتین')) {
        reply =
          lang === 'ur'
            ? 'جی ہاں! یہ مکمل یونیسیکس کو-ایڈ جم ہے جہاں خواتین اور مرد دونوں کے لیے محفوظ ماحول، پرائیویٹ لاکرز اور ماہر ٹرینرز میسر ہیں۔'
            : lang === 'roman'
            ? 'Bilkul! Ye studio co-ed aur unisex hai. Yahan male aur female dono k liye certified trainers, private lockers aur safe environment hai.'
            : 'Yes! The Muscles Studio is 100% inclusive co-ed. We provide certified male & female coaches, private locker suites, and an empowering atmosphere.';
      } else if (q.includes('course') || q.includes('class') || q.includes('trainer')) {
        reply =
          lang === 'ur'
            ? 'ہمارے پاس پاور لفٹنگ، ایچ آئی آئی ٹی، یوگا اور باکسنگ کلاسز کے ساتھ سند یافتہ مرد و خواتین کوچز موجود ہیں۔'
            : lang === 'roman'
            ? 'Hamare pas Powerlifting, HIIT, Yoga aur Boxing classes hain with certified male & female master coaches.'
            : 'We offer Signature Powerlifting, HIIT Burn, Dynamic Yoga, and Boxing with certified male & female master coaches.';
      } else {
        reply =
          lang === 'ur'
            ? 'میں آپ کا اے آئی اسسٹنٹ ہوں۔ آپ فیس، کلاسز، اوقات یا ورک آؤٹ بورڈ سے متعلق کچھ بھی پوچھ سکتے ہیں۔'
            : lang === 'roman'
            ? 'Aap mujhse gym timings, packages, unisex amenities ya workout planner k bary me pooch sakty hain!'
            : "I'm your Studio AI coach! Feel free to ask about our 24/7 hours, co-ed facilities, pricing tiers, or workout planner.";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 400);
  };

  return (
    <>
      {/* Floating Trigger Button with Thin Border */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          right: '24px',
          bottom: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: isOpen ? '#f59e0b' : '#0c0d0f',
          border: '1px solid rgba(245, 158, 11, 0.45)',
          color: '#000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 1000,
          boxShadow: '0 8px 25px rgba(0,0,0,0.5)',
          padding: 0,
          outline: 'none',
        }}
        title="Studio Assistant"
      >
        {isOpen ? (
          <X size={26} strokeWidth={2.2} color="#000000" />
        ) : (
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden' }}>
            <img
              src="/robot-avatar.png"
              alt="Studio Assistant"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )}
      </button>

      {/* Chat Window with Ultra-Thin Borders */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '92px',
            width: '340px',
            height: '460px',
            maxWidth: 'calc(100vw - 32px)',
            maxHeight: 'calc(100vh - 120px)',
            backgroundColor: '#0c0d0f',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
            zIndex: 1001,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header matching screenshot with Thin Border */}
          <div
            style={{
              padding: '0.85rem 1rem',
              backgroundColor: '#07080a',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
            }}
          >
            {/* Robot Avatar with Thin Accent Border */}
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '1px solid rgba(245, 158, 11, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <img
                src="/robot-avatar.png"
                alt="Studio Assistant"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.2 }}>
                Studio Assistant
              </h4>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Demo mode</span>
            </div>
          </div>

          {/* Messages Body */}
          <div
            style={{
              flexGrow: 1,
              padding: '1rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.8rem',
              backgroundColor: '#0c0d0f',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '0.7rem 0.95rem',
                  borderRadius: '4px',
                  fontSize: '0.88rem',
                  lineHeight: 1.45,
                  backgroundColor: m.sender === 'user' ? '#f59e0b' : '#14161a',
                  color: m.sender === 'user' ? '#000000' : '#f1f5f9',
                  fontWeight: m.sender === 'user' ? 700 : 400,
                  border: m.sender === 'bot' ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Input Footer with Thin Borders */}
          <div
            style={{
              padding: '0.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.06)',
              backgroundColor: '#07080a',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              style={{
                flexGrow: 1,
                padding: '0.65rem 0.85rem',
                backgroundColor: '#0c0d0f',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '3px',
                color: '#ffffff',
                outline: 'none',
                fontSize: '0.88rem',
              }}
            />
            {/* Square Yellow Send Button */}
            <button
              onClick={handleSend}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '3px',
                backgroundColor: '#f59e0b',
                color: '#000000',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
              title="Send"
            >
              <Send size={16} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
