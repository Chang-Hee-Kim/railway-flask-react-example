import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [timestamps, setTimestamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTimestamps = async () => {
      try {
        const response = await fetch('/api/hello');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setTimestamps(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTimestamps();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Timestamps from Flask Backend</h1>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        <ul>
          {timestamps.map((ts, index) => (
            <li key={index}>{new Date(ts).toLocaleString()}</li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;