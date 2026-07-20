import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();

  if (req.method === 'GET') {
    const { muscle_group, difficulty, q } = req.query;
    let sql = 'SELECT * FROM exercises WHERE 1=1';
    const params: any[] = [];

    if (muscle_group && typeof muscle_group === 'string') {
      sql += ' AND muscle_group = ?';
      params.push(muscle_group);
    }
    if (difficulty && typeof difficulty === 'string') {
      sql += ' AND difficulty = ?';
      params.push(difficulty);
    }
    if (q && typeof q === 'string') {
      sql += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }
    sql += ' ORDER BY created_at DESC';

    const rows = db.prepare(sql).all(...params);
    return res.status(200).json(rows);
  }

  if (req.method === 'POST') {
    const { name, description, muscle_group, secondary_muscles, difficulty, equipment, instructions, tips, image_url } = req.body;
    if (!name || !description || !muscle_group || !difficulty || !instructions) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const result = db.prepare(
      `INSERT INTO exercises (name, description, muscle_group, secondary_muscles, difficulty, equipment, instructions, tips, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(name, description, muscle_group, secondary_muscles || null, difficulty, equipment || null, instructions, tips || null, image_url || null);

    const exercise = db.prepare('SELECT * FROM exercises WHERE id = ?').get(result.lastInsertRowid);
    return res.status(201).json(exercise);
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}