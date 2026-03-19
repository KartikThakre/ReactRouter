import React from "react";
import { Link, useNavigate } from "react-router-dom";

const HomePage = () => {
  //? Another way to navigate programmetically through the links to the other component
  const navigate = useNavigate();

  function navigateHandler() {
    navigate("/products");
  }
  return (
    <>
      <h2>My Home Page</h2>
      {/* Navigating to the other page by using Link for reactrouterdom */}
      <p>
        Go to<Link to="/products"> the list of products</Link>
      </p>
      <button onClick={navigateHandler}>Navigate</button>
    </>
  );
};

export default HomePage;
