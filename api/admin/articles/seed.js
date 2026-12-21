import { handleApiRequest } from '../../_apiApp.js';

export default function handler(req, res) {
  return handleApiRequest(req, res, '/api/admin/articles/seed', { forceFallbackPath: true });
}
