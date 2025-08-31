import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, PenTool, User, LogOut, Settings } from 'lucide-react';

interface HeaderProps {
  currentPage?: string;
}

const Header: React.FC<HeaderProps> = ({ currentPage = '' }) => {
  const { isAuthenticated, logout, user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#29382f] px-10 py-4">
      <div className="flex items-center gap-4 text-white">
        <svg className="size-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
        </svg>
        <h2 className="text-white text-xl font-bold tracking-tighter">AXIMO</h2>
      </div>
      
      <nav className="flex items-center gap-6">
        <Link 
          to="/" 
          className={`text-white/80 hover:text-white transition-colors text-sm font-medium ${
            currentPage === 'home' ? 'text-white' : ''
          }`}
        >
          Home
        </Link>
        <Link 
          to="/blogs" 
          className={`text-white/80 hover:text-white transition-colors text-sm font-medium ${
            currentPage === 'blogs' ? 'text-white' : ''
          }`}
        >
          Our Stories
        </Link>
        {isAuthenticated && (
          <>
            <Link 
              to="/following" 
              className={`text-white/80 hover:text-white transition-colors text-sm font-medium ${
                currentPage === 'following' ? 'text-white' : ''
              }`}
            >
              Following
            </Link>
            <Link 
              to="/bookmarks" 
              className={`text-white/80 hover:text-white transition-colors text-sm font-medium ${
                currentPage === 'bookmarks' ? 'text-white' : ''
              }`}
            >
              Bookmarks
            </Link>
            <Link 
              to="/create-blog" 
              className="text-white/80 hover:text-white transition-colors text-sm font-medium"
            >
              Write
            </Link>
          </>
        )}
      </nav>
      
      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            <div className="flex items-center space-x-3">
              <Link 
                to="/create-blog" 
                className="inline-flex items-center space-x-2 px-4 py-2 bg-[#38e07b] text-[#111714] text-sm font-medium rounded-lg hover:bg-[#32c96e] transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <PenTool className="w-4 h-4" />
                <span>Write</span>
              </Link>
              
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg text-gray-300 hover:text-white hover:bg-[#1c2620] transition-all duration-200"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#38e07b] to-[#32c96e] rounded-full flex items-center justify-center">
                    <span className="text-[#111714] text-sm font-medium">
                      {user?.full_name?.charAt(0) || 'U'}
                    </span>
                  </div>
                </button>
                
                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#1c2620] rounded-xl shadow-xl border border-[#3d5245] backdrop-blur-sm">
                    <div className="p-2">
                      <div className="px-3 py-2 border-b border-[#3d5245]">
                        <p className="text-sm font-medium text-white">{user?.full_name || 'User'}</p>
                        <p className="text-xs text-[#9eb7a8]">{user?.email}</p>
                      </div>
                      <div className="py-1">
                        <Link 
                          to="/profile" 
                          className="flex items-center space-x-3 px-3 py-2 text-sm text-[#9eb7a8] hover:text-white hover:bg-[#29382f] rounded-lg transition-colors duration-200"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <User className="w-4 h-4" />
                          <span>Profile</span>
                        </Link>
                        <Link 
                          to="/profile" 
                          className="flex items-center space-x-3 px-3 py-2 text-sm text-[#9eb7a8] hover:text-white hover:bg-[#29382f] rounded-lg transition-colors duration-200"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <Settings className="w-4 h-4" />
                          <span>Settings</span>
                        </Link>
                        <button 
                          onClick={handleLogout}
                          className="flex items-center space-x-3 w-full px-3 py-2 text-sm text-[#9eb7a8] hover:text-white hover:bg-[#29382f] rounded-lg transition-colors duration-200"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center space-x-3">
            <Link 
              to="/login" 
              className="text-white text-sm font-medium leading-normal"
            >
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-5 bg-[#38e07b] text-[#111714] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#32c96e] transition-colors"
            >
              <span className="truncate">Get Started</span>
            </Link>
          </div>
        )}

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white hover:bg-[#1c2620] rounded-lg transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#1c2620] border-b border-[#3d5245] py-4 animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 space-y-2">
            <Link 
              to="/" 
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                currentPage === 'home' 
                  ? 'bg-[#38e07b]/20 text-[#38e07b]' 
                  : 'text-[#9eb7a8] hover:text-white hover:bg-[#29382f]'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/blogs" 
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                currentPage === 'blogs' 
                  ? 'bg-[#38e07b]/20 text-[#38e07b]' 
                  : 'text-[#9eb7a8] hover:text-white hover:bg-[#29382f]'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Stories
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to="/following" 
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === 'following' 
                      ? 'bg-[#38e07b]/20 text-[#38e07b]' 
                      : 'text-[#9eb7a8] hover:text-white hover:bg-[#29382f]'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Following
                </Link>
                <Link 
                  to="/bookmarks" 
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === 'bookmarks' 
                      ? 'bg-[#38e07b]/20 text-[#38e07b]' 
                      : 'text-[#9eb7a8] hover:text-white hover:bg-[#29382f]'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Bookmarks
                </Link>
                <Link 
                  to="/create-blog" 
                  className="block px-4 py-3 bg-[#38e07b] text-[#111714] text-sm font-medium rounded-lg text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Write Story
                </Link>
                <Link 
                  to="/profile" 
                  className="block px-4 py-3 text-sm text-[#9eb7a8] hover:text-white hover:bg-[#29382f] rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Profile
                </Link>
                <button 
                  onClick={handleLogout}
                  className="block w-full px-4 py-3 text-sm text-[#9eb7a8] hover:text-white hover:bg-[#29382f] rounded-lg transition-colors duration-200 text-left"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-2">
                <Link 
                  to="/login" 
                  className="block px-4 py-3 text-sm font-medium text-[#9eb7a8] hover:text-white hover:bg-[#29382f] rounded-lg transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign in
                </Link>
                <Link 
                  to="/register" 
                  className="block px-4 py-3 bg-[#38e07b] text-[#111714] text-sm font-medium rounded-lg text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
