import React, { useState, useRef, useEffect } from 'react';
import { Card } from './ui/Card';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { Send, Sparkles, User, Bot } from 'lucide-react';

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: 'Hello! I can help you with fleet status, charter agreements, or maintenance reports. What do you need?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    "Status of M/Y Eclipse", 
    "Draft charter email", 
    "Maintenance check list", 
    "Fuel cost estimate"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(textToSend);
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

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto pb-4">
      <div className="mb-4 pt-2">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-brand" />
          AI Assistant
        </h1>
        <p className="text-sm text-slate-400 mt-1">Operational support and automation</p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 overflow-hidden bg-slate-900/50 border-slate-800" noPadding>
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`
                flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                ${msg.role === 'user' 
                  ? 'bg-slate-700 text-white' 
                  : 'bg-brand text-white'}
              `}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div className={`flex-1 max-w-[80%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`
                  inline-block rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm
                  ${msg.role === 'user' 
                    ? 'bg-brand text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'}
                `}>
                  {msg.text}
                </div>
                <div className="mt-1 text-xs text-slate-500 px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="flex items-center space-x-2 h-10 bg-white/5 rounded-2xl px-4 w-fit">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          
          {/* Quick Actions */}
          {messages.length < 4 && (
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(action)}
                  className="whitespace-nowrap px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full text-sm transition-colors border border-slate-700 hover:border-brand/50"
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          <div className="relative flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about fleets, tasks, or reports..."
              className="flex-1 pl-4 pr-12 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent transition-all text-white placeholder-slate-500"
              autoFocus
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="p-3 bg-brand text-white rounded-xl hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};