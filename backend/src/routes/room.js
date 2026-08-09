import { Router } from 'express';
import { pool } from '../db/pool.js';

export const roomRouter = Router();

// Lists every room, alphabetically - feeds the Home page's "Available
// Rooms" section. Public - no auth required.
roomRouter.get('/', async (_req, res) => {
  const { rows } = await pool.query(
    'SELECT id, name, description, price, capacity, image_url FROM rooms ORDER BY name'
  );
  res.json({ rooms: rows });
});

// Fetches a single room by id, or 404 if it doesn't exist.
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
