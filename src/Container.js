import React from "react";
import Map from "./assets/images/Map.png";

const Container = ({ beamAngle }) => {
  const styles = {
    img: {
      width: "100%",
      height: "100vh",
      backgroundImage: `url(${Map})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    circle: {
      width: "600px",
      height: "600px",
      backgroundColor: "red",
      borderRadius: "50%",
      opacity: 0.7,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    beam: {
      width: "300px",
      height: "300px",
      clipPath: "polygon(50% 100%, 35% 0%,65% 0%,50% 100%)",
      backgroundColor: "yellow",
      transformOrigin: "bottom",
      transform: `translateY(-150px) rotate(${beamAngle}deg)`,
      transition: "all 0.3s",
    },
  };
  return (
    <div style={styles.img}>
      <div style={styles.circle}>
        <div style={styles.beam}></div>
      </div>
    </div>
  );
};

export default Container;
