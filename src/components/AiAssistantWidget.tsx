"use client";

import { useState } from "react";
import { Sparkles, MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai'|'user', content: string}[]>([
    { role: 'ai', content: 'Namaste! 🙏 I am your Varnam AI Assistant. Are you looking for something specific, perhaps for an upcoming festival?' }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput("");
    setIsTyping(true);
    
    // Simulate AI response for demo
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: 'That sounds wonderful! Based on that, I highly recommend checking out our authentic Terracotta collection from West Bengal, or perhaps the handcrafted brass diyas from Moradabad if you need something festive.' 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-turmeric text-maroon shadow-xl shadow-turmeric/30 hover:scale-110 transition-transform z-50 flex items-center justify-center ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <Sparkles className="w-6 h-6 absolute animate-ping opacity-20" />
        <MessageCircle className="w-7 h-7" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl overflow-hidden z-50 border border-maroon/10 flex flex-col h-[500px] max-h-[80vh]"
          >
            {/* Header */}
            <div className="bg-maroon text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-turmeric/20 p-1.5 rounded-lg">
                  <Sparkles className="w-5 h-5 text-turmeric" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Varnam AI Assistant</h3>
                  <p className="text-[10px] text-white/60">Cultural & Shopping Guide</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-sandal/5">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-maroon text-white rounded-tr-sm' 
                      : 'bg-white border border-maroon/10 text-foreground/80 rounded-tl-sm shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-maroon/10 p-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1 text-maroon/50">
                    <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-maroon/5">
              <div className="flex items-center gap-2 bg-sandal/10 p-1 rounded-full border border-maroon/10">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about crafts, gifts..."
                  className="flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none placeholder:text-foreground/40"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-turmeric text-maroon p-2 rounded-full disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
