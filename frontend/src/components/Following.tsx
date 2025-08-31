import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { blogAPI } from '../services/api';
import { Blog } from '../types';
import Header from './Header';

const Following: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [followingBlogs, setFollowingBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchFollowingBlogs();
    }
  }, [isAuthenticated]);

  const fetchFollowingBlogs = async () => {
    try {
      // For now, we'll fetch all blogs since we don't have a specific following API endpoint
      // In a real implementation, this would be an API call to get blogs from followed authors
      const response = await blogAPI.getBlogs();
      const blogs = response.data.results || response.data;
      
      // Filter to show only blogs from authors the user follows
      // This is a placeholder - in real implementation, you'd filter by followed authors
      setFollowingBlogs(blogs.slice(0, 5)); // Show first 5 for demo
      setError('');
    } catch (err) {
      console.error('Failed to fetch following blogs:', err);
      setError('Failed to load posts from followed authors.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-[#9eb7a8]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
          <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">
            Please log in to view posts from authors you follow.
          </p>
          <Link
            to="/login"
            className="px-8 py-3 bg-[#38e07b] text-[#111714] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-bold"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38e07b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading posts from followed authors...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-[#9eb7a8]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Error Loading Posts</h2>
          <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">{error}</p>
          <button
            onClick={fetchFollowingBlogs}
            className="px-8 py-3 bg-[#38e07b] text-[#111714] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-bold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#111714] text-white antialiased" style={{fontFamily: '"Noto Sans", sans-serif'}}>
      <div className="relative flex size-full min-h-screen flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          <Header currentPage="following" />
          
          <main className="px-40 flex flex-1 justify-center py-10">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              <div className="px-4 pb-8">
                <h2 className="text-white tracking-tight text-4xl font-bold" style={{fontFamily: '"Newsreader", serif'}}>Following</h2>
                <p className="text-[#9eb7a8] mt-2">Posts from authors you follow.</p>
              </div>
              
              <div className="grid grid-cols-1 gap-12">
                {followingBlogs.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-12 h-12 text-[#9eb7a8]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">No posts yet</h3>
                    <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">
                      Start following authors to see their posts here.
                    </p>
                    <Link
                      to="/blogs"
                      className="px-6 py-3 bg-[#38e07b] text-[#111714] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 font-bold"
                    >
                      Explore Stories
                    </Link>
                  </div>
                ) : (
                  followingBlogs.map((blog, index) => (
                    <React.Fragment key={blog.id}>
                      <article className="flex flex-col gap-4 p-4 rounded-lg hover:bg-[#1a221d] transition-colors duration-300">
                        <div className="flex items-center gap-3">
                          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" 
                               style={{backgroundImage: `url("${blog.author.avatar || 'https://via.placeholder.com/40x40/38e07b/111714?text=' + blog.author.full_name.charAt(0)}")`}}>
                          </div>
                          <div>
                            <p className="font-bold text-white">{blog.author.full_name}</p>
                            <p className="text-sm text-[#9eb7a8]">
                              Posted {new Date(blog.published_at).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-8 items-start">
                          <div className="flex-1">
                            {blog.tags && (
                              <p className="text-[#9eb7a8] text-xs font-medium uppercase tracking-wider">
                                {blog.tags.split(',')[0].trim()}
                              </p>
                            )}
                            <h3 className="text-white text-2xl font-bold leading-tight tracking-tight mt-1" style={{fontFamily: '"Newsreader", serif'}}>
                              {blog.title}
                            </h3>
                            <p className="text-[#9eb7a8] text-base font-normal leading-relaxed mt-2" style={{fontFamily: '"Noto Sans", sans-serif'}}>
                              {blog.excerpt || blog.content.substring(0, 150)}...
                            </p>
                            <Link 
                              to={`/blogs/${blog.id}`}
                              className="inline-block mt-4 text-[#38e07b] text-sm font-bold hover:underline"
                            >
                              Read more →
                            </Link>
                          </div>
                          <div className="w-1/3">
                            <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" 
                                 style={{backgroundImage: `url("${blog.featured_image || 'https://via.placeholder.com/400x225/1a221d/9eb7a8?text=No+Image'}")`}}>
                            </div>
                          </div>
                        </div>
                      </article>
                      {index < followingBlogs.length - 1 && (
                        <div className="border-t border-[#29382f]"></div>
                      )}
                    </React.Fragment>
                  ))
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Following;
