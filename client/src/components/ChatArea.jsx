import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Send, Loader } from 'lucide-react';
import { sendMessage } from '../services/api';
import { addMessage, setLoading } from '../store/chatSlice';
import { showErrorToast } from '../utils/toast';

const ChatArea = () => {
  const dispatch = useDispatch();
  const { messages, loading, currentChatId } = useSelector(state => state.chat);
  const { currentDocument } = useSelector(state => state.document);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim() || !currentChatId) return;

    const userMessage = {
      _id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    dispatch(addMessage(userMessage));
    setInput('');
    dispatch(setLoading(true));

    try {
      const response = await sendMessage(currentChatId, input);
      const assistantMessage = {
        _id: Date.now() + 1,
        role: 'assistant',
        content: response.data.message,
        timestamp: new Date(),
      };
      dispatch(addMessage(assistantMessage));
    } catch (error) {
      showErrorToast(error.response?.data?.message || 'Failed to send message');
      console.error('Send message error:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="flex-1 lg:ml-64 flex flex-col h-screen bg-white dark:bg-[#131314]">
      {/* Header */}
      {currentDocument && (
        <div className="border-b border-gray-200 dark:border-gray-700 p-4">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
            {currentDocument.filename}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {currentDocument.status === 'processing' ? 'Processing...' : 'Ready to chat'}
          </p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-gray-500 dark:text-gray-400">
                {currentDocument
                  ? 'Start by asking a question about your PDF'
                  : 'Upload a PDF to start chatting'}
              </p>
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={message._id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-2xl px-4 py-2 rounded-lg ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none'
              }`}
            >
              <p className="text-sm">{message.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-2 rounded-lg rounded-bl-none">
              <div className="flex items-center gap-2">
                <Loader size={16} className="animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {currentDocument && currentDocument.status === 'ready' && (
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask a question about your PDF..."
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatArea;
