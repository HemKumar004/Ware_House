import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Home from "./Home";
import ItemsList from "./ItemsList";
import AddItem from "./AddItem";
import UpdateItem from "./UpdateItem";
import LRUStats from "./LRUStats";

const Dashboard = () => {
  const [currentPanel, setCurrentPanel] = useState("home");

  const handleNavigation = (panel) => {
    setCurrentPanel(panel);
  };

  const renderPanel = () => {
    switch (currentPanel) {
      case "home":
        return <Home />;

      case "itemsList":
        return <ItemsList />;

      case "addItem":
        return <AddItem />;

      case "updateItem":
        return <UpdateItem />;

      case "lruCache":
        return <LRUStats />;

      default:
        return <h1>Welcome to Inventory Dashboard</h1>;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar onNavigate={handleNavigation} />
      <div style={{ padding: "20px", flex: 1, overflowY: "auto" }}>
        {renderPanel()}
      </div>
    </div>
  );
};

export default Dashboard;
