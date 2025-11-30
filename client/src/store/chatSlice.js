import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chats: [],
  currentChatId: null,
  messages: [],
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setChats: (state, action) => {
      state.chats = action.payload;
    },
    createChat: (state, action) => {
      state.chats.push(action.payload);
      state.currentChatId = action.payload._id;
      state.messages = [];
    },
    setCurrentChatId: (state, action) => {
      state.currentChatId = action.payload;
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    deleteChat: (state, action) => {
      state.chats = state.chats.filter(chat => chat._id !== action.payload);
      if (state.currentChatId === action.payload) {
        state.currentChatId = null;
        state.messages = [];
      }
    },
  },
});

export const {
  setChats,
  createChat,
  setCurrentChatId,
  setMessages,
  addMessage,
  setLoading,
  setError,
  clearError,
  deleteChat,
} = chatSlice.actions;

export default chatSlice.reducer;
