export type BlogCategory =
  | 'Chess & Strategy'
  | 'Psychology'
  | 'Literature'
  | 'Reflections';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string;
  coverImage: string;
  status: 'published' | 'draft';
  publishedAt: string;
  updatedAt: string;
  readTime: string;
}

export interface AuthStatus {
  authenticated: boolean;
  mode: 'vercel-github' | 'local-preview';
  hasPassword?: boolean;
  hasGitHub?: boolean;
}
