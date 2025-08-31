import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import { BlogFormData } from '../../types';
import { 
  Save, 
  Upload, 
  X
} from 'lucide-react';
import Header from '../Header';

const CreateBlog: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<BlogFormData>({
    title: '',
    content: '',
    tags: '',
    is_published: true,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image file size must be less than 5MB.');
        return;
      }

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setError('Only JPEG, PNG, GIF, and WebP images are allowed.');
        return;
      }

      setSelectedFile(file);
      setError('');

      // Create preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const submitData = new FormData();
      submitData.append('title', formData.title);
      submitData.append('content', formData.content);
      submitData.append('tags', formData.tags || '');
      submitData.append('is_published', (formData.is_published || true).toString());
      
      if (selectedFile) {
        submitData.append('featured_image', selectedFile);
      }

      await blogAPI.createBlog(submitData);
      navigate('/blogs');
    } catch (err: any) {
      if (err.response?.data) {
        const errors = err.response.data;
        if (typeof errors === 'object') {
          const errorMessages = Object.values(errors).flat();
          setError(errorMessages.join(', '));
        } else {
          setError(errors);
        }
      } else {
        setError('Failed to create blog. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const removeImage = () => {
    setSelectedFile(null);
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-[#111714]">
      <div className="relative flex size-full min-h-screen flex-col text-white dark group/design-root" style={{fontFamily: '"Spline Sans", "Noto Sans", sans-serif'}}>
        <div className="layout-container flex h-full grow flex-col">
          <Header />
          
          <main className="flex flex-1 justify-center px-10 py-8">
            <div className="flex w-full max-w-4xl flex-col gap-8">
              <h1 className="text-4xl font-bold tracking-tight">Create New Post</h1>
              <div className="flex flex-col gap-6">
                <div className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-[#29382f] py-20 text-center hover:border-[#3d5245] hover:bg-[#1a241e]">
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Cover"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-3 right-3 w-10 h-10 bg-[#111714] text-white rounded-full flex items-center justify-center hover:bg-[#29382f] transition-all duration-200 shadow-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="text-gray-500 w-12 h-12" />
                      <p className="font-bold text-lg leading-tight tracking-[-0.015em]">Drag & drop cover image, or click to upload</p>
                      <p className="text-sm text-gray-400">Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)</p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
                
                <div className="flex flex-col gap-4">
                  <input 
                    className="form-input w-full resize-none rounded-xl border-none bg-[#1a241e] p-4 text-3xl font-bold placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#38e07b]" 
                    placeholder="Post Title" 
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                  <input 
                    className="form-input w-full resize-none rounded-xl border-none bg-[#1a241e] p-4 text-base placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#38e07b]" 
                    placeholder="Add tags (comma-separated)" 
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                  />
                  <textarea 
                    className="form-textarea w-full resize-none rounded-xl border-none bg-[#1a241e] p-4 text-base placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#38e07b]" 
                    placeholder="Tell your story..." 
                    rows={12}
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-4">
                <button 
                  onClick={() => navigate('/blogs')}
                  className="flex cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-bold text-gray-300 hover:text-white"
                >
                  <span className="truncate">Cancel</span>
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={isLoading || !formData.title.trim()}
                  className="flex cursor-pointer items-center justify-center rounded-full bg-[#38e07b] px-6 py-3 text-sm font-bold text-[#111714] hover:bg-[#45ff8d] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  <span className="truncate">{isLoading ? 'Publishing...' : 'Publish Post'}</span>
                </button>
              </div>

              {/* Error Display */}
              {error && (
                <div className="mt-6 bg-red-900/30 border border-red-700 text-red-300 px-6 py-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <X className="w-5 h-5" />
                    <span>{error}</span>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default CreateBlog;
