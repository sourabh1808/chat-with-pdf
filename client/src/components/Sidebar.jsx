import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, Plus, Trash2, Moon, Sun } from 'lucide-react';
import { toggleTheme } from '../store/themeSlice';
import { setCurrentChatId, deleteChat, setChats } from '../store/chatSlice';
import { getChats, deleteChat as deleteChatAPI } from '../services/api';

const Sidebar = ({ onNewChat }) => {
  const dispatch = useDispatch();
  const { chats, currentChatId } = useSelector(state => state.chat);
  const { currentDocument } = useSelector(state => state.document);
  const { isDark } = useSelector(state => state.theme);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (currentDocument?._id) {
      loadChats();
    }
  }, [currentDocument]);

  const loadChats = async () => {
    try {
      const response = await getChats(currentDocument._id);
      dispatch(setChats(response.data));
    } catch (error) {
      console.error('Failed to load chats:', error);
    }
  };

  const handleSelectChat = (chatId) => {
    dispatch(setCurrentChatId(chatId));
  };

  const handleDeleteChat = async (e, chatId) => {
    e.stopPropagation();
    try {
      await deleteChatAPI(chatId);
      dispatch(deleteChat(chatId));
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg lg:hidden bg-blue-500 text-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-gray-50 dark:bg-[#1e1f20] border-r border-gray-200 dark:border-gray-700 flex flex-col p-4 transform transition-transform duration-300 lg:translate-x-0 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-2">
          <div className="text-2xl font-bold text-blue-500">PDF-Mind</div>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* New Chat Button */}
        <button
          onClick={() => {
            onNewChat();
            setIsOpen(false);
          }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 mb-6"
        >
          <Plus size={20} />
          New Chat
        </button>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto">
          {chats.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase px-2">
                Chat History
              </p>
              {chats.map(chat => (
                <button
                  key={chat._id}
                  onClick={() => handleSelectChat(chat._id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm truncate group transition-colors ${
                    currentChatId === chat._id
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                      : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate">{chat.title || 'New Chat'}</span>
                    <button
                      onClick={e => handleDeleteChat(e, chat._id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-opacity"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm py-8">
              No chats yet. Start by uploading a PDF.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 text-xs text-gray-500 dark:text-gray-400">
          <p>© 2024 PDF-Mind</p>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
