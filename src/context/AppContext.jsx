import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: 'Admin',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=500&h=500&fit=crop',
      caption: '¡Bienvenidos a Ceroox! Compartan sus momentos.',
      likes: 12,
      timestamp: new Date().toISOString()
    },
    {
      id: 2,
      user: 'Techie',
      type: 'video',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      caption: 'Probando la subida de videos en la plataforma.',
      likes: 5,
      timestamp: new Date().toISOString()
    }
  ]);
  const [messages, setMessages] = useState([
    { id: 1, user: 'System', text: '¡Bienvenido al chat global!', isPrivate: false, timestamp: new Date().toISOString() }
  ]);
  const [privateMessages, setPrivateMessages] = useState([]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const addPost = (newPost) => {
    setPosts([
      {
        ...newPost,
        id: posts.length + 1,
        user: user.username,
        likes: 0,
        timestamp: new Date().toISOString()
      },
      ...posts
    ]);
  };

  const addMessage = (text, isPrivate = false, recipient = null) => {
    const newMessage = {
      id: Date.now(),
      user: user.username,
      text,
      isPrivate,
      recipient,
      timestamp: new Date().toISOString()
    };
    if (isPrivate) {
      setPrivateMessages([...privateMessages, newMessage]);
    } else {
      setMessages([...messages, newMessage]);
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      posts,
      messages,
      privateMessages,
      login,
      logout,
      addPost,
      addMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
