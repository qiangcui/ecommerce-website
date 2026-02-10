import { Application } from 'express';

export function setupCors(app: Application): void {
  app.use((_req, res, next) => {
    res.header('Access-Control-Allow-Origin', _req.headers.origin || '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, X-Session-Id');
    res.header('Access-Control-Allow-Credentials', 'true');
    if (_req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    next();
  });
}
