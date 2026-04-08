import React, { useState, useRef, useEffect } from 'react';
import { Send, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const GlobalChat = () => {
  const { messages, addMessage, user } = useAppContext();
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    addMessage(inputText);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-[500px] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 bg-orange-vibrant text-white flex items-center gap-2">
        <Users size={20} />
        <h3 className="font-bold">Chat Global</h3>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.user === user?.username ? 'items-end' : 'items-start'}`}
          >
            <span className="text-xs text-gray-500 mb-1 px-2">{msg.user}</span>
            <div
              className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                msg.user === user?.username
                ? 'bg-orange-vibrant text-white rounded-tr-none'
                : 'bg-white text-gray-800 shadow-sm rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-2">
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          className="flex-1 px-4 py-2 rounded-full bg-gray-100 focus:bg-white border-2 border-transparent focus:border-orange-vibrant outline-none transition-all"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button
          type="submit"
          className="w-10 h-10 rounded-full bg-orange-vibrant text-white flex items-center justify-center hover:bg-orange-deep transition-colors"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default GlobalChat;
