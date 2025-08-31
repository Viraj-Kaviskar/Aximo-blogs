import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { blogAPI } from '../services/api';
import { Blog } from '../types';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
  const [trendingBlogs, setTrendingBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await blogAPI.getBlogs();
      const blogs = response.data.results || response.data;
      
      // Split blogs into featured and trending (first 5 for each)
      setFeaturedBlogs(blogs.slice(0, 5));
      setTrendingBlogs(blogs.slice(5, 10));
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch blogs:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('nav-scrolled');
        } else {
          navbar.classList.remove('nav-scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38e07b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-white" style={{fontFamily: '"Noto Sans", sans-serif'}}>
      {/* Background Image */}
      <div className="absolute inset-0 h-screen bg-cover bg-center" style={{backgroundImage: 'url("/night-landscape.jpg")'}}>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap px-10 py-3 transition-all duration-300" id="navbar">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 text-white">
            <div className="size-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-white text-2xl font-bold tracking-tighter" style={{fontFamily: 'Newsreader, "Noto Sans", sans-serif'}}>AXIMO</h2>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Home</Link>
            <Link to="/blogs" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Blogs</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/following" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Following</Link>
                <Link to="/notifications" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Notifications</Link>
                <Link to="/bookmarks" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Bookmarks</Link>
                <Link to="/lists" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Lists</Link>
                <Link to="/profile" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Profile</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Login</Link>
                <Link to="/register" className="text-zinc-300 hover:text-white text-base font-medium transition-colors">Register</Link>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-full h-full">
              <div className="text-zinc-400 flex border-none bg-white/10 items-center justify-center pl-4 rounded-l-full border-r-0" data-icon="MagnifyingGlass" data-size="20px" data-weight="regular">
                <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-zinc-300 focus:outline-0 focus:ring-0 border-none bg-white/10 focus:border-none h-full placeholder:text-zinc-400 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search" />
            </div>
          </label>
          
          {isAuthenticated && (
            <>
              <button className="hidden md:flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 bg-transparent text-zinc-300 hover:bg-white/10 transition-colors">
                <div className="text-white" data-icon="Bell" data-size="24px" data-weight="regular">
                  <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                    <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"></path>
                  </svg>
                </div>
              </button>
              <div className="hidden md:block bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 cursor-pointer hover:ring-2 hover:ring-blue-500/50 transition-all">
                {user?.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={`${user.full_name}'s profile`}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {user?.full_name?.charAt(0) || 'U'}
                  </div>
                )}
              </div>
            </>
          )}
          
          <button className="md:hidden flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 bg-transparent text-zinc-300 hover:bg-white/10 transition-colors">
            <svg className="feather feather-menu" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><line x1="3" x2="21" y1="12" y2="12"></line><line x1="3" x2="21" y1="6" y2="6"></line><line x1="3" x2="21" y1="18" y2="18"></line></svg>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative z-10 flex h-screen flex-col items-center justify-center text-center px-4">
        <h1 className="text-white text-5xl sm:text-6xl md:text-7xl font-black leading-tight tracking-tighter animate-slide-in-up" style={{fontFamily: 'Newsreader, "Noto Sans", sans-serif'}}>Welcome to AXIMO</h1>
        <p className="text-zinc-200 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mt-4 animate-slide-in-up-delay-1">Explore stories, ideas, and perspectives from a diverse community of writers and thinkers.</p>
        <Link to="/blogs" className="relative z-10 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-[#38e07b] text-black text-base font-bold leading-normal tracking-wide hover:bg-emerald-400 transition-colors mt-8 animate-slide-in-up-delay-2">
          <span className="truncate">Start Reading</span>
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-fade-in" style={{animationDelay: '1.5s'}}>
        <svg className="animate-bounce w-8 h-8 text-white" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>

      {/* Main Content */}
      <main className="relative z-20 bg-[#111714] pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Stories Section */}
          <section className="py-12">
            <h2 className="text-white text-3xl font-bold leading-tight tracking-tight px-4 pb-6" style={{fontFamily: 'Newsreader, "Noto Sans", sans-serif'}}>Featured Stories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 p-4">
              {featuredBlogs.map((blog) => (
                <div key={blog.id} className="flex flex-col gap-4 group">
                  <Link to={`/blogs/${blog.id}`} className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-lg overflow-hidden">
                    <img 
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      src={blog.featured_image || 'https://via.placeholder.com/400x300/1e2723/9eb7a8?text=No+Image'}
                    />
                  </Link>
                  <div>
                    <h3 className="text-white text-lg font-bold leading-snug" style={{fontFamily: 'Newsreader, "Noto Sans", sans-serif'}}>
                      <Link to={`/blogs/${blog.id}`} className="hover:text-[#38e07b] transition-colors">
                        {blog.title}
                      </Link>
                    </h3>
                    <p className="text-zinc-400 text-sm font-normal leading-normal mt-1">By {blog.author?.full_name || 'Unknown Author'}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Trending Now Section */}
          <section className="py-12">
            <h2 className="text-white text-3xl font-bold leading-tight tracking-tight px-4 pb-6" style={{fontFamily: 'Newsreader, "Noto Sans", sans-serif'}}>Trending Now</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 p-4">
              {trendingBlogs.map((blog) => (
                <div key={blog.id} className="flex flex-col gap-4 group">
                  <Link to={`/blogs/${blog.id}`} className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-lg overflow-hidden">
                    <img 
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      src={blog.featured_image || 'https://via.placeholder.com/400x300/1e2723/9eb7a8?text=No+Image'}
                    />
                  </Link>
                  <div>
                    <h3 className="text-white text-lg font-bold leading-snug" style={{fontFamily: 'Newsreader, "Noto Sans", sans-serif'}}>
                      <Link to={`/blogs/${blog.id}`} className="hover:text-[#38e07b] transition-colors">
                        {blog.title}
                      </Link>
                    </h3>
                    <p className="text-zinc-400 text-sm font-normal leading-normal mt-1">By {blog.author?.full_name || 'Unknown Author'}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;
