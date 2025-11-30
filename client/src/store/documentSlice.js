import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentDocument: null,
  documents: [],
  uploading: false,
  uploadProgress: 0,
  error: null,
};

const documentSlice = createSlice({
  name: 'document',
  initialState,
  reducers: {
    setCurrentDocument: (state, action) => {
      state.currentDocument = action.payload;
    },
    setDocuments: (state, action) => {
      state.documents = action.payload;
    },
    addDocument: (state, action) => {
      state.documents.push(action.payload);
      state.currentDocument = action.payload;
    },
    setUploading: (state, action) => {
      state.uploading = action.payload;
    },
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    removeDocument: (state, action) => {
      state.documents = state.documents.filter(doc => doc._id !== action.payload);
      if (state.currentDocument?._id === action.payload) {
        state.currentDocument = null;
      }
    },
  },
});

export const {
  setCurrentDocument,
  setDocuments,
  addDocument,
  setUploading,
  setUploadProgress,
  setError,
  clearError,
  removeDocument,
} = documentSlice.actions;

export default documentSlice.reducer;
