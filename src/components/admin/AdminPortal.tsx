import React, { useState, useEffect, useRef } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  LogOut,
  Plus,
  Edit3,
  Trash2,
  Image as ImageIcon,
  Upload,
  CheckCircle2,
  FileText,
  Globe,
  ArrowLeft,
  Bold,
  Italic,
  Heading2,
  Quote,
  List,
  Loader2,
  AlertCircle,
  Send,
  Save,
} from 'lucide-react';
import { BlogCategory, BlogPost } from '../../types/blog';
import {
  checkAuthStatus,
  loginAdmin,
  logoutAdmin,
  fetchPosts,
  saveArticle,
  deleteArticle,
  uploadArticleImage,
  calculateReadTime,
  slugifyTitle,
} from '../../services/blogService';
import { ArticleMarkdown } from '../shared/ArticleMarkdown';

const CATEGORIES: BlogCategory[] = [
  'Chess & Strategy',
  'Psychology',
  'Literature',
  'Reflections',
];

interface AdminPortalProps {
  onClose: () => void;
  onPostsUpdated: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  onClose,
  onPostsUpdated,
}) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [mode, setMode] = useState<'vercel-github' | 'local-preview'>('local-preview');

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [view, setView] = useState<'list' | 'editor'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Editor fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('Chess & Strategy');
  const [excerpt, setExcerpt] = useState('');
  const [articleContent, setArticleContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingInline, setUploadingInline] = useState(false);
  const [saving, setSaving] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const inlineImageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    checkAuthStatus().then((res) => {
      setAuthenticated(res.authenticated);
      setMode(res.mode);
      setAuthChecked(true);
      if (res.authenticated) {
        loadAdminPosts();
      }
    });
  }, []);

  const loadAdminPosts = async () => {
    setLoadingPosts(true);
    try {
      const res = await fetchPosts(true);
      setPosts(res.posts);
      setMode(res.mode);
    } finally {
      setLoadingPosts(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await loginAdmin(email, password);
      if (res.ok) {
        setAuthenticated(true);
        setMode(res.mode);
        setPassword('');
        await loadAdminPosts();
      } else {
        setLoginError(res.error || 'Authentication failed.');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
    setView('list');
  };

  const startNewArticle = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Chess & Strategy');
    setExcerpt('');
    setArticleContent('');
    setCoverImage('');
    setStatus('published');
    setEditorTab('write');
    setStatusMessage(null);
    setView('editor');
  };

  const startEditArticle = (post: BlogPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setCategory(post.category);
    setExcerpt(post.excerpt);
    setArticleContent(post.content);
    setCoverImage(post.coverImage);
    setStatus(post.status);
    setEditorTab('write');
    setStatusMessage(null);
    setView('editor');
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    setStatusMessage(null);
    try {
      const url = await uploadArticleImage(file, mode);
      setCoverImage(url);
      setStatusMessage({ type: 'success', text: 'Cover image uploaded.' });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Cover upload failed.',
      });
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = '';
    }
  };

  const handleInlineImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingInline(true);
    setStatusMessage(null);
    try {
      const url = await uploadArticleImage(file, mode);
      insertMarkdown(`\n\n![${file.name.replace(/\.[^.]+$/, '')}](${url})\n\n`);
      setStatusMessage({ type: 'success', text: 'Image inserted into article.' });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Image upload failed.',
      });
    } finally {
      setUploadingInline(false);
      if (inlineImageInputRef.current) inlineImageInputRef.current.value = '';
    }
  };

  const insertMarkdown = (snippet: string, wrapSelected?: [string, string]) => {
    const el = textareaRef.current;
    if (!el) {
      setArticleContent((prev) => prev + snippet);
      return;
    }

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = articleContent.slice(start, end);

    let nextText = '';
    let nextCursor = start;

    if (wrapSelected && selected) {
      const wrapped = `${wrapSelected[0]}${selected}${wrapSelected[1]}`;
      nextText = articleContent.slice(0, start) + wrapped + articleContent.slice(end);
      nextCursor = start + wrapped.length;
    } else {
      nextText = articleContent.slice(0, start) + snippet + articleContent.slice(end);
      nextCursor = start + snippet.length;
    }

    setArticleContent(nextText);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(nextCursor, nextCursor);
    }, 0);
  };

  const handleSave = async (targetStatus: 'published' | 'draft') => {
    if (!title.trim() || !articleContent.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please provide both a title and article content.',
      });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    const now = new Date().toISOString();
    const existing = editingId ? posts.find((p) => p.id === editingId) : null;
    const autoExcerpt =
      excerpt.trim() ||
      articleContent
        .replace(/[#>*`!\[\]()]/g, '')
        .trim()
        .slice(0, 160) + (articleContent.length > 160 ? '...' : '');

    const post: BlogPost = {
      id: existing ? existing.id : `post-${Date.now()}`,
      slug: slugifyTitle(title),
      title: title.trim(),
      category,
      excerpt: autoExcerpt,
      content: articleContent.trim(),
      coverImage: coverImage.trim(),
      status: targetStatus,
      publishedAt: existing?.publishedAt || now,
      updatedAt: now,
      readTime: calculateReadTime(articleContent),
    };

    try {
      const updatedList = await saveArticle(post, !existing, mode);
      setPosts(updatedList);
      onPostsUpdated();
      setStatus(targetStatus);
      setStatusMessage({
        type: 'success',
        text:
          targetStatus === 'published'
            ? 'Article published! It is now visible in the Blogs & Articles section.'
            : 'Article saved as draft.',
      });
      setView('list');
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save article.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (post: BlogPost) => {
    const updated: BlogPost = {
      ...post,
      status: post.status === 'published' ? 'draft' : 'published',
      updatedAt: new Date().toISOString(),
    };
    try {
      const updatedList = await saveArticle(updated, false, mode);
      setPosts(updatedList);
      onPostsUpdated();
      setStatusMessage({
        type: 'success',
        text:
          updated.status === 'published'
            ? `"${updated.title}" is now published.`
            : `"${updated.title}" moved to drafts.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not update status.',
      });
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!window.confirm(`Delete "${post.title}" permanently?`)) return;
    try {
      const updatedList = await deleteArticle(post.id, mode);
      setPosts(updatedList);
      onPostsUpdated();
      setStatusMessage({ type: 'success', text: `"${post.title}" deleted.` });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not delete article.',
      });
    }
  };

  const publishedCount = posts.filter((p) => p.status === 'published').length;
  const draftCount = posts.filter((p) => p.status === 'draft').length;

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#F2EFE8] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#702D36]" size={32} />
      </div>
    );
  }

  /* =========================================================================
     LOGIN SCREEN
     ========================================================================= */
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#F2EFE8] text-[#242321] flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md card p-8 md:p-10">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#85817A] hover:text-[#702D36] mb-6 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </button>

          <div className="w-12 h-12 rounded-2xl bg-[#702D36]/10 border border-[#B59A69]/40 flex items-center justify-center text-[#702D36] mb-5">
            <Lock size={22} />
          </div>

          <span className="text-[11px] font-mono uppercase tracking-widest text-[#B59A69] font-semibold">
            Author Portal
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#242321] mt-1">
            Admin Sign In
          </h1>
          <p className="text-sm font-light text-[#85817A] mt-2 leading-relaxed">
            Sign in to create, edit, upload images, and publish articles to your website.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-mono uppercase tracking-wider text-[#242321]/80 mb-2"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guru200773@gmail.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#F2EFE8] border border-[#242321]/15 focus:border-[#702D36] focus:outline-none text-sm text-[#242321]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-mono uppercase tracking-wider text-[#242321]/80 mb-2"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-[#F2EFE8] border border-[#242321]/15 focus:border-[#702D36] focus:outline-none text-sm text-[#242321]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#85817A] hover:text-[#242321] cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3.5 rounded-full bg-[#702D36] hover:bg-[#5c232b] text-[#FAF8F3] text-xs font-medium uppercase tracking-widest transition-all shadow-md cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#242321]/10 text-[11px] text-[#85817A] leading-relaxed">
            {mode === 'vercel-github' ? (
              <span>Connected to live Vercel + GitHub publishing.</span>
            ) : (
              <span>
                <strong>Local / Preview Mode:</strong> Sign in with{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#242321]/5 text-[#702D36] font-mono">
                  guru200773@gmail.com
                </code>{' '}
                and password{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#242321]/5 text-[#702D36] font-mono">
                  Guru@2026
                </code>
                . On Vercel, set <code className="font-mono">ADMIN_EMAIL</code>,{' '}
                <code className="font-mono">ADMIN_PASSWORD</code> &amp;{' '}
                <code className="font-mono">GITHUB_TOKEN</code> to publish globally.
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     AUTHENTICATED ADMIN DASHBOARD
     ========================================================================= */
  return (
    <div className="min-h-screen bg-[#F2EFE8] text-[#242321]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#242321]/10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#242321]/15 hover:border-[#702D36] text-xs font-mono uppercase tracking-wider text-[#242321] cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>Site</span>
            </button>
            <div>
              <h1 className="font-serif text-lg md:text-xl font-bold text-[#242321] leading-none">
                Author Content Studio
              </h1>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#85817A]">
                {mode === 'vercel-github'
                  ? '● Cloud Sync Active (Global Publishing)'
                  : '○ Browser Preview Mode'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {view === 'list' && (
              <button
                onClick={startNewArticle}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#702D36] hover:bg-[#5c232b] text-[#FAF8F3] text-xs font-medium uppercase tracking-wider cursor-pointer shadow-sm"
              >
                <Plus size={14} />
                <span>New Article</span>
              </button>
            )}

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#242321]/15 hover:bg-[#242321]/5 text-xs font-mono uppercase tracking-wider text-[#242321] cursor-pointer"
              title="Sign out"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-8 py-8 md:py-10">
        {/* Feedback Banner */}
        {statusMessage && (
          <div
            className={`mb-6 p-4 rounded-2xl border flex items-center justify-between gap-3 text-sm ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {statusMessage.type === 'success' ? (
                <CheckCircle2 size={18} className="shrink-0" />
              ) : (
                <AlertCircle size={18} className="shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-xs font-mono uppercase underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {view === 'list' ? (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="card p-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#85817A]">
                    Total Articles
                  </span>
                  <p className="font-serif text-3xl font-bold text-[#242321] mt-1">
                    {posts.length}
                  </p>
                </div>
                <FileText className="text-[#B59A69]" size={24} />
              </div>

              <div className="card p-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#85817A]">
                    Published Live
                  </span>
                  <p className="font-serif text-3xl font-bold text-[#702D36] mt-1">
                    {publishedCount}
                  </p>
                </div>
                <Globe className="text-[#702D36]" size={24} />
              </div>

              <div className="card p-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#85817A]">
                    Saved Drafts
                  </span>
                  <p className="font-serif text-3xl font-bold text-[#242321] mt-1">
                    {draftCount}
                  </p>
                </div>
                <Edit3 className="text-[#85817A]" size={24} />
              </div>
            </div>

            {/* Articles Table / List */}
            <div className="card p-6 md:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#242321]/10 mb-5">
                <h2 className="font-serif text-2xl font-bold text-[#242321]">
                  Manage Your Articles
                </h2>
                <button
                  onClick={startNewArticle}
                  className="text-xs font-mono uppercase tracking-wider text-[#702D36] hover:underline cursor-pointer"
                >
                  + Create New
                </button>
              </div>

              {loadingPosts ? (
                <div className="py-12 flex justify-center">
                  <Loader2 className="animate-spin text-[#702D36]" size={28} />
                </div>
              ) : posts.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-serif text-xl text-[#242321]">No articles created yet.</p>
                  <p className="text-sm text-[#85817A] mt-1">
                    Click &ldquo;New Article&rdquo; to write and publish your first piece.
                  </p>
                  <button
                    onClick={startNewArticle}
                    className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#702D36] text-[#FAF8F3] text-xs uppercase tracking-widest font-medium cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Write First Article</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="p-4 rounded-2xl bg-[#F2EFE8]/70 border border-[#242321]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#242321]/10 shrink-0 flex items-center justify-center">
                          {post.coverImage ? (
                            <img
                              src={post.coverImage}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <FileText size={20} className="text-[#85817A]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold ${
                                post.status === 'published'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {post.status}
                            </span>
                            <span className="text-[11px] font-mono text-[#702D36]">
                              {post.category}
                            </span>
                            <span className="text-[11px] font-mono text-[#85817A]">
                              • {post.readTime}
                            </span>
                          </div>
                          <h3 className="font-serif text-lg font-bold text-[#242321] truncate">
                            {post.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleTogglePublish(post)}
                          className="px-3 py-1.5 rounded-lg border border-[#242321]/15 bg-[#FAF8F3] hover:border-[#B59A69] text-xs font-mono uppercase tracking-wider cursor-pointer"
                        >
                          {post.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          onClick={() => startEditArticle(post)}
                          className="p-2 rounded-lg border border-[#242321]/15 bg-[#FAF8F3] hover:border-[#702D36] text-[#242321] cursor-pointer"
                          title="Edit article"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(post)}
                          className="p-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
                          title="Delete article"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* =================================================================
             CREATE / EDIT ARTICLE STUDIO
             ================================================================= */
          <div className="card p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#242321]/10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setView('list')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#85817A] hover:text-[#702D36] cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>All Articles</span>
                </button>
                <span className="text-[#242321]/20">/</span>
                <h2 className="font-serif text-2xl font-bold text-[#242321]">
                  {editingId ? 'Edit Article' : 'Create New Article'}
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('draft')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#242321]/20 hover:bg-[#242321]/5 text-xs font-mono uppercase tracking-wider cursor-pointer disabled:opacity-50"
                >
                  <Save size={14} />
                  <span>Save Draft</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('published')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#702D36] hover:bg-[#5c232b] text-[#FAF8F3] text-xs font-medium uppercase tracking-widest cursor-pointer shadow-md disabled:opacity-50"
                >
                  {saving ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  <span>{status === 'published' && editingId ? 'Update Published' : 'Publish Now'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Main Editor Column */}
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#85817A] mb-2">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Why Zugzwang Mirrors Real-Life Decisions"
                    className="w-full px-4 py-3 rounded-xl bg-[#F2EFE8] border border-[#242321]/15 focus:border-[#702D36] focus:outline-none font-serif text-xl font-bold text-[#242321]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#85817A] mb-2">
                    Short Excerpt / Summary (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="A brief 1-2 sentence summary shown on the article card..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2EFE8] border border-[#242321]/15 focus:border-[#702D36] focus:outline-none text-sm text-[#242321]"
                  />
                </div>

                {/* Write / Preview Switch + Formatting Toolbar */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EFE8] border border-[#242321]/10">
                      <button
                        type="button"
                        onClick={() => setEditorTab('write')}
                        className={`px-3 py-1 rounded-lg text-xs font-mono uppercase cursor-pointer ${
                          editorTab === 'write'
                            ? 'bg-[#702D36] text-[#FAF8F3] font-semibold'
                            : 'text-[#242321]/70'
                        }`}
                      >
                        Write
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditorTab('preview')}
                        className={`px-3 py-1 rounded-lg text-xs font-mono uppercase cursor-pointer ${
                          editorTab === 'preview'
                            ? 'bg-[#702D36] text-[#FAF8F3] font-semibold'
                            : 'text-[#242321]/70'
                        }`}
                      >
                        Preview
                      </button>
                    </div>

                    {editorTab === 'write' && (
                      <div className="flex flex-wrap items-center gap-1">
                        <button
                          type="button"
                          onClick={() => insertMarkdown('\n\n## Section Heading\n\n')}
                          className="p-2 rounded-lg border border-[#242321]/10 bg-[#F2EFE8] hover:border-[#B59A69] cursor-pointer"
                          title="Heading"
                        >
                          <Heading2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown('**bold text**', ['**', '**'])}
                          className="p-2 rounded-lg border border-[#242321]/10 bg-[#F2EFE8] hover:border-[#B59A69] cursor-pointer"
                          title="Bold"
                        >
                          <Bold size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown('*italic text*', ['*', '*'])}
                          className="p-2 rounded-lg border border-[#242321]/10 bg-[#F2EFE8] hover:border-[#B59A69] cursor-pointer"
                          title="Italic"
                        >
                          <Italic size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown('\n\n> Quoted thought...\n\n')}
                          className="p-2 rounded-lg border border-[#242321]/10 bg-[#F2EFE8] hover:border-[#B59A69] cursor-pointer"
                          title="Quote"
                        >
                          <Quote size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => insertMarkdown('\n\n- Point one\n- Point two\n\n')}
                          className="p-2 rounded-lg border border-[#242321]/10 bg-[#F2EFE8] hover:border-[#B59A69] cursor-pointer"
                          title="Bullet List"
                        >
                          <List size={14} />
                        </button>
                        <button
                          type="button"
                          disabled={uploadingInline}
                          onClick={() => inlineImageInputRef.current?.click()}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#B59A69]/50 bg-[#FAF8F3] hover:bg-[#B59A69]/15 text-xs font-mono cursor-pointer"
                          title="Upload & Insert Image"
                        >
                          {uploadingInline ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <ImageIcon size={13} />
                          )}
                          <span>Insert Image</span>
                        </button>
                        <input
                          ref={inlineImageInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleInlineImageUpload}
                          className="hidden"
                        />
                      </div>
                    )}
                  </div>

                  {editorTab === 'write' ? (
                    <textarea
                      ref={textareaRef}
                      rows={15}
                      value={articleContent}
                      onChange={(e) => setArticleContent(e.target.value)}
                      placeholder="Write your article here... Use the toolbar above to add headings, quotes, bold text, or upload images inside the article."
                      className="w-full px-4 py-3 rounded-xl bg-[#F2EFE8] border border-[#242321]/15 focus:border-[#702D36] focus:outline-none text-sm leading-relaxed text-[#242321] font-sans"
                    />
                  ) : (
                    <div className="min-h-[340px] p-6 rounded-xl bg-[#F2EFE8]/60 border border-[#242321]/10">
                      {articleContent.trim() ? (
                        <ArticleMarkdown content={articleContent} />
                      ) : (
                        <p className="text-sm text-[#85817A] italic">
                          Nothing written yet. Switch to Write to compose your article.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Sidebar: Category & Cover Image Upload */}
              <div className="lg:col-span-4 space-y-5">
                <div className="p-5 rounded-2xl bg-[#F2EFE8] border border-[#242321]/10 space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#85817A] mb-2">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as BlogCategory)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#242321]/15 focus:border-[#702D36] focus:outline-none text-sm text-[#242321]"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#85817A] mb-2">
                      Cover Image
                    </label>

                    {coverImage ? (
                      <div className="space-y-2">
                        <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#242321]/15 bg-black/5">
                          <img
                            src={coverImage}
                            alt="Cover preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => coverInputRef.current?.click()}
                            className="flex-1 py-2 rounded-lg border border-[#242321]/15 bg-[#FAF8F3] text-xs font-mono uppercase cursor-pointer"
                          >
                            Replace
                          </button>
                          <button
                            type="button"
                            onClick={() => setCoverImage('')}
                            className="px-3 py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 text-xs font-mono uppercase cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={uploadingCover}
                        onClick={() => coverInputRef.current?.click()}
                        className="w-full aspect-[16/10] rounded-xl border-2 border-dashed border-[#B59A69] bg-[#FAF8F3] hover:bg-[#FAF8F3]/80 flex flex-col items-center justify-center gap-2 text-center p-4 cursor-pointer transition-colors"
                      >
                        {uploadingCover ? (
                          <Loader2 size={24} className="animate-spin text-[#702D36]" />
                        ) : (
                          <Upload size={24} className="text-[#702D36]" />
                        )}
                        <span className="text-xs font-medium text-[#242321]">
                          {uploadingCover ? 'Uploading image...' : 'Click to upload cover image'}
                        </span>
                        <span className="text-[11px] text-[#85817A]">
                          JPG, PNG, or WebP (auto-optimized)
                        </span>
                      </button>
                    )}

                    <input
                      ref={coverInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      className="hidden"
                    />
                  </div>

                  <div className="pt-3 border-t border-[#242321]/10 text-xs font-mono text-[#85817A] flex items-center justify-between">
                    <span>Estimated Read Time</span>
                    <span className="text-[#242321] font-semibold">
                      {calculateReadTime(articleContent || 'word')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPortal;
