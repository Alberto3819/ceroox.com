import React, { useState } from 'react';
import { MessageSquare, Lock, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const PrivateChat = () => {
  const { privateMessages, addMessage, user } = useAppContext();
  const [activeRecipient, setActiveRecipient] = useState(null);
  const [inputText, setInputText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeRecipient) return;
    addMessage(inputText, true, activeRecipient);
    setInputText('');
  };

  const recipients = ['Admin', 'Techie', 'Mod'];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 bg-gray-800 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lock size={18} />
          <h3 className="font-bold">Chat Privado</h3>
        </div>
        {activeRecipient && (
          <button onClick={() => setActiveRecipient(null)} className="hover:text-red-400">
            <X size={18} />
          </button>
        )}
      </div>

      {!activeRecipient ? (
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-4">Selecciona un contacto para chatear en privado:</p>
          <div className="space-y-2">
            {recipients.map((name) => (
              <button
                key={name}
                onClick={() => setActiveRecipient(name)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors border border-transparent hover:border-orange-100"
              >
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                  {name[0]}
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-900">{name}</p>
                  <p className="text-xs text-green-500 font-medium">En línea</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-[400px]">
          <div className="p-3 bg-gray-50 border-b border-gray-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold">
              {activeRecipient[0]}
            </div>
            <p className="font-bold text-gray-700">{activeRecipient}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {privateMessages
              .filter(m => m.recipient === activeRecipient || m.user === activeRecipient)
              .map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.user === user?.username ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                      msg.user === user?.username
                      ? 'bg-gray-800 text-white rounded-tr-none'
                      : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
          </div>

          <form onSubmit={handleSend} className="p-4 bg-gray-50 border-t border-gray-100 flex gap-2">
            <input
              type="text"
              placeholder="Mensaje privado..."
              className="flex-1 px-4 py-2 rounded-full bg-white border-2 border-transparent focus:border-gray-800 outline-none transition-all"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <MessageSquare size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PrivateChat;
