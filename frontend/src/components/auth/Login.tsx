import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import Header from '../Header';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user types
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.username.trim() || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await login(formData);
      navigate('/');
    } catch (err: any) {
      console.error('Login error:', err);
      
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.response?.data) {
        // Handle field-specific errors
        const errorData = err.response.data;
        if (typeof errorData === 'object') {
          const errorMessages = Object.values(errorData).flat();
          setError(errorMessages.join(', '));
        } else {
          setError(errorData);
        }
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Login failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#111714] text-white" style={{fontFamily: '"Spline Sans", "Noto Sans", sans-serif'}}>
      <Header />
      
      <main className="flex flex-1 items-center justify-center py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8 rounded-2xl bg-[#1c2722] p-8 shadow-2xl">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white">Welcome Back</h2>
            <p className="mt-2 text-sm text-gray-400">Log in to continue to AXIMO.</p>
          </div>
          
          <form action="#" className="space-y-6" method="POST" onSubmit={handleSubmit}>
            {error && (
              <div className="rounded-md bg-red-900/30 p-3">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <div>
              <label className="sr-only" htmlFor="username">Username</label>
              <input 
                autoComplete="username" 
                className="form-input block w-full appearance-none rounded-md border-0 bg-[#29382f] px-3 py-3 text-white placeholder-gray-400 shadow-sm ring-1 ring-inset ring-transparent transition-all focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#38e07b] sm:text-sm sm:leading-6" 
                id="username" 
                name="username" 
                placeholder="Username" 
                required
                type="text"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label className="sr-only" htmlFor="password">Password</label>
              <div className="relative">
                <input 
                  autoComplete="current-password" 
                  className="form-input block w-full appearance-none rounded-md border-0 bg-[#29382f] px-3 py-3 text-white placeholder-gray-400 shadow-sm ring-1 ring-inset ring-transparent transition-all focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#38e07b] sm:text-sm sm:leading-6" 
                  id="password" 
                  name="password" 
                  placeholder="Password" 
                  required
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                />
                <button 
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-[#38e07b] focus:ring-[#38e07b]" id="remember-me" name="remember-me" type="checkbox"/>
                </div>
                <div className="ml-3 text-sm">
                  <label className="font-medium text-gray-300" htmlFor="remember-me">Remember me</label>
                </div>
              </div>
              <div className="text-sm">
                <button type="button" className="font-medium text-[#38e07b] hover:text-[#45ff8d]">Forgot your password?</button>
              </div>
            </div>
            
            <div>
              <button 
                className="flex w-full justify-center rounded-md bg-[#38e07b] px-3 py-3 text-sm font-semibold text-[#111714] shadow-sm transition-all hover:bg-[#45ff8d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38e07b] disabled:opacity-50 disabled:cursor-not-allowed" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Log in'
                )}
              </button>
            </div>
          </form>
          
          <div className="text-center text-sm text-gray-400">
            <p>
              Don't have an account?
              <Link className="font-medium text-[#38e07b] hover:text-[#45ff8d]" to="/register"> Sign up</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
