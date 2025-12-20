import React, { useState } from "react";
import sidebarData from "./data/sidebarData.json";

const SideBar = ({ SetBeamAngle }) => {
  // Hooks
  const [hzAngle, SetHzAngle] = useState(0);
  const [verAngle, SetVerAngle] = useState(0);
  const [currAngle, SetCurrAngle] = useState({
    hzAngle: 0,
    verAngle: 0,
  });
  // end hooks

  // functions
  const handleTurnbtn = () => {
    SetCurrAngle({
      hzAngle,
      verAngle,
    });
    SetBeamAngle(hzAngle);
  };
  const handlehzAnlge = (e) => {
    var angle = Number(e.target.value);
    if (angle > 360) angle = 360;
    SetHzAngle(angle);
  };

  const handleVerAnlge = (e) => {
    var angle = Number(e.target.value);
    if (angle > 10) angle = 10;
    SetVerAngle(angle);
  };
  // end functions

  // Styles
  const styles = {
    sidebar: {
      backgroundColor: "#0b1e3d", 
      color: "#e0e0e0",
      height: "100%",
      padding: "12px",
      fontFamily: "Segoe UI, sans-serif",
    },
    cardContainer: {
      backgroundColor: "#132b4f",
      padding: "10px",
      marginBottom: "12px",
      borderRadius: "8px",
      boxShadow: "0 0 6px rgba(0,0,0,0.6)",
    },

    heading: {
      textAlign: "start",
      margin: "8px 0",
      fontSize: "14px",
      letterSpacing: "1px",
      color: "#4a8ad4", 
      borderBottom: "1px solid #1a3a6e",
      paddingBottom: "4px",
    },
    indicator: (status) => ({
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      boxShadow: `0 0 10px 2px ${
        status === "on" ? "lime" : "orange"
      }, 0 0 10px white`,
      backgroundColor: status === "on" ? "green" : "red",
    }),

    devices: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      rowGap: "20px",
      padding: "10px",
      borderRadius: "6px",
      margin: "0 10px 10px 10px",
      backgroundColor: "#0f243d",
      boxShadow: "0 0 5px 1px black",
    },
    servo: {
      textAlign: "start",
      display: "grid",
      gridTemplateColumns: "2fr 2fr 1fr",
      backgroundColor: "#0f243d",
      padding: "10px",
      margin: "0 10px 10px 10px",

      borderRadius: "6px",
      gap: "10px",
      boxShadow: "0 0 5px 1px black",
    },

    servo_span: {
      padding: "0 4px",
      fontSize: "13px",
      color: "#b0c8e8",
    },
    servo_btn: {
      backgroundColor: "#1a3a6e",
      color: "#fff",
      padding: "3px 14px",
      borderRadius: "6px",
      fontWeight: "500",
      border: "1px solid #2c5ea8",
      cursor: "pointer",
    },
    input: {
      width: "40px",
      borderRadius: "4px",
      outline: "none",
    },
  };
  // end Styles

  return (
    <div style={styles.sidebar}>
      <div style={styles.cardContainer}>
        <h5 style={styles.heading}>Devices</h5>
        <div style={styles.devices}>
          {sidebarData.devices.map((device) => {
            return (
              <div key={device.label} style={{display:"flex", gap:"10px"}}>
                <div>{device.label}</div>
                <div style={styles.indicator(device.status)}></div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={styles.cardContainer}>
        <h5 style={styles.heading}>Servo</h5>
        <div style={styles.servo}>
          <div>
            <div>
              <span style={styles.servo_span}>Hz Angle</span>
              <input
                style={{ ...styles.input, marginLeft: "6px" }}
                type="number"
                min={0}
                max={360}
                value={hzAngle}
                onChange={handlehzAnlge}
              />
            </div>
            <div>
              <span style={styles.servo_span}>CurrAngle</span>
              <input
                style={styles.input}
                type="text"
                readOnly
                value={currAngle.hzAngle}
              />
            </div>
          </div>
          <div>
            <div>
              <span style={styles.servo_span}>Ver Angle</span>
              <input
                style={{ ...styles.input, marginLeft: "6px" }}
                type="number"
                min={0}
                max={10}
                value={verAngle}
                onChange={handleVerAnlge}
              />
            </div>
            <div>
              <span style={styles.servo_span}>Curr Angle</span>
              <input
                style={styles.input}
                type="text"
                readOnly
                value={currAngle.verAngle}
              />
            </div>
          </div>
          <div>
            <div>
              <button onClick={handleTurnbtn} style={styles.servo_btn}>
                Turn
              </button>
            </div>
            <div>
              <button style={styles.servo_btn}>Stop</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
