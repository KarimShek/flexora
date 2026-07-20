import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  const id = Number(req.query.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });

  if (req.method === 'GET') {
    const row = db.prepare('SELECT * FROM exercises WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ error: 'Exercise not found' });
    return res.status(200).json(row);
  }

  if (req.method === 'PUT') {
    const existing = db.prepare('SELECT * FROM exercises WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Exercise not found' });

    const { name, description, muscle_group, secondary_muscles, difficulty, equipment, instructions, tips, image_url } = req.body;
    if (!name || !description || !muscle_group || !difficulty || !instructions) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    db.prepare(
      `UPDATE exercises SET name=?, description=?, muscle_group=?, secondary_muscles=?, difficulty=?, equipment=?, instructions=?, tips=?, image_url=? WHERE id=?`
    ).run(name, description, muscle_group, secondary_muscles || null, difficulty, equipment || null, instructions, tips || null, image_url || null, id);

    const updated = db.prepare('SELECT * FROM exercises WHERE id = ?').get(id);
    return res.status(200).json(updated);
  }

  if (req.method === 'DELETE') {
    const existing = db.prepare('SELECT * FROM exercises WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Exercise not found' });
    db.prepare('DELETE FROM exercises WHERE id = ?').run(id);
    return res.status(200).json({ message: 'Exercise deleted successfully' });
  }

  res.setHeader('Allow', 'GET, PUT, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}