import React, { useState, useRef, useEffect } from 'react';
import { Card } from './ui/Card';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { Send, Sparkles, User, RefreshCw, ArrowUp } from 'lucide-react';

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hello. I am your Onshore assistant. I can help you draft contracts, summarize maintenance reports, or manage crew schedules.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(input);
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="mb-6 pt-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight drop-shadow-sm">AI Assistant</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Ask questions about your fleet or operations.</p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 overflow-hidden border-white/60 dark:border-white/5" noPadding>
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              {/* Avatar / Icon */}
              <div className={`
                flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border shadow-sm backdrop-blur-md
                ${msg.role === 'user' 
                  ? 'bg-white/80 border-white/50 text-gray-800 dark:bg-zinc-800 dark:border-white/5 dark:text-white' 
                  : 'bg-black/90 border-transparent text-white dark:bg-white/90 dark:text-black'}
              `}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>

              {/* Message Content */}
              <div className={`flex-1 max-w-[85%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.role === 'user' ? (
                  <div className="inline-block bg-white/80 dark:bg-zinc-800/80 border border-white/50 dark:border-white/5 rounded-2xl rounded-tr-sm px-5 py-3 text-sm text-gray-900 dark:text-gray-100 leading-relaxed shadow-sm backdrop-blur-sm">
                    {msg.text}
                  </div>
                ) : (
                  <div className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed prose dark:prose-invert max-w-none p-2">
                    {msg.text}
                  </div>
                )}
                <div className={`text-[10px] text-gray-500 dark:text-gray-500 mt-1.5 ${msg.role === 'user' ? 'pr-1' : 'pl-1'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-black/90 text-white dark:bg-white/90 dark:text-black shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex items-center space-x-1 h-9 px-2">
                <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white/40 dark:bg-black/40 backdrop-blur-md border-t border-white/40 dark:border-white/5">
          <div className="relative flex items-center">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="w-full pl-5 pr-12 py-3.5 bg-white/60 dark:bg-zinc-900/60 border border-white/50 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 focus:border-white/60 dark:focus:border-white/20 transition-all text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-500 shadow-sm backdrop-blur-sm"
              autoFocus
            />
            <div className="absolute right-2.5 flex items-center space-x-1">
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center mt-3 px-2">
            <span className="text-xs text-gray-500 dark:text-gray-500">
              AI-generated content may be inaccurate.
            </span>
            <button 
              onClick={() => setMessages([])} 
              className="text-xs text-gray-500 hover:text-black dark:text-gray-500 dark:hover:text-gray-300 flex items-center transition-colors"
            >
              <RefreshCw className="w-3 h-3 mr-1.5" />
              Reset
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};