import { handleApiRequest } from '../../_apiApp.js';

export default function handler(req, res) {
  const id = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
  const fallback = id ? `/api/admin/articles/${encodeURIComponent(String(id))}` : '/api/admin/articles';
  return handleApiRequest(req, res, fallback, { forceFallbackPath: true });
}
