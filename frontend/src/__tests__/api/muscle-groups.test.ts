import handler from '@/pages/api/muscle-groups';
import { createMocks } from 'node-mocks-http';
import type { NextApiRequest, NextApiResponse } from 'next';

process.env.SQLITE_DB_PATH = '/tmp/test_mg_' + Date.now() + '.db';

describe('/api/muscle-groups', () => {
  it('GET returns array of muscle groups', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({ method: 'GET' });
    handler(req, res);
    expect(res._getStatusCode()).toBe(200);
    const data = JSON.parse(res._getData());
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data[0]).toHaveProperty('name');
  });

  it('rejects non-GET', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({ method: 'POST' });
    handler(req, res);
    expect(res._getStatusCode()).toBe(405);
  });
});