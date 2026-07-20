import handler from '@/pages/api/exercises/index';
import detailHandler from '@/pages/api/exercises/[id]';
import { createMocks } from 'node-mocks-http';
import type { NextApiRequest, NextApiResponse } from 'next';

// Force fresh DB for tests
process.env.SQLITE_DB_PATH = '/tmp/test_exercises_' + Date.now() + '.db';

describe('/api/exercises', () => {
  it('GET returns array', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({ method: 'GET' });
    handler(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(Array.isArray(JSON.parse(res._getData()))).toBe(true);
  });

  it('POST creates exercise', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({
      method: 'POST',
      body: { name: 'Test Ex', description: 'Desc', muscle_group: 'Chest', difficulty: 'Beginner', instructions: 'Do it' },
    });
    handler(req, res);
    expect(res._getStatusCode()).toBe(201);
    const data = JSON.parse(res._getData());
    expect(data.name).toBe('Test Ex');
  });

  it('POST rejects missing fields', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({
      method: 'POST',
      body: { name: 'Test' },
    });
    handler(req, res);
    expect(res._getStatusCode()).toBe(400);
  });
});

describe('/api/exercises/[id]', () => {
  it('GET returns 404 for missing', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({
      method: 'GET',
      query: { id: '99999' },
    });
    detailHandler(req, res);
    expect(res._getStatusCode()).toBe(404);
  });

  it('DELETE returns 404 for missing', async () => {
    const { req, res } = createMocks<NextApiRequest, NextApiResponse>({
      method: 'DELETE',
      query: { id: '99999' },
    });
    detailHandler(req, res);
    expect(res._getStatusCode()).toBe(404);
  });
});