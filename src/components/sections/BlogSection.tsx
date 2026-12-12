import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  X,
  PenSquare,
  Feather,
  Share2,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlogCategory, BlogPost } from '../../types/blog';
import { fetchPosts } from '../../services/blogService';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';
import { ArticleMarkdown } from '../shared/ArticleMarkdown';

const CATEGORIES: Array<'All' | BlogCategory> = [
  'All',
  'Chess & Strategy',
  'Psychology',
  'Literature',
  'Reflections',
];

interface BlogSectionProps {
  onOpenAdmin: () => void;
  refreshTrigger?: number;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  onOpenAdmin,
  refreshTrigger = 0,
}) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPosts(false)
      .then((res) => {
        if (active) setPosts(res.posts);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshTrigger]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    if (activePost) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [activePost]);

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section
      id="articles"
      className="py-24 md:py-32 bg-[#F2EFE8] border-b border-[#242321]/10 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <FadeIn>
            <SectionLabel>Journal &amp; Essays</SectionLabel>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#242321] mt-3">
              Blogs &amp; Articles
            </h2>
            <p className="font-light text-sm md:text-base text-[#85817A] max-w-xl mt-3">
              Reflections on chess strategy, human psychology, storytelling, and the quiet choices that define our paths.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="shrink-0">
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#B59A69]/60 bg-[#FAF8F3] hover:bg-[#702D36] hover:text-[#FAF8F3] hover:border-[#702D36] text-xs font-mono uppercase tracking-wider text-[#242321] transition-all shadow-sm cursor-pointer whitespace-nowrap"
            >
              <PenSquare size={14} />
              <span>Author Dashboard</span>
            </button>
          </FadeIn>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#702D36] text-[#FAF8F3] shadow-sm font-semibold'
                  : 'bg-[#FAF8F3] text-[#242321]/80 border border-[#242321]/10 hover:border-[#B59A69]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="card p-6 h-80 animate-pulse flex flex-col justify-between"
              >
                <div className="h-40 rounded-2xl bg-[#242321]/10" />
                <div className="space-y-2">
                  <div className="h-4 w-1/3 bg-[#242321]/10 rounded" />
                  <div className="h-6 w-3/4 bg-[#242321]/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          /* Clean Editorial Empty State */
          <FadeIn className="card p-10 md:p-16 text-center max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#702D36]/10 border border-[#B59A69]/40 flex items-center justify-center mx-auto mb-5 text-[#702D36]">
              <Feather size={24} />
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#242321]">
              {selectedCategory === 'All'
                ? 'Essays & Articles Coming Soon'
                : `No Articles in "${selectedCategory}" Yet`}
            </h3>
            <p className="font-light text-sm text-[#85817A] max-w-md mx-auto mt-3 leading-relaxed">
              New writings on chess, human behaviour, and literature will appear here as they are published from the Author Dashboard.
            </p>
            <button
              onClick={onOpenAdmin}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#702D36] text-[#FAF8F3] text-xs uppercase tracking-widest font-medium hover:bg-[#5c232b] transition-all cursor-pointer shadow-md"
            >
              <PenSquare size={14} />
              <span>Write &amp; Publish an Article</span>
            </button>
          </FadeIn>
        ) : (
          /* Published Articles Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredPosts.map((post, idx) => (
              <FadeIn
                key={post.id}
                delay={Math.min(idx * 0.08, 0.3)}
                className="card overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  {/* Cover Image */}
                  {post.coverImage ? (
                    <div
                      onClick={() => setActivePost(post)}
                      className="aspect-[16/10] w-full overflow-hidden bg-[#242321]/5 cursor-pointer relative"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div
                      onClick={() => setActivePost(post)}
                      className="aspect-[16/10] w-full bg-gradient-to-br from-[#242321] to-[#3a3532] flex items-center justify-center cursor-pointer"
                    >
                      <BookOpen size={36} className="text-[#B59A69]/70" />
                    </div>
                  )}

                  <div className="p-6 md:p-7">
                    {/* Meta */}
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#85817A] mb-3">
                      <span className="text-[#702D36] font-semibold">{post.category}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} className="text-[#B59A69]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3
                      onClick={() => setActivePost(post)}
                      className="font-serif text-2xl font-bold text-[#242321] leading-snug group-hover:text-[#702D36] transition-colors cursor-pointer"
                    >
                      {post.title}
                    </h3>

                    <p className="font-light text-sm text-[#85817A] leading-relaxed mt-3 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 md:px-7 pb-6 pt-4 border-t border-[#242321]/10 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-[#85817A] font-mono text-[11px]">
                    <Calendar size={12} className="text-[#B59A69]" />
                    {formatDate(post.publishedAt)}
                  </span>

                  <button
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[#702D36] hover:text-[#B59A69] font-semibold cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="fixed inset-0 bg-[#121110]/80 backdrop-blur-sm cursor-pointer"
            />

            <motion.article
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-3xl bg-[#FAF8F3] text-[#242321] rounded-[28px] border border-[#B59A69]/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-auto"
            >
              {/* Modal Top Bar */}
              <div className="px-6 py-4 border-b border-[#242321]/10 flex items-center justify-between bg-[#F2EFE8] shrink-0">
                <span className="text-xs font-mono uppercase tracking-widest text-[#702D36] font-semibold">
                  {activePost.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#242321]/15 bg-[#FAF8F3] text-xs font-mono text-[#242321] hover:border-[#B59A69] cursor-pointer"
                  >
                    {copiedLink ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                    <span>{copiedLink ? 'Copied' : 'Share'}</span>
                  </button>
                  <button
                    onClick={() => setActivePost(null)}
                    className="p-2 rounded-full border border-[#242321]/15 bg-[#FAF8F3] hover:bg-[#702D36] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                    aria-label="Close article"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Scrollable Article Content */}
              <div className="overflow-y-auto p-6 md:p-10 space-y-6">
                {activePost.coverImage && (
                  <div className="w-full max-h-[380px] rounded-2xl overflow-hidden border border-[#242321]/10 shadow-md">
                    <img
                      src={activePost.coverImage}
                      alt={activePost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#242321] leading-tight">
                    {activePost.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 mt-4 pb-5 border-b border-[#242321]/10 text-xs font-mono text-[#85817A]">
                    <span className="text-[#242321] font-semibold">By {content.name}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-[#B59A69]" />
                      {formatDate(activePost.publishedAt)}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} className="text-[#B59A69]" />
                      {activePost.readTime}
                    </span>
                  </div>
                </div>

                <ArticleMarkdown content={activePost.content} />
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BlogSection;
