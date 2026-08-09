import { Router } from 'express';
import { pool } from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';

export const bookingRouter = Router();

// Lists the signed-in user's own activity bookings, soonest first.
bookingRouter.get('/', requireAuth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT b.id, b.activity_id, a.name AS activity_name, b.booked_for, b.created_at
     FROM bookings b
     JOIN activities a ON a.id = b.activity_id
     WHERE b.user_id = $1
     ORDER BY b.booked_for`,
    [req.user.id]
  );
  res.json({ bookings: rows });
});

// Creates a new activity booking for the signed-in user.
bookingRouter.post('/', requireAuth, async (req, res) => {
  const { activity_id, booked_for } = req.body;
  if (!activity_id || !booked_for) {
    return res.status(400).json({ error: 'activity_id and booked_for are required' });
  }

  const { rows } = await pool.query(
    `INSERT INTO bookings (user_id, activity_id, booked_for)
     VALUES ($1, $2, $3)
     RETURNING id, activity_id, booked_for, created_at`,
    [req.user.id, activity_id, booked_for]
  );
  res.status(201).json({ booking: rows[0] });
});
