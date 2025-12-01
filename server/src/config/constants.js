// PDF Processing Constants
export const PDF_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  CHUNK_SIZE: 1000, // Characters per chunk
  CHUNK_OVERLAP: 200, // Character overlap between chunks
  ALLOWED_MIME_TYPE: 'application/pdf',
};

// Embedding Constants
export const EMBEDDING_CONFIG = {
  MODEL: 'embedding-001',
  DIMENSION: 1536,
  BATCH_SIZE: 5,
  DELAY_MS: 100, // Delay between API calls
};

// RAG Constants
export const RAG_CONFIG = {
  TOP_K: 5, // Number of context chunks to retrieve
  SIMILARITY_THRESHOLD: 0.3,
  LLM_MODEL: 'gemini-pro',
};

// Chat Constants
export const CHAT_CONFIG = {
  MAX_MESSAGES_PER_CHAT: 1000,
  CONTEXT_WINDOW: 2000, // Characters
};

// API Response
export const API_CONFIG = {
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
};

// Document Status
export const DOCUMENT_STATUS = {
  PROCESSING: 'processing',
  READY: 'ready',
  ERROR: 'error',
};

// Chat Message Roles
export const MESSAGE_ROLE = {
  USER: 'user',
  ASSISTANT: 'assistant',
};
