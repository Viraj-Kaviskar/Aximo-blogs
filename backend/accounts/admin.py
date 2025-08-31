from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils.html import format_html
from django.urls import reverse
from django.utils.safestring import mark_safe
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = [
        'username', 'email', 'full_name', 'is_staff', 'is_active', 
        'followers_count', 'posts_count', 'date_joined', 'last_login', 'user_actions'
    ]
    list_filter = [
        'is_staff', 'is_active', 'is_superuser', 'date_joined', 'last_login'
    ]
    search_fields = [
        'username', 'email', 'first_name', 'last_name', 'bio'
    ]
    readonly_fields = [
        'created_at', 'updated_at', 'followers_count', 'posts_count', 
        'last_login', 'date_joined'
    ]
    list_per_page = 25
    list_editable = ['is_active', 'is_staff']
    actions = [
        'activate_users', 'deactivate_users', 'make_staff', 'remove_staff',
        'delete_selected_users'
    ]
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('username', 'password', 'email', 'first_name', 'last_name')
        }),
        ('Profile Information', {
            'fields': ('bio', 'avatar', 'date_of_birth', 'website', 'location'),
            'classes': ('collapse',)
        }),
        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),
            'classes': ('collapse',)
        }),
        ('Important Dates', {
            'fields': ('last_login', 'date_joined', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
        ('Statistics', {
            'fields': ('followers_count', 'posts_count'),
            'classes': ('collapse',)
        }),
    )
    
    add_fieldsets = (
        ('Basic Information', {
            'fields': ('username', 'email', 'password1', 'password2')
        }),
        ('Personal Information', {
            'fields': ('first_name', 'last_name', 'bio', 'avatar', 'date_of_birth', 'website', 'location'),
            'classes': ('collapse',)
        }),
        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),
            'classes': ('collapse',)
        }),
    )
    
    def full_name(self, obj):
        name = obj.get_full_name()
        if name:
            return format_html('<strong>{}</strong>', name)
        return format_html('<em style="color: #666;">{}</em>', obj.username)
    full_name.short_description = 'Full Name'
    
    def followers_count(self, obj):
        count = obj.get_followers_count()
        if count > 0:
            return format_html('<span style="color: green; font-weight: bold;">{}</span>', count)
        return count
    followers_count.short_description = 'Followers'
    
    def posts_count(self, obj):
        count = obj.get_posts_count()
        if count > 0:
            return format_html('<span style="color: blue; font-weight: bold;">{}</span>', count)
        return count
    posts_count.short_description = 'Posts'
    
    def user_actions(self, obj):
        actions_html = []
        
        # View profile link
        actions_html.append(
            f'<a href="{reverse("admin:accounts_user_change", args=[obj.id])}" style="color: #007cba; text-decoration: none; margin-right: 10px;">'
            f'<span style="font-size: 12px;">👤 Profile</span></a>'
        )
        
        # View blogs link
        if obj.get_posts_count() > 0:
            actions_html.append(
                f'<a href="{reverse("admin:blogs_blog_changelist")}?author__id__exact={obj.id}" style="color: #007cba; text-decoration: none; margin-right: 10px;">'
                f'<span style="font-size: 12px;">📝 Blogs</span></a>'
            )
        
        # View comments link
        actions_html.append(
            f'<a href="{reverse("admin:blogs_comment_changelist")}?author__id__exact={obj.id}" style="color: #007cba; text-decoration: none; margin-right: 10px;">'
            f'<span style="font-size: 12px;">💬 Comments</span></a>'
        )
        
        # Delete link
        actions_html.append(
            f'<a href="{reverse("admin:accounts_user_delete", args=[obj.id])}" style="color: #dc3545; text-decoration: none;">'
            f'<span style="font-size: 12px;">🗑️ Delete</span></a>'
        )
        
        return mark_safe(''.join(actions_html))
    user_actions.short_description = 'Actions'
    
    def activate_users(self, request, queryset):
        updated = queryset.update(is_active=True)
        self.message_user(request, f'{updated} user(s) have been activated successfully.')
    activate_users.short_description = "Activate selected users"
    
    def deactivate_users(self, request, queryset):
        updated = queryset.update(is_active=False)
        self.message_user(request, f'{updated} user(s) have been deactivated successfully.')
    deactivate_users.short_description = "Deactivate selected users"
    
    def make_staff(self, request, queryset):
        updated = queryset.update(is_staff=True)
        self.message_user(request, f'{updated} user(s) have been granted staff privileges.')
    make_staff.short_description = "Grant staff privileges to selected users"
    
    def remove_staff(self, request, queryset):
        updated = queryset.update(is_staff=False)
        self.message_user(request, f'{updated} user(s) have had staff privileges revoked.')
    remove_staff.short_description = "Revoke staff privileges from selected users"
    
    def delete_selected_users(self, request, queryset):
        # Don't allow deletion of superusers
        superusers = queryset.filter(is_superuser=True)
        if superusers.exists():
            self.message_user(
                request, 
                f'Cannot delete superusers: {", ".join([u.username for u in superusers])}',
                level='ERROR'
            )
            return
        
        count = queryset.count()
        queryset.delete()
        self.message_user(request, f'{count} user(s) have been deleted successfully.')
    delete_selected_users.short_description = "Delete selected users"
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.select_related().prefetch_related('blogs', 'comments', 'followers', 'following')
