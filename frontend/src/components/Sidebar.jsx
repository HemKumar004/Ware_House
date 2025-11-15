import React from "react";
import { useNavigate } from "react-router-dom";
import "./sidebar.css";

const Sidebar = ({ onNavigate }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="sidebar">
      <h2 className="title">Dashboard</h2>

      <ul className="menu">
        <li onClick={() => onNavigate("home")}>Home</li>
        <li onClick={() => onNavigate("itemsList")}>Items List</li>
        <li onClick={() => onNavigate("addItem")}>Add Item</li>
        <li onClick={() => onNavigate("updateItem")}>Update Item</li>
        <li onClick={() => onNavigate("lruCache")}>LRU Cache</li>

        <li>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
