import React, { useState, useEffect } from "react";

const TopBar = () => {
  // Hooks
  const [popup, setPopup] = useState(null);
  const popupOpen = (popupName, e) => {
    const rect = e.target.getBoundingClientRect();
    setPosition({
      x: rect.left,
      y: rect.y + 30,
    });
    setPopup(popupName);
  };
  const popupClosed = () => setPopup(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isDragging) {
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
  }, [isDragging]);
  // End Hooks

  // Functions
  const handleMouseDown = (e) => {
    setOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
    setIsDragging(true);
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    if (
      e.clientX > window.innerWidth * 0.9 ||
      e.clientX < window.innerWidth * 0.1 ||
      e.clientY > window.innerHeight * 0.9 ||
      e.clientY < window.innerHeight * 0.1
    )
      return;
    setPosition({
      x: e.clientX - offset.x,
      y: e.clientY - offset.y,
    });
  };
  const handleMouseUp = (e) => {
    setIsDragging(false);
  };

  // styles
  const styles = {
    topbar: {
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      backgroundColor: "#0b1e3d", 
      height: "48px",
      padding: "0 12px",
      borderBottom: "2px solid #1a3a6e", 
     
    },

    button: {
      color: "#e0e0e0",
      backgroundColor: "#1a3a6e", 
      border: "1px solid #2c5ea8",
      padding: "6px 14px",
      margin: "0 8px",
      borderRadius: "6px",
      fontSize: "14px",
      fontWeight: "500",
      letterSpacing: "0.5px",
      transition: "all 0.3s ease",
      cursor: "pointer",

    },

    popup: (name) => ({
      display: "block",
      backgroundColor: "white",
      padding: "16px",
      position: "absolute",
      zIndex: 1,
      transformOrigin: "top",
      transform: popup === name ? "scale(1)" : "scale(0)",
      transition: "transform 0.5s ease",
      boxShadow: "-2px 2px 5px black",
      color: "#333",
      cursor: "grab",
    }),
    section: {
      border: "1px solid black",
      padding: "8px",
      marginBottom: "8px",
      backgroundColor: "#fff",
    },
    rightSection: {
      display: "flex",
      marginLeft: "50vw",
      color: "white",
    },
  };
  // End Styles
  return (
    <div style={styles.topbar}>
      <div style={styles.tab}>
        <button style={styles.button} onClick={(e) => popupOpen("settings", e)}>
          Settings
        </button>

        <div
          style={{
            ...styles.popup("settings"),
            left: position.x,
            top: position.y,
          }}
          onMouseDown={handleMouseDown}
        >
          <button onClick={popupClosed}>x</button>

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
            ...styles.popup("functions"),
            left: position.x,
            top: position.y,
          }}
          onMouseDown={handleMouseDown}
        >
          <button onClick={popupClosed}>x</button>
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
          style={{ ...styles.popup("data"), left: position.x, top: position.y }}
          onMouseDown={handleMouseDown}
        >
          <button onClick={popupClosed}>x</button>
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
