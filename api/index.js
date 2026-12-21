import { apiApp } from './_apiApp.js';

export default function handler(req, res) {
  const rawUrl = req.url || '/';
  const parsed = new URL(rawUrl, 'http://localhost');

  if (parsed.searchParams.has('__path')) {
    const rewrittenPath = parsed.searchParams.get('__path') || '';
    parsed.searchParams.delete('__path');
    const cleanPath = rewrittenPath.replace(/^\/+/, '');
    const remainingSearch = parsed.searchParams.toString();
    req.url = `/api/${cleanPath}${remainingSearch ? `?${remainingSearch}` : ''}`;
  } else if (parsed.pathname === '/api/index' || parsed.pathname === '/api/index/') {
    const remainingSearch = parsed.searchParams.toString();
    req.url = `/api/${remainingSearch ? `?${remainingSearch}` : ''}`;
  }

  return apiApp(req, res);
}
