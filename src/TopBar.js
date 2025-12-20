import React, { useState, useEffect } from "react";
import { styles } from "./StylesTopBar.js";

const TopBar = () => {
  // Hooks
  const [contextMenu, SetContextMenu] = useState({
    x: 0,
    y: 0,
    isContext: true,
  });
  const [popup, setPopup] = useState([]);
  const [position, setPosition] = useState({
    settings: { x: 0, y: 0 },
    functions: { x: 0, y: 0 },
    data: { x: 0, y: 0 },
  });
  const [dragging, setDragging] = useState(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    window.addEventListener("click", mouseClicked);
    const handleMouseMove = (e) => {
      if (!dragging) return;
      if (
        e.clientX > window.innerWidth * 0.9 ||
        e.clientX < window.innerWidth * 0.1 ||
        e.clientY > window.innerHeight * 0.9 ||
        e.clientY < window.innerHeight * 0.1
      )
        return;
      setPosition((prev) => ({
        ...prev,
        [dragging]: {
          x: e.clientX - offset.x,
          y: e.clientY - offset.y,
        },
      }));
    };
    if (dragging && !contextMenu.isContext) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    // Clean up on unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, offset, contextMenu.isContext]);
  // End Hooks

  // Functions
  const mouseClicked = () => {
    SetContextMenu((prev) => ({ ...prev, isContext: false }));
  };
  const handleMouseDown = (e, popupName) => {
    const pos = position[popupName];
    setOffset({
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    });
    setDragging(popupName);
  };

  const popupOpen = (popupName, e) => {
    const rect = e.target.getBoundingClientRect();
    setPopup([...popup, popupName]);
    setPosition((prev) => ({
      ...prev,
      [popupName]: { x: rect.left, y: rect.top + 30 },
    }));
  };
  const popupClosed = (popupName) => {
    setPopup((prev) => prev.filter((prevName) => prevName !== popupName));
  };

  const handleMouseUp = () => {
    setDragging(null);
  };
  const handleContextMenu = (e) => {
    e.preventDefault();
    const card = e.target.closest(".card");
    const rect = card.getBoundingClientRect();
    SetContextMenu({
      x: e.clientX - rect.x,
      y: e.clientY - rect.y,
      isContext: true,
    });
  };

  return (
    <div style={styles.topbar}>
      <div style={styles.tab}>
        <button style={styles.button} onClick={(e) => popupOpen("settings", e)}>
          Settings
        </button>

        <div
          className="card"
          style={{
            ...styles.popup("settings", popup),
            left: position.settings.x,
            top: position.settings.y,
          }}
          onMouseDown={(e) => handleMouseDown(e, "settings")}
          onContextMenu={(e) => handleContextMenu(e)}
        >
          {contextMenu.isContext && (
            <div
              style={{
                display:"flex",
                flexDirection:"column",
                position: "fixed",
                left: contextMenu.x,
                top: contextMenu.y,
                zIndex: 3,
              }}
            >
              <button>min</button>
              <button onClick={() => popupClosed("settings")}>close</button>
            </div>
          )}
          <div style={styles.section}>
            <h4>Identification</h4>
            <p>
              Drone ID: <b>#DR-2034</b>
            </p>
            <p>
              Model: <b>Quadcopter QX-7</b>
            </p>
            <p>
              Classification: <span style={{ color: "green" }}>Friendly</span>
            </p>
            <p>Origin: Unknown</p>
          </div>
        </div>
      </div>
      <div style={styles.tab}>
        <button
          style={styles.button}
          onClick={(e) => popupOpen("functions", e)}
        >
          Function
        </button>
        <div
          style={{
            ...styles.popup("functions", popup),
            left: position.functions.x,
            top: position.functions.y,
          }}
          onMouseDown={(e) => handleMouseDown(e, "functions")}
        >
          <button onClick={() => popupClosed("functions")}>x</button>
          <div style={styles.section}>
            <h4>Detection</h4>
            <p>Time: 14:23:56</p>
            <p>Distance: 3.2 km</p>
            <p>Altitude: 150 m</p>
            <p>Speed: 45 km/h</p>
            <p>Direction: 35°</p>
          </div>
        </div>
      </div>
      <div style={styles.tab}>
        <button style={styles.button} onClick={(e) => popupOpen("data", e)}>
          Data
        </button>
        <div
          style={{
            ...styles.popup("data", popup),
            left: position.data.x,
            top: position.data.y,
          }}
          onMouseDown={(e) => handleMouseDown(e, "data")}
        >
          <button onClick={() => popupClosed("data")}>x</button>
          <div style={styles.section}>
            <h4>Observe</h4>
            <p>Flight Path: NE Corridor</p>
            <p>Last Contact: 14:25:03</p>
            <p>Landing</p>
            <p>ETA: 03:15 min</p>
            <p>Signal: RF / GPS</p>
            <p>Battery: 78%</p>
          </div>
        </div>
      </div>
      <div style={styles.rightSection}>
        <button style={styles.button}>SystemControl</button>
      </div>
    </div>
  );
};

export default TopBar;
