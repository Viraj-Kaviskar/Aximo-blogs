import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { AlertCircle } from 'lucide-react';
import Header from '../Header';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    password2: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email.trim() || !formData.username.trim() || !formData.password || !formData.password2) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.password2) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await register({
        email: formData.email,
        username: formData.username,
        password: formData.password,
        password2: formData.password2,
      });
      navigate('/');
    } catch (err: any) {
      console.error('Registration error:', err);
      
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.response?.data) {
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
        setError('Registration failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#111714] text-white antialiased" style={{fontFamily: '"Spline Sans", "Noto Sans", sans-serif'}}>
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <Header />
        
        <main className="flex flex-1 items-center justify-center py-12 sm:py-16 lg:py-20">
          <div className="container mx-auto max-w-md px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">Create your account</h2>
                <p className="mt-2 text-gray-400">Join the AXIMO community to start blogging.</p>
              </div>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                {error && (
                  <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{error}</span>
                  </div>
                )}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="email">Email</label>
                  <input 
                    className="form-input block w-full rounded-md border-gray-700 bg-gray-900 text-white placeholder-gray-500 transition-all duration-300 ease-in-out focus:border-[#38e07b] focus:ring-2 focus:ring-[#38e07b]/50" 
                    id="email" 
                    name="email"
                    placeholder="you@example.com" 
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="username">Username</label>
                  <input 
                    className="form-input block w-full rounded-md border-gray-700 bg-gray-900 text-white placeholder-gray-500 transition-all duration-300 ease-in-out focus:border-[#38e07b] focus:ring-2 focus:ring-[#38e07b]/50" 
                    id="username" 
                    name="username"
                    placeholder="your_username" 
                    type="text"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="password">Password</label>
                  <input 
                    className="form-input block w-full rounded-md border-gray-700 bg-gray-900 text-white placeholder-gray-500 transition-all duration-300 ease-in-out focus:border-[#38e07b] focus:ring-2 focus:ring-[#38e07b]/50" 
                    id="password" 
                    name="password"
                    placeholder="••••••••" 
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300" htmlFor="password2">Confirm Password</label>
                  <input 
                    className="form-input block w-full rounded-md border-gray-700 bg-gray-900 text-white placeholder-gray-500 transition-all duration-300 ease-in-out focus:border-[#38e07b] focus:ring-2 focus:ring-[#38e07b]/50" 
                    id="password2" 
                    name="password2"
                    placeholder="••••••••" 
                    type="password"
                    value={formData.password2}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <button 
                  className="w-full rounded-md bg-[#38e07b] px-4 py-3 text-base font-bold text-[#111714] transition-colors hover:bg-[#45ff8d] focus:outline-none focus:ring-2 focus:ring-[#38e07b] focus:ring-offset-2 focus:ring-offset-[#111714] disabled:opacity-50 disabled:cursor-not-allowed" 
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mx-auto" />
                  ) : (
                    'Sign up'
                  )}
                </button>
              </form>
              
              <p className="text-center text-sm text-gray-400">
                Already have an account?
                <Link className="font-medium text-[#38e07b] underline-offset-4 transition-colors hover:text-[#45ff8d] hover:underline" to="/login"> Log in</Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Register;
