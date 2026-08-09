import { Router } from 'express';
import { pool } from '../db/pool.js';

export const roomRouter = Router();

roomRouter.get('/', async (_req, res) => {
  const { rows } = await pool.query(
    'SELECT id, name, description, price, capacity, image_url FROM rooms ORDER BY name'
  );
  res.json({ rooms: rows });
});

roomRouter.get('/:id', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT id, name, description, price, capacity, image_url FROM rooms WHERE id = $1',
    [req.params.id]
  );
  if (!rows[0]) {
    return res.status(404).json({ error: 'Room not found' });
  }
  res.json({ room: rows[0] });
});
