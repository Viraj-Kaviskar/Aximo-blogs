from django.contrib import admin
from django.contrib.admin import AdminSite
from django.utils.html import format_html


class BlogAdminSite(AdminSite):
    site_header = 'AXIMO Admin Panel'
    site_title = 'AXIMO Admin'
    index_title = 'Welcome to AXIMO Administration'
    site_url = '/'
    
    def index(self, request, extra_context=None):
        extra_context = extra_context or {}
        extra_context.update({
            'title': 'AXIMO Dashboard',
            'subtitle': 'Manage your blog platform',
        })
        return super().index(request, extra_context)


# Create custom admin site instance
admin_site = BlogAdminSite(name='aximo_admin')

# Register the default admin site
admin.site.site_header = 'AXIMO Admin Panel'
admin.site.site_title = 'AXIMO Admin'
admin.site.index_title = 'Welcome to AXIMO Administration'
admin.site.site_url = '/'

# Custom admin actions
def get_admin_actions():
    return {
        'blog_actions': {
            'publish_blogs': 'Publish selected blogs',
            'unpublish_blogs': 'Unpublish selected blogs',
            'delete_selected_blogs': 'Delete selected blogs',
            'approve_comments': 'Approve all comments for selected blogs',
        },
        'user_actions': {
            'activate_users': 'Activate selected users',
            'deactivate_users': 'Deactivate selected users',
            'make_staff': 'Grant staff privileges to selected users',
            'remove_staff': 'Revoke staff privileges from selected users',
            'delete_selected_users': 'Delete selected users',
        },
        'comment_actions': {
            'approve_comments': 'Approve selected comments',
            'disapprove_comments': 'Disapprove selected comments',
            'delete_selected_comments': 'Delete selected comments',
        }
    }
