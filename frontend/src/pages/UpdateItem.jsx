import React, { useState } from "react";
import "./stylesheets/updateItem.css";

const UpdateItem = () => {
  const [itemId, setItemId] = useState("");
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchItem = async () => {
    try {
      const res = await fetch(`http://localhost:5000/items/${itemId}`);

      if (res.status === 404) {
        setError("Item not found");
        setSuccess("");
        return;
      }

      const data = await res.json();
      const item = data.item;

      setName(item.name);
      setQuantity(item.quantity);
      setPrice(item.price);
      setError("");
      setSuccess("");
    } catch (err) {
      setError("Failed to fetch");
      setSuccess("");
    }
  };

  const updateItem = async () => {
    try {
      const res = await fetch(`http://localhost:5000/items/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          quantity,
          price
        }),
      });

      const data = await res.json();

      if (res.status === 404) {
        setError(data.error);
        setSuccess("");
        return;
      }

      setSuccess("Item updated successfully");
      setError("");
    } catch (err) {
      setError("Update failed");
      setSuccess("");
    }
  };

  return (
    <div className="update-container">
      <h2>Update Item</h2>

      <input
        type="text"
        name="itemId"
        placeholder="Enter Item ID"
        value={itemId}
        onChange={(e) => setItemId(e.target.value)}
      />

      <button onClick={fetchItem}>Fetch Item</button>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <div className="form-section">
        <input
          name="name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          name="quantity"
          placeholder="Quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          name="price"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <button onClick={updateItem}>Update</button>
    </div>
  );
};

export default UpdateItem;
