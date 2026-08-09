import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import DateRangePicker from '../components/DateRangePicker';
import './Home.css';

// Public landing page: full-bleed hero with a quick-search bar (dates +
// guests) over the property photo, followed by a grid of available rooms
// fetched from the API.
export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState({ checkIn: '', checkOut: '', guests: 2 });

  // Loads the room list once on mount.
  useEffect(() => {
    api('/api/rooms')
      .then((data) => setRooms(data.rooms))
      .catch((err) => setError(err.message));
  }, []);

  // Search doesn't hit the API yet (no date-based availability backend) -
  // for now it just scrolls down to the rooms already loaded on the page.
  function handleSearch(e) {
    e.preventDefault();
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <section className="hero">
        <div className="hero__overlay">
          <div className="hero__content">
            <h1>Welcome</h1>
            <h1>Escape to Nature</h1>
            <p>A quiet homestay retreat in Pak Chong, surrounded by nature.</p>
          </div>

          <form className="search-bar" onSubmit={handleSearch}>
            <DateRangePicker
              checkIn={search.checkIn}
              checkOut={search.checkOut}
              onChange={(dates) => setSearch({ ...search, ...dates })}
            />
            <label>
              <span>Guests</span>
              <input
                type="number"
                min="1"
                max="4"
                value={search.guests}
                onChange={(e) => {
                  const value = Math.min(4, Math.max(1, Number(e.target.value) || 1));
                  setSearch({ ...search, guests: value });
                }}
              />
            </label>
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      <section id="rooms" className="rooms-section">
        <h2>Available Rooms</h2>
        {error && <p role="alert">{error}</p>}
        <div className="rooms-grid">
          {rooms.map((room) => (
            <article key={room.id} className="room-card">
              <div className="room-card__image">
                <img
                  src={room.image_url || `/images/rooms/room-${room.id}.jpg`}
                  alt={room.name}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="room-card__body">
                <h3>{room.name}</h3>
                {room.description && <p>{room.description}</p>}
                <div className="room-card__footer">
                  <span className="room-card__price">${room.price} / night</span>
                  {room.capacity && <span>Up to {room.capacity} guests</span>}
                </div>
              </div>
            </article>
          ))}
          {!error && rooms.length === 0 && <p>No rooms published yet.</p>}
        </div>
      </section>
    </>
  );
}
