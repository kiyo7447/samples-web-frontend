import type { IncomingMessage, ServerResponse } from 'node:http';

// VercelのサーバーレスFunction。/api/date で呼び出せる
export default function handler(_req: IncomingMessage, res: ServerResponse) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end(new Date().toString());
}
