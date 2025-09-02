/* eslint-disable no-unused-vars */
import React from "react";
import "./Cart.css";
import CartCard from "../../components/cartCard/CartCard";
import { useSelector } from "react-redux";
import ec from "../../assets/emptycart.png"
import { dummydata } from "../../dummydata";

const Cart = () => {
  let items = useSelector(state => state)
  let total = items.cart.reduce((a, b) => a + b.price, 0);
  
  return (
    <div className="cart">
      {items.cart.length <= 0 ? (
        <div className="empty-cart">
          <img src={ec} alt="" />
          <h1>Empty Cart</h1>
        </div>
      ) : (
        <div className="CartCard-section">
          {items.cart.map((item) => (
            <CartCard
              name={item.name}
              price={item.price}
              image={item.image}
              id={item.id}
            />
          ))}
          <div className="price-section">
            <span>Total Product : {items.cart.length}</span>
            <span>Total Price :{total}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
