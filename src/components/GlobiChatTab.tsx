import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, HelpCircle, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types';

export default function GlobiChatTab() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const cached = localStorage.getItem('ww_chat_history');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        console.error(err);
      }
    }
    return [
      {
        id: '1',
        sender: 'globi',
        text: "Pleased to greet you! I'm Globi, your dedicated 24/7 travel butler for WanderWise. 🌍✨ Ask me anything about Kyoto transit shortcuts, boutique safety guides, currency conversions or last-minute checklists!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ];
  });

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorHeader, setErrorHeader] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('ww_chat_history', JSON.stringify(messages));
    // Scroll list to bottom
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);
    setErrorHeader(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userText,
          history: messages.slice(-5).map(m => ({ role: m.sender === 'user' ? 'user' : 'model', text: m.text })),
        }),
      });

      if (!response.ok) {
        throw new Error('Our AI concierge server is busy. Make sure you set your GEMINI_API_KEY inside Settings > Secrets.');
      }

      const data = await response.json();

      const globiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'globi',
        text: data.reply || "I didn't receive a message back. Let's try matching again!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, globiMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorHeader(err.message || 'An network issue occurred.');
    } finally {
      setLoading(false);
    }
  };

  const presets = [
    { text: '✈️ Suggest a Kyoto rainy day plan', key: 'rainy' },
    { text: '🎒 packing tips for solo traveler', key: 'pack' },
    { text: '🍜 Kyoto street food must-try spots', key: 'food' }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-[600px] animate-fade-in font-sans">
      {/* Tab Header Detail */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white text-left rounded-t-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1A1A2E] rounded-full flex items-center justify-center border border-[#14B8A6]/20">
            <Bot className="w-5 h-5 text-[#14B8A6] animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm text-[#1A1A2E]" id="concierge-name">
              Globi AI Butler
            </h3>
            <p className="text-[11px] text-gray-400 font-light">
              Powered securely by Gemini 3.5. Real-time travel concierge.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            if (confirm('Clear entire active chat logs?')) {
              setMessages([
                {
                  id: '1',
                  sender: 'globi',
                  text: 'History cleared. Welcome! What travel secrets shall we explore today?',
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                }
              ]);
            }
          }}
          className="text-[11px] font-bold text-gray-400 hover:text-gray-600 font-sans cursor-pointer"
        >
          Clear History
        </button>
      </div>

      {errorHeader && (
        <div className="p-3 bg-red-50 text-red-700 border-b border-red-100 text-xs font-semibold flex items-center gap-1.5 justify-center">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorHeader}</span>
        </div>
      )}

      {/* Message logs view scroll field */}
      <div 
        ref={listRef}
        className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50/40 relative"
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex gap-3.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
          >
            {/* Avatar representation */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border shadow-sm ${msg.sender === 'user' ? 'bg-[#FF8E72]/10 border-[#FF8E72]/20' : 'bg-[#1A1A2E] border-[#14B8A6]/20'}`}>
              {msg.sender === 'user' ? (
                <User className="w-4 h-4 text-[#FF8E72]" />
              ) : (
                <Bot className="w-4 h-4 text-[#14B8A6]" />
              )}
            </div>

            {/* Bubble details */}
            <div className="space-y-1 text-left">
              <div className={`p-3.5 rounded-2xl text-xs leading-relaxed border ${msg.sender === 'user' ? 'bg-[#1A1A2E] text-white rounded-tr-none border-[#1A1A2E]' : 'bg-white text-[#1A1A2E] rounded-tl-none border-gray-100 shadow-sm'}`}>
                {/* Parse lines neatly for custom markdown line breaks */}
                {msg.text.split('\n').map((line, lIdx) => (
                  <p key={lIdx} className={line.trim() === '' ? 'h-2' : 'mb-1 last:mb-0'}>
                    {line}
                  </p>
                ))}
              </div>
              <span className="text-[9px] text-gray-400 block px-1 font-mono">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-[#1A1A2E] flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-[#14B8A6]" />
            </div>
            <div className="p-3.5 bg-white text-[#1A1A2E] rounded-2xl rounded-tl-none border border-gray-100 flex items-center gap-1.5 text-xs shadow-sm shadow-[#14B8A6]/5 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {messages.length < 3 && (
        /* Presets advice box */
        <div className="p-3 bg-white border-t border-gray-100 flex flex-wrap gap-2 justify-center">
          <span className="text-[10px] text-gray-400 uppercase font-black py-1 tracking-wider mr-1">Suggested:</span>
          {presets.map(item => (
            <button
              key={item.key}
              onClick={() => handleSendMessage(item.text.slice(3))}
              className="text-[10px] font-bold border border-gray-100 bg-gray-50 text-gray-500 hover:border-[#14B8A6] hover:text-[#14B8A6] hover:bg-[#14B8A6]/5 px-3 py-1.5 rounded-lg transition-all cursor-pointer shadow-sm select-none"
            >
              {item.text}
            </button>
          ))}
        </div>
      )}

      {/* Input send bar footer */}
      <form 
        onSubmit={e => {
          e.preventDefault();
          handleSendMessage(inputMessage);
        }}
        className="p-4 border-t border-gray-100 bg-white flex gap-2 rounded-b-xl"
      >
        <input
          type="text"
          placeholder="Ask Globi packing advice or safety tips..."
          value={inputMessage}
          onChange={e => setInputMessage(e.target.value)}
          className="flex-1 py-2.5 px-4 border border-gray-200 rounded-lg text-xs bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-medium"
          required
        />
        <button
          type="submit"
          className="bg-[#1A1A2E] text-white hover:bg-[#1A1A2E]/90 p-2.5 rounded-lg border-none flex items-center justify-center transition-all cursor-pointer active:scale-95 flex-shrink-0"
        >
          <Send className="w-4 h-4 text-[#14B8A6]" />
        </button>
      </form>
    </div>
  );
}
