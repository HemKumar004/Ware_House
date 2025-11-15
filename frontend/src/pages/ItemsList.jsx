import React, { useEffect, useState } from "react";
import "./stylesheets/ItemsList.css";

const ItemsList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch items on mount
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
    }
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const getFilteredItems = () => {
    if (!searchQuery.trim()) return items;

    return items.filter(
      (item) =>
        item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.itemId?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const deleteItem = async (itemId) => {
    try {
      const res = await fetch(`http://localhost:5000/items/${itemId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.status === 404) {
        setError(data.error);
        setMessage("");
        return;
      }

      setMessage("Item deleted successfully");
      setError("");

      // Refresh the list
      fetchItems();
    } catch (err) {
      setError("Delete failed");
      setMessage("");
    }
  };

  const filtered = getFilteredItems();

  return (
    <div className="items-container">
      <h2 className="title">Items List</h2>

      <div className="actions">
        <input
          type="text"
          placeholder="Search by name or ID"
          value={searchQuery}
          onChange={handleSearch}
        />

        <h3>Total Count : {filtered.length}</h3>

        <button onClick={fetchItems}>Refresh</button>
      </div>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <table className="items-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Last Accessed</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr key={item.itemId}>
                <td>{item.itemId}</td>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.price}</td>
                <td>
                  {item.lastAccessedAt
                    ? new Date(item.lastAccessedAt).toLocaleString()
                    : "-"}
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => deleteItem(item.itemId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ItemsList;
