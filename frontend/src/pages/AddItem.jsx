import React, { useState } from "react";
import "./stylesheets/addItem.css";

const AddItem = () => {
  const [form, setForm] = useState({
    itemId: "",
    name: "",
    quantity: "",
    price: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const item = {
      itemId: form.itemId,
      name: form.name,
      quantity: Number(form.quantity),
      price: Number(form.price),
    };

    try {
      const res = await fetch("http://localhost:5000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });

      const data = await res.json();
      alert("Item Inserted: " + JSON.stringify(data));

      // Reset form
      setForm({ itemId: "", name: "", quantity: "", price: "" });

    } catch (err) {
      alert("Error inserting item");
    }
  };

  return (
    <div>
      <h2>Add Item</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="itemId"
          value={form.itemId}
          onChange={handleChange}
          placeholder="Item ID (I001)"
        />
        <br /><br />

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Item Name"
        />
        <br /><br />

        <input
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Quantity"
        />
        <br /><br />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
        />
        <br /><br />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
};

export default AddItem;
