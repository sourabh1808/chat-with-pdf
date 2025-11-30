import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Document endpoints
export const uploadDocument = (formData, onUploadProgress) => {
  return api.post('/documents/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress,
  });
};

export const getDocuments = () => {
  return api.get('/documents');
};

export const deleteDocument = (documentId) => {
  return api.delete(`/documents/${documentId}`);
};

// Chat endpoints
export const createChat = (documentId) => {
  return api.post('/chats', { documentId });
};

export const getChats = (documentId) => {
  return api.get(`/chats?documentId=${documentId}`);
};

export const getChatHistory = (chatId) => {
  return api.get(`/chats/${chatId}/messages`);
};

export const sendMessage = (chatId, message) => {
  return api.post(`/chats/${chatId}/messages`, { message });
};

export const deleteChat = (chatId) => {
  return api.delete(`/chats/${chatId}`);
};

export default api;
