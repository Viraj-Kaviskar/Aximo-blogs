# AXIMO - Modern Blog Platform

A modern blog platform built with React frontend and Django backend, featuring a clean, minimalist design inspired by Gumroad with advanced rich text editing capabilities.
## Features

### User Management
- User registration and authentication
- JWT-based authentication
- User profiles with follow/unfollow functionality
- Password reset functionality

### Blog Features
- Create, edit, and delete blog posts
- Advanced rich text editor with formatting options
- Text customization (Bold, Italic, Underline, Strikethrough)
- Font size adjustment (12px to 32px)
- Text color selection with color picker
- Text alignment (Left, Center, Right)
- Bullet and numbered lists
- Quote and code block insertion
- Link and image insertion
- Like and comment on posts
- Follow other authors
- Search and filter posts
- File upload for blog images

### UI/UX
- Responsive design with Tailwind CSS
- Gumroad-inspired minimalist aesthetic
- Modern animations and transitions
- Fade-in, slide-in, bounce, and float animations
- Smooth hover effects and transitions
- Professional color scheme and typography

## Tech Stack

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Tailwind CSS for styling
- React Hook Form for form handling
- React Query for state management

### Backend
- Django 4.2
- Django REST Framework
- Django CORS Headers
- JWT Authentication
- PostgreSQL database
- Django Admin Panel

## Project Structure

```
blog-platform/
├── frontend/          # React application
├── backend/           # Django application
├── requirements.txt   # Python dependencies
└── README.md         # This file
```

## Setup Instructions

### Backend Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Set up database:
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```

4. Create superuser:
```bash
python manage.py createsuperuser
```

5. Run development server:
```bash
python manage.py runserver
```

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm start
```

## Environment Variables

Create a `.env` file in the backend directory:

```
DEBUG=True
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/blogdb
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile

### Blogs
- `GET /api/blogs/` - List all blogs
- `POST /api/blogs/` - Create new blog
- `GET /api/blogs/{id}/` - Get specific blog
- `PUT /api/blogs/{id}/` - Update blog
- `DELETE /api/blogs/{id}/` - Delete blog

### Comments
- `GET /api/blogs/{id}/comments/` - Get blog comments
- `POST /api/blogs/{id}/comments/` - Add comment

### Likes
- `POST /api/blogs/{id}/like/` - Like/unlike blog

### Follow
- `POST /api/users/{id}/follow/` - Follow/unfollow user

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
