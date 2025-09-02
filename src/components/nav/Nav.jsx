/* eslint-disable no-unused-vars */
import React from "react";
import { FaShopify } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import "./Nav.css";
import { useDispatch, useSelector } from "react-redux";

const Nav = () => {
  let dispatch = useDispatch();
  let items = useSelector((state) => state);
  const location = useLocation();

  return (
    <div className="nav">
      <div className="top-nav">
        <Link to="/">
          <div className="logo">
            <span>V-Shopp</span>
            <FaShopify />
          </div>
        </Link>
        <form className="search-box">
          <input type="text" placeholder="Search Items..." />
          <button>
            <IoIosSearch />
          </button>
        </form>
        <Link to="/cart">
          <div className="cart-box">
            <MdOutlineShoppingCart />
            <span>{items.cart.length}</span>
          </div>
        </Link>
      </div>

      {/* bottum nav */}

      <div className="bottom-nav">
        <Link to="/">
          <li className={location.pathname === "/" ? "active-link " : ""}>
            Home
          </li>
        </Link>
        <Link to="/shop">
          <li className={location.pathname === "/shop" ? "active-link " : ""}>
            Shop
          </li>
        </Link>
        <Link to="/cart">
          <li className={location.pathname === "/cart" ? "active-link " : ""}>
            Cart
          </li>
        </Link>
        <Link to="/contact">
          <li
            className={location.pathname === "/contact" ? "active-link " : ""}
          >
            Contact
          </li>
        </Link>
      </div>
    </div>
  );
};

export default Nav;
