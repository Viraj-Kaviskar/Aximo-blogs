from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import AuthViewSet, RegisterView, UserViewSet, BlogViewSet, CommentViewSet

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'blogs', BlogViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('auth/login/', AuthViewSet.as_view(), name='auth_login'),
    path('auth/register/', RegisterView.as_view(), name='auth_register'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Nested comments for blogs
    path('blogs/<int:blog_pk>/comments/', CommentViewSet.as_view({'get': 'list', 'post': 'create'}), name='blog-comments'),
    path('blogs/<int:blog_pk>/comments/<int:pk>/', CommentViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'}), name='blog-comment-detail'),
    path('blogs/<int:blog_pk>/comments/<int:pk>/replies/', CommentViewSet.as_view({'get': 'replies'}), name='comment-replies'),
]
