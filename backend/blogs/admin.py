from django.contrib import admin
from django.utils.html import format_html
from django.urls import reverse
from django.http import HttpResponseRedirect
from django.contrib import messages
from django.utils.safestring import mark_safe
from django.db.models import Count, Q, Sum
from django.utils import timezone
from datetime import timedelta
from .models import Blog, Comment


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = [
        'title', 'author', 'is_published', 'created_at', 'published_at',
        'likes_count', 'comments_count', 'views', 'tags_display', 'blog_actions'
    ]
    list_filter = [
        'is_published', 'created_at', 'published_at', 'author', 'tags'
    ]
    search_fields = ['title', 'content', 'excerpt', 'author__username', 'author__email', 'tags']
    prepopulated_fields = {'excerpt': ('title',)}
    readonly_fields = ['created_at', 'updated_at', 'views', 'likes_count', 'comments_count']
    date_hierarchy = 'created_at'
    list_per_page = 25
    list_editable = ['is_published']
    actions = ['publish_blogs', 'unpublish_blogs', 'delete_selected_blogs', 'approve_comments']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'content', 'excerpt', 'featured_image', 'tags')
        }),
        ('Publication', {
            'fields': ('is_published', 'published_at'),
            'classes': ('collapse',)
        }),
        ('Author & Metadata', {
            'fields': ('author', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
        ('Statistics', {
            'fields': ('views', 'likes_count', 'comments_count'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.select_related('author').prefetch_related('likes', 'comments')
    
    def changelist_view(self, request, extra_context=None):
        # Add statistics to the changelist view
        extra_context = extra_context or {}
        
        # Get statistics
        total_blogs = Blog.objects.count()
        published_blogs = Blog.objects.filter(is_published=True).count()
        draft_blogs = Blog.objects.filter(is_published=False).count()
        recent_blogs = Blog.objects.filter(created_at__gte=timezone.now() - timedelta(days=7)).count()
        total_views = Blog.objects.aggregate(total_views=Sum('views'))['total_views'] or 0
        total_likes = Blog.objects.aggregate(total_likes=Count('likes'))['total_likes'] or 0
        
        extra_context.update({
            'total_blogs': total_blogs,
            'published_blogs': published_blogs,
            'draft_blogs': draft_blogs,
            'recent_blogs': recent_blogs,
            'total_views': total_views,
            'total_likes': total_likes,
        })
        
        return super().changelist_view(request, extra_context)
    
    def likes_count(self, obj):
        count = obj.get_likes_count()
        return format_html('<span style="color: green;">{}</span>', count)
    likes_count.short_description = 'Likes'
    
    def comments_count(self, obj):
        count = obj.get_comments_count()
        return format_html('<span style="color: blue;">{}</span>', count)
    comments_count.short_description = 'Comments'
    
    def tags_display(self, obj):
        if obj.tags:
            tags = obj.tags.split(',')
            tag_html = []
            for tag in tags[:3]:  # Show first 3 tags
                tag_html.append(f'<span style="background: #e1f5fe; padding: 2px 6px; border-radius: 3px; font-size: 11px;">{tag.strip()}</span>')
            if len(tags) > 3:
                tag_html.append(f'<span style="color: #666;">+{len(tags)-3} more</span>')
            return mark_safe(' '.join(tag_html))
        return '-'
    tags_display.short_description = 'Tags'
    
    def blog_actions(self, obj):
        actions_html = []
        
        # View blog link
        if obj.is_published:
            actions_html.append(
                f'<a href="/blogs/{obj.id}/" target="_blank" style="color: #007cba; text-decoration: none; margin-right: 10px;">'
                f'<span style="font-size: 12px;">👁️ View</span></a>'
            )
        
        # Edit link
        actions_html.append(
            f'<a href="{reverse("admin:blogs_blog_change", args=[obj.id])}" style="color: #007cba; text-decoration: none; margin-right: 10px;">'
            f'<span style="font-size: 12px;">✏️ Edit</span></a>'
        )
        
        # Delete link
        actions_html.append(
            f'<a href="{reverse("admin:blogs_blog_delete", args=[obj.id])}" style="color: #dc3545; text-decoration: none;">'
            f'<span style="font-size: 12px;">🗑️ Delete</span></a>'
        )
        
        return mark_safe(''.join(actions_html))
    blog_actions.short_description = 'Actions'
    
    def publish_blogs(self, request, queryset):
        updated = queryset.update(is_published=True)
        self.message_user(request, f'{updated} blog(s) have been published successfully.')
    publish_blogs.short_description = "Publish selected blogs"
    
    def unpublish_blogs(self, request, queryset):
        updated = queryset.update(is_published=False)
        self.message_user(request, f'{updated} blog(s) have been unpublished successfully.')
    unpublish_blogs.short_description = "Unpublish selected blogs"
    
    def delete_selected_blogs(self, request, queryset):
        count = queryset.count()
        queryset.delete()
        self.message_user(request, f'{count} blog(s) have been deleted successfully.')
    delete_selected_blogs.short_description = "Delete selected blogs"
    
    def approve_comments(self, request, queryset):
        for blog in queryset:
            blog.comments.filter(is_approved=False).update(is_approved=True)
        self.message_user(request, f'Comments for {queryset.count()} blog(s) have been approved.')
    approve_comments.short_description = "Approve all comments for selected blogs"
    
    def save_model(self, request, obj, form, change):
        if not change:  # New blog
            obj.author = request.user
        super().save_model(request, obj, form, change)


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = [
        'content_preview', 'author', 'blog_title', 'created_at', 
        'is_approved', 'parent_comment', 'replies_count'
    ]
    list_filter = [
        'is_approved', 'created_at', 'author', 'blog__title'
    ]
    search_fields = [
        'content', 'author__username', 'author__email', 
        'blog__title', 'blog__content'
    ]
    readonly_fields = ['created_at', 'updated_at', 'replies_count']
    date_hierarchy = 'created_at'
    list_per_page = 25
    list_editable = ['is_approved']
    actions = ['approve_comments', 'disapprove_comments', 'delete_selected_comments']
    
    fieldsets = (
        ('Comment Content', {
            'fields': ('content', 'blog', 'parent')
        }),
        ('Author & Metadata', {
            'fields': ('author', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
        ('Moderation', {
            'fields': ('is_approved', 'replies_count'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.select_related('author', 'blog', 'parent').prefetch_related('replies')
    
    def changelist_view(self, request, extra_context=None):
        # Add statistics to the changelist view
        extra_context = extra_context or {}
        
        # Get statistics
        total_comments = Comment.objects.count()
        approved_comments = Comment.objects.filter(is_approved=True).count()
        pending_comments = Comment.objects.filter(is_approved=False).count()
        recent_comments = Comment.objects.filter(created_at__gte=timezone.now() - timedelta(days=7)).count()
        
        extra_context.update({
            'total_comments': total_comments,
            'approved_comments': approved_comments,
            'pending_comments': pending_comments,
            'recent_comments': recent_comments,
        })
        
        return super().changelist_view(request, extra_context)
    
    def content_preview(self, obj):
        content = obj.content[:100] + '...' if len(obj.content) > 100 else obj.content
        return format_html('<div style="max-width: 300px;">{}</div>', content)
    content_preview.short_description = 'Content Preview'
    
    def blog_title(self, obj):
        return format_html(
            '<a href="{}" target="_blank">{}</a>',
            reverse('admin:blogs_blog_change', args=[obj.blog.id]),
            obj.blog.title
        )
    blog_title.short_description = 'Blog'
    
    def parent_comment(self, obj):
        if obj.parent:
            return format_html(
                '<a href="{}" target="_blank">{}</a>',
                reverse('admin:blogs_comment_change', args=[obj.parent.id]),
                obj.parent.content[:50] + '...' if len(obj.parent.content) > 50 else obj.parent.content
            )
        return '-'
    parent_comment.short_description = 'Parent Comment'
    
    def replies_count(self, obj):
        count = obj.get_replies_count()
        if count > 0:
            return format_html('<span style="color: blue;">{}</span>', count)
        return count
    replies_count.short_description = 'Replies'
    
    def approve_comments(self, request, queryset):
        updated = queryset.update(is_approved=True)
        self.message_user(request, f'{updated} comment(s) have been approved successfully.')
    approve_comments.short_description = "Approve selected comments"
    
    def disapprove_comments(self, request, queryset):
        updated = queryset.update(is_approved=False)
        self.message_user(request, f'{updated} comment(s) have been disapproved successfully.')
    disapprove_comments.short_description = "Disapprove selected comments"
    
    def delete_selected_comments(self, request, queryset):
        count = queryset.count()
        queryset.delete()
        self.message_user(request, f'{count} comment(s) have been deleted successfully.')
    delete_selected_comments.short_description = "Delete selected comments"
