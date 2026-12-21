import type { IncomingMessage, ServerResponse } from 'node:http';
import apiApp from '../src/server/apiApp';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  return apiApp(req, res);
}
