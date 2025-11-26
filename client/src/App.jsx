import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from './components/Sidebar';
import LandingArea from './components/LandingArea';
import ChatArea from './components/ChatArea';
import { setTheme } from './store/themeSlice';
import { createChat } from './store/chatSlice';

const App = () => {
  const dispatch = useDispatch();
  const { isDark } = useSelector(state => state.theme);
  const { currentDocument } = useSelector(state => state.document);
  const { currentChatId } = useSelector(state => state.chat);

  useEffect(() => {
    // Apply theme
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    // Check system preference on first load
    if (!localStorage.getItem('theme')) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      dispatch(setTheme(prefersDark));
    }
  }, [dispatch]);

  const handleNewChat = async () => {
    if (!currentDocument?._id) return;

    try {
      const response = await createChat(currentDocument._id);
      dispatch(createChat(response.data));
    } catch (error) {
      console.error('Failed to create chat:', error);
    }
  };

  const handleUploadComplete = async (document) => {
    // Auto-create first chat for new document
    if (document?._id) {
      handleNewChat();
    }
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <Sidebar onNewChat={handleNewChat} />
      {!currentDocument ? (
        <LandingArea onUploadComplete={handleUploadComplete} />
      ) : currentChatId ? (
        <ChatArea />
      ) : (
        <LandingArea onUploadComplete={handleUploadComplete} />
      )}
    </div>
  );
};

export default App;
