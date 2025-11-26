import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Upload, File } from 'lucide-react';
import { uploadDocument } from '../services/api';
import { addDocument, setUploading, setUploadProgress } from '../store/documentSlice';
import { showSuccessToast, showErrorToast } from '../utils/toast';

const PDFUpload = ({ onUploadComplete }) => {
  const dispatch = useDispatch();
  const [isDragActive, setIsDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFile = async (file) => {
    if (file.type !== 'application/pdf') {
      showErrorToast('Please upload a PDF file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showErrorToast('File size should be less than 10MB');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setIsUploading(true);
    dispatch(setUploading(true));

    try {
      await uploadDocument(formData, (progressEvent) => {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        dispatch(setUploadProgress(progress));
      });

      const response = await uploadDocument(formData);
      dispatch(addDocument(response.data));
      showSuccessToast('PDF uploaded successfully');
      onUploadComplete?.(response.data);
    } catch (error) {
      showErrorToast(error.response?.data?.message || 'Failed to upload PDF');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
      dispatch(setUploading(false));
      dispatch(setUploadProgress(0));
    }
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-12 transition-colors ${
        isDragActive
          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
      }`}
    >
      <div className="text-center">
        <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
          {isUploading ? (
            <div className="animate-spin">
              <Upload size={32} className="text-blue-500" />
            </div>
          ) : (
            <File size={32} className="text-blue-500" />
          )}
        </div>

        <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
          {isUploading ? 'Uploading PDF...' : 'Drop your PDF here'}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          or click the button below to select a file
        </p>

        <label htmlFor="file-input">
          <button
            disabled={isUploading}
            onClick={() => document.getElementById('file-input')?.click()}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Select PDF
          </button>
        </label>

        <input
          id="file-input"
          type="file"
          accept=".pdf"
          onChange={handleFileInput}
          disabled={isUploading}
          className="hidden"
        />

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
          Maximum file size: 10MB
        </p>
      </div>
    </div>
  );
};

export default PDFUpload;
