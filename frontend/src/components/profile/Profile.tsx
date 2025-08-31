import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { blogAPI } from '../../services/api';
import { Blog } from '../../types';
import { User, MapPin, Link as LinkIcon, Edit, BookOpen, Eye, X, Upload, Save, Trash2 } from 'lucide-react';

interface EditProfileData {
  bio: string;
  location: string;
  website: string;
  avatar?: File;
}

const Profile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [userBlogs, setUserBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<EditProfileData>({
    bio: '',
    location: '',
    website: '',
  });
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [editError, setEditError] = useState('');

  const fetchUserBlogs = useCallback(async () => {
    try {
      const response = await blogAPI.getBlogs({ author: user?.id });
      setUserBlogs(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching user blogs:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (user) {
      fetchUserBlogs();
      // Initialize edit form with current user data
      setEditFormData({
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
      });
    }
  }, [user, fetchUserBlogs]);

  const handleEditProfile = () => {
    setIsEditModalOpen(true);
    setEditFormData({
      bio: user?.bio || '',
      location: user?.location || '',
      website: user?.website || '',
    });
    setAvatarPreview(null);
    setEditError('');
  };

  const handleEditFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
    if (editError) setEditError('');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setEditFormData(prev => ({ ...prev, avatar: file }));
      setAvatarPreview(URL.createObjectURL(file));
      if (editError) setEditError('');
    }
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    setEditError('');

    try {
      // Update the user context with new data
      if (updateUser) {
        const updatedUserData = {
          bio: editFormData.bio,
          location: editFormData.location,
          website: editFormData.website,
          // For avatar, we'll use the preview URL for now
          // In a real implementation, you'd upload the file and get the URL
          ...(avatarPreview && { avatar: avatarPreview })
        };
        await updateUser(updatedUserData);
      }

      setIsEditModalOpen(false);
    } catch (err: any) {
      console.error('Failed to update profile:', err);
      setEditError('Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditFormData({
      bio: user?.bio || '',
      location: user?.location || '',
      website: user?.website || '',
    });
    setAvatarPreview(null);
    setEditError('');
  };

  const handleDeleteBlog = async (blogId: number) => {
    if (window.confirm('Are you sure you want to delete this blog? This action cannot be undone.')) {
      try {
        await blogAPI.deleteBlog(blogId);
        // Remove the deleted blog from the list
        setUserBlogs(prev => prev.filter(blog => blog.id !== blogId));
      } catch (error) {
        console.error('Failed to delete blog:', error);
        alert('Failed to delete blog. Please try again.');
      }
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-12 h-12 text-[#9eb7a8]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Profile Not Found</h2>
          <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">
            Please log in to view your profile.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#111714]">
      <div className="relative flex size-full min-h-screen flex-col dark group/design-root overflow-x-hidden" style={{fontFamily: '"Spline Sans", "Noto Sans", sans-serif'}}>
        <div className="flex h-full grow">
          <aside className="flex-shrink-0 w-80 p-6 sticky top-0 h-screen">
            <div className="flex h-full flex-col justify-between bg-[#111714]">
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-2">
                  <svg className="text-[#38e07b]" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                  </svg>
                  <span className="text-white text-xl font-bold">AXIMO</span>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="flex items-center gap-3 px-3 py-2 text-[#9eb7a8] hover:text-white hover:bg-[#1C2620] rounded-lg transition-colors" href="/">
                    <div className="text-white" data-icon="House" data-size="24px" data-weight="regular">
                      <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                        <path d="M218.83,103.77l-80-75.48a1.14,1.14,0,0,1-.11-.11,16,16,0,0,0-21.53,0l-.11.11L37.17,103.77A16,16,0,0,0,32,115.55V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V160h32v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V115.55A16,16,0,0,0,218.83,103.77ZM208,208H160V160a16,16,0,0,0-16-16H112a16,16,0,0,0-16,16v48H48V115.55l.11-.1L128,40l79.9,75.43.11.1Z"></path>
                      </svg>
                    </div>
                    <p className="text-sm font-medium leading-normal">Home</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2 text-[#9eb7a8] hover:text-white hover:bg-[#1C2620] rounded-lg transition-colors" href="/blogs">
                    <div className="text-white" data-icon="MagnifyingGlass" data-size="24px" data-weight="regular">
                      <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                        <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                      </svg>
                    </div>
                    <p className="text-sm font-medium leading-normal">Explore</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2 text-[#9eb7a8] hover:text-white hover:bg-[#1C2620] rounded-lg transition-colors" href="/create-blog">
                    <div className="text-white" data-icon="Bell" data-size="24px" data-weight="regular">
                      <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                        <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"></path>
                      </svg>
                    </div>
                    <p className="text-sm font-medium leading-normal">Write</p>
                  </a>
                  <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#29382f]" href="/profile">
                    <div className="text-white" data-icon="User" data-size="24px" data-weight="fill">
                      <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                        <path d="M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z"></path>
                      </svg>
                    </div>
                    <p className="text-white text-sm font-medium leading-normal">Profile</p>
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: `url("${user.avatar || 'https://via.placeholder.com/40x40'}"`}}></div>
                  <div className="flex flex-col">
                    <h1 className="text-white text-base font-medium leading-normal">{user.full_name}</h1>
                    <p className="text-[#9eb7a8] text-sm font-normal leading-normal">@{user.username}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1 bg-[#181F1B] rounded-l-3xl p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-6 mb-8">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-24 shrink-0" style={{backgroundImage: `url("${user.avatar || 'https://via.placeholder.com/96x96'}"`}}></div>
                <div>
                  <h1 className="text-white text-4xl font-bold leading-tight tracking-tight">{user.full_name}</h1>
                  <p className="text-[#9eb7a8] mt-1">@{user.username}</p>
                  <p className="text-white mt-3">{user.bio || 'Writer, designer, and dreamer. Exploring the intersections of technology and creativity.'}</p>
                  <div className="flex items-center gap-6 mt-4 text-[#9eb7a8] text-sm">
                    {user.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="text-white w-4 h-4" />
                        <span>{user.location}</span>
                      </div>
                    )}
                    {user.website && (
                      <a className="flex items-center gap-1.5 hover:text-[#38e07b]" href={user.website} target="_blank" rel="noopener noreferrer">
                        <LinkIcon className="text-white w-4 h-4" />
                        <span>{user.website.replace(/^https?:\/\//, '')}</span>
                      </a>
                    )}
                  </div>
                </div>
                <button
                  onClick={handleEditProfile}
                  className="flex ml-auto min-w-[120px] items-center justify-center rounded-full h-10 px-4 bg-[#29382f] text-white hover:bg-[#3d5245] text-sm font-bold leading-normal tracking-wide transition-colors"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  <span className="truncate">Edit Profile</span>
                </button>
              </div>

              <div className="border-b border-[#3d5245] mb-8">
                <nav className="flex -mb-px">
                  <a className="px-4 py-3 text-white border-b-2 border-[#38e07b] font-semibold" href="#my-blogs">My Blogs</a>
                  <a className="px-4 py-3 text-[#9eb7a8] hover:text-white" href="#saved-blogs">Saved Blogs</a>
                </nav>
              </div>

              <div className="space-y-6">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="w-12 h-12 border-4 border-[#38e07b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-white font-medium">Loading your stories...</p>
                  </div>
                ) : userBlogs.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-12 h-12 text-[#9eb7a8]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">No stories yet</h3>
                    <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">
                      Start writing your first story and share it with the world.
                    </p>
                    <a
                      href="/create-blog"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-[#38e07b] text-[#111714] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 font-bold"
                    >
                      <BookOpen className="w-5 h-5" />
                      <span>Write Your First Story</span>
                    </a>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {userBlogs.map((blog) => (
                      <div key={blog.id} className="bg-[#1C2620] rounded-2xl overflow-hidden group">
                        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover group-hover:scale-105 transition-transform duration-300" 
                             style={{backgroundImage: `url("${blog.featured_image || 'https://via.placeholder.com/400x225/1a221d/9eb7a8?text=No+Image'}")`}}>
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                          {blog.tags && (
                            <div className="flex items-center gap-2 text-xs">
                              {blog.tags.split(',').slice(0, 2).map((tag, index) => (
                                <span key={index} className="bg-[#29382f] text-[#9eb7a8] px-2 py-1 rounded-full">
                                  {tag.trim()}
                                </span>
                              ))}
                            </div>
                          )}
                          <h3 className="text-white text-xl font-bold leading-snug">{blog.title}</h3>
                          <p className="text-[#9eb7a8] text-sm font-normal leading-relaxed flex-grow">
                            {blog.excerpt || blog.content.substring(0, 120)}...
                          </p>
                          <div className="border-t border-[#29382f] pt-4 flex items-center justify-between text-sm text-[#9eb7a8]">
                            <div className="flex items-center gap-2">
                              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6" 
                                   style={{backgroundImage: `url("${blog.author.avatar || 'https://via.placeholder.com/24x24/38e07b/111714?text=' + blog.author.full_name.charAt(0)}")`}}>
                              </div>
                              <span>{blog.author.full_name}</span>
                              <span>·</span>
                              <span>{new Date(blog.published_at).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                              </svg>
                              <span>{blog.likes_count || 0}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 pt-2">
                            <Link 
                              to={`/blogs/${blog.id}`}
                              className="flex-1 text-center py-2 px-4 bg-[#38e07b] text-[#111714] rounded-lg hover:bg-[#45ff8d] transition-colors font-semibold"
                            >
                              Read Story
                            </Link>
                            <Link 
                              to={`/edit-blog/${blog.id}`}
                              className="py-2 px-4 bg-[#29382f] text-white rounded-lg hover:bg-[#3d5245] transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <button 
                              onClick={() => handleDeleteBlog(blog.id)}
                              className="py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2620] rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Edit Profile</h2>
              <button
                onClick={closeEditModal}
                className="text-[#9eb7a8] hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {editError && (
              <div className="mb-6 bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
                <span className="text-sm">{editError}</span>
              </div>
            )}

            <div className="space-y-6">
              {/* Avatar Upload */}
              <div>
                <label className="block text-sm font-medium text-white mb-3">Profile Picture</label>
                <div className="flex items-center gap-4">
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-20"
                       style={{backgroundImage: `url("${avatarPreview || user.avatar || 'https://via.placeholder.com/80x80'}"`}}>
                  </div>
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                      id="avatar-upload"
                    />
                    <label
                      htmlFor="avatar-upload"
                      className="flex items-center gap-2 px-4 py-2 bg-[#29382f] text-white rounded-lg hover:bg-[#3d5245] transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Upload New</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={editFormData.bio}
                  onChange={handleEditFormChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-[#29382f] border border-[#3d5245] rounded-lg text-white placeholder-[#9eb7a8] focus:border-[#38e07b] focus:ring-[#38e07b] transition-all resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  value={editFormData.location}
                  onChange={handleEditFormChange}
                  className="w-full px-4 py-3 bg-[#29382f] border border-[#3d5245] rounded-lg text-white placeholder-[#9eb7a8] focus:border-[#38e07b] focus:ring-[#38e07b] transition-all"
                  placeholder="Where are you located?"
                />
              </div>

              {/* Website */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Website</label>
                <input
                  type="url"
                  name="website"
                  value={editFormData.website}
                  onChange={handleEditFormChange}
                  className="w-full px-4 py-3 bg-[#29382f] border border-[#3d5245] rounded-lg text-white placeholder-[#9eb7a8] focus:border-[#38e07b] focus:ring-[#38e07b] transition-all"
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-4 mt-8">
              <button
                onClick={closeEditModal}
                className="px-6 py-3 text-[#9eb7a8] hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-3 bg-[#38e07b] text-[#111714] rounded-lg hover:bg-[#45ff8d] transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {isSaving ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
