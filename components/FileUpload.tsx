
import React, { useRef } from 'react';
import UploadIcon from './icons/UploadIcon';

interface FileUploadProps {
  onFilesChange: (files: File[]) => void;
  isLoading: boolean;
}

export default function FileUpload({ onFilesChange, isLoading }: FileUploadProps): React.ReactElement {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onFilesChange(Array.from(event.target.files));
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl text-center p-8 border-2 border-dashed border-gray-600 rounded-2xl bg-gray-800/50 shadow-xl transition-all hover:border-blue-500 hover:bg-gray-800">
      <div className="flex flex-col items-center">
        <div className="p-4 bg-gray-700 rounded-full mb-4">
          <UploadIcon className="w-10 h-10 text-blue-400" />
        </div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-100">Unggah Materi Pak Tio</h2>
        <p className="text-gray-400 mb-6">Pilih file .txt, .py, .md, atau materi teks lainnya.</p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          className="hidden"
          accept=".txt,.md,.py,.json,.csv,.html,.js,.ts"
          disabled={isLoading}
        />
        <button
          onClick={handleClick}
          disabled={isLoading}
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 ease-in-out disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Memproses...
            </>
          ) : (
            'Pilih File'
          )}
        </button>
      </div>
    </div>
  );
}
