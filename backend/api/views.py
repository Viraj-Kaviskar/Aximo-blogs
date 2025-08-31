from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.shortcuts import get_object_or_404
from django.db.models import Q
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .serializers import (
    UserSerializer, UserRegistrationSerializer, BlogSerializer,
    BlogCreateSerializer, BlogUpdateSerializer, CommentSerializer,
    CommentCreateSerializer
)
from blogs.models import Blog, Comment
from django.contrib.auth import get_user_model

User = get_user_model()


class AuthViewSet(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        
        if not username or not password:
            return Response(
                {'error': 'Please provide both username and password'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        user = authenticate(username=username, password=password)
        
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            })
        else:
            return Response(
                {'error': 'Invalid credentials'},
                status=status.HTTP_401_UNAUTHORIZED
            )


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [SearchFilter]
    search_fields = ['username', 'first_name', 'last_name', 'bio']

    def get_queryset(self):
        queryset = User.objects.all()
        if self.action == 'list':
            # Only show published users in list view
            queryset = queryset.filter(is_active=True)
        return queryset

    @action(detail=True, methods=['post'])
    def follow(self, request, pk=None):
        user_to_follow = self.get_object()
        current_user = request.user
        
        if current_user == user_to_follow:
            return Response(
                {'error': 'You cannot follow yourself'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if current_user in user_to_follow.followers.all():
            user_to_follow.followers.remove(current_user)
            return Response({'message': 'Unfollowed successfully'})
        else:
            user_to_follow.followers.add(current_user)
            return Response({'message': 'Followed successfully'})

    @action(detail=False, methods=['get'])
    def profile(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

    @action(detail=False, methods=['put', 'patch'])
    def update_profile(self, request):
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class BlogViewSet(viewsets.ModelViewSet):
    queryset = Blog.objects.filter(is_published=True)
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['author', 'tags', 'is_published']
    search_fields = ['title', 'content', 'excerpt']
    ordering_fields = ['created_at', 'published_at', 'likes_count', 'views']
    ordering = ['-published_at']

    def get_serializer_class(self):
        if self.action == 'create':
            return BlogCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return BlogUpdateSerializer
        return BlogSerializer

    def get_queryset(self):
        queryset = Blog.objects.filter(is_published=True)
        if self.action == 'list':
            # Include author details for list view
            queryset = queryset.select_related('author')
        return queryset

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        blog = self.get_object()
        user = request.user
        
        if user in blog.likes.all():
            blog.likes.remove(user)
            return Response({'message': 'Unliked successfully'})
        else:
            blog.likes.add(user)
            return Response({'message': 'Liked successfully'})

    @action(detail=True, methods=['get'])
    def comments(self, request, pk=None):
        blog = self.get_object()
        comments = blog.comments.filter(parent=None)  # Only top-level comments
        serializer = CommentSerializer(comments, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def add_comment(self, request, pk=None):
        blog = self.get_object()
        serializer = CommentCreateSerializer(
            data=request.data,
            context={'request': request, 'blog': blog}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get'])
    def view(self, request, pk=None):
        blog = self.get_object()
        blog.views += 1
        blog.save()
        return Response({'message': 'View counted'})


class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.filter(is_approved=True)
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        blog_id = self.kwargs.get('blog_pk')
        if blog_id:
            return Comment.objects.filter(blog_id=blog_id, is_approved=True)
        return Comment.objects.filter(is_approved=True)

    def perform_create(self, serializer):
        blog_id = self.kwargs.get('blog_pk')
        blog = get_object_or_404(Blog, id=blog_id)
        serializer.save(author=self.request.user, blog=blog)

    @action(detail=True, methods=['get'])
    def replies(self, request, pk=None, blog_pk=None):
        comment = self.get_object()
        replies = comment.replies.filter(is_approved=True)
        serializer = CommentSerializer(replies, many=True)
        return Response(serializer.data)
