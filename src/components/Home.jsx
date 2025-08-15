import React, { useState } from "react";
import Navbar from "./Navbar";
import DogGrid from "./DogGrid";

const Home = () => {
  const [showLogout, setShowLogout] = useState(false);
  return (
    <>
      <Navbar setShowLogout={setShowLogout} showLogout={showLogout} />
      <DogGrid showLogout={showLogout} />
    </>
  );
};

export default Home;
