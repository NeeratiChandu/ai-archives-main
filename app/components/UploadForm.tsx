'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function UploadForm() {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUploading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch('/api/conversation', {
        method: 'POST',
        body: formData,
      });
      if (response.ok) {
        const data = await response.json();
        setMessage(`Success! Permalink: ${data.url}`);
        window.location.reload(); // Refresh to show new conversation
      } else {
        setMessage('Upload failed. Check the file and try again.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setMessage('Error uploading conversation.');
    }
    setUploading(false);
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      <div>
        <label className='block text-sm font-medium mb-2'>Upload HTML Conversation File</label>
        <input type='file' name='htmlDoc' required className='border p-2 w-full' accept='.html' />
      </div>
      <div>
        <label className='block text-sm font-medium mb-2'>AI Model</label>
        <input type='text' name='model' placeholder='e.g., ChatGPT' required className='border p-2 w-full' />
      </div>
      <Button type='submit' disabled={uploading} className='w-full'>
        {uploading ? 'Uploading...' : 'Upload Conversation'}
      </Button>
      {message && <p className='text-sm text-center'>{message}</p>}
    </form>
  );
} 
