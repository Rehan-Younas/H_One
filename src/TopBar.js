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
      justifyContent: "start",
      alignItems: "center",
      backgroundColor: "#191970",
      height: "40px",
    },
    tab: {
      margin: "20px",
    },
    button: {
      color: "white",
      backgroundColor: "black",
      margin: "0 20px",
      borderRadius: "10px",
      transition: "all 0.4s",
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
          <button
            style={{ ...styles.button, transform: "translate( 170%,-70%)" }}
            onClick={popupClosed}
          >
            x
          </button>
          <div>
            <li>Settings</li>
            <li>Settings</li>
            <li>Settings</li>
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
          <button
            style={{ ...styles.button, transform: "translate( 170%,-70%)" }}
            onClick={popupClosed}
          >
            x
          </button>
          <div>
            <li>functions</li>
            <li>functions</li>
            <li>functions</li>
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
          <button
            style={{ ...styles.button, transform: "translate( 170%,-70%)" }}
            onClick={popupClosed}
          >
            x
          </button>
          <div>
            <li>received</li>
            <li>received</li>
            <li>received</li>
          </div>
        </div>
      </div>
      <div style={styles.rightSection}>
        <div>Alarm</div>
        <button style={styles.button}>SystemControl</button>
      </div>
    </div>
  );
};

export default TopBar;
