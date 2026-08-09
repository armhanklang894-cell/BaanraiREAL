import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import './Home.css';

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState({ checkIn: '', checkOut: '', guests: 2 });

  useEffect(() => {
    api('/api/rooms')
      .then((data) => setRooms(data.rooms))
      .catch((err) => setError(err.message));
  }, []);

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
            <label>
              <span>Check-in</span>
              <input
                type="date"
                value={search.checkIn}
                onChange={(e) => setSearch({ ...search, checkIn: e.target.value })}
              />
            </label>
            <label>
              <span>Check-out</span>
              <input
                type="date"
                value={search.checkOut}
                onChange={(e) => setSearch({ ...search, checkOut: e.target.value })}
              />
            </label>
            <label>
              <span>Guests</span>
              <input
                type="number"
                min="1"
                value={search.guests}
                onChange={(e) => setSearch({ ...search, guests: e.target.value })}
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
