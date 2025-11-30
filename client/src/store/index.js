import { configureStore } from '@reduxjs/toolkit';
import chatReducer from './chatSlice';
import documentReducer from './documentSlice';
import themeReducer from './themeSlice';

const store = configureStore({
  reducer: {
    chat: chatReducer,
    document: documentReducer,
    theme: themeReducer,
  },
});

export default store;
