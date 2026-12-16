import { AuthStatus, BlogPost } from '../types/blog';

const LOCAL_POSTS_KEY = 'gbp_blog_posts_v1';
const LOCAL_AUTH_KEY = 'gbp_local_admin_auth';
const DEFAULT_LOCAL_EMAIL = 'guru200773@gmail.com';
const DEFAULT_LOCAL_PASS = 'Guru@2026';

export function calculateReadTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 70) || `article-${Date.now()}`;
}

export async function compressImageFile(file: File, maxWidth = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(mime, quality));
      };
      img.onerror = () => reject(new Error('Could not read image file.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to load file.'));
    reader.readAsDataURL(file);
  });
}

function getLocalPosts(): BlogPost[] {
  try {
    const raw = localStorage.getItem(LOCAL_POSTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalPosts(posts: BlogPost[]): void {
  localStorage.setItem(LOCAL_POSTS_KEY, JSON.stringify(posts));
}

export async function checkAuthStatus(): Promise<AuthStatus> {
  try {
    const res = await fetch('/api/auth', { credentials: 'include' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data.mode === 'vercel-github') {
        return {
          authenticated: Boolean(data.authenticated),
          mode: 'vercel-github',
          hasPassword: data.hasPassword,
          hasGitHub: data.hasGitHub,
        };
      }
    }
  } catch {
    // Fallback to local-preview mode on localhost or unconfigured deployments
  }

  return {
    authenticated: sessionStorage.getItem(LOCAL_AUTH_KEY) === 'true',
    mode: 'local-preview',
  };
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; mode: 'vercel-github' | 'local-preview'; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email: normalizedEmail, password }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (res.ok && data.authenticated) {
        return { ok: true, mode: data.mode === 'vercel-github' ? 'vercel-github' : 'local-preview' };
      }
      if (res.status === 401) {
        return { ok: false, mode: 'vercel-github', error: data.error || 'Incorrect email or password.' };
      }
    }
  } catch {
    // Fallback to local preview mode
  }

  if (normalizedEmail === DEFAULT_LOCAL_EMAIL && (password === DEFAULT_LOCAL_PASS || password === 'guru2026')) {
    sessionStorage.setItem(LOCAL_AUTH_KEY, 'true');
    return { ok: true, mode: 'local-preview' };
  }

  return {
    ok: false,
    mode: 'local-preview',
    error: 'Incorrect admin email or password.',
  };
}

export async function logoutAdmin(): Promise<void> {
  sessionStorage.removeItem(LOCAL_AUTH_KEY);
  try {
    await fetch('/api/auth', { method: 'DELETE', credentials: 'include' });
  } catch {
    // Ignore when running locally
  }
}

export async function fetchPosts(includeDrafts = false): Promise<{ posts: BlogPost[]; mode: 'vercel-github' | 'local-preview' }> {
  try {
    const res = await fetch('/api/posts', { credentials: 'include', cache: 'no-store' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data.mode === 'vercel-github' && Array.isArray(data.posts)) {
        const list: BlogPost[] = includeDrafts
          ? data.posts
          : data.posts.filter((p: BlogPost) => p.status === 'published');
        return { posts: list, mode: 'vercel-github' };
      }
    }
  } catch {
    // Fallback to static/local posts
  }

  // Try static public/data/posts.json merged with localStorage edits
  let staticPosts: BlogPost[] = [];
  try {
    const staticRes = await fetch('/data/posts.json', { cache: 'no-store' });
    if (staticRes.ok) {
      const parsed = await staticRes.json();
      if (Array.isArray(parsed)) staticPosts = parsed;
    }
  } catch {
    // Ignore
  }

  const local = getLocalPosts();
  const mergedMap = new Map<string, BlogPost>();
  [...staticPosts, ...local].forEach((p) => mergedMap.set(p.id, p));
  const merged = Array.from(mergedMap.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return {
    posts: includeDrafts ? merged : merged.filter((p) => p.status === 'published'),
    mode: 'local-preview',
  };
}

export async function uploadArticleImage(file: File, mode: 'vercel-github' | 'local-preview'): Promise<string> {
  const dataUrl = await compressImageFile(file);

  if (mode === 'vercel-github') {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        filename: file.name,
        contentBase64: dataUrl,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to upload image to repository.');
    }

    const data = await res.json();
    return data.url;
  }

  return dataUrl;
}

export async function saveArticle(
  post: BlogPost,
  isNew: boolean,
  mode: 'vercel-github' | 'local-preview'
): Promise<BlogPost[]> {
  if (mode === 'vercel-github') {
    const res = await fetch('/api/posts', {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(post),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to save article.');
    }

    const data = await res.json();
    return data.posts;
  }

  const existing = getLocalPosts();
  const next = isNew
    ? [post, ...existing.filter((p) => p.id !== post.id)]
    : existing.map((p) => (p.id === post.id ? post : p));
  if (!isNew && !next.some((p) => p.id === post.id)) {
    next.unshift(post);
  }
  saveLocalPosts(next);
  return next;
}

export async function deleteArticle(
  id: string,
  mode: 'vercel-github' | 'local-preview'
): Promise<BlogPost[]> {
  if (mode === 'vercel-github') {
    const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to delete article.');
    }

    const data = await res.json();
    return data.posts;
  }

  const next = getLocalPosts().filter((p) => p.id !== id);
  saveLocalPosts(next);
  return next;
}
