import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import { Blog } from '../../types';
import Header from '../Header';

const BlogList: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await blogAPI.getBlogs();
      setBlogs(response.data.results || response.data);
      setError('');
    } catch (err) {
      console.error('Failed to fetch blogs:', err);
      setError('Failed to load blogs. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (blog.tags && blog.tags.toLowerCase().includes(searchTerm.toLowerCase())) ||
    blog.author.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38e07b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading stories...</p>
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
          <h2 className="text-2xl font-bold text-white mb-2">Error Loading Stories</h2>
          <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">{error}</p>
          <button
            onClick={fetchBlogs}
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
          <Header currentPage="blogs" />
          
          <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold tracking-tighter" style={{fontFamily: '"Newsreader", serif'}}>Our Stories</h2>
              <p className="mt-4 text-lg text-[#9eb7a8] max-w-2xl mx-auto">
                Discover articles, insights, and perspectives from the AXIMO community.
              </p>
            </div>
            
            <div className="mb-12 max-w-2xl mx-auto">
              <label className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#9eb7a8]">
                  <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
                    <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                  </svg>
                </div>
                <input 
                  className="form-input block w-full rounded-md border-0 bg-[#1a221d] py-3 pl-12 pr-4 text-white placeholder:text-[#9eb7a8] focus:ring-2 focus:ring-inset focus:ring-[#38e07b] sm:text-sm sm:leading-6 transition-all" 
                  placeholder="Search stories, authors, or topics" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-[#9eb7a8]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">No stories found</h3>
                  <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">
                    {searchTerm ? `No stories match "${searchTerm}". Try a different search term.` : 'No stories available at the moment.'}
                  </p>
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="px-6 py-3 bg-[#38e07b] text-[#111714] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 font-bold"
                    >
                      Clear Search
                    </button>
                  )}
                </div>
              ) : (
                filteredBlogs.map((blog) => (
                  <div key={blog.id} className="flex flex-col gap-4 bg-[#1a221d] rounded-lg overflow-hidden group">
                    <div className="w-full bg-center bg-no-repeat aspect-video bg-cover group-hover:scale-105 transition-transform duration-300" 
                         style={{backgroundImage: `url("${blog.featured_image || 'https://via.placeholder.com/400x225/1a221d/9eb7a8?text=No+Image'}")`}}>
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      {blog.tags && (
                        <div className="flex items-center gap-2 mb-3 text-xs">
                          {blog.tags.split(',').slice(0, 2).map((tag, index) => (
                            <span key={index} className="bg-[#29382f] text-[#9eb7a8] px-2 py-1 rounded-full">
                              {tag.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                      <h3 className="text-xl font-bold leading-snug mb-2" style={{fontFamily: '"Newsreader", serif'}}>
                        {blog.title}
                      </h3>
                      <p className="text-[#9eb7a8] text-sm font-normal leading-relaxed flex-grow">
                        {blog.excerpt || blog.content.substring(0, 120)}...
                      </p>
                      <div className="border-t border-[#29382f] mt-4 pt-4 flex items-center justify-between text-sm text-[#9eb7a8]">
                        <div className="flex items-center gap-2">
                          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6" 
                               style={{backgroundImage: `url("${blog.author.avatar || 'https://via.placeholder.com/24x24/38e07b/111714?text=' + blog.author.full_name.charAt(0)}")`}}>
                          </div>
                          <span>{blog.author.full_name}</span>
                          <span>·</span>
                          <span>{new Date(blog.published_at).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                          </svg>
                          <span>{blog.likes_count || 0}</span>
                        </div>
                      </div>
                      <Link 
                        to={`/blogs/${blog.id}`}
                        className="mt-4 text-[#38e07b] font-semibold text-sm hover:underline"
                      >
                        Read more →
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
          
          <footer className="bg-[#1a221d] border-t border-[#29382f] mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-3 text-white mb-4">
                  <svg className="size-7" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                  </svg>
                  <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em]" style={{fontFamily: '"Newsreader", serif'}}>AXIMO</h2>
                </div>
                <div className="flex justify-center space-x-6 my-6">
                  <button className="text-[#9eb7a8] hover:text-white transition-colors">Terms of Service</button>
                  <button className="text-[#9eb7a8] hover:text-white transition-colors">Privacy Policy</button>
                  <button className="text-[#9eb7a8] hover:text-white transition-colors">Contact Us</button>
                </div>
                <div className="flex justify-center space-x-6">
                  <button className="text-[#9eb7a8] hover:text-white transition-colors">
                    <svg aria-hidden="true" className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path>
                    </svg>
                  </button>
                  <button className="text-[#9eb7a8] hover:text-white transition-colors">
                    <svg aria-hidden="true" className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427C2.013 14.784 2 14.43 2 12s.013-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.48 3.52c.636-.247 1.363-.416 2.427-.465C8.93 2.013 9.284 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.06-1.004.048-1.625.211-2.126.41-1.058.416-1.712 1.068-2.126 2.126-.2.501-.363 1.122-.41 2.126-.05 1.023-.06 1.351-.06 3.807s.01 2.784.06 3.807c.048 1.004.211 1.625.41 2.126.416 1.058 1.068 1.712 2.126 2.126.501.2 1.122.363 2.126.41 1.023.05 1.351.06 3.807.06zm-1.634 11.112a4.411 4.411 0 118.822 0 4.411 4.411 0 01-8.822 0zm6.92-4.411a2.509 2.509 0 10-5.018 0 2.509 2.509 0 005.018 0z" fillRule="evenodd"></path>
                    </svg>
                  </button>
                  <button className="text-[#9eb7a8] hover:text-white transition-colors">
                    <svg aria-hidden="true" className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                  </button>
                </div>
                <p className="mt-8 text-center text-base text-[#9eb7a8]">© 2024 AXIMO. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default BlogList;
