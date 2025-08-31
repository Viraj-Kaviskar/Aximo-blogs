import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import { BlogFormData } from '../../types';
import { 
  Save, 
  Upload, 
  ArrowLeft, 
  X, 
  Image as ImageIcon
} from 'lucide-react';
import Header from '../Header';
import ErrorBoundary from '../ErrorBoundary';

const EditBlog: React.FC = () => {
  const { id } = useParams<{ id: string }>();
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
  const [isLoadingBlog, setIsLoadingBlog] = useState(true);
  const [error, setError] = useState('');

  const fetchBlog = async () => {
    try {
      const response = await blogAPI.getBlog(Number(id));
      setFormData(response.data);
      if (response.data.featured_image) {
        setImagePreview(response.data.featured_image);
      }
    } catch (err: any) {
      setError('Failed to load blog post.');
    } finally {
      setIsLoadingBlog(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchBlog();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleImageUpload = () => {
    fileInputRef.current?.click();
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

      await blogAPI.updateBlog(Number(id), submitData);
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
        setError('Failed to update blog. Please try again.');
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

  if (isLoadingBlog) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blog post...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <Header />
      
      {/* Top Bar */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-black text-white px-3 py-1 rounded font-semibold">
                AXIMO
              </div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">Edit Post</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 dark:text-gray-300 font-medium">Edit</button>
              <button className="text-gray-500 dark:text-gray-400">Preview</button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Main Content Area */}
        <div className="bg-white dark:bg-gray-900/60 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
          {/* Cover Image Section */}
          <div className="p-6 border-b border-gray-100">
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Cover"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleImageUpload}
                className="w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              >
                <Upload className="w-6 h-6 mr-2" />
                <span>Add a cover image</span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Title Input */}
          <div className="p-6 border-b border-gray-100">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="New post title here..."
              className="w-full text-3xl font-bold text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none"
              required
            />
          </div>

          {/* Tags Input */}
          <div className="p-6 border-b border-gray-100">
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Add up to 4 tags..."
              className="w-full text-gray-600 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none"
            />
          </div>

          {/* Content Input Area */}
          <div className="p-6">
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post content here..."
              className="w-full min-h-[500px] text-gray-900 dark:text-gray-100 focus:outline-none resize-none border-none"
              style={{ 
                minHeight: '500px',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '16px',
                lineHeight: '1.6'
              }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => navigate('/blogs')}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </button>
          
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isLoading || !formData.title.trim()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            <span>{isLoading ? 'Updating...' : 'Update Post'}</span>
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-6 bg-amber-50 border border-amber-200 text-amber-800 px-6 py-4 rounded-lg dark:bg-amber-900/30 dark:border-amber-700 dark:text-amber-300">
            <div className="flex items-center space-x-2">
              <X className="w-5 h-5" />
              <span>{error}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditBlog;
