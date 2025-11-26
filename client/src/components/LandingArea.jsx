import React from 'react';
import { FileText } from 'lucide-react';
import PDFUpload from './PDFUpload';

const LandingArea = ({ onUploadComplete }) => {
  return (
    <div className="flex-1 lg:ml-64 flex flex-col h-screen bg-white dark:bg-[#131314]">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <FileText size={24} className="text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              PDF-Mind
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Chat with your PDF documents
            </p>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <PDFUpload onUploadComplete={onUploadComplete} />
    </div>
  );
};

export default LandingArea;
