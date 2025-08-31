import axios from 'axios';

const resolveApiBaseUrl = (): string => {
  const envUrl = process.env.REACT_APP_API_BASE_URL;
  if (envUrl && envUrl.trim()) return envUrl.trim();
  try {
    const host = window.location.hostname || 'localhost';
    return `http://${host}:8000/api`;
  } catch {
    // Fallback for non-browser contexts
    return 'http://localhost:8000/api';
  }
};

const API_BASE_URL = resolveApiBaseUrl();

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
            refresh: refreshToken,
          });
          
          const { access } = response.data;
          localStorage.setItem('access_token', access);
          
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/auth/login/', credentials),
  
  register: (userData: {
    username: string;
    email: string;
    password: string;
    password2: string;
    first_name?: string;
    last_name?: string;
  }) => api.post('/auth/register/', userData),
  
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
  },
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile/'),
  
  updateProfile: (data: any) => api.patch('/users/update_profile/', data),
  
  getUser: (id: number) => api.get(`/users/${id}/`),
  
  followUser: (id: number) => api.post(`/users/${id}/follow/`),
  
  searchUsers: (query: string) => api.get(`/users/?search=${query}`),
};

// Blog API
export const blogAPI = {
  getBlogs: (params?: {
    search?: string;
    author?: number;
    tags?: string;
    ordering?: string;
    page?: number;
  }) => api.get('/blogs/', { params }),
  
  getBlog: (id: number) => api.get(`/blogs/${id}/`),
  
  createBlog: (data: FormData | {
    title: string;
    content: string;
    excerpt?: string;
    featured_image?: string;
    tags?: string;
    is_published?: boolean;
  }) => {
    if (data instanceof FormData) {
      return api.post('/blogs/', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    } else {
      return api.post('/blogs/', data);
    }
  },
  
  updateBlog: (id: number, data: FormData | any) => {
    if (data instanceof FormData) {
      return api.put(`/blogs/${id}/`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    } else {
      return api.put(`/blogs/${id}/`, data);
    }
  },
  
  deleteBlog: (id: number) => api.delete(`/blogs/${id}/`),
  
  likeBlog: (id: number) => api.post(`/blogs/${id}/like/`),
  
  getComments: (id: number) => api.get(`/blogs/${id}/comments/`),
  
  addComment: (id: number, data: { content: string; parent?: number }) =>
    api.post(`/blogs/${id}/add_comment/`, data),
  
  viewBlog: (id: number) => api.get(`/blogs/${id}/view/`),
};

// Comment API
export const commentAPI = {
  getReplies: (blogId: number, commentId: number) =>
    api.get(`/blogs/${blogId}/comments/${commentId}/replies/`),
  
  updateComment: (blogId: number, commentId: number, data: any) =>
    api.put(`/blogs/${blogId}/comments/${commentId}/`, data),
  
  deleteComment: (blogId: number, commentId: number) =>
    api.delete(`/blogs/${blogId}/comments/${commentId}/`),
};

export default api;
