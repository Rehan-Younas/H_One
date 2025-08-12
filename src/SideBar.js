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
      backgroundColor: "#CCCCFF",
    },

    heading: {
      textAlign: "start",
      margin: "10px",
    },
    indicator: (status) => ({
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      boxShadow: `0 0 15px ${
        status === "on" ? "lime" : "orange"
      }, 0 0 20px white`,
      backgroundColor: status === "on" ? "green" : "red",
    }),
    devicesContainer: {
      backgroundColor: "grey",
      padding: "10px",
      margin: "10px",
      border: "1px solid black",
    },
    devices: {
      display: "grid",
      gridTemplateColumns: "repeat(10, 1fr)",
      rowGap: "20px",
      padding: "10px",
      margin: "0 10px 10px 10px",
      backgroundColor: "#5F9EA0",
      boxShadow: "-1px 1px 5px black, 1px 0px 5px black",
    },
    servo: {
      textAlign: "start",
      display: "grid",
      gridTemplateColumns: "2fr 2fr 1fr",
      backgroundColor: "#5F9EA0",
      margin: "0 10px",
      padding: "10px",
      boxShadow: "-1px 1px 5px black, 1px 0px 5px black",
    },

    servo_span: {
      padding: "0 5px",
    },
    servo_btn: {
      backgroundColor: "#A7C7E7",
      padding: "0 15px",
    },
  };
  // end Styles

  return (
    <div style={styles.sidebar}>
      <div style={styles.devicesContainer}>
        <h5 style={styles.heading}>Devices</h5>
        <div style={styles.devices}>
          {sidebarData.devices.map((device) => {
            return (
              <>
                <div>{device.label}</div>
                <div style={styles.indicator(device.status)}></div>
              </>
            );
          })}
        </div>
      </div>
      <div style={styles.devicesContainer}>
        <h5 style={styles.heading}>Servo</h5>
        <div style={styles.servo}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div>
              <span style={styles.servo_span}>Hz Angle</span>
              <input
                style={{ width: "40px", marginLeft: "6px" }}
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
                style={{ width: "40px" }}
                type="text"
                readOnly
                value={currAngle.hzAngle}
              />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div>
              <span style={styles.servo_span}>Ver Angle</span>
              <input
                style={{ width: "40px", marginLeft: "6px" }}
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
                style={{ width: "40px" }}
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
