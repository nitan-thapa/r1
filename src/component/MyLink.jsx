import React from "react";
import { NavLink } from "react-router-dom";

const MyLink = () => {
  return (
    <div>
      <NavLink to="/" style={{ marginRight: "10px" }}>
        Home
      </NavLink>
      <NavLink to="/about" style={{ marginRight: "10px" }}>
        About
      </NavLink>
      <NavLink to="/contact" style={{ marginRight: "10px" }}>
        Contact
      </NavLink>
    </div>
  );
};

export default MyLink;
