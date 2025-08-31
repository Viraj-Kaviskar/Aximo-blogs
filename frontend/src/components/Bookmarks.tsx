import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Bookmark, Search } from 'lucide-react';
import Header from './Header';

interface BookmarkedBlog {
  id: number;
  title: string;
  author: {
    full_name: string;
    avatar?: string;
  };
  featured_image?: string;
  excerpt?: string;
}

const Bookmarks: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState<BookmarkedBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookmarkedBlogs();
    }
  }, [isAuthenticated]);

  const fetchBookmarkedBlogs = async () => {
    try {
      // For now, we'll use placeholder data since we don't have a bookmarks API endpoint
      // In a real implementation, this would be an API call to get bookmarked blogs
      const mockBookmarks: BookmarkedBlog[] = [
        {
          id: 1,
          title: "The Future of Work: Embracing Remote Collaboration",
          author: { full_name: "Sophia Bennett" },
          featured_image: "https://via.placeholder.com/400x533/1f1f1f/9eb7a8?text=Future+of+Work"
        },
        {
          id: 2,
          title: "Sustainable Living: Eco-Friendly Practices for Everyday Life",
          author: { full_name: "Ethan Carter" },
          featured_image: "https://via.placeholder.com/400x533/1f1f1f/9eb7a8?text=Sustainable+Living"
        },
        {
          id: 3,
          title: "The Art of Mindfulness: Techniques for Stress Reduction",
          author: { full_name: "Olivia Hayes" },
          featured_image: "https://via.placeholder.com/400x533/1f1f1f/9eb7a8?text=Mindfulness"
        },
        {
          id: 4,
          title: "Exploring the Wonders of the Cosmos: Recent Discoveries",
          author: { full_name: "Noah Parker" },
          featured_image: "https://via.placeholder.com/400x533/1f1f1f/9eb7a8?text=Cosmos"
        },
        {
          id: 5,
          title: "Digital Nomad Lifestyle: Tips for Remote Work and Travel",
          author: { full_name: "Ava Thompson" },
          featured_image: "https://via.placeholder.com/400x533/1f1f1f/9eb7a8?text=Digital+Nomad"
        }
      ];
      
      setBookmarkedBlogs(mockBookmarks);
    } catch (err) {
      console.error('Failed to fetch bookmarked blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveBookmark = (blogId: number) => {
    setBookmarkedBlogs(prev => prev.filter(blog => blog.id !== blogId));
  };

  const filteredBookmarks = bookmarkedBlogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.author.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-[#1f1f1f] rounded-full flex items-center justify-center mx-auto mb-6">
            <Bookmark className="w-12 h-12 text-[#9eb7a8]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Please log in to view your bookmarked articles.
          </p>
          <Link
            to="/login"
            className="px-8 py-3 bg-[#38e07b] text-[#121212] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-bold"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38e07b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading your bookmarks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#121212] text-white antialiased" style={{fontFamily: '"Inter", sans-serif'}}>
      <div className="relative flex size-full min-h-screen flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <Header currentPage="bookmarks" />
          
          <main className="flex flex-1 justify-center py-10 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-7xl">
              <header className="mb-8">
                <h1 className="font-newsreader text-5xl font-bold text-white" style={{fontFamily: '"Newsreader", serif'}}>Your Bookmarks</h1>
                <p className="mt-2 text-lg text-gray-400">All your saved articles in one place. Easy to find, easy to read.</p>
              </header>
              
              <div className="mb-8">
                <label className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    className="form-input rounded-md border-none bg-[#1f1f1f] py-2 pl-10 pr-4 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#38e07b]/50 focus:ring-offset-2 focus:ring-offset-[#121212]" 
                    placeholder="Search bookmarks" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </label>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredBookmarks.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <div className="w-24 h-24 bg-[#1f1f1f] rounded-full flex items-center justify-center mx-auto mb-6">
                      <Bookmark className="w-12 h-12 text-[#9eb7a8]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {searchTerm ? 'No bookmarks found' : 'No bookmarks yet'}
                    </h3>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto">
                      {searchTerm 
                        ? `No bookmarks match "${searchTerm}". Try a different search term.`
                        : 'Start bookmarking articles to see them here.'
                      }
                    </p>
                    {searchTerm ? (
                      <button
                        onClick={() => setSearchTerm('')}
                        className="px-6 py-3 bg-[#38e07b] text-[#121212] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 font-bold"
                      >
                        Clear Search
                      </button>
                    ) : (
                      <Link
                        to="/blogs"
                        className="px-6 py-3 bg-[#38e07b] text-[#121212] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 font-bold"
                      >
                        Explore Stories
                      </Link>
                    )}
                  </div>
                ) : (
                  filteredBookmarks.map((blog) => (
                    <div key={blog.id} className="group flex flex-col gap-4 cursor-pointer">
                      <div className="relative w-full overflow-hidden rounded-md aspect-[3/4]">
                        <div 
                          className="w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-300 group-hover:scale-105" 
                          style={{backgroundImage: `url("${blog.featured_image}")`}}
                        ></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <button 
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white hover:bg-[#38e07b] transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveBookmark(blog.id);
                          }}
                        >
                          <Bookmark className="w-5 h-5" />
                        </button>
                      </div>
                      <div>
                        <h3 className="text-white font-bold leading-tight line-clamp-2">{blog.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">By {blog.author.full_name}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {filteredBookmarks.length > 0 && (
                <nav className="mt-10 flex items-center justify-center gap-2">
                  <button className="flex h-10 w-10 items-center justify-center rounded-md text-gray-400 hover:bg-[#1f1f1f] hover:text-white transition-colors">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                      <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"></path>
                    </svg>
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-md text-white bg-[#38e07b] text-sm font-bold">1</button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:bg-[#1f1f1f] hover:text-white transition-colors text-sm font-medium">2</button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:bg-[#1f1f1f] hover:text-white transition-colors text-sm font-medium">3</button>
                  <span className="text-gray-500">...</span>
                  <button className="flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:bg-[#1f1f1f] hover:text-white transition-colors text-sm font-medium">8</button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-md text-gray-400 hover:bg-[#1f1f1f] hover:text-white transition-colors">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                      <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                    </svg>
                  </button>
                </nav>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Bookmarks;
