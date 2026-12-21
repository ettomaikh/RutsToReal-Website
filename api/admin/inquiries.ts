import type { IncomingMessage, ServerResponse } from 'node:http';
import apiApp from '../../src/server/apiApp';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (!req.url || req.url === '/' || req.url === '') {
    req.url = '/api/admin/inquiries';
  } else if (!req.url.startsWith('/api')) {
    req.url = '/api' + (req.url.startsWith('/') ? req.url : '/' + req.url);
  }
  return apiApp(req, res);
}
