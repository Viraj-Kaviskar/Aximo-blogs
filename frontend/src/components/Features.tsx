import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import { 
  PenTool, 
  Users, 
  Shield, 
  Zap, 
  BarChart3, 
  Globe, 
  Smartphone, 
  Palette,
  BookOpen,
  MessageSquare,
  Heart,
  Share2,
  Search,
  TrendingUp,
  Lock,
  Star
} from 'lucide-react';

const Features: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <PenTool className="w-8 h-8" />,
      title: "Rich Text Editor",
      description: "Powerful WYSIWYG editor with markdown support, image uploads, and real-time collaboration.",
      category: "Content Creation"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community & Engagement",
      description: "Build your audience with likes, comments, follows, and social sharing features.",
      category: "Social"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Authentication",
      description: "JWT-based authentication with role-based access control and secure user management.",
      category: "Security"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-time Updates",
      description: "Instant notifications, live comments, and real-time collaboration features.",
      category: "Performance"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics Dashboard",
      description: "Track your blog performance with detailed analytics and insights.",
      category: "Analytics"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      description: "Multi-language support and global CDN for fast loading worldwide.",
      category: "Accessibility"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile First",
      description: "Responsive design that works perfectly on all devices and screen sizes.",
      category: "Design"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Custom Themes",
      description: "Personalize your blog with customizable themes and layouts.",
      category: "Customization"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Content Management",
      description: "Organize your content with categories, tags, and advanced search capabilities.",
      category: "Organization"
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Comment System",
      description: "Moderate comments, reply to readers, and build meaningful discussions.",
      category: "Engagement"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Like & Bookmark",
      description: "Let readers show appreciation and save your content for later reading.",
      category: "Engagement"
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: "Social Sharing",
      description: "One-click sharing to all major social media platforms.",
      category: "Distribution"
    }
  ];

  const categories = ["All", "Content Creation", "Social", "Security", "Performance", "Analytics", "Accessibility", "Design", "Customization", "Organization", "Engagement", "Distribution"];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header currentPage="features" />

      {/* Hero Section */}
      <section className="px-6 py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-black dark:text-white mb-6">
            Powerful Features for Modern Blogging
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Everything you need to create, publish, and grow your blog. From writing tools to analytics, 
            we've got you covered with features designed for creators who want to make an impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <Link to="/create-blog" className="btn-primary">
                Start Writing Now
              </Link>
            ) : (
              <Link to="/register" className="btn-primary">
                Get Started Free
              </Link>
            )}
            <Link to="/blogs" className="btn-secondary">
              Explore Blogs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our comprehensive feature set empowers creators to focus on what matters most - creating amazing content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-900/60 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-primary-600 mb-4">
                  {feature.icon}
                </div>
                <div className="mb-2">
                  <span className="text-xs font-medium text-primary-600 bg-primary-50 dark:text-primary-300 dark:bg-primary-950 px-3 py-1 rounded-full">
                    {feature.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="px-6 py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-4">
              Why Choose AXIMO?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Built by creators, for creators. Here's what makes us different.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Fast Growth</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Tools designed to help you grow your audience quickly</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Secure & Reliable</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Enterprise-grade security and 99.9% uptime guarantee</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Premium Quality</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Professional tools without the enterprise price tag</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">SEO Optimized</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Built-in SEO tools to help your content rank higher</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-6">
            Ready to Start Your Blogging Journey?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Join thousands of creators who are already building their audience with AXIMO.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <Link to="/create-blog" className="btn-primary text-lg px-8 py-4">
                Create Your First Post
              </Link>
            ) : (
              <Link to="/register" className="btn-primary text-lg px-8 py-4">
                Start Free Today
              </Link>
            )}
            <Link to="/blogs" className="btn-secondary text-lg px-8 py-4">
              Explore Examples
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © 2024 AXIMO. Built with ❤️ for creators worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Features;
