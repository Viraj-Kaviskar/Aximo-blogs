import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { blogAPI, userAPI } from '../../services/api';
import { Blog, Comment } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { Heart, MessageCircle, Eye, Tag, Send, Bookmark, Edit, Trash2 } from 'lucide-react';
import Header from '../Header';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const fetchBlog = useCallback(async () => {
    setLoading(true);
    try {
      const blogResponse = await blogAPI.getBlog(parseInt(id!));
      setBlog(blogResponse.data);
      setLikesCount(blogResponse.data.likes_count || 0);
      setIsLiked(blogResponse.data.is_liked || false);
      setFollowersCount(blogResponse.data.author.followers_count || 0);
      setIsFollowing(blogResponse.data.author.is_followed_by_user || false);

      const commentsResponse = await blogAPI.getComments(parseInt(id!));
      setComments(commentsResponse.data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch blog or comments:', err);
      setError('Failed to load story. Please try again later.');
      setBlog(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      // For now, we'll just toggle the local state since unlikeBlog doesn't exist
      // In a real implementation, you'd have both like and unlike endpoints
      if (isLiked) {
        setLikesCount(prev => prev - 1);
      } else {
        await blogAPI.likeBlog(parseInt(id!));
        setLikesCount(prev => prev + 1);
      }
      setIsLiked(prev => !prev);
    } catch (err) {
      console.error('Failed to toggle like:', err);
    }
  };

  const handleFollow = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      // For now, we'll just toggle the local state since unfollowUser doesn't exist
      // In a real implementation, you'd have both follow and unfollow endpoints
      if (isFollowing) {
        setFollowersCount(prev => prev - 1);
      } else {
        await userAPI.followUser(blog!.author.id);
        setFollowersCount(prev => prev + 1);
      }
      setIsFollowing(prev => !prev);
    } catch (err) {
      console.error('Failed to toggle follow:', err);
    }
  };

  const handleBookmark = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      // For now, we'll just toggle the local state since unlikeBlog doesn't exist
      // In a real implementation, this would be an API call to bookmark/unbookmark
      setIsBookmarked(prev => !prev);
    } catch (err) {
      console.error('Failed to toggle bookmark:', err);
    }
  };

  const handleDeleteBlog = async () => {
    if (window.confirm('Are you sure you want to delete this blog? This action cannot be undone.')) {
      try {
        await blogAPI.deleteBlog(parseInt(id!));
        navigate('/blogs');
      } catch (error) {
        console.error('Failed to delete blog:', error);
        alert('Failed to delete blog. Please try again.');
      }
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await blogAPI.addComment(parseInt(id!), { content: newComment });
      setComments(prev => [...prev, response.data]);
      setNewComment('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38e07b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-medium">Loading story...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-[#111714] flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-6">
            <Eye className="w-12 h-12 text-[#9eb7a8]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Story Not Found</h2>
          <p className="text-[#9eb7a8] mb-8 max-w-md mx-auto">
            {error || 'The story you\'re looking for doesn\'t exist.'}
          </p>
          <button
            onClick={() => navigate('/blogs')}
            className="px-8 py-3 bg-[#38e07b] text-[#111714] rounded-xl hover:bg-[#45ff8d] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-bold"
          >
            Back to Stories
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#111714]">
      <div className="relative flex size-full min-h-screen flex-col text-white dark group/design-root overflow-x-hidden" style={{fontFamily: '"Spline Sans", "Noto Sans", sans-serif'}}>
        <div className="flex h-full grow flex-col">
          <Header />

          <main className="px-40 flex flex-1 justify-center py-10">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-400">
                <button
                  onClick={() => navigate('/blogs')}
                  className="hover:text-white transition-colors"
                >
                  Blog
                </button>
                <span>/</span>
                <span className="text-white">{blog.title}</span>
              </div>
              <h1 className="text-white tracking-tighter text-4xl md:text-5xl font-bold leading-tight pt-8 pb-4">{blog.title}</h1>
              <p className="text-gray-400 text-sm font-normal leading-normal pb-6">Published on {new Date(blog.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} • 10 min read</p>

              {blog.featured_image && (
                <div className="w-full rounded-2xl overflow-hidden mb-8">
                  <div className="w-full bg-center bg-no-repeat bg-cover min-h-96" style={{backgroundImage: `url("${blog.featured_image}")`}}></div>
                </div>
              )}

              <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-6">
                <div
                  className="text-gray-300 leading-relaxed text-lg"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
              </div>

              {blog.tags && (
                <div className="flex flex-wrap gap-2 py-6 border-y border-[#29382f] my-8">
                  {blog.tags.split(',').map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-[#1c2620] text-[#38e07b] text-sm font-medium rounded-full"
                    >
                      <Tag className="w-3 h-3" />
                      <span>{tag.trim()}</span>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2 py-6 border-y border-[#29382f] my-8">
                <button
                  onClick={handleLike}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-colors ${
                    isLiked
                      ? 'bg-[#38e07b]/20 text-[#38e07b]'
                      : 'bg-[#1c2620] text-[#9eb7a8] hover:bg-[#29382f]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span className="text-sm font-bold">{likesCount}</span>
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#1c2620] text-[#9eb7a8] hover:bg-[#29382f] transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm font-bold">{comments.length}</span>
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#1c2620] text-[#9eb7a8] hover:bg-[#29382f] transition-colors">
                  <Eye className="w-5 h-5" />
                  <span className="text-sm font-bold">{blog.views}</span>
                </button>
                <button
                  onClick={handleBookmark}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-colors ${
                    isBookmarked
                      ? 'bg-[#38e07b]/20 text-[#38e07b]'
                      : 'bg-[#1c2620] text-[#9eb7a8] hover:bg-[#29382f]'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span className="text-sm font-bold">{isBookmarked ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <div className="flex flex-col gap-6 rounded-2xl bg-[#1c2620] p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-24 h-24" style={{backgroundImage: `url("${blog.author.avatar || 'https://via.placeholder.com/96x96'}"`}}></div>
                    <div className="flex flex-col justify-center">
                      <p className="text-white text-xl font-bold">{blog.author.full_name}</p>
                      <p className="text-gray-400 text-sm">{blog.author.bio || 'Writer and storyteller.'}</p>
                    </div>
                  </div>
                  {isAuthenticated && user && blog.author.id !== user.id ? (
                    <button
                      onClick={handleFollow}
                      className={`flex-shrink-0 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 font-bold leading-normal tracking-wide transition-all ${
                        isFollowing
                          ? 'bg-[#29382f] text-white hover:bg-[#3d5245]'
                          : 'bg-[#38e07b] text-[#111714] hover:bg-opacity-80'
                      }`}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </button>
                  ) : isAuthenticated && user && blog.author.id === user.id && (
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/edit-blog/${blog.id}`}
                        className="flex items-center gap-2 px-4 py-2 bg-[#38e07b] text-[#111714] rounded-lg hover:bg-[#45ff8d] transition-colors font-semibold"
                      >
                        <Edit className="w-4 h-4" />
                        Edit Story
                      </Link>
                      <button
                        onClick={handleDeleteBlog}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1 rounded-lg border border-[#3d5245] p-4">
                    <p className="text-white tracking-tight text-3xl font-bold">{followersCount}</p>
                    <p className="text-gray-400 text-sm">Followers</p>
                  </div>
                  <div className="flex flex-col gap-1 rounded-lg border border-[#3d5245] p-4">
                    <p className="text-white tracking-tight text-3xl font-bold">{blog.author.posts_count || 0}</p>
                    <p className="text-gray-400 text-sm">Posts</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="text-white text-2xl font-bold tracking-tight mb-6">Comments ({comments.length})</h3>

                {/* Add Comment */}
                {isAuthenticated ? (
                  <form onSubmit={handleComment} className="mb-8">
                    <div className="relative">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share your thoughts..."
                        rows={3}
                        className="w-full px-4 py-3 bg-[#1c2620] border border-[#3d5245] rounded-xl text-white placeholder-gray-400 focus:border-[#38e07b] focus:ring-[#38e07b] transition-all duration-200 resize-none"
                      />
                      <button
                        type="submit"
                        disabled={!newComment.trim()}
                        className="absolute bottom-3 right-3 p-2 bg-[#38e07b] text-[#111714] rounded-lg hover:bg-opacity-80 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="mb-8 p-6 bg-[#1c2620] rounded-xl border border-[#3d5245]">
                    <p className="text-gray-300 text-center">
                      Please{' '}
                      <button
                        onClick={() => navigate('/login')}
                        className="text-[#38e07b] font-semibold hover:text-[#45ff8d] transition-colors duration-200"
                      >
                        sign in
                      </button>{' '}
                      to leave a comment.
                    </p>
                  </div>
                )}

                {/* Comments List */}
                <div className="space-y-6">
                  {comments.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-[#1c2620] rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageCircle className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-400 font-medium">No comments yet. Be the first to comment!</p>
                    </div>
                  ) : (
                    comments.map((comment) => (
                      <div key={comment.id} className="border-b border-[#3d5245] pb-6 last:border-b-0">
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#38e07b] to-[#32c96e] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-[#111714] font-semibold text-sm">
                              {comment.author.full_name.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-semibold text-white">{comment.author.full_name}</h4>
                              <span className="text-sm text-gray-400">
                                {new Date(comment.created_at).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </span>
                            </div>
                            <p className="text-gray-300 leading-relaxed">{comment.content}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
