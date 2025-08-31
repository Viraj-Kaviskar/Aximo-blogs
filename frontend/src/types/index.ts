export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  bio: string;
  avatar: string | null;
  date_of_birth: string | null;
  website: string;
  location: string;
  followers_count: number;
  following_count: number;
  posts_count: number;
  created_at: string;
  updated_at: string;
}

export interface Blog {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  author: User;
  featured_image: string | null;
  tags: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  published_at: string;
  likes_count: number;
  comments_count: number;
  views: number;
  is_liked: boolean;
  comments: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  author: User;
  parent: number | null;
  created_at: string;
  updated_at: string;
  replies_count: number;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  password2: string;
  first_name?: string;
  last_name?: string;
}

export interface BlogFormData {
  title: string;
  content: string;
  featured_image?: string;
  tags?: string;
  is_published?: boolean;
}

export interface CommentFormData {
  content: string;
  parent?: number;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
