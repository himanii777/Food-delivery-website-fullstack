import React from "react";
import "./header.css";

//header for home page

const header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2> Order your favorite food here</h2>
        <p>
          Choose from diverse menu, we server the most delicious and healthiest
          meals in the City
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default header;
