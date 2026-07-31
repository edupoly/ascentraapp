import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-200">
      <img
        className="w-[100px] h-[100px] rounded-full"
        src="https://thumbs.dreamstime.com/z/free-vector-icon-red-badge-sticker-illustration-sign-promotion-advertising-symbol-logo-free-vector-icon-red-badge-sticker-231072449.jpg"
        alt=""
      />
      <ul>
        <Link to="/products">
          <li>Products</li>
        </Link>
        <Link to="/counter">
          <li>Counter</li>
        </Link>
      </ul>
    </div>
  );
}

export default Navbar;
