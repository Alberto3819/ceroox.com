import React, { useState } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Auth from './components/Auth';
import Feed from './components/Feed';
import UploadMedia from './components/UploadMedia';
import GlobalChat from './components/GlobalChat';
import PrivateChat from './components/PrivateChat';
import Logo from './components/Logo';
import { Home, MessageSquare, PlusSquare, LogOut, Search, User } from 'lucide-react';

const AppContent = () => {
  const { user, login, logout } = useAppContext();
  const [activeTab, setActiveTab] = useState('feed');

  if (!user) {
    return <Auth onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <nav className="hidden md:flex md:w-64 bg-white border-r border-gray-100 flex-col h-screen sticky top-0 p-6">
        <Logo className="!justify-start mb-10" />
        <div className="space-y-4 flex-1">
          <button
            onClick={() => setActiveTab('feed')}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors ${activeTab === 'feed' ? 'bg-orange-50 text-orange-vibrant font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Home size={24} /> Feed
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors ${activeTab === 'chat' ? 'bg-orange-50 text-orange-vibrant font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <MessageSquare size={24} /> Chat Global
          </button>
          <button
            onClick={() => setActiveTab('private')}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors ${activeTab === 'private' ? 'bg-orange-50 text-orange-vibrant font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Search size={24} /> Privado
          </button>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-4 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-auto"
        >
          <LogOut size={24} /> Salir
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full p-4 md:p-8 mb-20 md:mb-0">
        <header className="md:hidden flex items-center justify-between mb-6">
          <Logo className="!scale-75 origin-left" />
          <button onClick={logout} className="text-gray-400"><LogOut size={20} /></button>
        </header>

        {activeTab === 'feed' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <UploadMedia />
            <Feed />
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <GlobalChat />
          </div>
        )}

        {activeTab === 'private' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PrivateChat />
          </div>
        )}
      </main>

      {/* Bottom Nav - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around p-3 z-50">
        <button
          onClick={() => setActiveTab('feed')}
          className={`p-2 rounded-lg ${activeTab === 'feed' ? 'text-orange-vibrant' : 'text-gray-400'}`}
        >
          <Home size={28} />
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`p-2 rounded-lg ${activeTab === 'chat' ? 'text-orange-vibrant' : 'text-gray-400'}`}
        >
          <MessageSquare size={28} />
        </button>
        <button
          onClick={() => setActiveTab('private')}
          className={`p-2 rounded-lg ${activeTab === 'private' ? 'text-orange-vibrant' : 'text-gray-400'}`}
        >
          <Search size={28} />
        </button>
        <div className="w-8 h-8 rounded-full bg-orange-vibrant flex items-center justify-center text-white text-xs font-bold">
          {user?.username[0]}
        </div>
      </nav>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
