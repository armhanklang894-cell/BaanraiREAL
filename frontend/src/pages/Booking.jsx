import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Booking() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api('/api/bookings')
      .then((data) => setBookings(data.bookings))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section className="page">
      <h1>My bookings</h1>
      {error && <p role="alert">{error}</p>}
      <ul>
        {bookings.map((booking) => (
          <li key={booking.id}>
            {booking.activity_name} - {new Date(booking.booked_for).toLocaleString()}
          </li>
        ))}
      </ul>
    </section>
  );
}
