import React, { useState, useRef, DragEvent } from 'react';
import { Upload, X, File, Image, FileText, Film, Music, CheckCircle, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  maxFiles?: number;
  onUpload: (files: File[]) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * FileUpload - Drag & drop file upload with NovaNews branding
 */
export const FileUpload = ({
  accept,
  multiple = false,
  maxSize = 10,
  maxFiles = 5,
  onUpload,
  disabled = false,
  className = '',
}: FileUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const droppedFiles = Array.from(e.dataTransfer.files);
    validateAndAddFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      validateAndAddFiles(selectedFiles);
    }
  };

  const validateAndAddFiles = (newFiles: File[]) => {
    const validationErrors: string[] = [];
    const validFiles: File[] = [];

    // Check total file count
    if (files.length + newFiles.length > maxFiles) {
      validationErrors.push(`Maximum ${maxFiles} files allowed`);
      return;
    }

    newFiles.forEach((file) => {
      // Check file size
      if (file.size > maxSize * 1024 * 1024) {
        validationErrors.push(`${file.name} exceeds ${maxSize}MB limit`);
        return;
      }

      // Check file type
      if (accept) {
        const acceptedTypes = accept.split(',').map((type) => type.trim());
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
        const mimeType = file.type;

        const isAccepted = acceptedTypes.some(
          (type) =>
            type === fileExtension ||
            type === mimeType ||
            (type.endsWith('/*') && mimeType.startsWith(type.replace('/*', '')))
        );

        if (!isAccepted) {
          validationErrors.push(`${file.name} is not an accepted file type`);
          return;
        }
      }

      validFiles.push(file);
    });

    if (validFiles.length > 0) {
      const updatedFiles = [...files, ...validFiles];
      setFiles(updatedFiles);
      onUpload(updatedFiles);
    }

    setErrors(validationErrors);
  };

  const removeFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onUpload(updatedFiles);
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <Image size={20} />;
    if (file.type.startsWith('video/')) return <Film size={20} />;
    if (file.type.startsWith('audio/')) return <Music size={20} />;
    if (file.type.includes('pdf') || file.type.includes('document'))
      return <FileText size={20} />;
    return <File size={20} />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className={className}>
      {/* Drop zone */}
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-[#D3000D] dark:border-[#D70025] bg-red-50 dark:bg-red-900/10'
            : 'border-gray-300 dark:border-border hover:border-gray-400 dark:hover:border-gray-600'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Upload
          size={48}
          className={`mx-auto mb-4 ${
            isDragging
              ? 'text-[#D3000D] dark:text-[#D70025]'
              : 'text-gray-400 dark:text-gray-500'
          }`}
        />

        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
          {isDragging ? 'Drop files here' : 'Upload files'}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Drag and drop or click to browse
        </p>

        <p className="text-xs text-gray-500 dark:text-gray-500">
          {accept && <span>Accepted: {accept} • </span>}
          Max {maxSize}MB per file • Up to {maxFiles} files
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          disabled={disabled}
          className="hidden"
        />
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="mt-4 space-y-2">
          {errors.map((error, index) => (
            <div
              key={index}
              className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          ))}
        </div>
      )}

      {/* File list */}
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-border rounded-lg"
            >
              <div className="flex-shrink-0 text-gray-600 dark:text-gray-400">
                {getFileIcon(file)}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {formatFileSize(file.size)}
                </p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(index);
                }}
                className="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * ImageUpload - Image-specific upload
 */
export const ImageUpload = ({
  onUpload,
  maxSize = 5,
  multiple = false,
}: {
  onUpload: (files: File[]) => void;
  maxSize?: number;
  multiple?: boolean;
}) => {
  return (
    <FileUpload
      accept="image/*"
      multiple={multiple}
      maxSize={maxSize}
      onUpload={onUpload}
    />
  );
};

/**
 * DocumentUpload - Document upload
 */
export const DocumentUpload = ({
  onUpload,
  maxSize = 10,
}: {
  onUpload: (files: File[]) => void;
  maxSize?: number;
}) => {
  return (
    <FileUpload
      accept=".pdf,.doc,.docx,.txt"
      multiple={true}
      maxSize={maxSize}
      onUpload={onUpload}
    />
  );
};

/**
 * AvatarUpload - Avatar/profile image upload
 */
export const AvatarUpload = ({
  currentImage,
  onUpload,
}: {
  currentImage?: string;
  onUpload: (file: File) => void;
}) => {
  const [preview, setPreview] = useState<string | undefined>(currentImage);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onUpload(file);
    }
  };

  return (
    <div className="flex items-center gap-6">
      <div className="relative">
        <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
          {preview ? (
            <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <Upload size={32} />
            </div>
          )}
        </div>

        <button
          onClick={() => inputRef.current?.click()}
          className="absolute bottom-0 right-0 p-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <Upload size={16} />
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      <div>
        <h4 className="font-bold text-gray-900 dark:text-white mb-1">
          Profile Photo
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          JPG, PNG or GIF. Max 5MB.
        </p>
        <button
          onClick={() => inputRef.current?.click()}
          className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
        >
          Change Photo
        </button>
      </div>
    </div>
  );
};

/**
 * UploadProgress - Upload progress indicator
 */
export const UploadProgress = ({
  files,
}: {
  files: Array<{
    name: string;
    progress: number;
    status: 'uploading' | 'success' | 'error';
    error?: string;
  }>;
}) => {
  return (
    <div className="space-y-3">
      {files.map((file, index) => (
        <div key={index} className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {file.status === 'success' ? (
                <CheckCircle size={20} className="text-green-600 dark:text-green-400 flex-shrink-0" />
              ) : file.status === 'error' ? (
                <AlertCircle size={20} className="text-red-600 dark:text-red-400 flex-shrink-0" />
              ) : (
                <div className="w-5 h-5 flex-shrink-0">
                  <div className="w-full h-full border-2 border-[#D3000D] dark:border-[#D70025] border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {file.name}
              </span>
            </div>

            <span className="text-sm text-gray-600 dark:text-gray-400 ml-4">
              {file.progress}%
            </span>
          </div>

          {file.status === 'uploading' && (
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all"
                style={{ width: `${file.progress}%` }}
              />
            </div>
          )}

          {file.status === 'error' && file.error && (
            <p className="text-xs text-red-600 dark:text-red-400">{file.error}</p>
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * CompactFileUpload - Minimal file upload button
 */
export const CompactFileUpload = ({
  onUpload,
  accept,
  label = 'Upload',
}: {
  onUpload: (files: File[]) => void;
  accept?: string;
  label?: string;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onUpload(Array.from(e.target.files));
    }
  };

  return (
    <>
      <button
        onClick={() => inputRef.current?.click()}
        className="px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium inline-flex items-center gap-2"
      >
        <Upload size={18} />
        <span>{label}</span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
    </>
  );
};
