import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Activity() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api('/api/activities')
      .then((data) => setActivities(data.activities))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section className="page">
      <h1>Activities</h1>
      {error && <p role="alert">{error}</p>}
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            <strong>{activity.name}</strong> - ${activity.price}
            {activity.description && <p>{activity.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
