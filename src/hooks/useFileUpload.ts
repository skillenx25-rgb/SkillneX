import { useState } from 'react';

export const useFileUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (
    file: File, 
    path: string,
    options?: {
      maxSizeInMB?: number;
      allowedTypes?: string[];
    }
  ): Promise<string> => {
    setUploading(true);
    setError(null);

    try {
      // Validate file size
      const maxSize = (options?.maxSizeInMB || 5) * 1024 * 1024; // Default 5MB
      if (file.size > maxSize) {
        throw new Error(`File size must be less than ${options?.maxSizeInMB || 5}MB`);
      }

      // Validate file type
      const allowedTypes = options?.allowedTypes || ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error(`File type not allowed. Allowed types: ${allowedTypes.join(', ')}`);
      }

      // Convert file to base64 for storage in Firestore
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const base64String = reader.result as string;
          setUploading(false);
          resolve(base64String);
        };
        reader.onerror = () => {
          setError('Failed to read file');
          setUploading(false);
          reject(new Error('Failed to read file'));
        };
        reader.readAsDataURL(file);
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';
      setError(errorMessage);
      setUploading(false);
      throw err;
    }
  };

  const deleteFile = async (filePath: string): Promise<void> => {
    // For base64 storage, we don't need to delete files from storage
    // The file data is stored directly in Firestore
    setUploading(false);
  };

  const generateFilePath = (
    category: 'payment-screenshots' | 'resume-submissions' | 'profile-pictures',
    userEmail: string,
    fileName: string
  ): string => {
    // Sanitize email for use in file path
    const sanitizedEmail = userEmail.replace(/[^a-zA-Z0-9@._-]/g, '_');
    
    // Generate timestamp for unique file names
    const timestamp = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    // Extract file extension
    const fileExtension = fileName.split('.').pop() || '';
    
    // Create unique filename
    const uniqueFileName = `${timestamp}_${Date.now()}.${fileExtension}`;
    
    return `${category}/${sanitizedEmail}/${uniqueFileName}`;
  };

  return {
    uploadFile,
    deleteFile,
    generateFilePath,
    uploading,
    error,
  };
};
