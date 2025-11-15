import React, { useEffect, useState } from "react";
import "./stylesheets/LRUStats.css";

const LRUStats = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCache();
  }, []);

  const loadCache = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/suggestions");
      const data = await response.json();

      setItems(data.items);
      setLoading(false);

    } catch (err) {
      setError("Failed to load cache data");
      setLoading(false);
    }
  };

  return (
    <div className="lru-container">
      <h2>LRU Cache</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="stats-box">
          <p><b>Cache Size:</b> {items.length}</p>

          <h4>Items (Least → Most Recent)</h4>
          {items.length === 0 && <p>No items in cache</p>}

          {items.map((item, i) => (
            <div key={i} className="item-box">
              <p><b>ID:</b> {item.itemId}</p>
              <p><b>Name:</b> {item.name}</p>
              <p><b>Quantity:</b> {item.quantity}</p>
              <p><b>Last Accessed:</b> {item.lastAccessedAt}</p>
            </div>
          ))}
        </div>
      )}

      <button onClick={loadCache}>Refresh</button>
    </div>
  );
};

export default LRUStats;
