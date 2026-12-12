const REPO_OWNER = process.env.GITHUB_OWNER || 'farahNaaz1';
const REPO_NAME = process.env.GITHUB_REPO || 'guru';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const POSTS_PATH = 'public/data/posts.json';

function githubHeaders(token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gbp-author-cms',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchPostsFromGitHub(token) {
  const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${POSTS_PATH}?ref=${BRANCH}`;
  const res = await fetch(url, {
    headers: githubHeaders(token),
    cache: 'no-store',
  });

  if (res.status === 404) {
    return { posts: [], sha: null };
  }

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub read failed (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const decoded = Buffer.from(data.content || '', 'base64').toString('utf8');
  const posts = JSON.parse(decoded || '[]');
  return { posts: Array.isArray(posts) ? posts : [], sha: data.sha };
}

export async function savePostsToGitHub(token, posts, sha, message) {
  const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${POSTS_PATH}`;
  const contentBase64 = Buffer.from(JSON.stringify(posts, null, 2), 'utf8').toString('base64');

  const body = {
    message: message || 'cms: update blog posts',
    content: contentBase64,
    branch: BRANCH,
  };
  if (sha) {
    body.sha = sha;
  }

  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      ...githubHeaders(token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub write failed (${res.status}): ${errText}`);
  }

  return res.json();
}

export async function uploadFileToGitHub(token, repoPath, base64Data, message) {
  const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      ...githubHeaders(token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message || `cms: upload ${repoPath}`,
      content: base64Data,
      branch: BRANCH,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub upload failed (${res.status}): ${errText}`);
  }

  await res.json();
  return `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}/${repoPath}`;
}
