import React, { useEffect, useState } from "react";
import "./stylesheets/Home.css";

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/items");
      const data = await res.json();
      setItems(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError("Failed to load items");
    }
  };

  const getLowStockItems = () => {
    return items.filter((item) => item.quantity < 10);
  };

  const getTop5ByQuantity = () => {
    return [...items].sort((a, b) => b.quantity - a.quantity).slice(0, 5);
  };

  const lowStock = getLowStockItems();
  const top5 = getTop5ByQuantity();
  const pieColors = ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f"];

  const totalQty = top5.reduce((sum, item) => sum + item.quantity, 0) || 1;

  top5.forEach((item, idx) => {
    item.percent = (item.quantity / totalQty) * 100;
    item.color = pieColors[idx];
  });

  let gradient = "";
  let cumulative = 0;

  top5.forEach((item, idx) => {
    gradient += `${item.color} ${cumulative}% ${cumulative + item.percent}%`;
    if (idx !== top5.length - 1) gradient += ", ";
    cumulative += item.percent;
  });

  return (
    <div className="dashboard-container">
      <h2 className="title">Inventory Dashboard</h2>

      <div className="stats-row">
        <div className="stat-card">
          <h4>Total Items</h4>
          <p>{items.length}</p>
        </div>

        <div className="stat-card">
          <h4>Low Stock Items</h4>
          <p>{lowStock.length}</p>
        </div>

        <div className="stat-card">
          <h4>Last Updated</h4>
          <p>{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Loading...</p>}

      <h3 className="chart-title">Top 5 Higher Quantity products (Pie Chart)</h3>

      <div className="pie-chart-container">
        <div
          className="pie-chart"
          style={{
            background: `conic-gradient(${gradient})`,
          }}
        ></div>

        <ul className="legend-list">
          {top5.map((item, i) => (
            <li key={i}>
              <span
                className="legend-color"
                style={{ background: item.color }}
              ></span>
              {item.name} — {item.percent.toFixed(1)}%
            </li>
          ))}
        </ul>
      </div>

      <h3 className="section-title">Low Stock Alerts</h3>
      <ul className="lowstock-list">
        {lowStock.length === 0 ? (
          <p>No low stock items</p>
        ) : (
          lowStock.map((item) => (
            <li key={item.itemId}>
              {item.itemId} — {item.name} (Qty: {item.quantity})
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Home;
