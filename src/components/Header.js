import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <Link to="/">Product</Link>
      <Link to="/tax">Tax</Link>
      <Link to="/order">Order</Link>
    </div>
  );
};

export default Header;
