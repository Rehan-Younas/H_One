import React, { useState } from "react";
import SideBar from "./SideBar";
import Container from "./Container";

const Home = () => {
  // Hooks
  const [beamAngle, SetBeamAngle] = useState(0);


  // Styles
  const styles = {
    home: {
      display: "grid",
      gridTemplateColumns: "5fr 2fr",
      gridTemplateRows: "auto",
    },
  };

  return (
    <div style={styles.home}>
      <Container beamAngle={beamAngle} />
      <SideBar SetBeamAngle={SetBeamAngle} />
    </div>
  );
};

export default Home;
