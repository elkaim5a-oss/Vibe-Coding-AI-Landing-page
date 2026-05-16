import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, User, Bot, Loader2 } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AiSalesRep({ lang }: { lang: 'en' | 'ar' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = {
    en: {
      title: 'Contracting Co. Sales Rep',
      placeholder: 'Ask me about our services...',
      greeting: "Hello! I'm your Contracting Co. assistant. How can I help you today? Whether you're looking for contracting or engineering services, I'm here to guide you."
    },
    ar: {
      title: 'ممثل مبيعات شركة المقاولات',
      placeholder: 'اسألني عن خدماتنا...',
      greeting: "مرحباً! أنا مساعدك من شركة المقاولات. كيف يمكنني مساعدتك اليوم؟ سواء كنت تبحث عن خدمات مقاولات أو استشارات هندسية، أنا هنا لإرشادك."
    }
  }[lang];

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: 'assistant', content: t.greeting }]);
    }
  }, [lang, t.greeting, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: inputValue.trim() };
    const newMessages = [...messages, userMsg];
    
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, lang })
      });

      const data = await response.json();
      
      if (data.reply) {
        setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
      } else {
        throw new Error("No response");
      }
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: lang === 'ar' ? "عذرًا، حدث خطأ. يرجى المحاولة مرة أخرى." : "Sorry, an error occurred. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} w-14 h-14 bg-[#1A202C] text-[#FDFBF7] rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] bg-[#FDFBF7] border border-[#1A202C]/10 shadow-2xl flex flex-col z-50 overflow-hidden font-sans`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-[#1A202C] text-[#FDFBF7]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm uppercase tracking-widest">{t.title}</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-70 transition-opacity">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-[#1A202C] text-white' : 'bg-[#1A202C]/10 text-[#1A202C]'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-3 text-sm leading-relaxed max-w-[80%] ${msg.role === 'user' ? 'bg-[#1A202C] text-white' : 'bg-white border border-[#1A202C]/10 text-[#1A202C] overflow-hidden'}`}>
                  {msg.role === 'user' ? (
                    msg.content
                  ) : (
                    <div className="prose prose-sm prose-slate max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 flex-row">
                <div className="w-8 h-8 rounded-full bg-[#1A202C]/10 text-[#1A202C] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 bg-white border border-[#1A202C]/10 text-[#1A202C] flex items-center">
                  <Loader2 className="w-4 h-4 animate-spin opacity-50" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form border="t" className="p-4 bg-white border-t border-[#1A202C]/10 flex gap-2 items-center" onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-[#1A202C]/40 px-2"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="w-10 h-10 flex items-center justify-center bg-[#1A202C] text-[#FDFBF7] disabled:opacity-50 hover:bg-[#2D3748] transition-colors shrink-0"
            >
              <Send className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
